import { describe, expect, it } from 'vitest';
import en from '../locales/en.json';
import ru from '../locales/ru.json';
import kk from '../locales/kk.json';
import projects from '../data/projects.json';
import { keyPaths } from '../test/utils.js';

const locales = { en, ru, kk };
const get = (obj, path) => path.split('.').reduce((o, k) => o?.[k], obj);

describe('locale files (risk R-01)', () => {
  const enKeys = keyPaths(en).sort();

  it.each(['ru', 'kk'])('%s.json has exactly the same keys as en.json', (lng) => {
    expect(keyPaths(locales[lng]).sort()).toEqual(enKeys);
  });

  it.each(Object.keys(locales))('%s.json has no empty strings', (lng) => {
    for (const path of keyPaths(locales[lng])) {
      const value = get(locales[lng], path);
      const values = Array.isArray(value) ? value : [value];
      for (const v of values) expect(String(v).trim(), `${lng}:${path}`).not.toBe('');
    }
  });

  it.each(['ru', 'kk'])('arrays in %s.json have the same length as in en.json', (lng) => {
    for (const path of enKeys) {
      const value = get(en, path);
      if (Array.isArray(value)) expect(get(locales[lng], path), path).toHaveLength(value.length);
    }
  });

  it.each(Object.keys(locales))('%s.json translates every project in projects.json', (lng) => {
    for (const { id } of projects) {
      expect(locales[lng].projects.items[id]?.title, `${lng}: ${id}.title`).toBeTruthy();
      expect(
        locales[lng].projects.items[id]?.description,
        `${lng}: ${id}.description`,
      ).toBeTruthy();
    }
  });
});
