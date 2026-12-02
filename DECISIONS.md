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

87 photographs across six categories, ~352 MB of full-resolution files. These stay in a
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

---

## 2026-12-02 — Ticket 2b: design session

Raw thinking in `design/brainstorm.md`. Conclusions here.

### Palette: eggshell base, the original purple as accent, neon red as safelight

The 2023 site was purple-on-purple. The base becomes an eggshell off-white
(`#f7f4ef`) so that 87 photographs can be the centerpiece instead of competing with
the page. The brief was "minimalist, clean, human — Apple-adjacent," with **no
gradients**, which is recorded as a constraint rather than a preference: every fill
on the site is flat.

| Token | Value | Role |
|---|---|---|
| `--color-bg` | `#f7f4ef` | page |
| `--color-ink` | `#16151a` | body text (16.6:1) |
| `--color-accent` | `#c095ff` | the original site purple |
| `--color-accent-ink` | `#c095ff` | purple where it carries text |
| `--color-safelight` | `#de2635` | darkroom background, glow |
| `--color-safelight-ink` | `#b81f2b` | the same red for small text on eggshell |
| `--color-dark` | `#121011` | darkroom floor |

### The deep red is the safelight

The second accent is not decoration. Red is the one color photographic paper barely
responds to, which is why darkrooms are lit with it. The accent and the subject are
the same thing. This is the cheapest rhetorical move on the site — it costs nothing
and it is the kind of choice the reflection memo exists to discuss.

### REVERSAL — the purple stays `#c095ff` despite failing contrast

During the session the purple was replaced with a darker `#6d3bd4`, because
`#c095ff` measures **2.13:1** against eggshell — far under the 4.5:1 floor for text,
and genuinely hard to read as a link.

Brandon overruled this: the original purple is the site's identity and matters more
than the ratio. It goes back everywhere, including inline links and the small
uppercase labels, which will read washed out. The darker value survives as a
documented one-line swap in `base.css` if the look is ever judged worse than the
cost.

Recorded because the memo should be able to discuss a case where an identity
decision and an accessibility measurement pointed opposite ways, and identity won
knowingly rather than by accident.

### REVERSAL — depth of field gets a real blur after all

The scoping session ruled out optical blur: real bokeh needs `EffectComposer` +
`BokehPass`, which is open-ended work, so depth of field was going to be a diagram —
a shaded band marking what stays sharp.

That reasoning was entirely about **cost**, and it does not survive contact with the
cheaper option. A 2D `filter: blur()` on a photograph behind the aperture costs
essentially nothing and is immediately legible to a beginner. The diagram idea is
kept for the focus band; the blur is added alongside it.

The blur is driven by aperture **diameter** (`1/N`), not by slider position, so the
curve is steep at the wide end and nearly flat past f/8 — which is how it behaves in
reality. Getting that for free was an argument for doing it properly.

### Darkroom: a bounded section, not a whole-page fade

The 2023 effect animated the whole page background. That has a failure mode which
testing the endpoints never catches: if the background runs eggshell → black, the
text must run black → eggshell, and at the midpoint both are mid-gray and the text
disappears.

So the darkroom is now its own full-height section behind a hard boundary. Text
inside is always light and never animates; only the background moves, safelight red
→ near-black. There is no midpoint to fail, and scroll-up reverses for free because
the only state is scroll position.

Two legibility findings came out of actually measuring the fade rather than eyeballing
its ends:

- Near-white text on *pure* `#de2635` is 4.51:1 — on the line. The fade therefore
  starts at `--darkroom-t: 0.12` instead of 0, which buys 5.43:1 without visibly
  dulling the neon.
- Purple links inside the darkroom measure **2.44:1 at the top of the fade** and only
  clear 4.5:1 past the midpoint. Darkroom links are now near-white glyphs with a
  purple underline: the accent stays visible, the text stays legible at every value
  of `--darkroom-t`.

`prefers-reduced-motion` renders the section already dark, with no scroll-driven
change.

### 3D scope: flat camera hub, real viewfinder framing

The session opened up a much larger idea — a 3D cartoon camera as the landing page,
with clickable hotspots, zooming into the viewfinder to enter a lesson. Costed
honestly it was four separate 3D builds against a budget already ~1.5 h over its
5-hour ceiling, and a camera that looks *intentional* rather than unfinished is where
the hours disappear.

Chosen instead:

- **Camera hub → flat SVG** with clickable hotspots.
- **Viewfinder → CSS and SVG chrome** over ordinary scrollable HTML. This needed no
  3D at all, and keeping it as real HTML means the text stays selectable, searchable
  and accessible — all of which a canvas would destroy.
- **The two three.js scenes stay aperture blades + focal length**, the ones that
  clear the bar set at scoping: teach something text teaches badly.

Roughly 90% of the intended experience for roughly 25% of the cost. The pull-string
lightbulb is deferred, not dead — SVG plus a CSS transform if time appears.

### Scenes sit inline, not full-bleed

`.scene-frame` is an inline figure in the content column at `aspect-ratio: 16 / 10`,
dropping to `4 / 3` under 640px. Full-bleed was rejected because the viewfinder chrome
already does the immersive work and edge-to-edge 3D would compete with the
photographs.

The explicit `aspect-ratio` is load-bearing, not cosmetic: `scene-setup.js` sizes the
renderer to its container, so a container that collapses to zero height takes the
canvas with it silently.

### Typeface: keep Inter, drop Typekit

The 2023 site used Inter, served from Adobe Typekit on all five pages. The typeface is
kept; the delivery is not. Typekit is a CDN, and the site has to survive a classroom
demo with no wifi.

This project already has a cautionary case: the 2023 build pulled GSAP over `http://`,
which any HTTPS host blocks as mixed content — invisible locally, fatal in production.
A webfont fails more softly than a script, but it fails on the same wire.

Inter is now self-hosted in `vendor/fonts/` as two woff2 subsets (latin, latin-ext),
133 KB total. They are variable fonts, so one file per subset covers every weight
rather than one download per weight. `font-display: swap` means text renders in the
system fallback immediately. Licence is SIL OFL 1.1 — `vendor/fonts/OFL.txt` is
committed and Inter needs crediting on the About & Credits page.

### A preview page, not a rebuilt module page

The session's output is `design/preview.html`, which exercises every component on one
screen. `composition.html` was the intended target but is structurally broken — an
empty `<head></head>` with the entire nav nested inside it, a stray `</class>`, and
unbalanced tags. Rebuilding it is Ticket 3 work, and doing it badly under time
pressure would have produced a worse page and a worse decision record.

`style1.css` remains the live stylesheet for the four real pages until Ticket 3 swaps
them over.

### First photograph committed

`assets/media/photos/_AAA5214-1600.jpg` — 1600px, 268 KB, resized from the gitignored
original with `sips` (built into macOS, so no new dependency). Nikon D750, 35 mm,
f/1.8, 1/320 s, ISO 640, read from the file's own metadata rather than recalled. It is
the widest-aperture landscape frame in the set, which is why it is the one behind the
aperture demo.
