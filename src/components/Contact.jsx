import { useTranslation } from 'react-i18next';
import Section from './Section.jsx';
import ExternalLink from './ExternalLink.jsx';
import profile from '../data/profile.json';

export default function Contact() {
  const { t } = useTranslation();

  return (
    <Section id="contact" title={t('contact.heading')} className="border-t border-slate-900">
      <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-8 sm:p-12">
        <p className="max-w-xl text-lg text-slate-300">{t('contact.text')}</p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-block max-w-full break-words rounded-lg bg-sky-400 px-6 py-3 font-semibold text-slate-950 transition-colors hover:bg-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
        >
          {t('contact.email')}: {profile.email}
        </a>
        <ul className="mt-8 flex flex-wrap gap-3">
          {profile.socials.map(({ name, url }) => (
            <li key={name}>
              <ExternalLink
                href={url}
                className="inline-block rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
              >
                {name}
              </ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
