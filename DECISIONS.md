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

## 2026-12-03 — Ticket 6: the two interactive elements from the documentation

### What this ticket is, after a false start

The first attempt at this ticket was reverted whole. It was built from the
documentation's body text, and it never opened the three *comments* in that file —
which is where the actual interactive spec lives. It also reported its verification as
clean when every check had been run with Chrome's `--allow-file-access-from-files`, a
flag that hides the fact that browsers block ES modules over `file://`. Opened normally,
the pages it "verified" rendered no navigation, no aperture scene, and dead buttons.

Two lessons, both kept: **the comments are the brief**, and **every check runs over
`http://localhost:8000`** — never `file://`, never with a flag that changes how modules
load. The baseline was re-established on `main` before any new work: nav 4, canvas 1
over HTTP; 0, 0 over `file://`.

Scope was then cut to exactly the two interactive elements in the comments. The prose
reorganisation, the guideline photographs and the deploy are separate work.

### Element 1 — shutter speed, where the metadata is the argument

Two sentences were sitting inside the shutter-speed paragraph. They did not get deleted;
they moved out and became the captions of two photographs, which is what the comment
asked for. Brandon's sentence structure and his parentheticals stayed exactly as he wrote
them — only the numbers changed, because the comments were written against different
frames than the ones we have.

The real figures, read from the files with `mdls` rather than recalled:

| | `_DSC2676` — blur | `_DSC4993` — freeze |
|---|---|---|
| shutter | 1/15 s | 1/1600 s |
| aperture | f/4 | f/2.8 |
| ISO | 100 | 2500 |

A hundred times less light, paid for by opening up a stop *and* pushing ISO twenty-five
times. That is "sacrificing light budget" in his own numbers.

The settings lines are the comparison, so they have to sit level with each other rather
than wherever each caption's text happens to end. That is a CSS subgrid: the two figures
share the row track, and `margin-top: auto` on the settings line pins both to the bottom.

**Cut:** a paragraph spelling the trade-off out in prose. Brandon's call — the two
numbers side by side already make the point, and the ISO section below does the
explaining. The interactive piece teaches; the text gets out of its way.

**Repaired on the way past:** `light-and-exposure.html` had an unclosed `<div>`, so the
browser was nesting the shutter-speed and ISO sections *inside* the aperture block. Any
figure added before that was fixed would have landed in the wrong container.

### Element 2 — the rule-of-thirds walkthrough

Four cumulative states over one photograph: the bare frame, the guidelines, a red dot on
each subject, then lines between the dots. Brandon's three narrated actions are steps
1–3; state 0 was added so the reader sees the photograph before anything is drawn on it,
which is what makes the grid feel like a ruler held up to a picture rather than a
template the picture was built from.

**Not three.js.** Nothing here is spatial — it is four marks on a flat photograph. A
canvas would cost a renderer, destroy text selection, and teach nothing extra. The two
3D scenes earn their canvases; this one would not.

**Driven by the keyboard, scoped to the figure.** Space forward, arrows both ways.
The listener is on the figure, *not* on `document`: Space scrolls the page, and a global
handler calling `preventDefault` would break scrolling for the entire site — a much worse
bug than the one it fixes. Binding to the figure forces it to be properly focusable and
announced, so the thing is keyboard-*accessible* rather than keyboard-only by accident.
There is a test for exactly this: Space still scrolls the page when the figure is not
focused.

The sequence **wraps** at both ends rather than clamping. Every state is then reachable
from every other state in both directions, and during a live demo the sequence can be run
twice without reloading.

A click on the photograph also advances a step. Keyboard-only would mean no way in on a
phone or with a mouse alone.

**State lives in CSS**, selected by `data-state` on the figure; the module only ever
changes a number. The narration lines live in the markup for the same reason — the copy
is Brandon's and should be editable without opening a `.js` file.

**Two details that are load-bearing, not taste:**

- The dots are percentage-positioned spans, not SVG circles. The overlay viewBox is
  stretched with `preserveAspectRatio="none"` to match the photograph, which would draw
  any circle as an ellipse. The connecting lines *can* be SVG, because a straight line
  between two relative points is still straight under a non-uniform scale.
- The guidelines are white with a drop shadow rather than `var(--line)`. Every other
  hairline on this site is the duotone ink, and this one deliberately is not: `--line` is
  the structure colour at 35% alpha, which vanishes completely over a bright sky and over
  a yellow shirt. A line that is invisible across half the frame cannot teach anything.

**Dot placement was settled by looking, not by arithmetic.** The spec is a red dot on
each *subject*, wherever the subject actually is — not at the mathematical grid
intersections, which is what the reverted attempt did. The hugging pair started at 68%
and was moved to 71% after a render showed it sitting off the left edge of the pair
rather than at the point of contact.

### Verification

Real key events through the DevTools protocol against the page over HTTP — not synthetic
events dispatched from a console, which would prove only that the handler exists:

- nav 4, pickers 1, figure present; 0 console errors
- Space unfocused scrolls the page 0 → 1360 px
- all four states reached forward, each narration line correct
- Space wraps 3 → 0; `←` wraps 0 → 3, then 3 → 2; `→` 2 → 3
- aperture page unchanged: canvas 1
- 420 px wide: no overflow, legend wraps

