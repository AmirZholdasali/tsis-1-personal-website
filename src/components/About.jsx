import { useTranslation } from 'react-i18next';
import Section from './Section.jsx';
import profile from '../data/profile.json';

function Card({ title, children }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-sky-400">{title}</h3>
      <div className="mt-3 text-slate-300">{children}</div>
    </div>
  );
}

export default function About() {
  const { t } = useTranslation();
  const achievements = t('about.achievements', { returnObjects: true });
  const interests = t('about.interests', { returnObjects: true });
  // Tech names come from profile.json; descriptive skills are translated in the locale files.
  const skills = t('about.skills', { returnObjects: true });
  const asList = (value) => (Array.isArray(value) ? value : []);

  return (
    <Section id="about" title={t('about.heading')} className="border-t border-slate-900">
      <p className="max-w-3xl text-lg leading-relaxed text-slate-300">{t('about.bio')}</p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Card title={t('about.educationTitle')}>
          <p className="font-semibold text-white">{t('about.education')}</p>
          <p className="mt-1 text-slate-400">{t('about.previousEducation')}</p>
        </Card>

        <Card title={t('about.futureTitle')}>
          <p>{t('about.future')}</p>
        </Card>

        <Card title={t('about.achievementsTitle')}>
          <ul className="space-y-2">
            {Array.isArray(achievements) &&
              achievements.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                  />
                  <span>{item}</span>
                </li>
              ))}
          </ul>
        </Card>

        <Card title={t('about.skillsTitle')}>
          <ul className="flex flex-wrap gap-2">
            {[...profile.skills, ...asList(skills), ...asList(interests)].map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-slate-700 bg-slate-800/60 px-3 py-1 text-sm text-slate-200"
              >
                {skill}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </Section>
  );
}
