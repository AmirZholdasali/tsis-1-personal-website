import { describe, expect, it } from 'vitest';

// Tailwind CSS v4 palette values (node_modules/tailwindcss/theme.css), as OKLCH.
const palette = {
  white: [1, 0, 0],
  'slate-100': [0.968, 0.007, 247.896],
  'slate-200': [0.929, 0.013, 255.508],
  'slate-300': [0.869, 0.022, 252.894],
  'slate-400': [0.704, 0.04, 256.788],
  'slate-800': [0.279, 0.041, 260.031],
  'slate-900': [0.208, 0.042, 265.755],
  'slate-950': [0.129, 0.042, 264.695],
  'sky-300': [0.828, 0.111, 230.318],
  'sky-400': [0.746, 0.16, 232.661],
};

// OKLCH -> linear sRGB (clamped), then WCAG relative luminance.
function luminance([L, C, h]) {
  const a = C * Math.cos((h * Math.PI) / 180);
  const b = C * Math.sin((h * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const r = clamp(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s);
  const g = clamp(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s);
  const bl = clamp(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s);
  return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
}

const ratio = (fg, bg) => {
  const [a, b] = [luminance(palette[fg]), luminance(palette[bg])].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
};

// [foreground, background, where it is used]. Cards are bg-slate-900/60 over slate-950;
// testing against solid slate-900 is the stricter (lighter) case.
const pairs = [
  ['white', 'slate-950', 'headings'],
  ['slate-300', 'slate-950', 'body text, nav links'],
  ['slate-400', 'slate-950', 'subtitles, tagline, footer'],
  ['slate-300', 'slate-900', 'card text'],
  ['slate-400', 'slate-900', 'previous education'],
  ['sky-400', 'slate-950', 'greeting, accents'],
  ['sky-400', 'slate-900', 'card titles and links'],
  ['slate-950', 'sky-400', 'primary buttons, active language'],
  ['slate-950', 'sky-300', 'primary buttons on hover'],
  ['slate-200', 'slate-800', 'skill chips'],
  ['slate-300', 'slate-800', 'tech tags'],
];

describe('colour contrast (WCAG 2.1 AA, NFR-03)', () => {
  it.each(pairs)('%s on %s (%s) is at least 4.5:1', (fg, bg) => {
    expect(ratio(fg, bg)).toBeGreaterThanOrEqual(4.5);
  });
});
