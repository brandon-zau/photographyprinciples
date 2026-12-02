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
 * Scenes are sized to their container element, NOT window.innerWidth. The 2023 code
 * sized to the window, which is why the old canvas fought the page layout. A scene
 * is a figure inside an article, not a background.
 *
 * TICKET 4 (feature/vendor-three) fills this in.
 */

// TODO(Ticket 4): import * as THREE from 'three';
//   Resolved via the importmap in each page's <head>, pointing at vendor/three/.
//   Pinned and vendored on purpose: a CDN-loaded demo dies with the classroom wifi.

/**
 * @typedef {Object} SceneContext
 * @property {object} scene    - THREE.Scene
 * @property {object} camera   - THREE.PerspectiveCamera
 * @property {object} renderer - THREE.WebGLRenderer
 * @property {(fn: (dt: number) => void) => void} onFrame - register per-frame work
 * @property {() => void} dispose - stop the loop, drop listeners, free GPU memory
 */

/**
 * Stand up a renderer/camera/scene sized to a container, with resize handled.
 * @param {HTMLElement} container - the element the canvas is appended into.
 * @param {{fov?: number, near?: number, far?: number, background?: number}} [options]
 * @returns {SceneContext}
 */
export function createScene(container, options = {}) {
  // TODO(Ticket 4): create Scene, PerspectiveCamera, WebGLRenderer({antialias:true}).
  // TODO(Ticket 4): setPixelRatio(Math.min(devicePixelRatio, 2)) — uncapped DPR on a
  //   retina laptop renders 4x the pixels for no visible gain and can stutter.
  // TODO(Ticket 4): append renderer.domElement to container.
  // TODO(Ticket 4): ResizeObserver on container -> update aspect + setSize.
  // TODO(Ticket 4): requestAnimationFrame loop calling registered onFrame callbacks.
  // TODO(Ticket 4): dispose() must cancel the RAF, disconnect the observer, and call
  //   renderer.dispose(). Scenes on hidden sections shouldn't keep burning GPU.
  void container; void options;
  throw new Error('createScene not implemented — see Ticket 4');
}

/**
 * Lighting rig shared by both scenes, so they look like one site.
 * @param {object} scene - THREE.Scene
 * @returns {void}
 */
export function addStandardLights(scene) {
  // TODO(Ticket 4): one directional key light + a low ambient fill.
  //   Keep it simple; these are diagrams, not renders.
  void scene;
}
