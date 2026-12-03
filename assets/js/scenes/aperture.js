/**
 * aperture.js — interactive iris diaphragm. (3D scene #1 of 2)
 *
 * TAKEAWAY FOR THE READER
 * "A smaller f-number means a WIDER opening and more light."
 * That inversion is the single most confusing thing for a beginner, and it is the
 * whole reason this scene exists. Text explains it badly; a slider where dragging
 * toward f/1.4 visibly opens the blades explains it instantly.
 *
 * WHY PROCEDURAL GEOMETRY
 * The blades are built in code, not loaded from a model file. No GLTFLoader, no
 * importmap, no external asset that can 404 during a live demo.
 *
 * HOW THE IRIS WORKS
 * Each blade is a disc pinned at a pivot on a ring of radius R, with its centre
 * offset c from that pivot. Rotating the blade by alpha about its pivot swings the
 * disc centre toward or away from the optical axis, and the opening is bounded by
 * the discs' arcs — which is why a real nine-blade iris gives nine-sided bokeh.
 *
 * The useful consequence is that the geometry is solvable rather than guessed. The
 * distance from the axis to a blade centre is the law of cosines:
 *
 *     d(alpha)^2 = R^2 + c^2 + 2*R*c*cos(alpha)
 *
 * and the opening radius is d(alpha) - bladeRadius. Inverting that gives the exact
 * angle for a wanted opening, so the blades can be calibrated against real f-stops
 * instead of hand-tuned until they look about right.
 */

import { createScene, THREE } from '../lib/scene-setup.js';

/** Full f-stops, widest to narrowest. @type {ReadonlyArray<number>} */
export const F_STOPS = [1.4, 2, 2.8, 4, 5.6, 8, 11, 16, 22];

/** Number of blades in the iris. Odd counts give the nicer starburst. */
export const BLADE_COUNT = 9;

/**
 * Scene geometry, in world units. Tuned so the open iris fills the frame without
 * touching the barrel, and the closed iris shuts completely.
 */
const RIG = Object.freeze({
  pivotRadius: 3.0,   // R — where blades are pinned
  bladeOffset: 2.2,   // c — blade centre's distance from its pivot
  bladeRadius: 2.4,   // the blade disc itself
  barrelRadius: 3.2,  // the mask's inner edge: beyond this, nothing shows
  // Deliberately well inside barrelRadius. At 2.6 the wide-open iris swallowed the
  // barrel and the nine plates stopped being visible at all, so f/1.4 read as "no
  // iris" rather than "iris wide open" — the opposite of the lesson.
  maxOpening: 2.2,    // opening radius at f/1.4
  minOpening: 0.06,   // at f/22 — not quite zero, so a sliver stays visible
});

/**
 * Relative light admitted at a given f-stop, normalised so f/1.4 = 1.
 * Light scales with aperture AREA, so it goes as 1/N^2 — each full stop halves it.
 * This drives the readout that makes the consequence visible.
 *
 * Note f/2 comes out at 49%, not a clean 50%. That is not a bug: the real stop is
 * sqrt(2) and photographers write it as 1.4, so the conventional labels carry about
 * 1% of rounding. Using the labels keeps the readout honest about what is printed on
 * a lens barrel.
 * @param {number} fStop
 * @returns {number} 0..1
 */
export function relativeLight(fStop) {
  return (F_STOPS[0] / fStop) ** 2;
}

/**
 * How far open the blades sit, as a fraction, for a given f-stop.
 * Driven off aperture DIAMETER (1/N) rather than the index in F_STOPS, so the
 * movement matches physics: big changes at the wide end, almost none past f/8.
 * @param {number} fStop
 * @returns {number} 0 (shut) .. 1 (wide open)
 */
export function bladeOpening(fStop) {
  const widest = 1 / F_STOPS[0];
  const narrowest = 1 / F_STOPS[F_STOPS.length - 1];
  return (1 / fStop - narrowest) / (widest - narrowest);
}

/**
 * The blade rotation that produces a wanted opening radius.
 * Inverts the law of cosines described in the file header.
 * @param {number} openingRadius - in world units.
 * @returns {number} radians
 */
export function bladeAngleFor(openingRadius) {
  const { pivotRadius: R, bladeOffset: c, bladeRadius } = RIG;
  const d = openingRadius + bladeRadius;
  const cosA = (d * d - R * R - c * c) / (2 * R * c);
  return Math.acos(Math.min(1, Math.max(-1, cosA)));
}

/**
 * The blade angle for an f-stop — the full chain, exported so it can be tested
 * without a browser.
 * @param {number} fStop
 * @returns {number} radians
 */
export function bladeAngleForStop(fStop) {
  const t = bladeOpening(fStop);
  return bladeAngleFor(RIG.minOpening + (RIG.maxOpening - RIG.minOpening) * t);
}

/**
 * Mount the scene.
 *
 * @param {HTMLElement} container - element to render into.
 * @param {HTMLInputElement} slider - range input over F_STOPS indices.
 * @param {{fStopEl?: HTMLElement, lightEl?: HTMLElement, photoEl?: HTMLElement}} [els]
 * @returns {() => void} teardown
 */
