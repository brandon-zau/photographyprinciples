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

---

## 2026-12-02 — Ticket 2b revision: adopting a reference design language

The first pass was judged clean but lifeless — "no whimsy." Brandon supplied a
reference he rates about five times better: Simon Rosbach's *Timeline · months*
(2026), with the instruction to use it as a guiding light rather than copy it.

### The diagnosis: it is a duotone, and ours was not

Worth recording precisely, because the gap turned out to be one decision rather
than a hundred small ones.

The reference sets `--ink:#F78216` on `--bg:#FCF6EB`, and that single color draws
everything — text, hairlines, borders, dots, brackets. Its `--ink-soft` and
`--line` are not separate colors; they are the same orange at 60% and 35% alpha.
Measured, that ink sits at **2.39:1** against its background. It is deliberately
washed out, and that is where the lightness comes from.

`#c095ff` on eggshell measures **2.13:1** — essentially the same relationship. The
purple Brandon had insisted on keeping was always the correct value to be that ink.
The first pass used it as trim on a conventional high-contrast page (16.6:1 body
text), which is exactly why it read as tasteful instead of playful.

So the fix was not "add decoration." It was to let one color do all the structural
work.

### Duotone chrome, readable prose

The reference carries almost no prose — it is labels, numbers and photographs. This
site explains things to beginners in paragraphs, and 2.1:1 body text is a genuine
barrier for exactly that reader.

Chosen split: **all chrome duotone, prose dark.** Every border, hairline, caption,
label, heading and piece of UI draws from `--ink-structure` or its alpha ramp; only
body copy uses `--color-ink`. Roughly 80% of the reference's look, with the pages
still teachable.

The ramp is written as `color-mix(in srgb, var(--ink-structure) 60%, transparent)`
rather than fixed `rgba()` values. That detail matters: the color pickers rewrite
`--ink-structure` at runtime, and hard-coded rgba would not follow it.

### Type: Inter kept, scale flattened

The reference's `h1` is 15px and its body is 13px — effectively no scale at all, and
that flatness is a large part of its character. Inter stays (Brandon's earlier call
stands), but the scale collapses: body 17px → 15px, `h1` from a 36–52px clamp down
to 24px, headings from weight 600 to 500.

Letter-spacing flips sign, from −0.025em to **+0.02em**. The first pass tightened
large display type; the reference opens small type up. At these sizes the reference
is right.

Nav and labels go lowercase and terse — `light` · `composition` · `camera` · `story`.

Monospace is kept in exactly two places, EXIF strings and the f-stop readout, where
tabular figures stop numbers jittering as they change. It is doing work there, not
styling.

### One easing curve

`--ease: cubic-bezier(.2,.8,.2,1)`, the reference's curve, now used by every
transition on the site. The first pass had three ad-hoc timings. A single curve is
most of why motion reads as one page rather than several.

### The four borrowed behaviours

- **Staggered reveals** — `animation-delay: calc(var(--i) * 45ms)`. Where most of
  the reference's charm actually lives, for a handful of lines.
- **Outline on hover** — `outline: 2px solid` rather than a color or opacity shift,
  so the photograph itself is never altered.
- **Live ink/paper pickers** — two color inputs that recolor the page. On a
  photography site this stops being a gimmick: it demonstrates that color is read in
  context, which is the Composition module's subject.
- **Scattered stacks** — photos in rotated, offset piles that straighten and fan out
  on hover, carrying the reference's warm brown shadow `rgba(90,45,15,.18)` instead
  of a black one. Black shadows on a warm background read as dirt.

Eight photographs were resized out of gitignored `media/` with `sips` to feed them.

### A measurement that changed the implementation

The pickers need prose to stay readable at any chosen background, since prose here
is not duotone. The obvious rule — a luminance threshold, "light background gets
dark ink" — is wrong in the middle. A `#c095ff` background falls just under the
threshold, takes the light ink, and leaves body text at **2.06:1**.

Choosing whichever ink *measures* better against the background instead lifts the
worst case across 4000 random backgrounds from 2.06:1 to **4.00:1**. Still a shade
under target, which is unavoidable with two inks: a mid-tone background is hostile
to both.

Recorded because the first implementation looked obviously correct and was not, and
only measuring it showed the difference.

### Taken from the reference, and refused

| Refused | Why |
|---|---|
| `html,body{overflow:hidden}` + fixed-viewport tab views | The darkroom effect is scroll-driven and the modules are prose. This would break both. |
| 13px monospace body text | The reference has almost no prose to read. This site is mostly prose. |
| IBM Plex Mono embedded as base64 | ~40 KB per weight inline, and Inter is already self-hosted. |
| The orange | The purple is the site's identity. |

