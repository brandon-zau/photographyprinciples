/**
 * focal-length.js — focal length, perspective, and depth of field. (3D scene #2 of 2)
 *
 * TAKEAWAY FOR THE READER
 * "Focal length changes the RELATIONSHIP between near and far, not just how big
 * things look."
 *
 * THE CENTRAL TRICK
 * The focal-length slider changes camera.fov AND dollies the camera so the subject
 * stays the same size on screen. Without the dolly, widening the lens just looks
 * like zooming out and teaches nothing. With it, the subject holds still while the
 * background stretches away or compresses forward — which IS the lesson. If only
 * one thing in this file is gotten right, it is this pairing.
 *
 * DEPTH OF FIELD: THE HONEST CHEAP VERSION
 * No optical blur. Real bokeh needs EffectComposer + BokehPass, which is open-ended
 * work for marginal teaching gain (see DECISIONS.md). Instead the in-focus region is
 * shown LITERALLY: a translucent plane marks the focus distance and a shaded band
 * shows the depth that is acceptably sharp, narrowing as the aperture widens.
 * This is a diagram, and it is honest about being one.
 *
 * TICKET 6 (feature/focal-length-scene) fills this in.
 */

// TODO(Ticket 6): import { createScene, addStandardLights } from '../lib/scene-setup.js';

/** Focal lengths in mm (35mm-equivalent), wide to telephoto. */
export const FOCAL_LENGTHS = [16, 24, 35, 50, 85, 135, 200];

/** Sensor-based constant for the DoF math. 0.03mm is the standard 35mm value. */
export const CIRCLE_OF_CONFUSION_MM = 0.03;

/**
 * Convert a focal length to the vertical FOV three.js wants.
 * @param {number} focalLengthMm - 35mm-equivalent focal length.
 * @param {number} [sensorHeightMm=24] - 24mm is full-frame sensor height.
 * @returns {number} vertical field of view in DEGREES (three.js uses degrees).
 */
export function focalLengthToFov(focalLengthMm, sensorHeightMm = 24) {
  // TODO(Ticket 6): 2 * atan(sensorHeight / (2 * focalLength)), converted to degrees.
  void focalLengthMm; void sensorHeightMm;
  return 50;
}

/**
 * Camera distance that holds a subject at constant on-screen size as FOV changes.
 * This is what makes perspective compression legible instead of looking like a zoom.
 * @param {number} fovDegrees
 * @param {number} subjectHeight - in world units.
 * @returns {number} distance in world units.
 */
export function dollyDistanceForConstantSubjectSize(fovDegrees, subjectHeight) {
  // TODO(Ticket 6): (subjectHeight / 2) / tan(fov / 2).
  void fovDegrees; void subjectHeight;
  return 10;
}

/**
 * Near and far limits of acceptable sharpness.
 * @param {number} focalLengthMm
 * @param {number} fStop
 * @param {number} focusDistanceMm
 * @returns {{near: number, far: number}} in the same units as focusDistanceMm.
 */
export function depthOfFieldLimits(focalLengthMm, fStop, focusDistanceMm) {
  // TODO(Ticket 6): standard DoF formulae via the hyperfocal distance:
  //   H = f^2 / (N * c) + f
  //   near = s*(H - f) / (H + s - 2f);  far = s*(H - f) / (H - s)
  // TODO(Ticket 6): far goes negative/infinite past the hyperfocal distance —
  //   clamp it and label that case "everything beyond is sharp" rather than
  //   rendering a nonsense band. Worth getting right; it is a real photographic idea.
  void focalLengthMm; void fStop; void focusDistanceMm;
  return { near: 0, far: 0 };
}

/**
 * Mount the scene.
 * @param {HTMLElement} container
 * @param {{focal: HTMLInputElement, aperture: HTMLInputElement, focus: HTMLInputElement}} controls
 * @returns {() => void} teardown
 */
export function initFocalLengthScene(container, controls) {
  // TODO(Ticket 6): ground plane + 3-4 boxes receding into depth, evenly spaced,
  //   so compression is readable against a regular rhythm.
  // TODO(Ticket 6): on focal change -> set fov AND dolly. Both. Always.
  // TODO(Ticket 6): translucent quad at focus distance; shaded band across the DoF.
  void container; void controls;
  return () => {};
}
