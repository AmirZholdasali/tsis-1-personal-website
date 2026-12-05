import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-900">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-slate-400 sm:flex-row sm:px-6">
        <p>
          © {year} {t('hero.name')}. {t('footer.rights')}
        </p>
        <a
          href="#top"
          className="rounded font-medium text-slate-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
        >
          {t('footer.backToTop')} <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
