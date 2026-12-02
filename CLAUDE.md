# CLAUDE.md — Assignment 4: Interactive 3D Photography Science Website

## Context
This is a **rhetorical, multimodal composition** for a writing course, not a typical software engineering project. The site is graded on how well it communicates photography science to a lay audience through multiple modes (written, visual, interactive, possibly audio). Clarity, audience awareness, and deliberate design choices matter more than technical complexity.

**Due: Tuesday, December 8, 2026** (presented in class for small-group critique).

**Time budget: ~5 hours of Brandon's work, total.** Weigh every feature decision against that. Prefer fewer, finished, well-explained pieces over many half-built ones.

## Learning goals
Beyond the grade, this project is a deliberate learning opportunity for Brandon in:
- **Web development:** HTML, CSS, JavaScript, three.js, deployment
- **Proper software engineering practice:** clean project structure, readable code, meaningful commits, incremental working milestones, testing in the browser before moving on
- **Prompting and AI-assisted development etiquette:** clear task scoping, reviewing and understanding generated code before accepting it, keeping the human in the loop on decisions

How to support this:
- Explain *why* behind non-obvious code and architecture choices, briefly.
- Work in small, reviewable steps. Don't dump large unexplained changes.
- Suggest good commit points and commit messages.
- When Brandon's prompt is vague, ask a clarifying question or point out how it could be scoped better.
- Let Brandon make the key design and content decisions; offer options with tradeoffs.

---

## 1. Assignment description

**Major Assignment #4: Self-Guided Project**

Students act as authors of rhetorical spaces and choose their own project (public science article, digital/multimodal science piece, game adaptation, etc.). Effort should match the hours invested in other major assignments. Project and grading are decided in discussion with the professor.

Steps:
1. Propose the project to the professor for scoping. **(Done — approved, see Section 4.)**
2. Build the project, emailing the professor **at least once** with a progress check-in.
3. Write an **extended reflection memo of 2–4 pages** discussing the project ("the usual elements explored in more depth").
4. Present the project to a small group for critique. **Due in class on the day of the presentation workshop (Dec 8).**

Spec:
- Discuss project idea with the professor ✅
- Demonstrate ability to compose in different modes (visual, sonic, interactive, etc.)
- Project **cannot be purely textual**
- 2–4 page memo in place of the usual 1–2 page memo

---

## 2. Done criteria

**Website (the deliverable)**
- [ ] Deployed at a public URL that works on a laptop browser for the in-class presentation (e.g., Netlify / GitHub Pages)
- [ ] 3–4 developed modules (chosen from: Light, Exposure, Camera Technology, Composition & Visual Perception, Story & Narrative)
- [ ] At least **two working three.js 3D models/scenes**
- [ ] Multiple modes present: written explanation + visuals (diagrams/photos) + interactive elements (3D and/or 2D)
- [ ] Each module has a clear takeaway for a non-expert ("what should the user come away with?")
- [ ] Consistent navigation and visual design across modules
- [ ] Science is accurate and explained at a lay level

**Stretch (only if time remains)**
- [ ] Short narrated audio walkthrough(s). The professor explicitly said to save this for last so it can be cut.

**Process / course requirements**
- [ ] At least one progress check-in email sent to the professor
- [ ] 2–4 page reflection memo written (last roadmap item, see Section 5)
- [ ] Ready to present and demo to small group on Dec 8

---

## 3. Project proposal (as sent)

> I'd like to propose my idea for Assignment 4 and get your feedback on scope.
>
> The site would be organized into modules: Light, Exposure (aperture, shutter speed, ISO), Camera Technology (lenses, focal length, sensors), Composition and Visual Perception, and Story and Narrative.
>
> Modes: A central feature is 3D interactivity built with three.js, a JavaScript library for rendering 3D graphics in the browser. Examples include:
> - A 3D camera model users can rotate and "open up" to trace light from the lens to the sensor
> - Animated aperture blades that open and close as users change the f-stop
> - A 3D scene with a virtual camera where users adjust focal length and focus distance to see depth of field and perspective change in real time
>
> Alongside the 3D elements, the site will use original diagrams and example photographs, plus 2D activities such as an exposure simulator and composition overlay. I can also add short narrated walkthroughs for a sonic component if you think that would strengthen it.
>
> Rhetorical focus: The challenge is designing a space where the audience learns by doing, which means deliberate choices about navigation, layout, and how much scientific detail to reveal at each level. The 3D models let me show spatial concepts, like how light bends through a lens, that are hard to communicate in text or flat images.
>
> To keep the workload comparable to other major assignments, I'd plan for 3-4 developed modules with at least two three.js models. I'm happy to adjust the scope and discuss how the project will be evaluated based on your input.

The 3D examples above are **options, not commitments**. Pick whichever two (or more) best fit the time budget.

---

## 4. Professor feedback

> This is very reasonable. As for scope, I think your current plan is reasonable but if you find yourself struggling, we can always re-think things. As you work, you might think about what you want the user to come away with, and what mix of writing/audio and modeling helps you best accomplish that. (I like the audio idea but I'd save it for last if I were you - it makes it easy to scope back if you don't have time for it.)

**What this means for the work:**
- Scope is approved as-is; there's room to cut if needed.
- Design every module around a **user takeaway first**, then choose the mode (text, diagram, 3D, audio) that best delivers it. Don't add 3D just because it's cool.
- Audio is the **first thing to cut**. Build it last, if at all.

---

## 5. Working guidelines

**Tech constraints**
- Plain HTML, CSS, and JavaScript. No build step or framework unless clearly worth the time.
- three.js loaded from a CDN with a pinned version. Use simple geometry (cylinders, boxes, planes) over imported models unless a free model saves real time.
- Must run reliably in a browser during a live class demo. Avoid fragile dependencies.
- Existing starting-point repo (an earlier photography learning site): https://github.com/brandon-zau/photographyprinciples. Reuse what helps. This history is context only; don't reference it in any audience-facing or course-facing writing (memo, site copy).

**Roadmap priority order**
1. Site shell: navigation, layout, shared styles
2. Two three.js scenes, fully working
3. Written content + visuals for 3–4 modules
4. 2D activities (exposure simulator, composition overlay) if time allows
5. Deploy and test for the live demo
6. Audio walkthrough, if time allows
7. **Reflection memo (2–4 pages)** — worked on together as the final item

Give each roadmap task a rough time estimate and keep the build total near 5 hours. Flag anything that risks blowing the budget and propose a cheaper alternative. Also slot in the progress check-in email to the professor partway through.

**Content**
- Audience: curious beginners with no physics or photography background.
- Keep explanations short; let the interactive pieces do the teaching.
- Flag any scientific claim you're unsure of rather than guessing.

**Reflection memo**
Throughout the build, keep a running **decision log** (e.g., `DECISIONS.md`): what was built, what was cut and why, why a given mode was chosen for a given concept, and how the audience shaped choices. At the end, use it to help Brandon outline and draft the memo. The memo should stay in Brandon's voice and reflect his actual reasoning.

---

## 6. Open items
- [ ] Choose final 3–4 modules
- [ ] Choose which two three.js scenes to build
- [ ] Build the roadmap with time estimates
- [ ] Schedule the progress check-in email
