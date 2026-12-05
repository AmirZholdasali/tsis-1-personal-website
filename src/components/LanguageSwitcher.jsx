import { useTranslation } from 'react-i18next';
import { LANGUAGES } from '../i18n.js';

export default function LanguageSwitcher({ className = '' }) {
  const { t, i18n } = useTranslation();
  const current = i18n.resolvedLanguage;

  return (
    <div role="group" aria-label={t('a11y.language')} className={`flex gap-1 ${className}`}>
      {LANGUAGES.map(({ code, label, name }) => {
        const active = current === code;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-label={name}
            aria-pressed={active}
            onClick={() => i18n.changeLanguage(code)}
            className={`rounded-md px-2.5 py-1.5 text-xs font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
              active
                ? 'bg-sky-400 text-slate-950'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