The reference is credited here and belongs in the About & Credits page: Simon
Rosbach, *Timeline · months*, 2026.

---

## 2026-12-02 — Ticket 3: the site shell

### One nav, rendered from one list

Every page carried its own hand-copied `<div class="menu">`, pasted **inside
`<head>`** — invalid, and rendering only because browsers error-recover. Five copies
meant five chances to drift, and they had already drifted: the same page was
"Light/Exposure" on three pages and "Light & Exposure" on a fourth.

`nav.js` now renders one nav from one `PAGES` array. The active link carries
`aria-current="page"`, so the current page is *announced* to a screen reader rather
than only underlined for people who can see it.

The markup stays a template literal rather than `fetch('nav.html')`. A fetched local
partial is blocked by CORS under `file://`, and the demo may need to run from disk.

Labels are lowercase to match the design but stay full words — `light & exposure`,
not the preview's clipped `light`. A teaching site should not make a beginner guess.

Camera Technology is deliberately absent from the nav. The page has no content yet,
and shipping an empty page is worse than a nav that grows in Ticket 8.

### `theme.js`, and who starts it

The colour controls moved out of the preview into a module every page gets. `nav.js`
calls `initTheme()` directly after mounting rather than letting `theme.js`
self-invoke: the controls do not exist until the nav renders, and expressing that
through `<script>` order across five separate files is fragile — one reordered tag
and the pickers silently stop working.

### Prose ported verbatim

~3,100 words moved across unchanged. Exactly **1 of the 13** photographs the old
pages referenced still exists (`_R001862_`), which matches what was predicted at
scoping. It is restored on `composition.html` with a caption quoting its real EXIF.
The other twelve are dropped rather than replaced, with a TODO naming them.

That leaves prose saying "the photo below" and "here, the two wide recievers" with
nothing below them. Flagged rather than patched, because rewriting is a separate
decision from rebuilding.

### Deletions

`style1.css`, `script.js`, `scriptC.js`. The two scripts threw a `TypeError` on every
page load — they ended by binding a listener to a `.navbar-toggle` present in no page
— so removing them is a strict improvement rather than a trade.

`darkroom.js`'s stub was also realigned. Its `DEFAULTS` still described the
whole-page purple→black fade that Ticket 2b replaced, and `interpolateColor()` was
scaffolding for a JS colour lerp the design no longer uses. Left alone, it would have
led Ticket 7 to build the wrong thing carefully.

### Process amendment

An earlier entry recorded "No pull requests — sole contributor, and the review step
would be ceremony rather than review." Three PRs have since been merged, so the log
disagreed with the history.

Pull requests are in fact worth it here, for a reason that has nothing to do with
review: each one is a durable, readable record of what a ticket changed and why,
attached to the diff. For a solo project that is documentation, not ceremony — and
this project is graded partly on being able to explain its own process.

---

## 2026-12-02 — Ticket 4: three.js, vendored

### Pinned at r187, vendored, two files

`vendor/three/` holds `three.module.js` and `three.core.js` at **0.187.0**, MIT, with
the licence committed alongside.

Two files, not one: modern three splits the core out, and `three.module.js` imports
`./three.core.js`. Vendoring only the entry point would have produced a 404 at
runtime — and only at runtime, since nothing earlier would complain.

A CDN was never an option. `CLAUDE.md` requires surviving a classroom with no wifi,
and this project already lost its 3D camera once to exactly that: the 2023
`index.html` pulled three r87 and `GLTFLoader` from unpkg and GSAP over `http://`,
which any HTTPS host blocks as mixed content.

### No importmap

The internal import is relative, so there are no bare specifiers to resolve and an
importmap would buy nothing. The earlier stub assumed one; that comment was wrong and
has been corrected.

Worth recording for later: addons under `examples/jsm` **do** import a bare `"three"`,
so adding one — `OrbitControls`, say — would force an importmap after all. Neither
planned scene needs orbiting, because the rotatable camera was cut.

### The scenes are flat, and there are no lights

A conventionally lit three.js scene would be the one element on a duotone page that
did not get the memo — a shaded widget embedded in a flat poster. So scenes use
`MeshBasicMaterial` (unlit) in the page's ink at varying opacity, plus
`EdgesGeometry` outlines, on a transparent canvas so `.scene-frame`'s own background
shows through.

