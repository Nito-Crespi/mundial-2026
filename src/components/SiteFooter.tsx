import Init0Logo from "./branding/Init0Logo";
import "./SiteFooter.css";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <span>
        Desarrollado por{" "}
        <a href="https://nito-crespi.github.io/portfolio/" target="_blank" rel="noopener noreferrer">
          Nito Crespi
        </a>
      </span>
      <span className="site-footer-brand">
        <span aria-hidden="true">·</span>
        <Init0Logo theme="dark" variant="full" size={24} />
      </span>
    </footer>
  );
}
