import { Link, useLocation } from 'react-router-dom';

import { useLocale } from '../../app/providers/LocaleContext';
import { siteContent } from '../../i18n/site';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';

const SECTIONS = ['segments', 'about', 'gallery', 'news', 'team', 'contacts'] as const;

export function Header() {
  const { pathname } = useLocation();
  const { locale } = useLocale();
  const nav = siteContent[locale].nav;

  return (
    <header className="app-header">
      <Link to="/" className="app-header__brand">
        Emergency Geo
      </Link>

      {pathname === '/' && (
        <nav className="app-header__nav" aria-label="Sections">
          {SECTIONS.map((id) => (
            <a key={id} href={`#${id}`}>
              {nav[id]}
            </a>
          ))}
        </nav>
      )}

      <LanguageSwitcher />
    </header>
  );
}
