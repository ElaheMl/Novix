import { copyrightYear, otherLocale } from "@/content";
import { site } from "@/content/site";
import type { Dictionary } from "@/content/types";
import { withBasePath } from "@/lib/paths";
import { LanguageSwitch } from "../LanguageSwitch";

export function Footer({ dict }: { dict: Dictionary }) {
  const { footer, a11y, nav, meta } = dict;
  return (
    <footer className="site-footer">
      <div className="container footer-grid reveal reveal-group">
        <div className="footer-brand">
          <a href="#hero" aria-label={a11y.logoHome} className="footer-logo">
            <img src={withBasePath("/brand/novix-wordmark.png")} alt="" width={655} height={97} loading="lazy" />
          </a>
          <p className="footer-tagline">{footer.tagline}</p>
        </div>

        <nav aria-labelledby="footer-explore">
          <h2 id="footer-explore" className="footer-title">
            {footer.exploreTitle}
          </h2>
          <ul className="footer-links">
            {footer.quickLinks.map((link) => (
              <li key={link.target}>
                <a href={`#${link.target}`}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="footer-title">{footer.contactTitle}</h2>
          <ul className="footer-links">
            <li>
              <a href={`mailto:${site.email}`}>
                <bdi>{site.email}</bdi>
              </a>
            </li>
            <li>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`}>
                <bdi>{site.phone}</bdi>
              </a>
            </li>
            {site.socials.map((social) => (
              <li key={social.href}>
                <a href={social.href} target="_blank" rel="noopener noreferrer">
                  {social.label}
                  <span className="visually-hidden"> {a11y.externalLink}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer-bottom reveal reveal-fade">
        <p className="footer-copy">
          © {copyrightYear(dict.locale)} {meta.siteName}. {footer.rights}
        </p>
        <div className="footer-actions">
          <button type="button" className="text-link" data-open-dialog="privacy-dialog">
            {footer.privacy}
          </button>
          <LanguageSwitch target={otherLocale(dict.locale)} label={nav.otherLanguageLabel} ariaLabel={a11y.switchLanguage} />
          <a href="#hero" className="text-link">
            {footer.backToTop} ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
