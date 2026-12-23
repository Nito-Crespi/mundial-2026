import type { SVGProps } from 'react';

/** iNit-0 / 05 Geometry - custom vector artwork (no font required). */
export const INIT0_COLORS = {
  graphite: '#697480',
  skyBlue: '#48BDEB',
  frostWhite: '#E7EDF2',
  lightBackground: '#FFFFFF',
  darkBackground: '#16161D',
  darkIconBackground: '#282831',
} as const;

export type Init0LogoTheme = 'light' | 'dark' | 'monochrome';
export type Init0LogoVariant = 'full' | 'symbol' | 'wordmark' | 'icon';

export interface Init0LogoProps
  extends Omit<SVGProps<SVGSVGElement>, 'children' | 'viewBox'> {
  theme?: Init0LogoTheme;
  variant?: Init0LogoVariant;
  /** Artwork height in pixels. Icons are square. */
  size?: number;
  /** Override the neutral strokes, including on a dark background. */
  grayColor?: string;
  blueColor?: string;
  /** The single ink used in monochrome mode. Defaults to currentColor. */
  monochromeColor?: string;
  /** Only used by the square icon variant; use 'none' for transparency. */
  iconBackground?: string;
  /** Hide the artwork from assistive technology when text is already present. */
  decorative?: boolean;
}

type Inks = { gray: string; blue: string };
const SYMBOL_WIDTH = 240;
const WORDMARK_WIDTH = 449;
const ART_HEIGHT = 100;
const GAP = 62;
const FULL_WIDTH = SYMBOL_WIDTH + GAP + WORDMARK_WIDTH;
const ICON_SIZE = 256;

// One mirrored N, reused verbatim in both the mark and the wordmark.
function MirroredN({ gray, blue }: Inks) {
  return (
    <g>
      <path fill={gray} d="M0 0H22V100H0Z" />
      <path fill={gray} d="M78 0H100V100H78Z" />
      <path fill={blue} d="M0 100H24L100 0H76Z" />
    </g>
  );
}

// The two angle brackets are intentionally the same mirrored shape.
const BRACKET = 'M48 3Q53 0 53 5V17Q53 20 50 23L21 50L50 77Q53 80 53 83V95Q53 100 48 97L3 55Q-1 50 3 45Z';

function Symbol({ gray, blue }: Inks) {
  return (
    <g>
      <path fill={blue} d={BRACKET} />
      <g transform="translate(70 0)">
        <MirroredN gray={gray} blue={blue} />
      </g>
      <path fill={blue} d={BRACKET} transform="translate(240 0) scale(-1 1)" />
    </g>
  );
}

function LowerI({ fill }: { fill: string }) {
  return (
    <g fill={fill}>
      <circle cx="23" cy="10.5" r="10.5" />
      <path d="M1 29H33V81H46V100H0V81H13V48H1Z" />
    </g>
  );
}

function Wordmark({ gray, blue }: Inks) {
  return (
    <g>
      <LowerI fill={gray} />
      <g transform="translate(65 0) scale(.9 1)">
        <MirroredN gray={gray} blue={blue} />
      </g>
      <g transform="translate(172 0)">
        <LowerI fill={gray} />
      </g>
      {/* Lowercase t: a squared crossbar and curved lower terminal. */}
      <path fill={gray} transform="translate(224 0)"
        d="M13 9H34V31H51V50H34V73Q34 82 43 82H53V100H39Q13 100 13 74V50H4V31H13Z" />
      <path fill={gray} d="M294 47H345V65H294Z" />
      {/* Squared zero; the blue slash lies entirely inside the counter. */}
      <g transform="translate(367 0)">
        <path fill={blue} d="M21 62L53 20H55Q61 20 61 26V35L29 80H27Q21 80 21 74Z" />
        <path fill={gray} fillRule="evenodd"
          d="M22 0H60Q82 0 82 22V78Q82 100 60 100H22Q0 100 0 78V22Q0 0 22 0ZM27 20Q21 20 21 26V74Q21 80 27 80H55Q61 80 61 74V26Q61 20 55 20Z" />
      </g>
    </g>
  );
}

const DIMENSIONS: Record<Init0LogoVariant, readonly [number, number]> = {
  full: [FULL_WIDTH, ART_HEIGHT],
  symbol: [SYMBOL_WIDTH, ART_HEIGHT],
  wordmark: [WORDMARK_WIDTH, ART_HEIGHT],
  icon: [ICON_SIZE, ICON_SIZE],
};

export function Init0Logo({
  theme = 'light',
  variant = 'full',
  size = 48,
  grayColor,
  blueColor = INIT0_COLORS.skyBlue,
  monochromeColor = 'currentColor',
  iconBackground,
  decorative = false,
  width,
  height,
  ...svgProps
}: Init0LogoProps) {
  const gray = theme === 'monochrome' ? monochromeColor : (
    grayColor ?? (
      theme === 'dark' ? INIT0_COLORS.frostWhite
      : INIT0_COLORS.graphite
    )
  );
  const blue = theme === 'monochrome' ? monochromeColor : blueColor;
  const [artWidth, artHeight] = DIMENSIONS[variant];
  const background = iconBackground ?? (
    theme === 'dark'
      ? INIT0_COLORS.darkIconBackground
      : INIT0_COLORS.frostWhite
  );

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${artWidth} ${artHeight}`}
      width={width ?? size * artWidth / artHeight}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : 'iNit-0'}
      aria-hidden={decorative || undefined}
      focusable="false"
      {...svgProps}
    >
      {variant === 'full' && (
        <>
          <Symbol gray={gray} blue={blue} />
          <g transform={`translate(${SYMBOL_WIDTH + GAP} 0)`}>
            <Wordmark gray={gray} blue={blue} />
          </g>
        </>
      )}
      {variant === 'symbol' && <Symbol gray={gray} blue={blue} />}
      {variant === 'wordmark' && <Wordmark gray={gray} blue={blue} />}
      {variant === 'icon' && (
        <>
          <rect width="256" height="256" rx="48" fill={background} />
          {/* Exact symbol, uniformly scaled and centered inside the icon. */}
          <g transform="translate(32 88) scale(.8)">
            <Symbol gray={gray} blue={blue} />
          </g>
        </>
      )}
    </svg>
  );
}

export default Init0Logo;
