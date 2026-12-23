#!/usr/bin/env bash
set -euo pipefail

# Updates the Vercel Project Avatar for mundial-2026 using the official REST API.
# Official endpoint (Vercel OpenAPI: uploadProjectAvatar):
#   POST https://api.vercel.com/v1/projects/{idOrName}/avatar
# Docs: https://vercel.com/docs/rest-api/reference/endpoints/projects/upload-a-project-avatar
#
# Requirements:
#   - VERCEL_TOKEN (required): Vercel access token with project access.
#   - VERCEL_TEAM_ID (optional): Team ID when the project belongs to a team.
#   - VERCEL_PROJECT (optional): Project name or ID. Defaults to "mundial-2026".
#   - AVATAR_PATH (optional): Image path. Defaults to "public/project-avatar.png".
#
# Usage:
#   VERCEL_TOKEN=... [VERCEL_TEAM_ID=...] ./scripts/update-vercel-avatar.sh

PROJECT="${VERCEL_PROJECT:-mundial-2026}"
AVATAR_PATH="${AVATAR_PATH:-public/project-avatar.png}"
API_BASE="https://api.vercel.com"

if [[ -z "${VERCEL_TOKEN:-}" ]]; then
  echo "Error: VERCEL_TOKEN is required." >&2
  echo "Example: VERCEL_TOKEN=... ./scripts/update-vercel-avatar.sh" >&2
  exit 1
fi

if [[ ! -f "$AVATAR_PATH" ]]; then
  echo "Error: avatar image not found: $AVATAR_PATH" >&2
  exit 1
fi

# Detect MIME type from file extension.
ext="${AVATAR_PATH##*.}"
ext_lower="$(printf '%s' "$ext" | tr '[:upper:]' '[:lower:]')"
case "$ext_lower" in
  png)  mime="image/png" ;;
  jpg|jpeg) mime="image/jpeg" ;;
  svg)  mime="image/svg+xml" ;;
  *)
    echo "Error: unsupported image type '.$ext_lower'. Use PNG, JPG, or SVG." >&2
    exit 1
    ;;
esac

# Build URL (teamId is optional).
url="${API_BASE}/v1/projects/${PROJECT}/avatar"
if [[ -n "${VERCEL_TEAM_ID:-}" ]]; then
  # URL-encode is not needed for typical Vercel IDs, but keep it safe.
  encoded_team="$(python3 -c 'import urllib.parse,sys; print(urllib.parse.quote(sys.argv[1], safe=""))' "$VERCEL_TEAM_ID")"
  url="${url}?teamId=${encoded_team}"
fi

echo "Project: $PROJECT"
echo "Avatar:  $AVATAR_PATH ($mime)"
if [[ -n "${VERCEL_TEAM_ID:-}" ]]; then
  echo "Team:    $VERCEL_TEAM_ID"
else
  echo "Team:    (personal account / project default)"
fi
echo "Endpoint: POST ${API_BASE}/v1/projects/${PROJECT}/avatar"
echo

# Send raw image bytes. --data-binary preserves the file exactly.
http_code="$(
  curl -sS -o /tmp/mundial-2026-vercel-avatar-response.json -w '%{http_code}' \
    -X POST "$url" \
    -H "Authorization: Bearer ${VERCEL_TOKEN}" \
    -H "Content-Type: ${mime}" \
    --data-binary "@${AVATAR_PATH}"
)"

if [[ "$http_code" -ge 200 && "$http_code" -lt 300 ]]; then
  echo "Success: Vercel project avatar updated (HTTP $http_code)."
  # Print a small, safe confirmation (project name/id/avatar hash) without exposing secrets.
  python3 - <<'PY'
import json
try:
    data = json.load(open('/tmp/mundial-2026-vercel-avatar-response.json'))
    name = data.get('name')
    pid = data.get('id')
    avatar = data.get('avatar')
    if name or pid:
        print(f"Project confirmed: {name or '(unknown)'} ({pid or 'unknown id'})")
    if avatar:
        print(f"Avatar hash: {avatar}")
except Exception:
    pass
PY
  rm -f /tmp/mundial-2026-vercel-avatar-response.json
  exit 0
fi

echo "Error: Vercel API request failed (HTTP $http_code)." >&2
echo "Response:" >&2
cat /tmp/mundial-2026-vercel-avatar-response.json >&2 || true
echo >&2
rm -f /tmp/mundial-2026-vercel-avatar-response.json
exit 1