### Noted, not fixed

- At phone width the step-3 narration runs past the three-line space held for it, so the
  legend shifts down on that one step. Visible only below ~480 px.
- `favicon.ico` 404s on every page. Pre-existing, unrelated, trivial.
- If WebGL is unavailable the aperture scene throws and leaves an empty frame with no
  fallback. Ticket 5 code, out of scope here, but worth a guard before the live demo.

## 2026-12-03 — Ticket 6b: the framing figure, and the aperture split

### The framing figure

`composition.html` quoted Shore on the frame, argued active against passive across a
full paragraph, and showed nothing. The reorganisation document asked for a
Cartier-Bresson there — "A group of children play amongst rubble", Seville 1933 — and
the file was already downloaded from Magnum and sitting in `media/composition/`.

**Cut, and replaced with one of Brandon's own.** Two reasons, and the second is the
one that decided it:

1. The repo is public. Committing a Magnum-licensed photograph to it is distribution,
   and an attribution line in a caption is not a licence. Educational fair use is a
   decent argument, not a settled one, and it is not an argument worth having over a
   figure that can be made from the archive.
2. `_DSC1875` — a coach having his head shaved in a locker room, surrounded by
   teammates with their phones up — is a better example anyway. The out-of-focus
   jersey on the left edge and the shoulder on the right press inward and shut the
   scene off. That is Shore's active frame almost literally.

### Shore's terms were the wrong way round on the page

Checked against the book itself, which is on disk at
`media/sourcing/The_Nature_of_Photographs.pdf`:

> **p. 63** "For some pictures the frame is **active**. The structure of the picture
> begins with the frame and works inward… the world of the photograph is contained
> within the frame. It is not a fragment of a larger world."

> **p. 61** "For some pictures the frame acts **passively**… the photograph's
> structure implies a world continuing beyond its edges."

The page had these swapped: it called containment *passive* and openness to the world
*active*. Brandon's own draft caption for the figure had them right, so the caption
would have contradicted the paragraph three lines above it.

Fixed by swapping the two labels in place. His sentences, his order, his judgement
about which kind feels more dynamic — only the two terms moved, plus "it's frame" to
"its frame" and a duplicated "frame frame". A factual repair, not a rewrite, but it is
prose and it was flagged before it was made rather than slipped in.

The figure carries `--i:3`, the same index as the paragraph it illustrates rather than
its own. Duplicate indices are harmless to `.stagger > *` and mean the paragraph and
its photograph rise together, which saved renumbering every index below it for nothing.

### The aperture split

The old demo blurred the **entire** photograph behind the iris as the aperture opened.
That is not depth of field. Depth of field means the subject holds while everything
nearer and further softens; a uniform smear across the whole frame teaches the wrong
shape of the idea, and it was the thing a reader was most likely to carry away wrong.

Brandon's fix, and it is the right one: split the section. Left panel is the
**mechanism** — how far the blades are open, and so how much light gets through. Right
panel is the **result** — what that same opening does to how much of a scene stays
sharp. One slider drives both, because they are two readings of one number.

### How the blur works, and why it is honest

Two copies of the same photograph. The bottom one sharp, the top one blurred **and
masked** with a radial gradient so it is transparent over the subject. The subject
stays sharp because the blurred copy is simply never painted there.

It is an approximation, and the caption says so. A radial mask keys off distance from
a point in the *frame*; real depth of field keys off distance from the *camera*. For
this photograph the two line up, because the subject is compact and the clocks behind
him and the display case in front of him genuinely are at other distances. Both of
those soften, which is correct — depth of field is a band around the focal plane, not
a backdrop effect.

**Direction is why this photograph.** Blur can be added to a picture and never
removed. So the base frame has to be one with deep depth of field as shot, and the
simulation runs toward the wide end. `_R001621` — a watch repairman, GR III at 18.3 mm
and f/4 — is sharp front to back, so f/22 is the file as taken.

This turned out to be a real constraint rather than a preference. Of the 90 frames in
the archive, **67 were shot at f/2.8** and only **three** at f/5.6 or narrower. Using
the gym photograph already behind the iris would have meant the "deep" end of the
slider showing a background that was blurred in the original, labelled sharp.

### Smaller decisions

- **Both panels at 3:2**, which is the photograph's own ratio, so nothing is cropped.
  The clocks at the edges of the frame are the clearest evidence the blur is
  happening; a squarer panel would have trimmed exactly those off.
- `aspect-ratio` on `.aperture-split .scene-frame` is load-bearing. `scene-setup.js`
  sizes the renderer from the container's measured box, and a container with no
  intrinsic height collapses the canvas to nothing with no console error. Scoped to
  the split rather than changed on `.scene-frame`, because inside the split each
  column is ~350px wide at full desktop width and `.scene-frame`'s own 640px
  *viewport* query never fires for it.
- **`MAX_BLUR` dropped from 14px to 10px.** 14 was tuned when the photograph spanned
  the full content width. At half that it read as mush rather than as a soft
  background.
