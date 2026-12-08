// Website APPEARANCE themes (the look of the site chrome: nav, buttons, forms, cards).
// These are completely separate from the gift OCCASION themes in ./themes.js,
// which are stored with each gift and never read from here.
//
// The actual colours live in src/styles/tokens.css as CSS variables, scoped by
// [data-site-theme="<id>"]. This file only holds ids and labels, so there is a
// single source of truth for colours (the swatch previews read the same CSS).
export const SITE_THEME_KEY = 'giftsite:appearance';
export const DEFAULT_SITE_THEME = 'dreamy-pink';

export const siteThemes = [
  { id: 'dreamy-pink', name: 'Dreamy Pink', tagline: 'Soft and romantic' },
  { id: 'midnight-purple', name: 'Midnight Purple', tagline: 'Deep, dreamy dark' },
  { id: 'lavender-dreams', name: 'Lavender Dreams', tagline: 'Calm lilac glow' },
  { id: 'royal-gold', name: 'Royal Gold', tagline: 'Warm, polished elegance' },
  { id: 'cherry-blossom', name: 'Cherry Blossom', tagline: 'Petal-soft and airy' },
  { id: 'ocean-blue', name: 'Ocean Blue', tagline: 'Fresh and tranquil' },
  { id: 'cute-pastel', name: 'Cute Pastel', tagline: 'Playful candy colours' },
  { id: 'dark-romance', name: 'Dark Romance', tagline: 'Moody rose and gold' },
  // Retained aliases keep previously saved website preferences valid.
  { id: 'elegant-minimal', name: 'Elegant Minimal', tagline: 'Quiet and refined' },
  // { id: 'ocean-breeze', name: 'Ocean Breeze', tagline: 'Fresh and calm' },
  { id: 'peach-blossom', name: 'Peach Blossom', tagline: 'Warm and gentle' },
];

export const isSiteTheme = (id) => siteThemes.some((t) => t.id === id);

export function readStoredSiteTheme() {
  try {
    const saved = localStorage.getItem(SITE_THEME_KEY);
    return isSiteTheme(saved) ? saved : DEFAULT_SITE_THEME;
  } catch {
    return DEFAULT_SITE_THEME; // storage blocked (private mode etc.)
  }
}

export function storeSiteTheme(id) {
  try {
    localStorage.setItem(SITE_THEME_KEY, id);
  } catch {
    /* ignore: the theme still applies for this session */
  }
}

// Sets the attribute that the CSS variable blocks key off, and keeps the
// mobile browser UI colour in sync with the page background.
export function applySiteTheme(id) {
  const root = document.documentElement;
  root.setAttribute('data-site-theme', id);
  const bg = getComputedStyle(root).getPropertyValue('--site-bg').trim();
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta && bg) meta.setAttribute('content', bg);
}
