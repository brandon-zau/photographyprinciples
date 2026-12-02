# Photography Principles

An interactive website that teaches the science of photography to people with no
physics or photography background. Written explanation, original photographs, and
interactive 3D scenes built with three.js.

By Brandon Zau.

---

## Running it locally

**You must serve it over HTTP. Do not open the HTML files by double-clicking them.**

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

Opening a page as `file://` will appear to work and then fail in a confusing way:
browsers block ES modules loaded over the `file://` protocol for security reasons, so
the navigation and every 3D scene silently refuse to load while the text renders fine.
If a page looks like it lost its JavaScript, check the protocol in the address bar first.

## Deploying

GitHub Pages, served from `main` at the repository root. Every merge to `main`
publishes. There is no build step and no dependency install — what is in the repo is
what gets served.

## Project layout

```
*.html                    one file per module, at the root so Pages serves them directly
assets/css/               base.css (tokens, type) + components.css (page furniture)
assets/js/nav.js          the one copy of the site navigation
assets/js/darkroom.js     the scroll-driven darkroom effect
assets/js/lib/            shared three.js boilerplate
assets/js/scenes/         one file per interactive 3D scene
assets/media/photos/      web-sized photographs (committed)
assets/media/models/      3D model files
vendor/three/             pinned three.js build, vendored deliberately
media/                    raw photo originals (NOT committed - see below)
DECISIONS.md              running log of what was chosen and why
```

## Photos

There are two photo folders and the difference matters.

| | `media/` | `assets/media/photos/` |
|---|---|---|
| Contains | full-resolution originals | web-sized derivatives |
| Typical file | 6000x4000, up to 23 MB | long edge ~2000px, a few hundred KB |
| In git? | **No** — gitignored | **Yes** — committed and served |

`media/` is a staging area for selecting and organising shots. It is roughly 350 MB
and is deliberately kept out of version control: git history is permanent, so a single
careless commit would weigh the repository down forever, and GitHub Pages should never
be asked to serve 23 MB JPEGs to a browser.

The originals retain their EXIF data, so the camera settings quoted in a caption can be
read from the file rather than recalled. Captions should quote real settings or stay
qualitative — never invented numbers.

## Why three.js is vendored instead of loaded from a CDN

This site gets presented live in a classroom. A CDN-loaded dependency makes the demo
only as reliable as the room's wifi. The pinned build in `vendor/three/` means the
whole site runs from a local server with the network off.

The previous version of this site demonstrated the failure mode: it loaded GSAP over
`http://`, which any HTTPS host blocks as mixed content, which meant the 3D camera
model silently never appeared once deployed.