- The blur curve is unchanged and stays driven off `bladeOpening`, which is aperture
  *diameter*. That is the physically right curve for blur as well as for the blades —
  the blur circle of an out-of-focus point scales with the diameter of the opening, so
  most of the change happens between f/1.4 and f/4 and almost none past f/8.
- `transform: scale(1.08)` on the blurred layer is required, not decorative:
  `filter: blur()` samples transparent pixels outside the element box and pulls the
  edges inward, showing the panel background through as a pale halo. Accepted side
  effect — the transform scales the mask region by the same 1.08 about centre, so the
  sharp ellipse lands about 1% off from the sharp copy beneath. Invisible against a
  gradient edge.
- The depth-of-field readout describes **what is on screen**, not an absolute claim.
  Real depth of field depends on focal length and subject distance as well as the
  f-number, so "f/5.6 is shallow" would be false for some lenses. The direction of
  travel is always true, and that is what the demo shows.
- The sharp zone was tightened once after looking: an ellipse of 38%/44% left the
  whole left half of the frame sharp. 30%/40% at 39%/42% hugs the repairman.

### Verification

Real input through the DevTools protocol, over HTTP, same harness as the
rule-of-thirds sequence:

- canvas mounts at **354×235 CSS** (712×474 backing at DPR 2) — the 3:2 the split
  asks for, and non-zero, which is the check that catches a collapsed `.scene-frame`
- `--dof-blur` monotonic and reaching zero: f/1.4 **10.00px**, f/4 **3.06px**,
  f/22 **0.00px**; readouts "100% of the light at f/1.4 / shallow",
  "12% / in between", "1/247 / deep"
- subject sharp and both other planes soft at f/1.4, confirmed by eye at three stops —
  the one thing no numeric check settles
- 420px: both panels stack, no horizontal overflow
- `composition.html` unaffected: nav 4, Space still scrolls when the figure is not
  focused, all four rule-of-thirds states still reachable both ways, 0 console errors
- both captions' figures read from the originals with `exiftool`, not recalled

### Noted, not fixed

- The two panels are visually unbalanced — the iris is mostly paper, the right panel a
  dense photograph. Inherent to the iris design; live with it or give the left panel a
  darker ground later.
- `assets/js/scenes/focal-length.js` is still a stub. Nothing imports it, no page
  mounts it, every function returns a placeholder. Not touched.

## 2026-12-03 — Ticket 6c: one photograph, two effects

### The reported bug did not reproduce, and that is the finding

Brandon reported that the right-hand photograph never blurs on his screen. It does
blur here, and the attempt to reproduce it is worth recording because the honest
answer is "not reproduced":

- headless Chrome, **fresh** profile — blurs
- headless Chrome, **reused** profile with caching in play — blurs
- with `prefers-reduced-motion: reduce` **off**, which earlier runs had emulated and
  which kills the `transition: filter` — blurs
- measured as **painted pixels**, not just the CSS variable: the right panel screenshot
  at f/1.4 and at f/22 differ (59,814 vs 93,674 PNG bytes; blurred detail compresses
  smaller)

Safari could not be checked. `safaridriver` exists but remote automation is disabled,
and enabling it needs an admin prompt that is not mine to trigger.

**The diagnostic to settle it** is the second line under the slider — the one reading
"in between — the background softens". It is written by the same `update()` call that
sets the blur, two statements apart. If that line is **blank** on Brandon's screen, the
page is running a cached `aperture.js` from before the rewire: the old module looked
for `els.photoEl`, the current markup passes `blurEl`/`dofEl`, so old code finds
neither and writes nothing — blur dead, words dead, f-stop and light readouts still
fine, which matches the report exactly. A hard reload fixes that, and no code does.

**Worth knowing for the live demo:** a stale ES module survives an ordinary reload more
stubbornly than a stylesheet does. Open the demo in a fresh or private window.

Deliberately **not** done: version query strings on every stylesheet and module link.
That is maintenance burden on every future edit, and `python3 -m http.server` already
sends `Last-Modified` so normal reloads revalidate.

### One photograph, not two

The two panels showed different scenes — the green gym frame behind the iris, the
watch repairman on the right. Two unrelated photographs side by side read as two
separate demos. They are now the same frame, which is the whole point of the pairing:

> **Left is what the lens is doing. Right is the picture that light makes.**

A nice accident of the framing: the iris hole is centred, and the centre of
`_R001621` is the repairman's hands and the watch he is working on. Stopping down
narrows the view onto exactly the thing the picture is about.

### The left panel dims

"How much light" was the headline quantity of the section and the one thing a reader
could not see — it was carried by the size of the hole and a percentage in small type.
The scene behind the hole now darkens as the blades close.

**The curve is compressed, and the caption says so.** f/1.4 to f/22 is about eight
stops, a factor of ~250; a literal brightness curve is black from f/8 down and the
panel stops teaching anything. Instead brightness steps evenly **per stop**, floored
at 0.3:

