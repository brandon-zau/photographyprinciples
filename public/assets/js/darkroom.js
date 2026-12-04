/**
 * darkroom.js — the scroll-driven "enter the darkroom" effect.
 *
 * PURPOSE
 * As the reader scrolls, a bounded section deepens from safelight red to near
 * black. The page itself becomes a darkroom. This is the strongest rhetorical
 * device on the site: the medium enacts the subject instead of describing it.
 *
 * WHAT THIS REPLACES
 * script.js and scriptC.js, deleted in Ticket 3. They were byte-identical except
 * for one threshold constant (900 vs 2000), and both were broken in the same two
 * ways: they ended by calling .addEventListener on a `.navbar-toggle` present in
 * no page in the repo, and they queried `.audio-text` unguarded, which is null on
 * light-and-exposure.html. Two TypeErrors on every load. The audio hook is dropped
 * entirely (see DECISIONS.md).
 *
 * THE SHAPE CHANGED IN TICKET 2b — DO NOT IMPLEMENT THE DEFAULTS BELOW AS WRITTEN.
 * The design session replaced the whole-page purple->black fade with a bounded
 * section, because fading the page light-to-dark forces the text dark-to-light and
 * at the midpoint both are mid-gray and the text vanishes. The working version is
 * in design/preview.html: set `--darkroom-t` (0.12..1) on the `.darkroom` element
 * from its scroll position and let CSS color-mix do the rest. No body background
 * writes, no colour interpolation in JS.
 *
 * TICKET 7 (feature/darkroom-fix) fills this in.
 */

/**
 * Tunables.
 *
 * No start/end colours here any more. The fade is expressed entirely in CSS —
 * `.darkroom` mixes --color-dark into --color-safelight by --darkroom-t — so JS
 * only has to report scroll progress. That also means the pickers recolour the
 * darkroom for free, which a JS colour lerp would have broken.
 */
export const DEFAULTS = Object.freeze({
  // 0.12, not 0: near-white on pure safelight is 4.51:1, right on the AA line.
  // A touch of darkness mixed in buys 5.43:1 without visibly dulling the neon.
  minDarkness: 0.12,
  maxDarkness: 1,
});

/**
 * Scroll progress of an element through the viewport, as 0..1.
 * @param {DOMRect} rect - the section's bounding rect.
 * @param {number} viewportHeight
 * @returns {number} 0 when the section is just entering, 1 when it has left.
 */
export function scrollProgress(rect, viewportHeight) {
  // TODO(Ticket 7): (viewportHeight - rect.top) / (viewportHeight + rect.height),
  //   clamped to DEFAULTS.minDarkness..maxDarkness. See design/preview.html.
  void rect; void viewportHeight;
  return DEFAULTS.minDarkness;
}

/**
 * Wire up the scroll listener.
 * @param {{minDarkness?: number, maxDarkness?: number}} [options]
 * @returns {() => void} teardown function that removes the listener.
 */
export function initDarkroom(options = {}) {
  // TODO(Ticket 7): bail quietly if .darkroom is absent so pages without one stay clean.
  // TODO(Ticket 7): on scroll, set --darkroom-t on the section. Nothing else —
  //   no body background writes, no class toggling for the colour itself.
  // TODO(Ticket 7): also toggle .site-nav--over-dark when the section reaches the
  //   nav, or the sticky bar floats over the darkroom in paper colour.
  // TODO(Ticket 7): throttle with requestAnimationFrame; scroll fires many times
  //   per frame and all but the last result is discarded.
  // TODO(Ticket 7): skip entirely under prefers-reduced-motion — CSS already pins
  //   --darkroom-t to 1 there, so JS must not fight it.
  void options;
  return () => {};
}

/**
 * The lightbulb the reader can switch on and off.
 * NOTE: the 2023 site referenced #lightbulb in JS and styled it in CSS, but the
 * element existed in NO html file. It has never once rendered. Both of those files
 * are now deleted, so Ticket 7 builds it from scratch — as SVG with a pull string,
 * per the design session, not as a 3D object.
 * @returns {void}
 */
export function initLightbulb() {
  // TODO(Ticket 7): add the #lightbulb element to the page markup first.
  // TODO(Ticket 7): click toggles an .on class that lifts page brightness.
}
