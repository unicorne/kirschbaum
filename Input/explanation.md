# Website

Input: CV, Transcript of Records, Project list, some text info
Output: Website for my company
Focus: Needs to be extremly impressive, well structured professional, well designed. Good for a pitch. Should still not feel overwhelming.

# Landing page

- Eye catcher, who am i, what am i doing
- Visually appealing, animations

# Projects & Knowledge (Skills)

#### General

- a project has a structured format. At least containing Topic, description, Timeframe, companies, tags (like speech2text, automotive, … )
- A skill has also a structured format. At least containing title, descirption, and we can reference projects, the description parts needs to be multistructural
- So we can easily expand this in the feature

## Animation Framework

Herzstück des projekts

**Approach:** Hybrid — Canvas 2D for visuals, GSAP (optional) for UI orchestration. Each animation is a pure function with zero dependencies beyond a shared token system and three helper functions.

**Core architecture:**

- **Design token system** — a single `T` object holds all colors (6 primary: blue, cyan, green, red, amber, purple), glow variants, background shades, and 3 text tiers (text, textSec, textMut). It also holds responsive flags (`T.mobile`, `T.dprCap`) derived from viewport width and device pixel ratio. Every animation uses only these tokens. To retheme the entire site, you change one object.
- **Three shared helpers** — `drawGrid` (background grid), `drawGlow` (radial glow effect), `drawLabel` (monospace text). These cover ~80% of repeated canvas operations and enforce visual consistency.
- **Pure draw functions** — each animation is `draw(ctx, width, height, time)`. It receives the 2D canvas context, the current dimensions, and elapsed time in seconds. No external state, no framework coupling. The function draws one frame — the animation loop calls it 60 times per second.
- **Structured specs** — each animation has a metadata object with id, title, subtitle, tags, palette, and description. The UI reads these to render cards, labels, and detail views. The spec is data, the draw function is behavior — they're paired but decoupled.
- **Standardized animation loop** — a reusable runner handles `requestAnimationFrame`, retina/DPR scaling (capped on mobile via `T.dprCap`), canvas resizing, and passing elapsed time to the draw function. Same loop for every animation.

**Mobile responsiveness:**
Draw functions check `T.mobile` to adapt per frame:

- Reduce particle counts by ~50%
- Increase minimum font sizes (11px+) and dot/node sizes (1.5x)
- Skip `shadowBlur` (expensive on mobile GPUs)
- Simplify or skip `drawGrid`
- Cap DPR at 2 to limit canvas backing buffer size

This stays within the framework — no architectural change, just conditional logic inside draw functions reading from the same token object.

**Adding a new animation:**

1. Write a spec object (title, tags, description)
2. Write a `draw(ctx, w, h, t)` function using `T.color.*`, `T.mobile`, `drawGrid`, `drawGlow`, `drawLabel`
3. Register both in the renderer

**LLM generation prompt pattern:**
Give an LLM the token object, the three helper function signatures, and a description of what to visualize. Constrain it to output a single `draw(ctx, w, h, t)` function. The fixed interface + limited palette makes output consistent and pluggable without manual adjustment.

**Why this works:**

- Canvas 2D runs everywhere, no build step, no WebGL compatibility issues
- Pure functions are trivially testable — render to an offscreen canvas, screenshot, compare
- The token constraint prevents visual drift across animations
- Each animation is one file/function — can be developed, tested, and previewed in isolation
- Mobile adaptations live inside the same draw functions, no separate mobile codebase
- GSAP layers on top only when needed (page transitions, scroll triggers, text reveals) — it orchestrates, Canvas renders
- Example animations I want a few examples
    - A Anomaly detection
    - A neural network flow
    - A time series forecast
    - A audio/speech2text
    - A text rewriting with a specific command (make it more sarcastic, like a pirate)

#### What i do page

- Shows some of my expertise field. Here the main animations are shown

#### Project Overview

- History of my work (Bosch, IBM, Projects)
- Shows the projects, well structured, if you select  something pops up, is expanding, showing the project description along the animation

# Own projects

- here I wnat to display some hobby projects. Maybe some small games, live visualizations, analaytics from sports, …
- also expandable. But we need a flexible way of showing different things

# More about me

- CV
- Prices I won (Reinfocement Learning and Self Driving Cars challenge) both with videos showing
- My patent, prizes from school
- Shows more technical skills (python, databases, …)
- Showing my badges

# Contact

- should also be at the front page, dedicated part here

## Styling

- The coloring schould be expandable. But we need a consistent and appealing color scheme. The color scheme needs to match human preferences, certain combinations match well.
- The font is often underestimated. Not only the font also the spacing, boldness and all. This needs to be customizable and consitent across all parts of the website
- Style, vibrant but not unprofessional
- 

## General considerations

- Needs to work on mobile as well! This is a key requirement.
- Lots of flexibility here. You can probably do that better than me. Nothing is certiain. everything up for debate. The only certain goal is to build the perfect website
- In general the way of using structured elements (like a project, skill, animation)
- Design Principles are a good way to have a longlasting great website
- Most of the stuff is frontend. Great if we can deploy everythign fast and cheap.
- But also be prepared to connect api endpoints and have a backend for future stuff
- Overall I want to create a great flow. The visitor should feel clearly impressed, guided but also in control.
- Apple does does really good
- This website needs to be better than from my competition

# WHat is missing as input:

last project from me:
01.2026-06.2026 : FollowFlash: Build a AI Startup for AI reply generation for Social Media:x