| | f/1.4 | f/2.8 | f/5.6 | f/11 | f/22 |
|---|---|---|---|---|---|
| true light | 100% | 25% | 6.3% | 1.6% | 0.4% |
| brightness shown | 1.00 | 0.82 | 0.65 | 0.48 | 0.30 |

Even steps per stop is not an arbitrary fudge. Each stop halves the light and human
brightness perception is roughly logarithmic, so equal stops are already roughly equal
perceptual steps — this is the closest honest reading of "one stop darker" that stays
visible all the way down. The floor is the frank compromise.

`brightnessFor()` is built on the existing exported `relativeLight()` rather than on
the slider index, so it stays a pure function of the f-stop and is testable in node
beside its neighbours. Verified there: `brightnessFor(1.4) === 1`,
`brightnessFor(22) === 0.3`, monotonic across all nine stops.

**Left deliberately does not blur.** Each panel keeps one job — left the light, right
the focus — and the scene through a small hole is too cropped to read focus in anyway.

### Hardening the blur layer, without claiming it is the fix

The blurred copy was one `<img>` carrying `filter` + `mask-image` + `transform` at
once. It is now a wrapper holding an image: **mask on the wrapper, blur on the image
inside it.**

That stack of three is the combination most likely to render differently between
browsers, and Safari could not be checked from here, so splitting it is cheap
insurance. This is **not** being claimed as the cause of the report — the cause is
still unconfirmed.

It also buys accuracy for free. With the transform moved inside, the mask sits in an
untransformed box, so the sharp window now lines up exactly with the sharp copy
underneath instead of drifting by the 1.08 scale factor. The previous entry logged
that ~1% drift as acceptable; it is now simply gone.

### Verification

Cache disabled, reduced motion **off**, over HTTP:

- all three `<img>` sources identical → `_R001621-1600.jpg`
- mask on the wrapper, blur on the inner image, wrapper `transform: none`
- `--aperture-light` 1.000 → 0.733 → 0.300 and `--dof-blur` 10.00px → 3.06px → 0.00px
  across f/1.4, f/4, f/22; computed `filter` on the left photo confirmed as
  `brightness(0.733)` etc., so it is painted and not just set
- canvas still 354×235, non-zero
- 420px: panels stack, no horizontal overflow
- `composition.html` untouched: nav 4, Space still scrolls when the figure is not
  focused, all four rule-of-thirds states reachable both ways, 0 console errors

### Noted, not fixed

- **The hole shrinks faster than the dimming can show.** `bladeOpening` is driven off
  aperture diameter, which is correct physics, so by f/4 there is only a small patch
  of photograph left to be dim. The brightness change therefore reads mainly between
  f/1.4 and f/4. The only levers are raising `maxOpening` — which at 2.6 previously
  swallowed the barrel and made f/1.4 read as "no iris" — or compressing the opening
  curve, which would make the iris lie about aperture diameter, the one thing it
  currently teaches exactly right. Left alone on purpose.
- `favicon.ico` still 404s on every page. Pre-existing, trivial.

## 2026-12-04 — Ticket 6d: a second walkthrough, and the base class it forced

### The framing photograph now argues its case instead of asserting it

`_DSC1875` carried a caption claiming it was an active frame and nothing a reader could
check. The rule-of-thirds figure further down the same page proves its point by stepping
through it; this is the same kind of claim about the same kind of evidence, so it should
work the same way.

Four steps, Brandon's structure:

| | adds | says |
|---|---|---|
| 0 | nothing | look before anything is drawn on it |
| 1 | the two edge masses dimmed | the foreground, against the background |
| 2 | six dots closed into a ring | the phones build a frame that *contains* the action |
| 3 | corner brackets pressing inward | the active-frame summary he already wrote |

**Step 1 does two jobs with one mark.** Dimming the blurred player on the left and the
shoulder on the right names them as the near layer — and because it darkens the sides,
it pushes the eye toward the middle, which is the movement step 3 is about. Gradients
rather than flat panels: a hard vertical seam down a photograph reads as a rendering
fault, not as a diagram.

**Step 2 closes under the action, not across it.** Four phones plus the two foreground
masses as anchors. The phones alone would draw a canopy across the top; the foreground
masses pull the path down the sides so the last edge runs along y=78% — below the
coach's head, which spans roughly y 39–66%. Chosen over an open arc because "contains"
was the word in the brief, and because it ties step 2 back to step 1 by reusing its two
subjects as anchor points.

### Zero JavaScript

`composition-overlay.js` turned out to need no change at all. It never knew anything
about thirds: it counts `[data-step]` children, owns one number, writes `data-state`,
and binds the keys. Writing it that way was not foresight so much as not giving it
knowledge it did not need — but it meant the second instance cost nothing in logic.

### The second instance is when shared chrome stops being named after the first

`.thirds__frame`, `.thirds__narration`, `.thirds__legend` and `.thirds__dot` were all
generic behaviour wearing a specific name. Split into:

- **`.walkthrough*`** — the figure, frame, caption, narration, legend, keys, dots, and a
  single `.walkthrough__layer` for the hidden-by-default state
- **`.thirds*`** — the guideline grid and the reading-order path
- **`.framing*`** — the edge gradients, the ring, the corner brackets

