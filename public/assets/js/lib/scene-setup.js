/**
 * scene-setup.js — shared three.js boilerplate for every interactive scene.
 *
 * PURPOSE
 * The aperture scene and the focal-length scene both need a renderer, a camera, a
 * resize handler, and a render loop. Written twice, those drift apart and each one
 * leaks its own listener. This module owns that boilerplate once so each scene file
 * contains only the part that actually teaches something.
 *
 * SIZING
 * Scenes are sized to their CONTAINER, not window.innerWidth. The 2023 code sized to
 * the window, which is why the old canvas fought the page layout. A scene is a figure
 * inside an article, not a background.
 *
 * THE VISUAL LANGUAGE: FLAT FILLS AND INK EDGES, NO LIGHTS
 * The site is a duotone — one ink colour draws all structure. A conventionally lit
 * three.js scene would be the one element on the page that did not get the memo: a
 * shaded widget embedded in a flat poster. So the scenes use MeshBasicMaterial
 * (unlit) in the page's ink at varying opacity for depth, plus EdgesGeometry
 * outlines. There is deliberately no addStandardLights() — an earlier draft of this
 * file exported one, and implementing it would have been wrong.
 *
 * WHY MATERIALS ARE REGISTERED
 * WebGL materials cannot read CSS custom properties, so every material made here is
 * registered and recoloured when a `themechange` event fires.
 *
 * NOTE: nothing dispatches `themechange` any more. It was raised by theme.js, which
 * drove a pair of live ink/paper colour pickers in the nav; those were removed and
 * theme.js deleted. The listener below is therefore dormant, not broken -- it is
 * kept because materials still read the duotone tokens when they are BUILT, which
 * is the part that matters, and because rewiring working scene code to delete a
 * no-op is not worth the risk. If live recolouring ever returns, this still works.
 *
 * NO IMPORTMAP
 * three is imported by relative path. The module build's only internal import is a
 * relative './three.core.js', so there are no bare specifiers to resolve and an
 * importmap would buy nothing. NOTE: addons under examples/jsm DO import a bare
 * "three", so adding one later (e.g. OrbitControls) would force an importmap. Neither
 * planned scene needs orbiting — the rotatable camera was cut in the design session.
 */

import * as THREE from '../../../vendor/three/three.module.js';

/**
 * Re-exported so scene files import three from here rather than each spelling out
 * the vendored path. One place to change if the pin ever moves.
 */
export { THREE };

/** Fallbacks if a token is missing, e.g. a scene mounted on a bare page. */
const FALLBACKS = {
  '--ink-structure': '#c095ff',
  '--color-bg': '#fcf6eb',
};

/**
 * Read a CSS colour token as a THREE.Color.
 * @param {string} token - e.g. '--ink-structure'
 * @returns {THREE.Color}
 */
export function readToken(token) {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue(token)
    .trim();
  return new THREE.Color(raw || FALLBACKS[token] || '#000000');
}

/**
 * The page's structural ink. Kept as a named helper because it is by far the most
 * common case.
 * @returns {THREE.Color}
 */
export function readInk() {
  return readToken('--ink-structure');
}

/**
 * @typedef {Object} SceneContext
 * @property {THREE.Scene} scene
 * @property {THREE.PerspectiveCamera} camera
 * @property {THREE.WebGLRenderer} renderer
 * @property {(fn: (dt: number) => void) => void} onFrame - register per-frame work
 * @property {(opacity?: number) => THREE.MeshBasicMaterial} flatMaterial
 * @property {(opacity?: number) => THREE.MeshBasicMaterial} paperMaterial
 * @property {(mix?: number, opacity?: number) => THREE.MeshBasicMaterial} washMaterial
 * @property {(opacity?: number) => THREE.LineBasicMaterial} edgeMaterial
 * @property {(geometry: THREE.BufferGeometry, opacity?: number) => THREE.Group} flatObject
 * @property {() => void} dispose - stop the loop, drop listeners, free GPU memory
 */

/**
 * Stand up a renderer/camera/scene sized to a container, with resize handled.
 *
 * @param {HTMLElement} container - the element the canvas is appended into.
 * @param {{fov?: number, near?: number, far?: number}} [options]
 * @returns {SceneContext}
 */