export function initApertureScene(container, slider, els = {}) {
  const ctx = createScene(container, { fov: 40 });

  // Face-on, with ~15 degrees of tilt. Straight-on would read as a flat drawing and
  // waste the 3D; a strong angle would turn the opening into an ellipse that changes
  // shape as well as size, muddying the one thing this scene teaches.
  ctx.camera.position.set(0, 2.6, 9.6);
  ctx.camera.lookAt(0, 0, 0);

  /** @type {Array<THREE.Group>} one pivot group per blade. */
  const pivots = [];

  for (let i = 0; i < BLADE_COUNT; i += 1) {
    const pivot = new THREE.Group();
    pivot.rotation.z = (i / BLADE_COUNT) * Math.PI * 2;

    const arm = new THREE.Group();
    arm.position.x = RIG.pivotRadius;
    // Stagger in depth so coplanar blades don't z-fight, and so the tilt reveals
    // them as a stack of overlapping plates. Kept small: under a tilted perspective
    // camera, anything at a different depth also projects to a slightly different
    // centre, so a large stagger would visibly skew the iris.
    arm.position.z = i * 0.012;

    const disc = new THREE.CircleGeometry(RIG.bladeRadius, 64);
    // Opaque, not tinted-transparent: the blades have to HIDE the photograph, so the
    // opening is the only place it shows. See-through blades leave no "hole" at all.
    //
    // Wash rather than flat paper, though. Paper blades over a paper page are defined
    // only by their outlines, and where the photograph behind them is light — a white
    // wall, a bright sky — the edge of the opening disappears entirely. A trace of ink
    // keeps the plates legible against both without making them read as ink objects.
    const blade = new THREE.Mesh(disc, ctx.washMaterial(0.12));
    blade.position.x = RIG.bladeOffset;

    const outline = new THREE.LineSegments(
      new THREE.EdgesGeometry(disc),
      ctx.edgeMaterial(0.9),
    );
    outline.position.x = RIG.bladeOffset;

    arm.add(blade, outline);
    pivot.add(arm);
    ctx.scene.add(pivot);
    pivots.push(arm);
  }

  // The barrel mask: everything outside barrelRadius is paper, so the photograph is
  // visible only through the iris. It has to paint OVER the blades, whose outer
  // halves otherwise sprawl across the whole frame.
  //
  // It is layered with renderOrder + depthTest rather than by sitting at a nearer z,
  // which is how the first version did it and was wrong. Under a tilted perspective
  // camera, a ring at z=0.4 and blades at z=0 project to different centres, so the
  // barrel appeared visibly off-centre from the opening it was meant to frame.
  // Keeping everything in one plane and ordering the draws instead removes the
  // problem rather than minimising it.
  // renderOrder alone is not enough. three.js splits every frame into an OPAQUE pass
  // and a TRANSPARENT pass, and the transparent pass always runs second — renderOrder
  // only sorts WITHIN a pass. The blade outlines use edgeMaterial(0.9), which sets
  // transparent:true, so an opaque mask at renderOrder 10 was still being drawn before
  // them and the outlines sprawled across the whole frame. Marking the mask transparent
  // puts it in the same pass as those outlines, where its renderOrder finally wins.
  // Opacity stays 1, so it still paints solid paper.
  function overlay(object, order) {
    object.renderOrder = order;
    object.material.transparent = true;
    object.material.depthTest = false;
    object.material.depthWrite = false;
    ctx.scene.add(object);
  }

  overlay(new THREE.Mesh(new THREE.RingGeometry(RIG.barrelRadius, 40, 96), ctx.paperMaterial()), 10);
  overlay(new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.RingGeometry(RIG.barrelRadius, RIG.barrelRadius + 0.04, 96)),
    ctx.edgeMaterial(),
  ), 11);

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let targetAngle = bladeAngleForStop(F_STOPS[Number(slider.value)]);
  let currentAngle = targetAngle;

  function applyAngle(a) {
    pivots.forEach((arm) => { arm.rotation.z = a; });
  }
  applyAngle(currentAngle);

  function update() {
    const fStop = F_STOPS[Number(slider.value)];
    targetAngle = bladeAngleForStop(fStop);
    if (reduce) { currentAngle = targetAngle; applyAngle(currentAngle); }

    if (els.fStopEl) els.fStopEl.textContent = `f/${fStop}`;
    if (els.lightEl) {
      const pct = relativeLight(fStop) * 100;
      // Below 1% the figure stops being informative, so switch to a fraction.
      els.lightEl.textContent = pct >= 1
        ? `${pct.toFixed(pct < 10 ? 1 : 0)}% of the light at f/1.4`
        : `1/${Math.round(1 / relativeLight(fStop))} of the light at f/1.4`;
    }
    if (els.photoEl) {
      els.photoEl.style.setProperty('--aperture-blur', `${(bladeOpening(fStop) * 14).toFixed(2)}px`);
    }
  }

  slider.addEventListener('input', update);
  update();

  if (!reduce) {
    ctx.onFrame((dt) => {
      // Frame-rate independent easing: a plain lerp factor would move faster on a
      // 120 Hz display than a 60 Hz one.
      const k = 1 - Math.exp(-dt * 9);
      currentAngle += (targetAngle - currentAngle) * k;
      applyAngle(currentAngle);
    });
  }

  return () => {
    slider.removeEventListener('input', update);
    ctx.dispose();
  };
}