`.walkthrough__layer` replaced a selector list that named each layer individually, so
adding a layer to either figure is now a markup edit. The alternative — duplicating ~45
lines under a `.framing` prefix — was lower risk but would have left two copies of the
same chrome to keep in step.

### A bug worth recording, because the failure was invisible in the source

The corner brackets were written as `.framing__corner:nth-of-type(1..4)`, copying
`.viewfinder__corner`. That works there because those four corners are the only children
of their parent. Here the frame holds **twelve** spans — two edges, six dots, four
corners — so `:nth-of-type` selected the two edges and the first two dots, every corner
fell back to auto position, and all four stacked in one pile at the bottom of the frame,
overlapping the caption.

Nothing about the CSS looked wrong. It was caught by looking at the step-3 screenshot,
which is the entire reason each step gets rendered and inspected rather than assumed.
Replaced with explicit `--tl/--tr/--bl/--br` modifiers, which cannot drift when another
layer is added.

### Verification

Real key events over HTTP:

- 2 walkthroughs on the page, 13 layers in the framing figure
- framing: all four states forward with the right narration; Space wraps 3→0, ← wraps
  0→3, → 3→0
- **isolation, which is new** — there has only ever been one of these on a page. Two
  Space presses with the framing figure focused left the thirds figure at state 0.
  That is what scoping the listener to the figure instead of to `document` was for.
- thirds after the rename: 0→1→2→3, ← from 3→2, grid opacity 1 at state 2
- Space still scrolls the page when nothing is focused: 0 → 1460
- 420px: no horizontal overflow; 0 console errors

**One false alarm, recorded so it is not re-chased.** The scroll check first reported
FAIL. The cause was the test, not the page: it ran last, after a figure had been
focused, and `document.body.focus()` is a no-op on a non-focusable body, so focus never
left the figure. Isolated three ways — fresh page, after an explicit `blur()`, and with
the figure focused — it passes, fails-to-scroll only where it should, and the harness
now calls `document.activeElement.blur()`.

### Noted

- The left edge gradient reaches 33% and lightly touches the girl in white. It is a soft
  fade and reads fine, but `--w` is set in the markup if Brandon wants it pulled back.
- Dots 4 and 5 sit within a percent or two of dead-centre on their phones. Visibly on
  them; not worth another pass.

---

## 2026-12-04 — Ticket 7: deploying, and the scope that got cut to do it

The site had never been deployed. It presented in four days. Everything below is a
decision about shipping, not about teaching, and the scope cuts are the honest part.

### No API, and no database, for serving the photographs

The question was whether the photographs needed an API and a database behind them, or
object storage at minimum. They do not, and the reasoning generalises: a database stores
rows, and photographs are files.

There is no query here. No search, no uploads, no per-user views, no state. The photo
set is fixed when the commit is made and referenced by literal paths in the HTML, and
the site makes zero `fetch()` calls, has no JSON data files, no endpoints and no forms.
An API would hand back the same fourteen files a CDN hands back, slower, from a free
tier that sleeps after inactivity — and the failure mode is a loading spinner in front
of a class while a container cold-starts. It would also reintroduce mixed-content and
CORS failures, which is the exact category that broke the 2023 site.

Object storage (S3, R2, Cloudinary) was rejected on the same grounds one tier down. It
is the right move when image payload outgrows what belongs in git — hundreds of
megabytes, or images that change without a redeploy. The served photographs total
3.4 MB against GitHub's 1 GB soft warning, about a hundredfold headroom, and the
existing split already solves the real problem: `media/` holds 372 MB of 6000x4000
originals and is gitignored, while only the `-900`/`-1600` derivatives are committed.
Remote URLs would also break the offline guarantee that vendoring three.js exists to
provide.

### Cloudflare Pages, not GitHub Pages

The requirement is a public site with private source. GitHub Pages on a free personal
plan serves public repositories only, so using it would have meant making the whole
repository — history included — public. Cloudflare Pages connects private repositories
on its free plan, which is the entire reason for the switch.

This also deleted a trap rather than patching it. GitHub Pages runs Jekyll by default,
and Jekyll silently ignores any path beginning with an underscore. Every one of the
fourteen served photographs is named `_DSC…`, `_AAA…` or `_R…`, so a GitHub Pages deploy
would have 404'd all of them while the text and layout rendered perfectly — a failure
that looks like a caching problem and would have been found, at best, the night before
the presentation. The fix there is an empty `.nojekyll` file. Cloudflare does not run
Jekyll, so no file is needed.

### Pages, not Workers, against Cloudflare's own advice

Cloudflare's Pages overview now reads "For new static sites and full-stack applications,
start with Cloudflare Workers." This project went with Pages anyway, deliberately.