The earlier stub exported `addStandardLights()`. It was deleted rather than
implemented — deciding this *before* Ticket 4 rather than after is why that function
never got written.

### Materials are registered, because WebGL cannot read CSS

The live colour pickers recolour the page through CSS custom properties, which
three.js materials cannot see. Without a hook, moving the ink picker would have
recoloured everything *except* the canvas.

So `createScene()` tracks every material it creates and recolours them on a
`themechange` event dispatched by `theme.js`. Verified end to end in headless Chrome:
moving the ink from `#c095ff` to `#22cc88` updates both the fill and the edge
material.

### Verified, not assumed

Headless Chrome against the real page confirms three.js r187 creates a canvas at
**701×438** — non-zero, and exactly the 16:10 that `.scene-frame` specifies. That is
the failure this design was most exposed to: a container that collapses takes the
canvas with it silently, with no console error to find.

---

## Ticket 5 — the aperture scene

The first scene that teaches rather than demonstrates that rendering works. Its job
was fixed at scoping and everything below was judged against it:

> A **smaller** f-number means a **wider** opening.

### The 2023 camera model is parked, not rejected

`assets/media/models/camera.gltf` survives from the first pass: 47 KB, self-contained,
four meshes named `CameraMain`, `Lens`, `Button1`, `Button2` — which map neatly onto
the hotspots in the design brainstorm. It was tempting to open with it.

Two things stopped it, recorded here so the question isn't re-opened from scratch:

1. **`copyright: NONE RECORDED`.** No licence, no author, generator only "Khronos
   glTF Blender I/O." For a graded submission the provenance has to be established
   before it can ship, and I can't establish it.
2. **There is no viewfinder geometry.** The central idea from the design session —
   click the viewfinder, zoom in — has nothing to click. It would need a faked
   invisible hotspot over a camera that doesn't have the part.

There is also a cost: `GLTFLoader` is not in the core build, and it imports a bare
`"three"`, so any glTF work forces an importmap plus ~169 KB of vendored addons. If
the camera hub is ever revived, building it procedurally avoids all three problems
and matches the flat ink style by construction.

### The geometry is solved, not eyeballed

The plan said `ANGLE_OPEN` and `ANGLE_CLOSED` would be calibrated visually. They
aren't, and that turned out to matter.

Each blade is a disc pinned at a pivot on a ring of radius *R*, with its centre offset
*c* from that pivot. The distance from the optical axis to a blade centre is just the
law of cosines:

```
d(α)² = R² + c² + 2Rc·cos α
```

and the opening radius is `d(α) − bladeRadius`. Inverting it gives the exact angle for
a wanted opening, so blade positions are driven by real f-stops instead of tuned until
they look about right. Round-trip error is 2.22e-16, and the angle is strictly
monotonic across all nine stops (32.3° at f/1.4 to 126.2° at f/22).

The same source of truth drives the blur on the photograph and the light readout, so
mechanism, consequence and number can never disagree on screen.

Blade travel is driven by aperture **diameter** (1/N), not by the slider index. The
movement is therefore large at the wide end and almost nothing past f/8, which is how
a lens actually behaves — a detail that costs one line and makes the scene honest.

### Two rendering bugs that no test would have caught

Both were aesthetic failures with correct underlying maths, which is exactly the risk
the plan flagged.

**The iris was not concentric with its barrel.** I checked the rig numerically first:
blade centroid at −3.45e-16, all nine blades at distance 3.6437 from the axis. The rig
was exact. The cause was perspective — the mask sat at z = 0.40 and the blades at
z = 0, and under a tilted camera two coplanar-looking things at different depths
project to different centres. Fixed by keeping everything in one plane and ordering
the draws with `renderOrder` instead, which removes the problem rather than shrinking
it. Blade depth stagger dropped from 0.02 to 0.012 for the same reason.

**`renderOrder` alone did not work.** three.js splits each frame into an opaque pass
and a transparent pass, and `renderOrder` only sorts *within* a pass. The blade
outlines are drawn at 0.9 opacity, which makes them transparent, so an opaque mask at
`renderOrder: 10` was still drawn first and the outlines sprawled across the whole
frame. Marking the mask transparent puts it in the same pass, where its order finally
wins. Worth remembering: in three.js, transparency is a scheduling decision as much as
a visual one.

### The blades are washed, not paper

The plan predicted this and named the fallback: paper-filled blades on a paper page are
defined only by their outlines, and wherever the photograph behind them is light — a
white wall, a bright sky — the edge of the opening vanishes. The first render confirmed
it exactly.

