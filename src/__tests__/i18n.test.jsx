import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import i18n from '../i18n.js';
import App from '../App.jsx';
import ru from '../locales/ru.json';
import kk from '../locales/kk.json';
import en from '../locales/en.json';

describe('language switching (FR-07, FR-08, FR-09)', () => {
  it('switches all text to Russian and updates <html lang>, title and storage', async () => {
    // jsdom does not load index.html, so provide the meta tag the app updates.
    const meta = document.createElement('meta');
    meta.name = 'description';
    document.head.appendChild(meta);

    const user = userEvent.setup();
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(en.hero.name);

    // Two switchers exist (desktop + mobile); use the first one.
    await user.click(screen.getAllByRole('button', { name: 'РУС' })[0]);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(ru.hero.name);
    expect(screen.getByRole('heading', { level: 2, name: ru.about.heading })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('ru');
    expect(document.title).toBe(ru.meta.title);
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
      'content',
      ru.meta.description,
    );
    expect(window.localStorage.getItem('i18nextLng')).toBe('ru');
  });

  it('switches to Kazakh and marks the active button as pressed', async () => {
    const user = userEvent.setup();
    render(<App />);
    const [kkButton] = screen.getAllByRole('button', { name: 'ҚАЗ' });
    expect(kkButton).toHaveAttribute('aria-pressed', 'false');

    await user.click(kkButton);

    expect(document.documentElement.lang).toBe('kk');
    expect(screen.getByRole('link', { name: kk.hero.ctaProjects })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: 'ҚАЗ' })[0]).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getAllByRole('button', { name: 'ENG' })[0]).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  it('falls back to English for an unsupported language (AC-06)', async () => {
    await i18n.changeLanguage('de');
    expect(i18n.resolvedLanguage).toBe('en');
    expect(i18n.t('nav.about')).toBe(en.nav.about);
  });

  it('maps regional codes to the base language (ru-RU -> ru)', async () => {
    await i18n.changeLanguage('ru-RU');
    expect(i18n.resolvedLanguage).toBe('ru');
    expect(document.documentElement.lang).toBe('ru');
  });
});