That line is platform strategy, not a capability claim. Nothing in Cloudflare's
documentation marks Pages deprecated or in maintenance — it is still "available on all
plans" with Git deploys fully documented, and their own migration guide treats moving as
optional. Against that, Pages wins concretely for this site on three points: it serves
`404.html` automatically where Workers requires setting `not_found_handling` explicitly;
it needs no configuration file at all where Workers requires a `wrangler.toml` with
`name`, `compatibility_date` and an `[assets]` directory even with no script; and it
excludes `.git`, `.DS_Store` and `node_modules` on its own where Workers uploads
everything unless an `.assetsignore` is written by hand. Free-tier limits do not enter
into it: 46 files against a 20,000-file cap.

The usual argument for Workers is room to add server logic later. There is no later.
The project is finished Monday, and choosing the more capable platform for a capability
this site will never use is how a two-hour job becomes a five-hour one.

### `public/`, so the served root is not the repository root

Pages serves whatever is in the build output directory. Pointing it at the repository
root would have published `CLAUDE.md` — which quotes the professor's emailed feedback
verbatim — along with this file, the README and `design/`, all at guessable URLs. A
private repository does not prevent that; only controlling the served root does, and
Pages has no ignore-file mechanism to lean on.

So the five pages, `assets/` and `vendor/` moved into `public/`, which is now exactly
what ships. Nothing inside the site needed rewriting, because every internal path is
relative and stayed within the moved subtree — the only casualty was
`design/preview.html`, which sits outside `public/` and had its references repointed.

### What was cut, and why it is not a defect

**The darkroom.** Cut for time, not rejected. Its CSS survives, labelled inert, because
it records real contrast work and `design/preview.html` holds a working reference; the
stub script that never had an implementation is deleted.

**The focal-length scene — the second three.js scene.** This one matters, because the
approved proposal promised "at least two three.js models" and the site ships with one.
The design was fully worked out before it was cut: the trick is that changing focal
length must change `camera.fov` *and* dolly the camera so the subject holds its
on-screen size, since without the dolly it is a zoom slider that teaches nothing. The
camera distance works out to exactly `0.128788 × f` metres, so a 200mm lens stands 12.5
times further back than a 16mm one to frame a person identically — and the frame height
at the subject stays 3.0909 m at every one of the seven focal lengths, which is the
invariant that proves the dolly is right. Depth of field was to be drawn literally, as a
shaded band, rather than faked with optical blur.

It was cut because it is roughly two hours of work on the Friday before a Monday
presentation, with a reflection memo still to write, and because the site already
demonstrates interactivity and multiple modes through four other pieces: the aperture
scene, two composition walkthroughs, the shutter-speed element and the rule-of-thirds
overlay. `focal-length.js` stays in the tree as a documented stub rather than being
deleted, so the reasoning survives.

The honest handling is disclosure, not silence: the professor invited re-scoping, and
this belongs in the progress check-in email alongside the live URL.

**The audio prompt.** Always the designated first cut. The existing clip is not original
work, so it is now untracked and ignored rather than deployed — publishing someone
else's audio under this project's name was a worse problem than the 3.6 MB.

### Verification

Over a local server from `public/`, before any of this was committed:

- all five pages, both stylesheets, every module, both three.js files, the fonts and
  the photographs return 200 after the move
- no absolute paths and no parent-escaping paths anywhere under `public/`; the three
  relative climbs that exist (`../../../vendor`, `../../vendor`, `../lib`) all resolve
  inside it
- `404.html` serves, and every root-absolute target its `<base href="/">` resolves to
  returns 200

### Noted

- `composition.html` cites Reuben Radding over `http://`. Checked: the `https://`
  version fails with a certificate-name mismatch while `http://` returns 200, so
  "upgrading" it would turn a working citation into a security interstitial. It is a
  link in prose, not a subresource, so nothing is blocked. Left alone on purpose.
- `story-and-narrative.html` is still text-only — no photographs, no interaction. The
  site as a whole clears the "cannot be purely textual" bar through the other modules,
  but that page is the thinnest thing in the project and the cheapest remaining
  improvement, since `media/` already holds folders named `moments/`, `emotion/`,
  `community/` and `action/`.
- `camera.gltf` (47 KB) is still in the tree and referenced by nothing. The 3D camera
  model it belongs to is parked, not rejected. Harmless at this size.

---

## 2026-12-06 — Ticket 8: the copy pass, and two defects the deploy exposed

The site had been deployed for a day and the writing on it had not been read end to
end since before the modules were reorganised. This pass fixed that. No scenes, no
layout, no new interactive pieces — copy only, plus two bugs that only existed once
there was a live host to find them on.

### The contradiction that survived four tickets

The light & exposure intro said "the **four** key factors" and then listed **three**
in the same sentence. It had been on the page since the rebuild and nobody caught
it, including several passes that edited the paragraphs around it.

Worth recording because of *how* it got found: not by reading the diff, but by
writing out the replacement copy for the home page, which forced the same claim to
be stated twice in two places. Two statements of one fact is what made the
disagreement visible. Reading the page alone had not done it, four times over.

### What the copy pass actually changed

Every page got rewritten against a read-through. The home page names its author and
links to the about page, and gains a closing section on what a camera is — camera
obscura to digital sensor — which sets up the three exposure settings the rest of
the site teaches, so light & exposure no longer opens cold.