Blades now carry a 12% ink wash. They still occlude completely, which is the
requirement, but they stay legible against both paper and photograph.

This forced a small generalisation in `scene-setup.js`. `--wash` is a CSS
`color-mix()`, and `getComputedStyle` hands that back as literal text, which
`THREE.Color` cannot parse. So material tracking now accepts either a token name or a
function returning a colour, and the wash is recomputed by lerping the two tokens it is
built from — which means it still follows both colour pickers.

### Wide open has to look wide open

`maxOpening` started at 2.6 against a barrel of 3.2. At f/1.4 the opening swallowed the
barrel and the nine plates disappeared, so the widest aperture read as *no iris at all*
— the opposite of the lesson. Pulled back to 2.2 so the plates stay visible even fully
open. The scene's one job beat the realism.

### Verification

Pure functions in node: `relativeLight(1.4) = 1`, `relativeLight(2.8) = 0.25`,
`bladeOpening` exact at both endpoints, blade angle monotonic across all nine stops.

Headless Chrome against the real page: canvas 741×463 (16:10) on a laptop width and
445×333 (4:3) below 640px, `aria-hidden="true"`, f/1.4 reporting "100% of the light at
f/1.4" with 14px of blur and f/22 reporting "1/247 of the light at f/1.4" with none,
`themechange` recolouring outlines and fills independently, and no errors.

No request leaves the page: the only external URLs anywhere in the site are content
links and a typeface credit.

### Noted, honestly

f/2 computes to 49% rather than a clean 50%. The real stop is √2 and photographers
write it 1.4, so the printed labels carry about 1% of rounding. The readout uses the
labels, because those are what a beginner will see on a lens barrel.

---

## Ticket 6 — content, photographs, and the first deploy

The writing had never been touched. Every page still carried 2023 prose ported
verbatim during the Ticket 1 restructure, defects included. This ticket implements
Brandon's reorganization document and repairs what the content audit found.

### The register was chosen deliberately: repair, not rewrite

Three options were costed against the same paragraph — repair only, rewrite for a lay
audience, and rewrite plus expand. Brandon picked **repair**: fix grammar, typos,
factual slips and the truncated sentence, but leave his sentences in the order he
wrote them.

That is a rhetorical decision, not a shortcut. The pages are his argument, and a
rewrite in a smoother register would have produced something more fluent that he could
no longer claim as his own writing. Where the reorganization document itself rewrote a
passage, the document won — because that was him rewriting it.

### Defects that were real bugs, not style

- **An unclosed `<div>` on light-and-exposure.html.** Five opened, four closed. The
  browser silently nested the shutter-speed and ISO sections *inside* the aperture
  block, so they inherited the wrong stagger delay. Counting tags is now part of
  verification; nothing about the rendered page said anything was wrong.
- **"the four key factors" followed by a list of three.** Present on light &
  exposure, and again on composition as "the 4 ways discussed in the exposure
  section."
- **The ISO paragraph stopped mid-sentence** — "higher ISOs will produce grainy images
  that." It had been live in that state since 2023.
- **Footnote markers (1) (2) (3) pointed nowhere.** The Shore citations already
  existed on about.html; nothing linked to them, and the anchor they now use had no
  `id` until this ticket added one.

### Photographs replace a paragraph on shutter speed

The old prose described 1/4000th against 1/3rd of a second in a sentence. The document
cuts that sentence and puts two photographs in its place: `_DSC2676` at **1/15 s**,
where the players crossing the gym are streaks and the scoreboard is pin-sharp, and
`_DSC4993` at **1/1600 s**, where every water-polo droplet hangs frozen.

Same subject matter, opposite ends of the scale, and the contrast lands before a word
is read. This is the clearest case on the site of a mode being chosen on merit rather
than for decoration.

Worth recording: `_DSC2676` is the **only** frame at or below 1/30 s in all 87
photographs. There was exactly one chance to show motion blur with real work.

### The rule of thirds overlay is 2D on purpose

Three states over one photograph — the frame alone, then the grid, then the four
intersections circled. It reveals the grid *after* the picture rather than printing it
on top, because the argument is that the grid describes where things landed rather
than dictating where they go.

No three.js. Nothing here is spatial: it is four lines and four circles over a flat
image, which SVG and CSS do natively with no renderer to dispose. The 3D budget stays
on concepts that are genuinely three-dimensional.

Two implementation notes:

- All three states live in CSS behind a `data-state` attribute. The module only
  advances a number and keeps the button label and live region in step, so restyling
  the overlay never means touching JavaScript.
