import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import Contact from '../components/Contact.jsx';
import en from '../locales/en.json';
import profile from '../data/profile.json';

describe('Contact (FR-06, US-05)', () => {
  it('has a mailto link with the email address (AC-09)', () => {
    render(<Contact />);
    const link = screen.getByRole('link', { name: new RegExp(en.contact.email) });
    expect(link).toHaveAttribute('href', `mailto:${profile.email}`);
    expect(link).toHaveTextContent(profile.email);
  });

  it('lists every social profile with an accessible name (AC-10)', () => {
    render(<Contact />);
    for (const { name, url } of profile.socials) {
      const link = screen.getByRole('link', { name: new RegExp(`^${name}`) });
      expect(link).toHaveAttribute('href', url);
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });
});