Light & exposure: three definitions that had been one run-on paragraph became a
list; aperture, shutter speed and ISO all got rewritten; shutter speed gained the
short-versus-long tradeoff it never had, and ISO gained real numbers and a
definition of noise.

Composition and story & narrative mostly *lost* text. Two sentences on composition
pointed at photographs that are not in the archive any more ("here, the two wide
recievers...") and have been deleted rather than left pointing at nothing. Story &
narrative lost its thinnest section and had a paragraph that contained two flattened
headings turned back into a list.

One deliberate rename: the shot-list category "Decisive Moments" became "Candid
moments", because the paragraph above it now *defines* the decisive moment as
Cartier-Bresson meant it, and having the same words mean two things on one page is
worse than having two names.

### Keeping the aperture caption honest

The rewritten caption dropped the sentence admitting that the panel's brightness
range is compressed and its blur is simulated from a single frame. A shortened
version was put back.

The reasoning is that the panel is the most persuasive thing on the site, and
without that sentence it presents a simulation as a measurement. A reader who later
learns that f/22 at a fixed shutter would be nearly black has been misled by
omission. One sentence is a cheap price for the demo staying truthful about what it
is, and this site is graded on the science being right.

### Attribution, moved rather than deleted

The typeface and design credits came off the about page as an editorial call. The
Inter attribution was restored in the README instead.

Checked rather than assumed: the SIL Open Font License requires the licence text to
travel with the font *files*, not a visible credit on the page, and
`public/vendor/fonts/OFL.txt` ships and is served. So compliance never depended on
the about page. Credit still belongs somewhere, and the README has room.

### Two defects that only a real host could show

**The 404 page was uploaded and never served.** A miss returned a bare 404 with a
zero-byte body. The cause traces back to a choice made two days earlier: this
project was planned for Cloudflare *Pages*, which picks up `404.html` on its own,
but Cloudflare's dashboard deployed it as a *Worker* with static assets, which
requires `not_found_handling` to be set. The wrangler config Cloudflare generates at
build time sets only `assets.directory`. Committing `wrangler.jsonc` is what makes
the setting survive a rebuild.

The deeper lesson is that the Pages-versus-Workers decision was made carefully, with
reasons written down — and then the platform quietly routed around it. The reasoning
held; the assumption that choosing Pages meant *getting* Pages did not.

**The navigation never marked the current page.** Workers canonicalises
`/about.html` to `/about`, so `location.pathname` yielded `"about"` while `PAGES`
still listed `"about.html"`. They never matched and `aria-current` was set on
nothing.

This is the most instructive bug of the project, because every link still worked.
The only visible symptom was the active page losing its underline, which reads as a
style choice rather than a fault. The real cost was invisible: `aria-current` is how
a screen reader announces which page you are on, so the accessibility feature failed
silently while the sighted experience looked merely different.

Fixed by normalising both sides of the comparison rather than pinning the URL shape.
Setting `html_handling: "none"` would have fixed it in one line, but that option also
governs whether `/` resolves to `index.html`, and breaking the site root two days
before a presentation to avoid a small JavaScript change is the wrong trade.

### Verification

A structural harness over all six pages rather than eyeballing a diff: tag balance,
17 strings that must be gone, 18 that must be present, and every internal link
resolving to a real file. It earned its keep immediately — story & narrative's `meta
description` still advertised the "physical context" section that had just been
deleted, which no amount of reading the rendered page would have surfaced.

`buildNav()` was exercised over eight cases covering both URL shapes, because the
nav bug cannot be reproduced locally: a local server serves `/about.html` directly,
which always matched. Testing the thing that only breaks in production required
testing the function, not the page.

### Noted

- `focal-length.js` stays as a documented stub. Still imported by nothing.
- `camera.gltf` deleted — unreferenced since the 3D camera model was cut.
- The progress check-in email to the professor is drafted in `PROGRESS-EMAIL.md`,
  outside `public/` so it is not served.

---

## 2026-12-06 — Ticket 9: the colour pickers come out, and a deploy that lied

### The pickers are gone

The nav carried two colour inputs and a reset button that recoloured the entire
site at runtime. `theme.js` has a long header defending them: on a photography
site a live recolour "is not decoration — it demonstrates that colour is always
read in context, which is the Composition module's subject."

That argument is still true, and the controls are gone anyway. They were the first
thing in the nav on every page, and for a reader arriving to learn what an f-stop
is, a pair of colour swatches is a question to answer before the writing starts.
The strength of an idea in isolation is not the same as its value in the position
it occupies.

`theme.js` went with them, along with the `.pickers` CSS. Nothing else imported it,
and `initTheme()` already no-opped when the inputs were missing, so the removal
touched nothing it did not have to.

### One listener left deliberately dormant

`scene-setup.js` listens for `themechange`, and `theme.js` was its only dispatcher.
That listener now never fires.

It stays. Materials still read the duotone tokens when they are *built*, which is
the part that makes the scenes match the page; only the live recolouring is gone.
Deleting the listener means editing working three.js code two days before a live
demo to remove something that costs nothing at runtime, and that is a bad trade at
any time and a worse one now. Its header says so explicitly, because dead-looking
code with no explanation is how a future reader talks themselves into a risky
cleanup.

### The deploy that reported success and shipped nothing

The part worth carrying into the memo.

Brandon looked at the live site and reported three faults: a section that should
have been deleted was still there, the about page had not been changed, and the
colour controls needed removing. Two of the three were already fixed and had been
for an hour. The site was serving a build from before the merge.

Checked rather than assumed: `origin/main` had the new copy, the live site did not,
and a cache-buster returned the same stale bytes — so not an edge-cache artifact.
Thirty minutes after the merge, still nothing.

What makes this worth recording is the shape of the failure rather than its cause.
Every signal in the loop said success. The pull request merged cleanly. The commit
was on `main`. The local checks passed. Nothing anywhere reported an error. The
only thing that was false was the assumption joining them — that a merge reaches
the site — and nothing in the system was responsible for checking it.

It also produced a specific and avoidable cost: time spent re-reading diffs for
bugs that did not exist, because the report came from the deployed artifact while
the fixes lived in the repository. A verification step that reads the live URL
rather than the local tree is the only thing that distinguishes those two cases,
and it is the step that was missing.

### Noted

- The composition essay's Stephen Shore footnotes stay on the about page. The
  module quotes a published book and cites it inline; the footnotes are what make
  those quotes attributed rather than lifted.

---

## 2026-12-17 — Ticket 10: the polish pass, and the deploy that was never automatic

### Three polish changes, aimed at one piece of feedback

The professor's note on this project asked what the user should come away with. The site
never said. A `.takeaway` component — a label plus a one-sentence promise — had been
designed, styled in `components.css` and used once in `design/preview.html`, then never put
on a shipped page. The CSS was styling nothing. All three modules now open with one.

Alongside it: nine copy defects fixed on `composition.html`, the longest page on the site
(`ascepts`, `how your eyes moves`, `photographs's`, `appearence`, `specfic`, a doubled
`will tell emphasize`, a stray em dash after the first word, a missing terminal period, and
one ungrammatical clause about Shore that needed rewording rather than respelling). Errors
only — the informal voice and lowercase headings are deliberate and were left alone.