- The intersection markers are percentage-positioned spans, not SVG circles. The grid
  SVG is stretched with `preserveAspectRatio="none"` to match the photo, which would
  squash any circle drawn inside it into an ellipse.

The live region is deliberately **not** written on mount. Populating an `aria-live`
region during page load makes a screen reader announce it unprompted, before the
reader has touched anything.

### A caption that overclaimed, caught by looking

The first draft read "Four separate reactions, one near each inner intersection." The
render showed three intersections landing on a reaction and the fourth landing on a
shoe. The caption now says so.

The honest version is the better teaching: a grid that fits three times out of four is
evidence for the point the section is making, which is that the rule is a way of
noticing rather than a law. An unchecked caption would have asserted a tidiness the
photograph does not have.

### Choosing photographs needed eyes, not metadata

EXIF picked the shutter-speed pair perfectly, because that question — which frame is
slowest — is numeric. It was useless for everything else, and actively misleading
once: the metadata survey concluded the archive held **no black-and-white frames**,
and a contact sheet immediately showed eight, the whole Ricoh set. Nothing in EXIF
records that an image is monochrome.

The four remaining guidelines were chosen from contact sheets instead:

| Guideline | Frame | Why |
|---|---|---|
| symmetry | `_DSC8806` | two players mirrored around the ball at a tip-off |
| light & negative space | `_R003185` | exposed for a blank white sky, subject reduced to silhouette |
| human form & black and white | `_R002608` | shot at knee height; the boy is the only whole figure |

### The symmetry sentence described a photograph that was never taken

"Here, the two wide recievers frame through symmetry the quarterback about to lob the
ball." All 87 frames were checked. There are quarterbacks alone and receivers alone,
but no frame where two receivers bracket a quarterback — the photograph the sentence
pointed at does not exist and never did.

One clause was changed to match a basketball tip-off that genuinely is symmetrical.
The alternative was shipping a page that says "Here," and points at nothing.

### Rule of odds was cut

Brandon removed the section outright. His own text had hedged it — "our eyes (for
whatever reason) tend to find odd groups visually appealing" — and it was the weakest
claim on a page that otherwise cites a named source. Cutting it is the stronger
editorial call than propping it up with an example.

### Published at native size rather than upscaled

`_R002608` ships at 1080px, not 1600. It is one of eleven files in `media/` that are
already web exports rather than full-resolution originals. Upscaling would invent
detail that was never captured, and the README's rule about never inventing numbers in
a caption applies just as well to pixels.

### Still open, deliberately

- **The Cartier-Bresson figure is not in the page.** The document calls for a Magnum
  photograph. The site is published at a public URL, which makes that distribution
  rather than classroom use, and the attribution line in a caption does not grant a
  licence. Held out pending Brandon's decision; the recommendation is to cite and link
  rather than embed.
- **The draft caption contradicts the paragraph below it** — it calls a frame *active*
  for being self-contained, where the body text defines that same containment as
  *passive*. One of them has Shore's terms reversed. Flagged for checking against
  p. 54 rather than guessed at.
- **A quotation reads "so a fluid the world is transformed."** Almost certainly a
  transcription slip, but it sits inside quotation marks under a footnote, and
  silently editing a quotation is worse than leaving a typo visible.
- `story-and-narrative.html` is still text-only, and `about.html` still describes a
  17-year-old in the Bay Area.

### The deploy found a bug that no amount of local testing could

Enabling Pages and then checking every asset over HTTPS turned up a 404 on
`_AAA5214-1600.jpg` — the photograph the aperture scene renders its iris over.

GitHub Pages runs Jekyll across the repository by default, and **Jekyll ignores every
file whose name begins with an underscore**. Nikon and Ricoh both prefix their
filenames with one, so nine of the ten photographs then on `main` were invisible on
the live site. A non-underscore file in the same folder returned 200, which confirmed
it in one request.

The failure mode is what makes this worth recording. The build goes green. Every page
loads. All the text is there. The photographs are simply absent, and nothing anywhere
says why. Locally it never reproduces, because `python3 -m http.server` does not run
Jekyll — so the entire site could have been rehearsed offline, exactly as planned, and
still failed in front of the class.

Fixed with an empty `.nojekyll` at the repository root, and written into the README as
a do-not-delete, because the next person to tidy up a stray dotfile would take the
photographs down again.

The general lesson, which is the one worth keeping: verifying a deploy means fetching
the deployed URLs. Checking that files exist in the repository tests a different claim
than checking that a server will hand them to a browser.
