import { describe, expect, it } from 'vitest';
import { act, render, screen, within } from '@testing-library/react';
import About from '../components/About.jsx';
import en from '../locales/en.json';
import profile from '../data/profile.json';

describe('About (FR-04)', () => {
  it('renders the section with its heading and bio', () => {
    render(<About />);
    expect(screen.getByRole('region', { name: en.about.heading })).toHaveAttribute('id', 'about');
    expect(screen.getByText(en.about.bio)).toBeInTheDocument();
  });

  it('shows education, previous school and future plans', () => {
    render(<About />);
    expect(
      screen.getByRole('heading', { level: 3, name: en.about.educationTitle }),
    ).toBeInTheDocument();
    expect(screen.getByText(en.about.education)).toBeInTheDocument();
    expect(screen.getByText(en.about.previousEducation)).toBeInTheDocument();
    expect(screen.getByText(en.about.future)).toBeInTheDocument();
  });

  it('lists every achievement', () => {
    render(<About />);
    for (const achievement of en.about.achievements) {
      expect(screen.getByText(achievement)).toBeInTheDocument();
    }
  });

  it('lists skills from profile.json plus translated skills and interests', () => {
    render(<About />);
    const card = screen.getByRole('heading', { name: en.about.skillsTitle }).parentElement;
    const items = within(card)
      .getAllByRole('listitem')
      .map((li) => li.textContent);
    expect(items).toEqual([...profile.skills, ...en.about.skills, ...en.about.interests]);
  });

  it('translates descriptive skills when the language changes', async () => {
    const { default: i18n } = await import('../i18n.js');
    const { default: ru } = await import('../locales/ru.json');
    render(<About />);
    await act(() => i18n.changeLanguage('ru'));
    for (const skill of ru.about.skills) expect(screen.getByText(skill)).toBeInTheDocument();
    for (const skill of en.about.skills) expect(screen.queryByText(skill)).toBeNull();
  });
});
