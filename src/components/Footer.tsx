import { Language } from '../types/game';
import { TRANSLATIONS } from '../i18n/translations';

interface FooterProps {
  lang: Language;
}

const APP_VERSION = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : '1.2.1';

export function Footer({ lang }: FooterProps) {
  const t = TRANSLATIONS[lang];
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <span className="footer-brand">Claqueta v{APP_VERSION}</span>
        <span className="footer-sep" aria-hidden="true">·</span>
        <span>© 2026 David Cordones</span>
        <span className="footer-sep" aria-hidden="true">·</span>
        <span>
          {t.footerCodeLabel}{' '}
          <a
            href="https://www.gnu.org/licenses/agpl-3.0.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            AGPL v3
          </a>
        </span>
        <span className="footer-sep" aria-hidden="true">·</span>
        <span>
          {t.footerContentLabel}{' '}
          <a
            href="https://creativecommons.org/licenses/by-sa/4.0/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CC BY-SA 4.0
          </a>
        </span>
      </div>
    </footer>
  );
}