And a prev/next pager at the foot of each module, since movement between modules had been
nav-only. It is built from the existing `PAGES` array in `nav.js` rather than hand-copied
into three files, and reuses `normalisePage()` so it survives Cloudflare canonicalising
`/composition.html` to `/composition` — the same canonicalisation that silently broke
`aria-current` in Ticket 8.

### The root cause behind both stale deploys

Ticket 9 recorded a merge that did not reach the site and concluded that the missing piece
was "a verification step that reads the live URL rather than the local tree." That was the
right diagnosis of the *symptom*. The cause was simpler and worse.

PR #11 merged at 23:11 UTC. Twenty minutes later the site still served Ticket 9's build.
Probing the live URL dated the deployed bundle exactly: `normalisePage` present, colour
pickers gone, `/404` serving a real 2,145-byte page — December 6. A cache-buster returned
the same bytes on a `max-age=0, must-revalidate` response, so the origin was serving old
content, not an edge cache holding it.

Then the fact that settled it: **no commit in this repository has ever carried a Cloudflare
check run or commit status.** Every recent commit reports `checks=0 statuses=0`. There is no
`.github/workflows`, no `package.json`, and the only GitHub deployment record is a
`github-pages` one from December 3 — before the host switch. Cloudflare's deployments list
showed nothing since December 6, and December 6 had reached the site only because it was
deployed by hand.

So this project never had continuous deployment. It had a README claiming it did:

> Cloudflare, connected to this repository, serving the `public/` directory from `main`.
> Every merge to `main` redeploys.

That sentence is why both incidents were expensive. A false belief about the pipeline turns
every investigation toward the code — on December 6 it cost time re-reading diffs for bugs
that did not exist, and today it started as "why doesn't the pager appear" when the pager
had never been published. Documentation that describes an intention as if it were a fact is
worse than no documentation, because it is load-bearing in exactly the moment it fails.

### The fix, and why a workflow rather than the dashboard

`.github/workflows/deploy.yml` publishes with `wrangler-action` on every push to `main`.
Reconnecting Cloudflare's dashboard Git integration would have been fewer clicks, but it is
invisible state that has already failed twice here without surfacing an error anywhere. A
workflow is in the repo, reviewable in a diff, and reports a pass/fail check on the commit —
the feedback signal missing from every commit in this project's history.

The workflow's last step is the one Ticket 9 asked for: hash `public/assets/css/components.css`
locally, re-read it from the live URL with a cache-buster, and fail if the two never match
within ten attempts. It compares content rather than any particular feature, so it keeps
working as the site changes. Success is defined as *the live URL serving this commit*, not
as `wrangler` exiting zero — which is precisely the gap both incidents fell through.

### Noted

- The site went live today via a manual dashboard retry, ~21 minutes after the merge. That
  confirmed the diagnosis rather than closing it: a human still had to press a button.
- `focal-length.js`, the stub for the cut second three.js scene, stays exactly as it is.
  Leaving it is a decision, not an oversight.
