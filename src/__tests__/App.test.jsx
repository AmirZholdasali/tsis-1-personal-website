import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App.jsx';
import en from '../locales/en.json';

describe('App layout and accessibility (NFR-03, US-07)', () => {
  it('renders the landmarks: banner, main, contentinfo', () => {
    render(<App />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main');
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('has a skip link as the first focusable element (AC-13)', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.tab();
    const skip = screen.getByRole('link', { name: en.a11y.skipToContent });
    expect(skip).toHaveFocus();
    expect(skip).toHaveAttribute('href', '#main');
    // the skip target must be focusable programmatically
    expect(screen.getByRole('main')).toHaveAttribute('tabindex', '-1');
  });

  it('uses a single h1 and an h2 for each content section', () => {
    render(<App />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    const h2s = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
    expect(h2s).toEqual([en.about.heading, en.projects.heading, en.contact.heading]);
  });

  it('every image-like decoration is hidden from assistive tech', () => {
    const { container } = render(<App />);
    for (const svg of container.querySelectorAll('svg')) {
      expect(svg).toHaveAttribute('aria-hidden', 'true');
    }
  });

  it('shows the current year and a back-to-top link in the footer (FR-12)', () => {
    render(<App />);
    const footer = screen.getByRole('contentinfo');
    expect(footer).toHaveTextContent(String(new Date().getFullYear()));
    expect(screen.getByRole('link', { name: new RegExp(en.footer.backToTop) })).toHaveAttribute(
      'href',
      '#top',
    );
  });

  it('moves focus to the target section when a desktop nav link is activated (FR-02)', async () => {
    const user = userEvent.setup();
    render(<App />);
    const [desktopNav] = screen.getAllByRole('navigation', { name: en.a11y.mainNav });
    await user.click(within(desktopNav).getByRole('link', { name: en.nav.projects }));
    expect(screen.getByRole('region', { name: en.projects.heading })).toHaveFocus();
  });

  it('moves focus to the target section from the mobile menu, which then closes (FR-02)', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: en.a11y.openMenu }));
    const menu = document.getElementById('mobile-menu');
    await user.click(within(menu).getByRole('link', { name: en.nav.contact }));
    expect(menu).not.toBeVisible();
    expect(screen.getByRole('region', { name: en.contact.heading })).toHaveFocus();
  });

  it('makes every section a programmatic focus target', () => {
    render(<App />);
    for (const id of ['top', 'about', 'projects', 'contact']) {
      expect(document.getElementById(id)).toHaveAttribute('tabindex', '-1');
    }
  });
});
