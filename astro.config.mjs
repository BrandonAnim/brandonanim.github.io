// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import { readFileSync } from 'node:fs';

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const theme = read('./src/data/theme.json');
// Every Google font family with its available weights, italics and category.
const catalogue = read('./src/data/google-fonts.json');

const genericFallback = { 'sans-serif': 'sans-serif', serif: 'serif', monospace: 'monospace', display: 'sans-serif', handwriting: 'cursive' };

/**
 * Turns a font chosen in the CMS into a font Astro downloads at build time and serves from the site.
 * Unknown names fall back to the original font; weights are limited to ones the font has.
 */
function googleFont(chosen, fallbackName, cssVariable, wantedWeights, italics) {
  const name = catalogue[chosen] ? chosen : fallbackName;
  const info = catalogue[name];
  let weights = wantedWeights.filter((w) => info.w.includes(w));
  if (!weights.length) {
    const target = wantedWeights[0];
    weights = [info.w.reduce((a, b) => (Math.abs(b - target) < Math.abs(a - target) ? b : a))];
  }
  return {
    provider: fontProviders.google(),
    name,
    cssVariable,
    weights,
    styles: italics && info.i ? ['normal', 'italic'] : ['normal'],
    fallbacks: [genericFallback[info.c] ?? 'sans-serif'],
  };
}

const headingWeight = parseInt(theme.headingWeight, 10) || 500;

export default defineConfig({
  // Replace with your real domain once it's connected.
  site: 'https://brandonanim.github.io',
  fonts: [
    googleFont(theme.headingFont, 'Oswald', '--font-heading', [headingWeight], false),
    googleFont(theme.bodyFont, 'Source Serif 4', '--font-text', [400, 600, 700], true),
  ],
});
