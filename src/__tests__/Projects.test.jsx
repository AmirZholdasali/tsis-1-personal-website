import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import Projects from '../components/Projects.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import en from '../locales/en.json';
import projects from '../data/projects.json';

describe('Projects (FR-05, US-04)', () => {
  it('renders one card per project in projects.json (AC-07)', () => {
    render(<Projects />);
    expect(screen.getByRole('region', { name: en.projects.heading })).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(projects.length);
  });

  it('shows translated title, description and tech tags for each card', () => {
    render(<Projects />);
    for (const project of projects) {
      const heading = screen.getByRole('heading', {
        level: 3,
        name: en.projects.items[project.id].title,
      });
      const card = heading.closest('article');
      expect(within(card).getByText(en.projects.items[project.id].description)).toBeInTheDocument();
      for (const tech of project.tech) expect(within(card).getByText(tech)).toBeInTheDocument();
    }
  });

  it('opens source links safely in a new tab (AC-08)', () => {
    render(<Projects />);
    const links = screen.getAllByRole('link', { name: new RegExp(en.projects.source) });
    expect(links).toHaveLength(projects.filter((p) => p.links.source).length);
    for (const link of links) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      expect(link).toHaveAccessibleName(expect.stringContaining(en.a11y.opensNewTab));
    }
  });

  it('renders a demo link only when one is provided', () => {
    const project = {
      id: projects[0].id,
      tech: [],
      links: { source: null, demo: 'https://example.com' },
    };
    render(<ProjectCard project={project} />);
    expect(screen.getByRole('link', { name: new RegExp(en.projects.demo) })).toHaveAttribute(
      'href',
      'https://example.com',
    );
    expect(screen.queryByRole('link', { name: new RegExp(en.projects.source) })).toBeNull();
  });

  it('gives every card at least one link (AC-07)', () => {
    render(<Projects />);
    for (const card of screen.getAllByRole('article')) {
      expect(within(card).queryAllByRole('link').length).toBeGreaterThanOrEqual(1);
    }
  });

  it('gives every project link a unique accessible name that includes the project title', () => {
    render(<Projects />);
    const links = screen.getAllByRole('link');
    const names = links.map((link) => link.textContent.replace(/\s+/g, ' ').trim());
    expect(new Set(names).size).toBe(names.length);
    for (const project of projects) {
      const title = en.projects.items[project.id].title;
      expect(names.some((name) => name.includes(title))).toBe(true);
    }
  });
});
