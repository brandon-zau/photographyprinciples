/**
 * nav.js — the single source of truth for site navigation.
 *
 * PURPOSE
 * Every page used to carry its own hand-copied <div class="menu">, pasted inside
 * <head> (invalid, and only rendered because browsers error-recover). Five copies
 * meant five chances to drift, and the labels had already drifted — the same page
 * was "Light/Exposure" on three pages and "Light & Exposure" on a fourth. This
 * module renders one nav into a placeholder so there is exactly one copy to edit.
 *
 * WHY A TEMPLATE LITERAL AND NOT fetch('nav.html')
 * The site must survive a classroom with no wifi, which means running it from a
 * local server and, ideally, degrading gracefully from disk. fetch() of a local
 * partial is blocked by CORS under file://. Inlining the markup as a JS string
 * sidesteps that entirely. Do not "improve" this into a fetch.
 *
 * USAGE
 *   <nav class="site-nav" id="site-nav"></nav>
 *   <script type="module" src="assets/js/nav.js"></script>
 *
 * One script tag, not two: this module also starts theme.js, because the colour
 * controls it renders do not exist until mountNav() has run.
 */

import { initTheme } from './theme.js';

/** The wordmark. Links home, which is why 'index.html' is not also in PAGES. */
export const BRAND = { href: 'index.html', label: 'photography principles' };

/**
 * Every content page, in nav order. Labels are lowercase to match the design, but
 * stay full words rather than clipped ones — a beginner should not have to guess
 * what "story" means.
 *
 * Camera Technology is deliberately absent: the page has no content yet, and
 * shipping an empty page is worse than a nav that grows when Ticket 8 writes it.
 *
 * @type {ReadonlyArray<{href: string, label: string}>}
 */
export const PAGES = [
  { href: 'light-and-exposure.html', label: 'light & exposure' },
  // TODO(Ticket 8): { href: 'camera-technology.html', label: 'camera technology' },
  { href: 'composition.html', label: 'composition' },
  { href: 'story-and-narrative.html', label: 'story & narrative' },
  { href: 'about.html', label: 'about & credits' },
];

/**
 * The live ink/paper controls. Rendered here so every page gets them from one
 * place; wired up separately by theme.js, which owns the colour logic.
 * @returns {string}
 */
function pickersMarkup() {
  return `
    <div class="pickers">
      <label>ink <input type="color" id="cInk" value="#c095ff" aria-label="ink colour"></label>
      <label>paper <input type="color" id="cBg" value="#fcf6eb" aria-label="background colour"></label>
      <button id="cReset" title="back to the original colours">reset</button>
    </div>`;
}

/**
 * Build the nav markup, marking the current page.
 * @param {string} currentPath - e.g. 'composition.html'.
 * @returns {string} HTML string for the nav's inner content.
 */
export function buildNav(currentPath) {
  const links = PAGES.map(({ href, label }) => {
    // aria-current, not just a class: the active page is then announced to screen
    // readers rather than only being visible to people who can see the underline.
    const current = normalisePage(href) === normalisePage(currentPath)
      ? ' aria-current="page"'
      : '';
    return `<a class="site-nav__link" href="${href}"${current}>${label}</a>`;
  }).join('\n      ');

  return `
    <div class="site-nav__inner">
      <a class="site-nav__brand" href="${BRAND.href}">${BRAND.label}</a>
      ${links}
      ${pickersMarkup()}
    </div>`;
}

/**
 * Strip a trailing '.html' so a page can be identified the same way whichever URL
 * form the host serves it under.
 *
 * WHY THIS EXISTS. Cloudflare Workers static assets canonicalise '/about.html' to
 * '/about' by default (html_handling: "auto-trailing-slash"). Links still work --
 * the old URL 307s to the new one -- but location.pathname is then 'about' while
 * PAGES still lists 'about.html', so the two never matched and aria-current was
 * never set on any page. The nav worked and silently lost its active underline.
 *
 * Normalising BOTH sides is what makes the comparison survive either URL shape, so
 * this keeps working if html_handling is ever changed or the site moves hosts.
 *
 * @param {string} name - e.g. 'about.html', 'about'
 * @returns {string} the name without a trailing '.html'
 */
function normalisePage(name) {
  return name.replace(/\.html$/, '');
}

/**
 * The current page's filename, defaulting to index.html at a directory root
 * (where the path ends in '/' and the last segment is empty).
 * @returns {string}
 */
export function currentPage() {
  return location.pathname.split('/').pop() || 'index.html';
}

/**
 * Find #site-nav and render into it. A no-op rather than a crash if the element
 * is absent, so any page that has not been converted still loads clean.
 * @returns {void}
 */
export function mountNav() {
  const host = document.getElementById('site-nav');
  if (!host) return;
  host.innerHTML = buildNav(currentPage());
}

mountNav();
initTheme();   // must follow mountNav: it wires the controls mountNav renders.
