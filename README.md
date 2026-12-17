# Photography Principles

**[→ View the live site](https://photographyprinciples.brandon-zau2006.workers.dev)**

An interactive website that teaches the science of photography to people with no
physics or photography background — written explanation, original photographs, and
interactive scenes built with three.js.

Most photography is taught through dense books or expensive courses. This is meant to
be the opposite: something anyone with a browser can pick up, where the interactive
pieces do the teaching and the writing stays out of the way.

By Brandon Zau.

---

## What's in it

**Light & exposure** — aperture, shutter speed and ISO, and how they trade against each
other. Built around an interactive 3D aperture scene: one slider drives real iris blades
rendered in three.js on the left, and the photograph those blades produce on the right,
so you watch the same change brighten the scene and collapse the depth of field at once.
Shutter speed is taught by a paired comparison of two of my own photographs — 1/15 s and
1/1600 s — captioned with their real EXIF settings.

**Composition** — how arranging what is in the frame decides what a viewer looks at.
Includes two step-through walkthroughs that build a photograph's composition up one
layer at a time, and a rule-of-thirds overlay you can toggle over a real frame.

**Story & narrative** — using photographs to tell something longer than one moment:
decisive moments, context shots, and how to build a shot list.

## Built with

Plain HTML, CSS and ES modules. No framework, no build step, no dependency install —
what is in `public/` is what gets served. [three.js](https://threejs.org) r0.187.0 is
vendored rather than loaded from a CDN. Type is Inter, self-hosted. Deployed on
Cloudflare.

---

## Running it locally

**You must serve it over HTTP. Do not open the HTML files by double-clicking them.**

```bash
cd public && python3 -m http.server 8000
```

Then open <http://localhost:8000>. Serve from `public/`, not the repository root:
`public/` is exactly what gets deployed, so serving it is what the live site does.

Opening a page as `file://` will appear to work and then fail in a confusing way:
browsers block ES modules loaded over the `file://` protocol for security reasons, so
the navigation and every 3D scene silently refuse to load while the text renders fine.
If a page looks like it lost its JavaScript, check the protocol in the address bar first.

## Deploying

Cloudflare Workers, serving the `public/` directory. There is no build step and no
dependency install.

Deploys run from `.github/workflows/deploy.yml` on every push to `main`. The workflow
publishes with `wrangler`, then **re-reads the live URL and fails if it is still serving
older bytes** — so a merge is not a deploy until that check goes green on the commit.

That verification step is not ceremony. This site twice served a stale build after a clean
merge, and both times the only signal anything was wrong was the site itself: the publish
had simply never been triggered, and nothing reported an error. A green check on the commit
is now the difference between "merged" and "live".

The repository stays **private** while the site is public. That is the reason for
Cloudflare rather than GitHub Pages, which on a free personal plan serves public
repositories only.

`public/` exists so that the served root is not the repository root. Anything outside it
— `CLAUDE.md`, `DECISIONS.md`, this README, `design/` — is part of the project but is
deliberately not reachable over HTTP. `wrangler.jsonc` is committed so that
`not_found_handling` survives a rebuild; without it `404.html` uploads but never serves.

## Project layout

```
public/                   THE DEPLOYED SITE. Everything outside it is not served.
  *.html                  one file per module, plus 404.html
  assets/css/             base.css (tokens, type) + components.css (page furniture)
  assets/js/nav.js        the one copy of the site navigation
  assets/js/lib/          shared three.js boilerplate
  assets/js/scenes/       one file per interactive 3D scene
  assets/media/photos/    web-sized photographs (committed)
  vendor/three/           pinned three.js build, vendored deliberately
  vendor/fonts/           self-hosted Inter

design/                   design reference pages, not part of the site
media/                    raw photo originals (NOT committed - see below)
CLAUDE.md                 project brief and working guidelines
DECISIONS.md              running log of what was chosen and why
```

## Photos

There are two photo folders and the difference matters.

| | `media/` | `public/assets/media/photos/` |
|---|---|---|
| Contains | full-resolution originals | web-sized derivatives |
| Typical file | 6000x4000, up to 23 MB | long edge ~2000px, a few hundred KB |
| In git? | **No** — gitignored | **Yes** — committed and served |

`media/` is a staging area for selecting and organising shots. It is roughly 350 MB
and is deliberately kept out of version control: git history is permanent, so a single
careless commit would weigh the repository down forever, and a static host should never
be asked to serve 23 MB JPEGs to a browser.

The originals retain their EXIF data, so the camera settings quoted in a caption can be
read from the file rather than recalled. Captions should quote real settings or stay
qualitative — never invented numbers.

## Why three.js is vendored instead of loaded from a CDN

This site gets presented live in a classroom. A CDN-loaded dependency makes the demo
only as reliable as the room's wifi. The pinned build in `public/vendor/three/` means
the whole site runs from a local server with the network off.

The previous version of this site demonstrated the failure mode: it loaded GSAP over
`http://`, which any HTTPS host blocks as mixed content, which meant the 3D camera
model silently never appeared once deployed.

## Credits

Type is set in [Inter](https://rsms.me/inter/) by Rasmus Andersson, used under the SIL
Open Font License 1.1 and served from this site rather than a font CDN. All photographs
are my own.
