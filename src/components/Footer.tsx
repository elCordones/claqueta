import { Language } from '../types/game';
import { TRANSLATIONS } from '../i18n/translations';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  const t = TRANSLATIONS[lang];
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <div className="footer-badge">
          <a
            href="https://creativecommons.org/licenses/by-sa/4.0/"
            target="_blank"
            rel="noopener noreferrer"
            title="Llicència Creative Commons BY-SA 4.0"
          >
            <img
              src="https://mirrors.creativecommons.org/presskit/buttons/88x31/svg/by-sa.svg"
              alt="Llicència CC BY-SA 4.0"
              width={88}
              height={31}
              loading="lazy"
            />
          </a>
        </div>
        <p className="footer-line1">© David Cordones · 2026</p>
        <p className="footer-line2">
          {t.footerLine2Prefix}
          <a
            href="https://creativecommons.org/licenses/by-sa/4.0/"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.footerLine2Mid}
          </a>
          {t.footerLine2Suffix}
        </p>
      </div>
    </footer>
  );
}