export function createScene(container, options = {}) {
  const { fov = 45, near = 0.1, far = 100 } = options;

  const scene = new THREE.Scene();
  // No scene.background: the canvas stays transparent so .scene-frame's own
  // background shows through, and the canvas sits on the page's paper colour
  // rather than carrying its own.

  const camera = new THREE.PerspectiveCamera(fov, 1, near, far);
  camera.position.set(0, 0, 10);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  // Uncapped DPR on a retina laptop renders 4x the pixels for no visible gain and
  // can stutter during a live demo. Two is already past the point of noticing.
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  // Decorative: every scene is paired with controls and a text readout carrying the
  // same information, so there is nothing here for a screen reader to announce.
  renderer.domElement.setAttribute('aria-hidden', 'true');
  container.appendChild(renderer.domElement);

  /**
   * Materials to recolour when the theme changes, each paired with the CSS token it
   * follows.
   *
   * An earlier version tracked a flat list and set everything to the ink colour.
   * That breaks the moment a scene needs a second colour: the aperture's blades are
   * PAPER-coloured so they occlude the photograph behind them, and recolouring them
   * to ink would make the iris disappear into its own outlines.
   *
   * A source is usually a CSS token name. It can also be a function returning a
   * THREE.Color, for colours CSS expresses in a form THREE cannot parse — see
   * washMaterial below.
   *
   * @type {Array<{material: THREE.Material, source: string | (() => THREE.Color)}>}
   */
  const tracked = [];

  function track(material, source = '--ink-structure') {
    tracked.push({ material, source });
    return material;
  }

  /** @param {string | (() => THREE.Color)} source */
  function resolve(source) {
    return typeof source === 'function' ? source() : readToken(source);
  }

  /** Unlit fill in the page's ink. */
  const flatMaterial = (opacity = 1) =>
    track(new THREE.MeshBasicMaterial({
      color: readToken('--ink-structure'),
      transparent: opacity < 1,
      opacity,
      side: THREE.DoubleSide,   // blades are flat; without this they vanish edge-on
    }));

  /**
   * Unlit fill in the page's PAPER colour — for geometry that has to hide what is
   * behind it rather than tint it. Opaque by default, which is the whole point.
   */
  const paperMaterial = (opacity = 1) =>
    track(new THREE.MeshBasicMaterial({
      color: readToken('--color-bg'),
      transparent: opacity < 1,
      opacity,
      side: THREE.DoubleSide,
    }), '--color-bg');

  /**
   * Paper with a trace of ink mixed in — the CSS `--wash` token, recomputed here.
   *
   * It cannot simply be read: `--wash` is declared as a color-mix(), and
   * getComputedStyle hands back that function call as literal text rather than a
   * resolved colour, which THREE.Color cannot parse. Lerping the two tokens it is
   * built from gives the same result and keeps both tokens as the single source.
   *
   * Used where geometry must occlude what is behind it AND stay distinguishable
   * from it. Pure paper fails that second job over a light photograph.
   *
   * @param {number} [mix] - 0 is paper, 1 is ink.
   * @param {number} [opacity]
   */
  const washMaterial = (mix = 0.1, opacity = 1) => {
    // One resolver instance per material, reused on every theme change so the
    // recolour cache can key on it.
    const source = () => readToken('--color-bg').lerp(readToken('--ink-structure'), mix);
    return track(new THREE.MeshBasicMaterial({
      color: source(),
      transparent: opacity < 1,
      opacity,
      side: THREE.DoubleSide,
    }), source);
  };

  const edgeMaterial = (opacity = 1) =>
    track(new THREE.LineBasicMaterial({
      color: readToken('--ink-structure'),
      transparent: opacity < 1,
      opacity,
    }));

  /**
   * A filled shape with its own outline — the site's standard 3D object.
   * @param {THREE.BufferGeometry} geometry
   * @param {number} [opacity]
   * @returns {THREE.Group}
   */
  function flatObject(geometry, opacity = 0.35) {
    const group = new THREE.Group();
    group.add(new THREE.Mesh(geometry, flatMaterial(opacity)));
    group.add(new THREE.LineSegments(new THREE.EdgesGeometry(geometry), edgeMaterial()));
    return group;
  }

  function onThemeChange() {
    // Cache one Color per source rather than re-reading computed style per material.
    const cache = new Map();
    tracked.forEach(({ material, source }) => {
      if (!cache.has(source)) cache.set(source, resolve(source));
      material.color.set(cache.get(source));
    });
  }
  document.addEventListener('themechange', onThemeChange);

  // Size from the container's measured box. ResizeObserver rather than a window
  // listener, because the container can change size without the window doing so —
  // a flex reflow, a font swap, the page getting a scrollbar.
  function resize() {
    const { width, height } = container.getBoundingClientRect();
    if (width === 0 || height === 0) return;   // laid out but not yet visible
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }

  const observer = new ResizeObserver(resize);
  observer.observe(container);
  resize();

  /** @type {Array<(dt: number) => void>} */
  const frameCallbacks = [];
  const onFrame = (fn) => { frameCallbacks.push(fn); };

  const clock = new THREE.Clock();
  let rafId = 0;

  function tick() {
    rafId = requestAnimationFrame(tick);
    const dt = clock.getDelta();
    frameCallbacks.forEach((fn) => fn(dt));
    renderer.render(scene, camera);
  }
  tick();

  function dispose() {
    cancelAnimationFrame(rafId);
    observer.disconnect();
    document.removeEventListener('themechange', onThemeChange);
    // Geometries and materials are not freed by renderer.dispose(); they hold GPU
    // buffers until explicitly released, so walk the graph.
    scene.traverse((obj) => {
      obj.geometry?.dispose();
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => m?.dispose());
    });
    renderer.dispose();
    renderer.domElement.remove();
  }

  return {
    scene, camera, renderer, onFrame,
    flatMaterial, paperMaterial, washMaterial, edgeMaterial, flatObject,
    dispose,
  };
}
