import theme from '../data/theme.json';
import catalogue from '../data/google-fonts.json';

const defaults = {
  background: '#0d0d0c',
  panel: '#171715',
  text: '#f1ede6',
  mutedText: '#8f8a80',
  lines: '#2a2926',
  accent: '#ff6b3d',
};

// Accepts #rgb, #rrggbb or #rrggbbaa (the # is optional). Anything else keeps the original colour.
function hex(value: unknown, fallback: string): string {
  if (typeof value !== 'string') return fallback;
  const v = value.trim().replace(/^#?/, '#');
  return /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(v) ? v : fallback;
}

const t = theme as Record<string, unknown>;
export const colours = Object.fromEntries(
  Object.entries(defaults).map(([k, d]) => [k, hex(t[k], d)])
) as typeof defaults;

const fonts = catalogue as Record<string, { w: number[] }>;
const headingName = typeof t.headingFont === 'string' && fonts[t.headingFont] ? t.headingFont : 'Oswald';
const wanted = parseInt(String(t.headingWeight), 10) || 500;
const available = fonts[headingName].w;
// The heading weight actually loaded (the nearest one the font has).
export const headingWeight = available.includes(wanted)
  ? wanted
  : available.reduce((a, b) => (Math.abs(b - wanted) < Math.abs(a - wanted) ? b : a));

export const themeCss = `html:root{--bg:${colours.background};--surface:${colours.panel};--ink:${colours.text};--muted:${colours.mutedText};--line:${colours.lines};--accent:${colours.accent};--heading-weight:${headingWeight}}`;
