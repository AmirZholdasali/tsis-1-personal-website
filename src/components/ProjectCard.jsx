import { useTranslation } from 'react-i18next';
import ExternalLink from './ExternalLink.jsx';

const linkClass =
  'inline-flex items-center gap-1 text-sm font-semibold text-sky-400 hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 rounded';

export default function ProjectCard({ project }) {
  const { t } = useTranslation();
  const { id, tech, links } = project;
  const title = t(`projects.items.${id}.title`);

  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition-colors hover:border-slate-600">
      <h3 className="text-xl font-bold text-white">{title}</h3>
      <p className="mt-3 flex-1 text-slate-300">{t(`projects.items.${id}.description`)}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {tech.map((item) => (
          <li
            key={item}
            className="rounded-md bg-slate-800 px-2 py-1 font-mono text-xs text-slate-300"
          >
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex gap-5">
        {links.source && (
          <ExternalLink href={links.source} className={linkClass}>
            {t('projects.source')}
            <span className="sr-only">: {title}</span> <span aria-hidden="true">↗</span>
          </ExternalLink>
        )}
        {links.demo && (
          <ExternalLink href={links.demo} className={linkClass}>
            {t('projects.demo')}
            <span className="sr-only">: {title}</span> <span aria-hidden="true">↗</span>
          </ExternalLink>
        )}
      </div>
    </article>
  );
}
