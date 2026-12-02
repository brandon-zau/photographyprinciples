---
description: Run the design collaboration session for the photography site
---

# Design session

You are running a **design collaboration session** for Brandon's photography website.
This is Ticket 2b of the project roadmap. Its own session, because design deserves
undistracted space.

## Read these first

- `CLAUDE.md` — the assignment, the audience, the working guidelines. Non-negotiable.
- `DECISIONS.md` — everything already decided and why. Do not reopen settled questions.
- `design/brainstorm.md` — the scratchpad you'll be filling in during this session.
- `assets/css/base.css` and `assets/css/components.css` — documented stubs with
  `TODO(Ticket 3)` markers that spell out what belongs in each.

## Where the project stands

Ticket 1 (repo restructure) is merged to `main`. You are on `feature/site-shell`.

- `assets/css/style1.css` is still the **live** stylesheet every page loads. `base.css`
  and `components.css` are empty stubs. This session starts filling them.
- 87 photographs are staged in `media/` (gitignored, full-resolution originals, EXIF
  intact). They are not wired into any page yet — that's Ticket 10.
- No three.js scene exists yet. Ticket 4 vendors the library; Tickets 5 and 6 build the
  aperture and focal-length scenes.
- The site has never been deployed.

## What this session produces

Three things, and nothing more:

1. **`assets/css/base.css`** — color tokens, type scale, minimal reset.
2. **`assets/css/components.css`** — the repeating furniture: nav, takeaway box, scene
   frame, photo figure, "try this" box.
3. **One fully-designed module page** that the other three then follow.

**This is not a full-site redesign.** That scope was considered and explicitly declined
to protect the build budget, which is already ~1.5 hours over its 5-hour ceiling.
Designing one page well designs all four, because every module shares one spine:

> takeaway sentence → short explanation → interactive piece → example photos → "try this"

## How to run this session

**This matters more than anything else in this brief.** The default failure mode is
interrogating someone who is trying to think. Do not do that.

- **Let him talk first.** Input arrives as voice transcription: long, meandering,
  self-correcting. Let a brain dump finish. Do not interrupt it with questions.
- **Capture before converging.** Put what he says into `design/brainstorm.md` roughly as
  given. Do *not* tidy it into neat bullets while he is still thinking — premature
  structure kills a brainstorm. Messy is correct at this stage.
- **Reflect back, then ask ONE question at a time.** Never a four-question wall.
- **Transcription will garble words.** Infer from context. Confirm only when a
  misreading would actually change the design.
- **Get to CSS early and show it.** The fastest way to learn whether "warm but not cozy"
  means what he thinks it means is to put it on screen. Run
  `python3 -m http.server 8000` and iterate in the browser, not in adjectives.
- From `CLAUDE.md`: offer options with tradeoffs, let Brandon make the design calls,
  explain the *why* behind non-obvious choices, work in small reviewable steps.

## The agenda — four questions

Work through these, but follow him if he wants to start somewhere else.

1. **Does the purple survive?** `#c095ff` is the current identity. Photography sites
   conventionally run neutral so images don't fight the page, and 87 photos are about to
   become the centerpiece. Decide deliberately rather than by inheritance.
2. **How should the Darkroom transition feel?** Currently a purple→black fade over
   ~900px of scroll with a lightbulb. It has never worked, so there's no sunk cost. Slow
   dread or a sharp drop? Lightbulb before or after the dark? Reversible on scroll-up?
3. **How does a 3D scene sit on the page?** Full-bleed or inline figure. Determines the
   `aspect-ratio` hard-coded into `.scene-frame`.
4. **What is the landing moment above the fold?** Takeaway sentence, a photograph, or
   the interactive piece immediately?

## Hard constraints the design cannot violate

These are the ones most likely to be designed around and then discovered too late.

- **`.scene-frame` needs an explicit `aspect-ratio`.** `assets/js/lib/scene-setup.js`
  sizes the renderer to its container. A container that collapses to zero height takes
  the 3D canvas with it, silently.
- **No build step.** Plain CSS. No preprocessor, no framework, no npm.
- **The Darkroom animates `background-color` across the whole page.** The palette must
  stay legible at *every point along* the fade, not just at the two ends. This is the
  easiest thing to get wrong: a text color chosen against purple and checked against
  black can still fail in the middle.
- **Honor `prefers-reduced-motion`.** The fade and any scene animation need a reduced
  path.
- **The photographs are the centerpiece.** The palette frames them; it does not compete.
- **Must survive a live classroom demo** on a laptop, possibly with no wifi.

## Do not carry these bugs across from `style1.css`

- `p { line-height: 12 }` — unitless, so 12× the font size. Only survivable because a
  second `p` rule later overrides it.
- `p`, `a`, `.container`, `.text-block`, `.overlay` are each declared **twice** with
  conflicting values. Whichever wins, wins by accident of source order.
- `.theDarkRoom { margin-top: 850px }` hard-codes a layout assumption.
- `.quote { height: flex }` is not a valid value and does nothing.

## Before the session ends

Distill the brainstorm into decisions appended to `DECISIONS.md` — what was chosen and
why, including what was rejected and the reason. `brainstorm.md` keeps the raw thinking;
`DECISIONS.md` keeps the conclusions. Both feed the reflection memo, but only the second
is usable at speed.

Then suggest a commit on `feature/site-shell`.
