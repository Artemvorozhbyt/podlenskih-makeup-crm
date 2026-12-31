import React, { useEffect, useState } from 'react';
import { CalendarCheck, Menu, Moon, Sun, X } from 'lucide-react';
import { Language, Theme } from '../types';
import { translations } from '../data/i18n';
import './Navbar.css';

interface NavbarProps {
  lang: Language;
  onChangeLang: (l: Language) => void;
  theme: Theme;
  onToggleTheme: () => void;
  bookingsCount: number;
  onOpenDrawer: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
  bookingsCount,
  onOpenDrawer,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = translations[lang].nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navLinks = [
    { href: '#hero', label: t.home },
    { href: '#about', label: t.about },
    { href: '#services', label: t.services },
    { href: '#gallery', label: t.gallery },
    { href: '#booking', label: t.booking },
    { href: '#reviews', label: t.reviews },
    { href: '#contact', label: t.contact },
  ];

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <>
      <header className={`site-nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="site-nav__inner">
          <a href="#hero" className="site-logo" aria-label={t.logoAria}>
            <img src="/images/logo-ap.png" alt="AP" className="site-logo__img" />
            <span className="site-logo__wordmark">
              <strong>PODLENSKIH</strong>
              <small>MAKEUP ARTIST</small>
            </span>
          </a>

          <nav className="site-links" aria-label={t.primaryAria}>
            {navLinks.map((item) => (
              <a key={item.href} href={item.href} className="site-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="site-controls">
            {bookingsCount > 0 && (
              <button
                type="button"
                className="site-visits-btn"
                onClick={onOpenDrawer}
                title={t.myBookings}
              >
                <CalendarCheck size={14} strokeWidth={1.6} />
                <span className="site-visits-btn__label">{t.myBookings}</span>
                <span className="site-visits-badge">{bookingsCount}</span>
              </button>
            )}

            <div className="site-quick-controls">
              <div className="lang-switch" role="group" aria-label={t.languageAria}>
                {(['ua', 'pl', 'en'] as Language[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    className={`lang-switch__btn ${lang === code ? 'is-active' : ''}`}
                    onClick={() => onChangeLang(code)}
                  >
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="icon-frame-btn"
                onClick={onToggleTheme}
                aria-label={t.toggleThemeAria}
              >
                {theme === 'light' ? (
                  <Moon size={14} strokeWidth={1.6} />
                ) : (
                  <Sun size={14} strokeWidth={1.6} />
                )}
              </button>
            </div>

            <button
              type="button"
              className="menu-toggle-btn"
              onClick={() => setMobileOpen(true)}
              aria-label={t.openMenuAria}
            >
              <Menu size={17} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`} aria-hidden={!mobileOpen}>
        <div className="mobile-drawer__backdrop" onClick={() => setMobileOpen(false)} />
        <aside className="mobile-drawer__panel">
          <div className="mobile-drawer__head">
            <div className="site-logo">
              <img src="/images/logo-ap.png" alt="AP" className="mobile-drawer__logo" />
              <span className="site-logo__wordmark">
                <strong>PODLENSKIH</strong>
                <small>MAKEUP ARTIST</small>
              </span>
            </div>
            <button
              type="button"
              className="icon-frame-btn"
              onClick={() => setMobileOpen(false)}
              aria-label={t.closeMenuAria}
            >
              <X size={17} strokeWidth={1.6} />
            </button>
          </div>

          <div className="mobile-drawer__links">
            {navLinks.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-drawer__link"
                onClick={handleLinkClick}
              >
                <span className="mobile-drawer__num">0{idx + 1}</span>
                <span>{item.label}</span>
              </a>
            ))}

            <button
              type="button"
              className="mobile-drawer__action"
              onClick={() => {
                setMobileOpen(false);
                onOpenDrawer();
              }}
            >
              <CalendarCheck size={15} strokeWidth={1.6} />
              <span>{t.myBookings}</span>
              {bookingsCount > 0 && <span className="site-visits-badge">{bookingsCount}</span>}
            </button>
          </div>

          <div className="mobile-drawer__footer">
            <div className="lang-switch" role="group" aria-label={t.languageAria}>
              {(['ua', 'pl', 'en'] as Language[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  className={`lang-switch__btn ${lang === code ? 'is-active' : ''}`}
                  onClick={() => onChangeLang(code)}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="icon-frame-btn"
              onClick={onToggleTheme}
              aria-label={t.toggleThemeAria}
            >
              {theme === 'light' ? (
                <Moon size={15} strokeWidth={1.6} />
              ) : (
                <Sun size={15} strokeWidth={1.6} />
              )}
            </button>
          </div>
        </aside>
      </div>
    </>
  );
};
