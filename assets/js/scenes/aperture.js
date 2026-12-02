/**
 * aperture.js — interactive iris diaphragm. (3D scene #1 of 2)
 *
 * TAKEAWAY FOR THE READER
 * "A smaller f-number means a WIDER opening and more light."
 * That inversion is the single most confusing thing for a beginner, and it is the
 * whole reason this scene exists. Text explains the inversion badly; a slider where
 * dragging toward f/1.4 visibly opens the blades explains it instantly.
 *
 * WHY PROCEDURAL GEOMETRY
 * The blades are built in code from THREE.Shape, not loaded from a model file.
 * No GLTFLoader, no external asset, nothing to 404 during a live demo.
 *
 * TICKET 5 (feature/aperture-scene) fills this in.
 */

// TODO(Ticket 5): import { createScene, addStandardLights } from '../lib/scene-setup.js';

/** Full f-stops, widest to narrowest. @type {ReadonlyArray<number>} */
export const F_STOPS = [1.4, 2, 2.8, 4, 5.6, 8, 11, 16, 22];

/** Number of blades in the iris. Odd counts give the nicer starburst. */
export const BLADE_COUNT = 9;

/**
 * Relative light admitted at a given f-stop, normalised so f/1.4 = 1.
 * Light scales with aperture AREA, so it goes as 1/N^2 — each full stop halves it.
 * This drives the brightness readout that makes the consequence visible.
 * @param {number} fStop
 * @returns {number} 0..1
 */
export function relativeLight(fStop) {
  // TODO(Ticket 5): return (F_STOPS[0] / fStop) ** 2;
  // TODO(Ticket 5): sanity-check f/1.4 -> 1.0 and f/2.8 -> 0.25 (two stops down).
  void fStop;
  return 1;
}

/**
 * How far open the blades sit, as a fraction, for a given f-stop.
 * @param {number} fStop
 * @returns {number} 0 (shut) .. 1 (wide open)
 */
export function bladeOpening(fStop) {
  // TODO(Ticket 5): map fStop onto 0..1. Drive this off aperture DIAMETER (1/N)
  //   rather than the index in F_STOPS, so the animation matches physics.
  void fStop;
  return 1;
}

/**
 * Mount the scene.
 * @param {HTMLElement} container - element to render into.
 * @param {HTMLInputElement} slider - range input over F_STOPS indices.
 * @returns {() => void} teardown
 */
export function initApertureScene(container, slider) {
  // TODO(Ticket 5): build BLADE_COUNT blades, each an extruded THREE.Shape,
  //   evenly rotated about the optical axis and parented to a pivot group.
  // TODO(Ticket 5): on slider input, rotate+translate each blade toward
  //   bladeOpening(fStop); animate rather than snapping.
  // TODO(Ticket 5): update the f-number label AND the brightness readout together —
  //   the pairing is the lesson.
  void container; void slider;
  return () => {};
}
