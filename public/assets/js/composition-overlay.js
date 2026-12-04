/**
 * composition-overlay.js — the rule-of-thirds walkthrough. (2D, not three.js)
 *
 * TAKEAWAY FOR THE READER
 * "The grid is not where you put things. It is a ruler you hold up to a photograph
 * you already like, to see why your eye moves through it the way it does."
 *
 * WHY THIS IS NOT A 3D SCENE
 * Nothing here is spatial. It is four marks drawn on top of a flat photograph, and
 * a canvas would cost a renderer, destroy text selection, and teach nothing extra.
 * CSS over an <img> is the cheaper and more accessible tool for the same lesson.
 *
 * HOW IT WORKS
 * Four states, each one adding a layer to the one before:
 *
 *   0  the photograph alone
 *   1  + the rule-of-thirds guidelines
 *   2  + a red dot on each subject
 *   3  + lines between the dots, which trace the reading order
 *
 * The module owns ONE number. It writes that number to `data-state` on the figure
 * and lets CSS decide what is visible at each value, so restyling the overlay never
 * means touching JavaScript. The narration lines live in the HTML for the same
 * reason — the copy is Brandon's, and he should be able to edit it without opening
 * a .js file.
 *
 * WHY THE LISTENER IS ON THE FIGURE AND NOT ON `document`
 * Space scrolls the page. A global keydown handler that calls preventDefault would
 * break scrolling for the whole document, which is a much worse bug than the one it
 * fixes. Binding to the figure means the keys only do this while the figure is
 * focused — which also forces the thing to be properly focusable, announced, and to
 * show a focus ring, so it is keyboard-ACCESSIBLE rather than keyboard-only.
 */

/** Keys that drive the sequence, mapped to the direction they move it. */
const KEYS = Object.freeze({
  ' ': 1,
  Spacebar: 1,      // old Edge/IE spelling, costs one line to support
  ArrowRight: 1,
  ArrowLeft: -1,
});

/**
 * Mount the walkthrough on a figure.
 *
 * @param {HTMLElement} figure - the element carrying `data-state`.
 * @returns {() => void} teardown
 */
export function initCompositionOverlay(figure) {
  /** @type {HTMLElement[]} one narration line per state, in order. */
  const lines = Array.from(figure.querySelectorAll('[data-step]'));
  if (!lines.length) return () => {};

  const total = lines.length;
  let state = Number(figure.dataset.state) || 0;

  function render() {
    figure.dataset.state = String(state);
    lines.forEach((line, i) => { line.hidden = i !== state; });
  }

  /**
   * Step the sequence, wrapping at both ends.
   *
   * Wrapping rather than clamping is deliberate: it means every state is reachable
   * from every other state in both directions, and during a live demo you can run
   * the sequence a second time without reloading the page.
   *
   * @param {number} direction - +1 forward, -1 back.
   */
  function step(direction) {
    state = (state + direction + total) % total;
    render();
  }

  function onKeyDown(event) {
    // Let the browser keep its own shortcuts: ctrl/cmd/alt combinations are not ours.
    if (event.metaKey || event.ctrlKey || event.altKey) return;

    const direction = KEYS[event.key];
    if (direction === undefined) return;

    // Only now, once we know the key is one of ours. Calling preventDefault any
    // earlier would swallow Tab and trap focus inside the figure.
    event.preventDefault();
    step(direction);
  }

  // Keyboard is the interaction the caption advertises, but a mouse or a phone has
  // no space bar. A click on the photograph advances a step as well, so the piece is
  // not silently dead for anyone who never reaches for the keyboard.
  function onClick() {
    figure.focus();
    step(1);
  }

  figure.addEventListener('keydown', onKeyDown);
  figure.addEventListener('click', onClick);

  // Hides lines 1..n and leaves line 0 alone. State 0 is already correct in the
  // markup, so nothing is WRITTEN into the live region on mount — populating an
  // aria-live region during page load makes a screen reader announce it unprompted.
  render();

  return () => {
    figure.removeEventListener('keydown', onKeyDown);
    figure.removeEventListener('click', onClick);
  };
}
