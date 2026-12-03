# Design brainstorm

Raw notes from the design session. This is a scratchpad, not a document — messy is
fine, contradicting yourself is fine, changing your mind halfway is the point.

Decisions that come out of this get distilled into `DECISIONS.md` at the end.
This file keeps the thinking; that file keeps the conclusions. Both matter for the
reflection memo, but only this one captures *why* an idea was rejected.

---

## 1. Does the purple survive?

`#c095ff` is the current site's whole identity. It is also an unusual choice for a
photography site — the convention is neutral grays and blacks, specifically so the
photographs don't have to fight the page. 87 photos are about to become the centerpiece.

Worth deciding deliberately rather than by inheritance.

> I do like the purple. I want the design to be characterized by somewhat whimsical,
> fun, interesting. Maybe have it as a white website and then accent colors like this
> purple, or like a deep kind of red. Playful but educational. Minimalistic, clean,
> simple. Kind of reminds you of Apple design. Doesn't have to be anything crazy and
> over the top, but it should be kind of human.
>
> **No gradients.** None of the Claude Code bullshit design where there's a lot of
> gradients. Clean, simple, minimalist are the keywords.
>
> So the purple surviving is fine — but as an *accent*. The main color converts to an
> off-white, eggshell kind of off-white.

**Fell out while capturing:** `#c095ff` on eggshell is roughly 1.8:1 contrast. It
cannot carry text or links. So the purple splits in two — a darker purple that can do
work, and the inherited `#c095ff` kept for decoration on dark backgrounds, which is
where it was always more flattered anyway.

**Also fell out:** the deep red *is* the safelight. It isn't an arbitrary second accent
— it's the darkroom. Free rhetorical argument, costs nothing.

---

## 2. How should the Darkroom transition feel?

Currently a fade from purple to black over ~900px of scroll, with a lightbulb that
appears. It has never actually worked, so there is no sunk cost in how it behaves now.

Slow dread, or a sharp drop at one moment? Does the lightbulb arrive before the dark or
after? Is it reversible on scroll-up, or does it stay dark once entered?

This is the most rhetorically loaded element on the site — the page *becomes* its
subject rather than describing it.

> Slow dread would be nice, and the lightbulb arrives before.
>
> I was thinking of having a button that is like a 3D lightbulb with a string you pull
> on, and that triggers the red safelight darkroom session — like exposure as a cool
> thing to do. And whenever you pull on the light, it turns from the exposure lesson to
> the other lesson, something like that.

So the light is **navigation**, not just an effect. Pulling it both changes the room and
changes the subject.

**Problem found with the original whole-page fade:** if the background goes
eggshell → black, the text has to go black → eggshell, and at the midpoint both are
mid-gray and the text disappears. Checking the two endpoints would never catch it.

**Way out:** stop cross-fading. Give the darkroom a hard boundary and its own
full-height section. Inside it, text is *always* light; the background deepens
safelight red → near-black. No midpoint to fail, no state to desynchronise, and the
"bulb before the dark" ordering becomes literal — you pull the string in the lit room,
the safelight comes on, then it deepens.

Reversible on scroll-up for free, because the only state is scroll position.

---

## 3. How does a 3D scene sit on the page?

Full-bleed edge-to-edge, or an inline figure that the text flows around?

Not cosmetic: `scene-setup.js` sizes the renderer to its container, so this answer
becomes the `aspect-ratio` hard-coded into `.scene-frame`.

> The idea was to integrate the 3D model *with* text. Example: a 3D model of a camera, a
> cartoon kind of camera, with an accessible entry point — click on the viewfinder and
> it zooms in, takes you in as if you were looking into a viewfinder. It transitions
> into a new viewfinder page where it renders the lesson on composition. You scroll
> through it and it has the border as if you were looking through a camera lens. On the
> bottom it would have your exposure, your white balance, a glass rendering of some
> composition lines, and then the text you can scroll with images embedded — all the
> information I already wrote down in my 2023 first pass.
>
> I kind of want that to be the theme of how we integrate 3D scenes for this website.

**Feasibility, costed:**

| Piece | Verdict | Rough cost |
|---|---|---|
| Clicking a 3D object | Easy, `Raycaster` on click | 20–30 min |
| Camera flying in to "enter" the viewfinder | Lerp position + lookAt in the render loop, no library | 30–45 min |
| **The viewfinder lesson page itself** | **Needs no three.js at all** — CSS + SVG over scrollable HTML | ~30 min |
| HTML labels pinned to 3D points | `vector.project(camera)` → absolutely-positioned div, ~15 lines | 15 min |
| A cartoon camera that looks *intentional* | The money pit. Stylized vs. unfinished is many small adjustments | 60–90 min+ |
| Pull-string lightbulb | Charming, but a fourth 3D build | 45–60 min |

The best part of the idea — the viewfinder framing — is the cheapest part of it.

**Resolved:** inline figure in the content column, not full-bleed. The viewfinder chrome
already does the immersive work, and full-bleed 3D would compete with the 87
photographs. `aspect-ratio: 16 / 10`, `4 / 3` under 640px.

---

## 4. What is the landing moment above the fold?

First screen of a module page. The takeaway sentence alone? A photograph? The
interactive piece immediately?

> The first screen — and maybe the only screen of the landing site — is a camera you can
> move about. A 3D model with different entry points. The viewfinder, as discussed. A
> button where you can click on previous photos, which brings up a gallery of my work.
> In front it would point toward the lens, and that would talk about light and aperture
> and camera technology. Another button for the screen to talk about another module.

**The scope fork, and the call:** four 3D builds were now on the table (camera hub,
pull-string bulb, aperture, focal length) against a budget already ~1.5h over its 5h
ceiling. And `DECISIONS.md` had already set the bar that a scene must *teach something
text teaches badly* — the camera hub is navigation, which is a weaker claim.

Chosen: **flat SVG camera hub with clickable hotspots, real CSS viewfinder framing,
and the two three.js scenes stay aperture + focal length.** Roughly 90% of the felt
experience for roughly 25% of the cost, and the 3D budget stays on the teaching.

Rejected: the hub as a third three.js build (~2–3h, and the piece most likely to look
unfinished on demo day); swapping focal length out for the hub (loses the scene that
shows how focal length changes near/far relationships).

Deferred, not dead: the pull-string bulb, as SVG + a CSS transform if time appears.

---

## Anything else

Reference sites, feelings, things that annoy you about the current site, half-formed
ideas worth keeping.

> Apple. Clean, simple, minimalist, human. Playful but educational. No gradients.
