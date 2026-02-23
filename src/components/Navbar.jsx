import { useState } from 'react';
import { getMessages } from '../i18n/getMessages';

export default function Navbar({ theme, onToggleTheme, language, onToggleLanguage }) {
  const isDarkTheme = theme === 'dark';
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isFr = language === 'fr';
  const t = getMessages(language).navbar;

  return (
    <header className="fixed left-0 right-0 top-0 z-50 w-full px-4 pt-4 sm:px-6 lg:px-10 xl:px-14">
      <nav className="panel-surface flex items-center justify-between gap-3 rounded-full px-4 py-3 sm:px-5 md:px-7">
        <div className="min-w-0 flex items-center gap-2 sm:gap-3">
          <div className="logo-mark flex h-10 w-10 items-center justify-center rounded-full">
            <span className="title-font text-lg font-bold">ND</span>
          </div>
          <div className="min-w-0 leading-tight">
            <p className="title-font truncate text-sm font-bold tracking-wide text-[var(--text-primary)] sm:text-base md:text-lg">
              Nafissa Dabakh service
            </p>
            <p className="hidden text-[10px] uppercase tracking-[0.24em] text-[var(--text-muted)] sm:block">{t.officialLogo}</p>
          </div>
        </div>

        <div className="hidden items-center gap-2 md:flex md:gap-3">
          <a href="#catalogue" className="hidden text-sm text-[var(--text-muted)] md:block">
            {t.menu}
          </a>

          <button
            type="button"
            onClick={onToggleLanguage}
            className="chip rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em]"
            aria-label={t.toggleLanguageLabel}
          >
            {isFr ? 'EN' : 'FR'}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="chip rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em]"
            aria-label={t.toggleThemeLabel}
          >
            {isDarkTheme ? t.lightMode : t.darkMode}
          </button>

          <a href="#contact" className="btn-primary cta-pop rounded-full px-5 py-2 text-sm font-semibold">
            {t.reserve}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((current) => !current)}
          className="chip flex h-10 w-10 items-center justify-center rounded-full md:hidden"
          aria-label={t.openMenu}
        >
          <span className="text-lg leading-none">{isMobileMenuOpen ? '×' : '☰'}</span>
        </button>
      </nav>

      {isMobileMenuOpen ? (
        <div className="panel-surface mt-3 rounded-2xl p-3 md:hidden">
          <div className="grid gap-2">
            <a href="#catalogue" onClick={() => setIsMobileMenuOpen(false)} className="chip rounded-xl px-4 py-2 text-sm">
              {t.menu}
            </a>
            <button
              type="button"
              onClick={onToggleLanguage}
              className="chip rounded-xl px-4 py-2 text-left text-sm"
              aria-label={t.toggleLanguageLabel}
            >
              {isFr ? t.switchToEnglish : t.switchToFrench}
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              className="chip rounded-xl px-4 py-2 text-left text-sm"
              aria-label={t.toggleThemeLabel}
            >
              {isDarkTheme ? t.switchToLight : t.switchToDark}
            </button>
            <a
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="btn-primary cta-pop rounded-xl px-4 py-2 text-sm font-semibold"
            >
              {t.reserve}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
