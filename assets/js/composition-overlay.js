/**
 * composition-overlay.js — the rule of thirds stepper.
 *
 * TAKEAWAY FOR THE READER
 * The grid is not a rule the photograph obeys. It is a way of noticing where things
 * already landed. Revealing it *after* the photograph, rather than printing it on top
 * from the start, is the whole argument: you look at the picture first, then watch the
 * structure appear underneath what you were already looking at.
 *
 * WHY THIS IS NOT A THREE.JS SCENE
 * Nothing here is spatial. It is four lines and four circles over a flat photograph,
 * which CSS and SVG do natively, with no renderer, no canvas and nothing to dispose.
 * The project's 3D budget is spent on concepts that are genuinely three-dimensional.
 *
 * HOW STATE WORKS
 * All three states live in CSS, selected by a `data-state` attribute on the figure.
 * This module's only job is to advance that number and keep the button label and the
 * live region in step. Nothing about the appearance is decided here, which is why
 * restyling the overlay never means touching JavaScript.
 */

/**
 * The three states, in order. `label` is what the button says to get to the NEXT
 * state; `said` is what a screen reader announces on arriving at this one.
 *
 * The announcements describe what became visible, not which button was pressed — a
 * reader who cannot see the photograph needs the content, not the mechanism.
 *
 * @type {ReadonlyArray<{label: string, said: string}>}
 */
export const STATES = Object.freeze([
  {
    label: 'show the rule of thirds grid',
    said: 'the photograph on its own',
  },
  {
    label: 'circle the four subjects',
    said: 'a rule of thirds grid is now drawn over the photograph, '
        + 'dividing it into nine equal rectangles',
  },
  {
    label: 'back to the photograph',
    said: 'four circles mark the inner intersections of the grid. Three land on a '
        + 'reaction: the teacher with both arms up, two students hugging, and the '
        + 'girl laughing on the grass. The fourth lands on a shoe',
  },
]);

/**
 * Wire up one overlay.
 *
 * @param {HTMLElement} figure - the `.thirds` element that carries `data-state`.
 * @param {HTMLButtonElement} button - advances the state.
 * @param {HTMLElement} [liveEl] - polite live region for the announcement.
 * @returns {() => void} teardown
 */
export function initCompositionOverlay(figure, button, liveEl) {
  let index = 0;

  /**
   * @param {boolean} announce - whether to write to the live region.
   *   False on mount. Writing to an aria-live region during page load makes the
   *   screen reader read it out unprompted, which is noise before the reader has
   *   touched anything; the region should only speak in response to a press.
   */
  function render(announce) {
    figure.dataset.state = String(index);
    button.textContent = STATES[index].label;
    if (announce && liveEl) liveEl.textContent = STATES[index].said;
  }

  // Wraps rather than stopping at the end, so the reader can run through the
  // comparison as many times as they like without hunting for a reset control.
  function step() {
    index = (index + 1) % STATES.length;
    render(true);
  }

  button.addEventListener('click', step);
  render(false);

  return () => button.removeEventListener('click', step);
}

/* Self-mounting, like nav.js: the page includes this module and gets the behaviour.
   Guarded so the file is harmless on any page without the markup. */
const figure = document.getElementById('thirds');
const button = document.getElementById('thirds-step');
if (figure && button) {
  initCompositionOverlay(figure, button, document.getElementById('thirds-state'));
}
