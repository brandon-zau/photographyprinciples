/**
 * theme.js — the live ink/paper colour controls.
 *
 * PURPOSE
 * Two colour inputs in the nav recolour the whole site. On a photography site this
 * is not decoration: it demonstrates that colour is always read in context, which
 * is the Composition module's subject. The controls' markup is rendered by nav.js;
 * this module owns the logic.
 *
 * WHY THIS IS MORE THAN TWO setProperty CALLS
 * The design is a duotone for all CHROME, but body prose stays dark so it can be
 * read at length. That means a dark paper colour would leave the copy invisible,
 * so the prose ink has to follow the background.
 *
 * The obvious rule for that — a luminance threshold, "light paper gets dark ink" —
 * looked right and was wrong. It fails in the middle: a #c095ff paper falls just
 * under the threshold, takes the LIGHT ink, and leaves prose at 2.06:1. Choosing
 * whichever ink actually measures better against the paper lifts the worst case
 * across 4000 random backgrounds from 2.06:1 to 4.00:1.
 *
 * (4.00 is still a shade under the 4.5 target. That is unavoidable with only two
 * inks to pick from — a mid-tone background is simply hostile to both.)
 *
 * Listeners: dispatches a `themechange` event on document. The three.js scenes
 * need it, because WebGL materials cannot read CSS custom properties — without
 * this hook the canvas would keep its original purple while the page recoloured
 * around it.
 */

/** The shipped palette, restored by the reset button. */
export const DEFAULTS = Object.freeze({ ink: '#c095ff', bg: '#fcf6eb' });

/** The two candidate prose inks. Not tokens: they are endpoints, not theme values. */
const INK_DARK = '#16151a';
const INK_LIGHT = '#f4f0ea';

/**
 * WCAG relative luminance of a #rrggbb colour.
 * @param {string} hex
 * @returns {number} 0..1
 */
export function luminance(hex) {
  const channels = [1, 3, 5].map((i) => {
    const c = parseInt(hex.substr(i, 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

/**
 * WCAG contrast ratio between two colours.
 * @param {string} a
 * @param {string} b
 * @returns {number} 1..21
 */
export function contrast(a, b) {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/**
 * Pick whichever prose ink is more readable on the given paper.
 * @param {string} bg
 * @returns {string} hex
 */
export function readableInk(bg) {
  return contrast(INK_DARK, bg) >= contrast(INK_LIGHT, bg) ? INK_DARK : INK_LIGHT;
}

/**
 * Apply a theme to the document and announce it.
 * @param {string} ink - structural/chrome colour.
 * @param {string} bg  - paper colour.
 * @returns {void}
 */
export function applyTheme(ink, bg) {
  const root = document.documentElement;
  root.style.setProperty('--ink-structure', ink);
  root.style.setProperty('--color-bg', bg);
  root.style.setProperty('--color-ink', readableInk(bg));

  // The hook the 3D scenes listen on. Dispatched on document so a scene mounted
  // anywhere on the page can hear it without knowing about this module.
  document.dispatchEvent(new CustomEvent('themechange', { detail: { ink, bg } }));
}

/**
 * Wire the colour inputs rendered by nav.js. No-op if they are absent, so a page
 * without a nav still loads clean.
 *
 * Called BY nav.js immediately after it mounts, rather than self-invoking here.
 * The controls do not exist until the nav renders, and depending on <script> order
 * across five separate pages is a fragile way to express that — one reordered tag
 * and the pickers silently stop working. Making nav.js own the sequence puts the
 * dependency in one place where it is visible.
 * @returns {void}
 */
export function initTheme() {
  const inkInput = document.getElementById('cInk');
  const bgInput = document.getElementById('cBg');
  const reset = document.getElementById('cReset');
  if (!inkInput || !bgInput) return;

  const update = () => applyTheme(inkInput.value, bgInput.value);

  inkInput.addEventListener('input', update);
  bgInput.addEventListener('input', update);

  reset?.addEventListener('click', () => {
    inkInput.value = DEFAULTS.ink;
    bgInput.value = DEFAULTS.bg;
    update();
  });
}
