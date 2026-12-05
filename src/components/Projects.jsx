import { useTranslation } from 'react-i18next';
import Section from './Section.jsx';
import Reveal from './Reveal.jsx';
import ProjectCard from './ProjectCard.jsx';
import projects from '../data/projects.json';

export default function Projects() {
  const { t } = useTranslation();

  return (
    <Section
      id="projects"
      title={t('projects.heading')}
      subtitle={t('projects.subtitle')}
      className="border-t border-slate-900"
    >
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <li key={project.id}>
            <Reveal delay={index * 120} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
