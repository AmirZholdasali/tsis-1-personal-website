import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import Hero from '../components/Hero.jsx';
import en from '../locales/en.json';

describe('Hero (FR-03, US-01)', () => {
  it('shows name as the only h1, title and tagline (AC-01)', () => {
    render(<Hero />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(en.hero.name);
    expect(screen.getByText(en.hero.title)).toBeInTheDocument();
    expect(screen.getByText(en.hero.tagline)).toBeInTheDocument();
  });

  it('has CTAs linking to Projects and Contact (AC-02)', () => {
    render(<Hero />);
    expect(screen.getByRole('link', { name: en.hero.ctaProjects })).toHaveAttribute(
      'href',
      '#projects',
    );
    expect(screen.getByRole('link', { name: en.hero.ctaContact })).toHaveAttribute(
      'href',
      '#contact',
    );
  });

  it('is a labelled landmark region', () => {
    render(<Hero />);
    expect(screen.getByRole('region', { name: en.hero.name })).toHaveAttribute('id', 'top');
  });
});
