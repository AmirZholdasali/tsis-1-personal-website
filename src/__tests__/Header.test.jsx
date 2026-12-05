import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Header from '../components/Header.jsx';
import en from '../locales/en.json';

describe('Header (FR-01, FR-10, US-06)', () => {
  it('renders nav links pointing to each section', () => {
    render(<Header />);
    const [desktopNav] = screen.getAllByRole('navigation', { name: en.a11y.mainNav });
    const links = within(desktopNav).getAllByRole('link');
    expect(links.map((a) => a.getAttribute('href'))).toEqual(['#about', '#projects', '#contact']);
    expect(links.map((a) => a.textContent)).toEqual([
      en.nav.about,
      en.nav.projects,
      en.nav.contact,
    ]);
  });

  it('renders a language switcher group with three languages', () => {
    render(<Header />);
    const [group] = screen.getAllByRole('group', { name: en.a11y.language });
    expect(within(group).getAllByRole('button')).toHaveLength(3);
  });

  it('starts with the mobile menu collapsed (AC-11)', () => {
    render(<Header />);
    const toggle = screen.getByRole('button', { name: en.a11y.openMenu });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(toggle).toHaveAttribute('aria-controls', 'mobile-menu');
    expect(document.getElementById('mobile-menu')).not.toBeVisible();
  });

  it('opens the menu, and closes it when a link is clicked (AC-12)', async () => {
    const user = userEvent.setup();
    render(<Header />);
    await user.click(screen.getByRole('button', { name: en.a11y.openMenu }));

    const toggle = screen.getByRole('button', { name: en.a11y.closeMenu });
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    const menu = document.getElementById('mobile-menu');
    expect(menu).toBeVisible();

    await user.click(within(menu).getByRole('link', { name: en.nav.projects }));
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(menu).not.toBeVisible();
  });

  it('closes the menu on Escape and returns focus to the toggle (AC-12)', async () => {
    const user = userEvent.setup();
    render(<Header />);
    await user.click(screen.getByRole('button', { name: en.a11y.openMenu }));
    await user.keyboard('{Escape}');

    const toggle = screen.getByRole('button', { name: en.a11y.openMenu });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(toggle).toHaveFocus();
  });
});
