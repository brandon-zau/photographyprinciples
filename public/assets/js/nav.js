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
 * One script tag, and only one job. This module used to also start theme.js, which
 * drove a pair of live ink/paper colour pickers in the nav. Those controls were
 * removed and theme.js deleted with them, so the nav now renders links and nothing
 * else.
 */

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
 * The teaching pages, in reading order. 'about.html' is credits, not a module, so it
 * ends the nav but is not somewhere the pager should send a reader next.
 *
 * @type {ReadonlyArray<{href: string, label: string}>}
 */
export const MODULES = PAGES.filter(({ href }) => href !== 'about.html');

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

/**
 * Build prev/next links for a module page.
 *
 * Returns '' for any page outside MODULES -- about, index and 404 -- so the mount is
 * a no-op there rather than rendering an empty shell.
 *
 * @param {string} currentPath - e.g. 'composition.html'
 * @returns {string} HTML string, or '' if this page has no neighbours.
 */
export function buildPager(currentPath) {
  const here = MODULES.findIndex(
    ({ href }) => normalisePage(href) === normalisePage(currentPath),
  );
  if (here === -1) return '';

  const prev = MODULES[here - 1];
  const next = MODULES[here + 1];

  const link = (page, rel, label) => (page
    ? `<a class="pager__link pager__link--${rel}" href="${page.href}">
        <span class="pager__label">${label}</span>
        <span class="pager__title">${page.label}</span>
      </a>`
    : '<span></span>');

  return `
    <div class="pager__inner">
      ${link(prev, 'prev', 'previous')}
      ${link(next, 'next', 'next')}
    </div>`;
}

/**
 * Find #pager and render into it, if this page has one and has neighbours.
 * @returns {void}
 */
export function mountPager() {
  const host = document.getElementById('pager');
  if (!host) return;
  host.innerHTML = buildPager(currentPage());
}

mountNav();
mountPager();
