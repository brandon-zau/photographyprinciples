# Decision log

A running record of what was built, what was cut, and why. Kept as the project goes
so the reflection memo is written from evidence rather than memory.

---

## 2026-12-02 — Scoping session

### Modules: four

Light & Exposure, **Camera Technology** (new), Composition, Story & Narrative.

Matches the approved proposal exactly. Camera Technology never existed in the 2023
version despite being named in the proposal, so it is net-new writing. Acknowledged at
the time as the piece most likely to be cut if the budget runs out.

### 3D scenes: aperture blades + focal length

Both are built from procedural geometry — shapes generated in code rather than loaded
from model files. Chosen over the "open up a 3D camera to trace the light path" idea
from the proposal for three reasons: no external asset can fail to load during a live
demo, the existing `camera.gltf` arrives unlit and has no recorded licence or credit,
and a light-path animation inside an imported model is open-ended work against a fixed
budget.

Each scene has to earn its place by teaching something text teaches badly:

- **Aperture** — that a *smaller* f-number means a *wider* opening. The inversion is
  the single most confusing thing for a beginner and a slider settles it instantly.
- **Focal length** — that focal length changes the relationship between near and far,
  not just magnification.

### Depth of field: diagram, not simulation

No optical blur. Real bokeh needs `EffectComposer` + `BokehPass`, which is open-ended
work for marginal teaching gain. The in-focus region is instead shown literally: a
plane marks the focus distance and a shaded band shows the depth that stays sharp,
narrowing as the aperture opens.

This is a diagram and it is honest about being one. Arguably it teaches *better* than a
blur would, because the thing being explained is made visible rather than simulated.

### three.js: vendored and pinned, not from a CDN

The site is presented live in a classroom. A CDN dependency makes the demo only as
reliable as the room's wifi.

The 2023 version is the cautionary case: it pulled GSAP over `http://`. Any HTTPS host
blocks that as mixed content, `TweenMax` comes back undefined, and the exception throws
inside the GLTF callback — so the 3D camera would have silently failed to appear the
moment the site was deployed. The bug was invisible locally and fatal in production.

### Darkroom scroll effect: keep and repair

The page fades from purple to black as the reader scrolls, and a lightbulb appears.
Kept because it is the strongest rhetorical device on the site — the medium enacts its
subject instead of describing it. The reader doesn't read about a darkroom; the page
becomes one.

It has never actually worked. `script.js` and `scriptC.js` are byte-identical except
for one threshold value, and both end by attaching a listener to a `.navbar-toggle`
element that exists in no page, throwing on every load. The `#lightbulb` they reference
is styled in CSS but was never added to any HTML file.

### Audio: cut to a stretch goal

The professor's own advice was to save audio for last so it stays easy to scope back.

The existing clip is also not shippable as-is: it is lifted from a YouTube video rather
than recorded, and it autoplays on hover, which browsers block without a user gesture.
If audio happens at all it will be original narration with visible controls.

### Hosting: GitHub Pages, plus an offline rehearsal

The repository is already public on GitHub, so Pages is free and needs no configuration
or new account. Cloudflare Pages was considered; its per-branch preview deploys are
genuinely useful but are overhead for a sole contributor merging locally.

The demo will also be rehearsed from a local server with the wifi off. The vendored
three.js is what makes that fallback actually work.

### Process: short-lived `feature/` branches, merged locally

One branch per ticket, merged into `main` once the page works in a browser with a clean
console. No pull requests — sole contributor, and the review step would be ceremony
rather than review.

### Photos: originals staged outside version control

88 photographs across six categories, ~352 MB of full-resolution files. These stay in a
gitignored `media/` folder; only web-sized derivatives get committed to
`assets/media/photos/`.

EXIF survived on the originals, which resolves a risk flagged during scoping: the 2023
captions quote specific settings ("f/22", "ISO 10,000") and the files behind them are
gone. Settings can now be read off each file instead of recalled, so captions quote real
numbers or stay qualitative.

Only 1 of the 13 photographs referenced by the 2023 pages still exists under its
original filename, so the old captions are largely orphaned regardless. New photographs
get new captions written against their actual EXIF.

---

## 2026-12-02 — Ticket 1: repository restructure

Flat repository reorganised into `assets/{css,js,media}` and `vendor/`. HTML files stay
at the root because GitHub Pages serves them from there with no configuration.

**Deleted as dead weight** (recoverable from git history if ever needed):

| File | Why |
|---|---|
| `three.js`, `three.module.js` | 2.4 MB of vendored three.js that no page ever loaded — every page pulled r87 from a CDN instead |
| `GLTFLoader.js`, `OrbitControls.js` | same, unreferenced |
| `3DCamera.js` | imported a bare `"three"` specifier that no browser resolves without an importmap, called `THREE.FBXLoader` (not a thing), targeted a `#viewer` element that exists nowhere |
| `3DTest.js` | pointed at `.static/Media/camera.gltf`, a path that never existed; loaded by nothing but a commented-out block |
| `scene.gltf` | referenced a `scene.bin` and a `textures/` folder that were never committed — a broken car model, unused |
| `textureAtlas.png` | referenced by nothing |
| `test.html`, `test1.html` | scratch files |
| `package-lock.json` | locked zero dependencies for a project with no build step |

**Renamed** `lightandexposure.html` and `storyandnarrative.html` to hyphenated names.
Safe to rename now: the site has never been deployed, so no inbound links can break.

**Kept** `camera.gltf` (moved to `assets/media/models/`). Unused by the two chosen
scenes, but it is self-contained — all geometry is base64-embedded, no external
dependencies — so it costs nothing to keep and preserves the option of the camera
cutaway if time appears.

New JavaScript and CSS files were created as documented stubs rather than left for
later: each states its purpose, its exports, and carries `TODO` markers naming the
ticket that fills it in. The intent is that the shape of the finished project is
legible before it is built.
