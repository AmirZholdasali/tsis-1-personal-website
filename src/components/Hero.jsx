import { useTranslation } from 'react-i18next';
import Reveal from './Reveal.jsx';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      tabIndex={-1}
      className="relative overflow-hidden outline-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-sky-500/20 blur-3xl"
      />
      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-center px-4 py-20 sm:px-6">
        <Reveal>
          <p className="text-base font-medium text-sky-400 sm:text-lg">{t('hero.greeting')}</p>
          <h1
            id="hero-heading"
            className="mt-2 text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            {t('hero.name')}
          </h1>
          <p className="mt-4 max-w-2xl text-xl font-semibold text-slate-200 sm:text-2xl">
            {t('hero.title')}
          </p>
          <p className="mt-4 max-w-xl text-base text-slate-400 sm:text-lg">{t('hero.tagline')}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-sky-400 px-6 py-3 font-semibold text-slate-950 transition-colors hover:bg-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              {t('hero.ctaProjects')}
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-slate-700 px-6 py-3 font-semibold text-slate-100 transition-colors hover:border-slate-500 hover:bg-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              {t('hero.ctaContact')}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
