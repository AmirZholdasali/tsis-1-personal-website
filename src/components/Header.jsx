import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher.jsx';

const NAV_ITEMS = ['about', 'projects', 'contact'];

// Move keyboard/screen-reader focus to the target section (FR-02). The browser still
// performs the normal fragment navigation (smooth scroll + URL hash) afterwards.
function focusSection(id) {
  document.getElementById(id)?.focus({ preventScroll: true });
}

export default function Header() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);

  // Close the mobile menu with Escape and return focus to the toggle (AC-12)
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const linkClass =
    'rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400';

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          className="text-lg font-bold tracking-tight text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
        >
          Amir<span className="text-sky-400">.</span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label={t('a11y.mainNav')} className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((id) => (
              <li key={id}>
                <a href={`#${id}`} onClick={() => focusSection(id)} className={linkClass}>
                  {t(`nav.${id}`)}
                </a>
              </li>
            ))}
          </ul>
          <LanguageSwitcher />
        </nav>

        {/* Mobile: language switcher stays visible, links go behind the hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher />
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t('a11y.closeMenu') : t('a11y.openMenu')}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-slate-200 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label={t('a11y.mainNav')}
        hidden={!open}
        className="border-t border-slate-800 bg-slate-950 md:hidden"
      >
        <ul className="flex flex-col px-4 py-2">
          {NAV_ITEMS.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => {
                  setOpen(false);
                  focusSection(id);
                }}
                className={`${linkClass} block py-3 text-base`}
              >
                {t(`nav.${id}`)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
