/**
 * nav.js — the single source of truth for site navigation.
 *
 * PURPOSE
 * Every page used to carry its own hand-copied <div class="menu">, pasted inside
 * <head> (invalid, and only rendered because browsers error-recover). Five copies
 * meant five chances to drift, and the labels had already drifted. This module
 * renders one nav into a placeholder element so there is exactly one copy to edit.
 *
 * WHY A TEMPLATE LITERAL AND NOT fetch('nav.html')
 * The site must survive a classroom with no wifi, which means running it from a
 * local server (and, ideally, degrading gracefully). fetch() of a local partial is
 * blocked by CORS under file://. Inlining the markup as a JS string sidesteps that
 * entirely. Do not "improve" this into a fetch.
 *
 * USAGE
 *   <nav id="site-nav"></nav>
 *   <script type="module" src="assets/js/nav.js"></script>
 *
 * TICKET 3 (feature/site-shell) fills this in.
 */

/**
 * Every page in the site, in nav order.
 * Single place to add Camera Technology (Ticket 8) later.
 * @type {ReadonlyArray<{href: string, label: string}>}
 */
export const PAGES = [
  { href: 'index.html', label: 'Home' },
  { href: 'light-and-exposure.html', label: 'Light & Exposure' },
  // TODO(Ticket 8): { href: 'camera-technology.html', label: 'Camera Technology' },
  { href: 'composition.html', label: 'Composition' },
  { href: 'story-and-narrative.html', label: 'Story & Narrative' },
  { href: 'about.html', label: 'About & Credits' },
];

/**
 * Build the nav markup, marking the current page.
 * @param {string} currentPath - e.g. 'composition.html'; usually from location.pathname.
 * @returns {string} HTML string for the nav's inner content.
 */
export function buildNav(currentPath) {
  // TODO(Ticket 3): map over PAGES into <ul><li><a>.
  // TODO(Ticket 3): set aria-current="page" on the matching link so the active
  //   page is announced to screen readers, not just styled differently.
  void currentPath;
  return '';
}

/**
 * Find #site-nav and render into it. No-op (not a crash) if the element is absent,
 * so a page that hasn't been converted yet still loads with a clean console.
 * @returns {void}
 */
export function mountNav() {
  // TODO(Ticket 3): locate #site-nav, bail quietly if missing, set innerHTML.
}

// TODO(Ticket 3): call mountNav() on module load.
