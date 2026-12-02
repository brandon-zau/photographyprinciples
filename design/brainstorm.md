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

>

---

## 2. How should the Darkroom transition feel?

Currently a fade from purple to black over ~900px of scroll, with a lightbulb that
appears. It has never actually worked, so there is no sunk cost in how it behaves now.

Slow dread, or a sharp drop at one moment? Does the lightbulb arrive before the dark or
after? Is it reversible on scroll-up, or does it stay dark once entered?

This is the most rhetorically loaded element on the site — the page *becomes* its
subject rather than describing it.

>

---

## 3. How does a 3D scene sit on the page?

Full-bleed edge-to-edge, or an inline figure that the text flows around?

Not cosmetic: `scene-setup.js` sizes the renderer to its container, so this answer
becomes the `aspect-ratio` hard-coded into `.scene-frame`.

>

---

## 4. What is the landing moment above the fold?

First screen of a module page. The takeaway sentence alone? A photograph? The
interactive piece immediately?

>

---

## Anything else

Reference sites, feelings, things that annoy you about the current site, half-formed
ideas worth keeping.

>
