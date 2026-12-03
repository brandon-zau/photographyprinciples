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
 * The page has live ink/paper colour controls (theme.js), and WebGL materials cannot
 * read CSS custom properties. Without a hook, moving the ink picker would recolour
 * the whole page and leave the canvas sitting in stale purple. Every material made
 * here is registered and recoloured on the `themechange` event.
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

/** Fallback if the ink token is missing, e.g. a scene mounted on a bare page. */
const FALLBACK_INK = '#c095ff';

/**
 * Read the page's current structural ink as a THREE.Color.
 * @returns {THREE.Color}
 */
export function readInk() {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue('--ink-structure')
    .trim();
  return new THREE.Color(raw || FALLBACK_INK);
}

/**
 * @typedef {Object} SceneContext
 * @property {THREE.Scene} scene
 * @property {THREE.PerspectiveCamera} camera
 * @property {THREE.WebGLRenderer} renderer
 * @property {(fn: (dt: number) => void) => void} onFrame - register per-frame work
 * @property {(opacity?: number) => THREE.MeshBasicMaterial} flatMaterial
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
  // background shows through and follows the colour pickers for free.

  const camera = new THREE.PerspectiveCamera(fov, 1, near, far);
  camera.position.set(0, 0, 10);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  // Uncapped DPR on a retina laptop renders 4x the pixels for no visible gain and
  // can stutter during a live demo. Two is already past the point of noticing.
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  /** @type {Array<THREE.Material>} materials to recolour when the theme changes. */
  const materials = [];

  function track(material) {
    materials.push(material);
    return material;
  }

  const flatMaterial = (opacity = 1) =>
    track(new THREE.MeshBasicMaterial({
      color: readInk(),
      transparent: opacity < 1,
      opacity,
      side: THREE.DoubleSide,   // blades are flat; without this they vanish edge-on
    }));

  const edgeMaterial = (opacity = 1) =>
    track(new THREE.LineBasicMaterial({
      color: readInk(),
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
    const ink = readInk();
    materials.forEach((m) => m.color.set(ink));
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

  return { scene, camera, renderer, onFrame, flatMaterial, edgeMaterial, flatObject, dispose };
}
