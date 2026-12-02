/**
 * darkroom.js — the scroll-driven "enter the darkroom" effect.
 *
 * PURPOSE
 * As the reader scrolls, the page fades from purple to black and a lightbulb
 * appears that can be clicked on and off. The page itself becomes a darkroom.
 * This is the strongest rhetorical device on the site: the medium enacts the
 * subject instead of just describing it.
 *
 * WHAT THIS REPLACES
 * script.js and scriptC.js are byte-identical except for one threshold constant
 * (900 vs 2000). Both are currently broken in the same two ways:
 *   1. They end by calling .addEventListener on a `.navbar-toggle` that exists in
 *      no page in the repo  -> TypeError, every page, every load.
 *   2. They query `.audio-text` unguarded, which is null on light-and-exposure.html
 *      -> a second TypeError that fires even earlier on that page.
 * The audio hook is being dropped entirely (see DECISIONS.md), and the threshold
 * becomes a parameter so one file serves both pages.
 *
 * TICKET 7 (feature/darkroom-fix) fills this in, then deletes script.js + scriptC.js.
 */

/**
 * Tunables. Thresholds differ per page because the pages differ in length —
 * that difference was the only reason two copies of this file ever existed.
 */
export const DEFAULTS = Object.freeze({
  threshold: 900,          // px of scroll over which the fade completes
  startColor: '#c095ff',   // the site's purple
  endColor: '#000000',     // full darkroom
  easingPower: 2,          // >1 keeps it light longer, then drops off fast
});

/**
 * Blend two hex colors.
 * @param {string} startColor - hex, e.g. '#c095ff'
 * @param {string} endColor   - hex, e.g. '#000000'
 * @param {number} progress   - 0..1
 * @returns {string} hex color
 */
export function interpolateColor(startColor, endColor, progress) {
  // TODO(Ticket 7): port the hex->rgb->lerp->hex helpers from script.js.
  //   They are correct as written; they just live in a file that throws.
  void startColor; void endColor; void progress;
  return startColor;
}

/**
 * Wire up the scroll listener.
 * @param {{threshold?: number, startColor?: string, endColor?: string}} [options]
 * @returns {() => void} teardown function that removes the listener.
 */
export function initDarkroom(options = {}) {
  // TODO(Ticket 7): merge options over DEFAULTS.
  // TODO(Ticket 7): bail quietly if .Room is absent so unconverted pages stay clean.
  // TODO(Ticket 7): on scroll, compute progress, set body background, toggle
  //   .entered on .Room, show/hide #lightbulb.
  // TODO(Ticket 7): throttle with requestAnimationFrame — the current version runs
  //   a full color conversion on every scroll event, which is wasteful.
  // TODO(Ticket 7): respect prefers-reduced-motion.
  void options;
  return () => {};
}

/**
 * The lightbulb the reader can switch on and off.
 * NOTE: #lightbulb is referenced by script.js and styled in style1.css, but the
 * element exists in NO html file. It has never once rendered. Ticket 7 adds it.
 * @returns {void}
 */
export function initLightbulb() {
  // TODO(Ticket 7): add the #lightbulb element to the page markup first.
  // TODO(Ticket 7): click toggles an .on class that lifts page brightness.
}
