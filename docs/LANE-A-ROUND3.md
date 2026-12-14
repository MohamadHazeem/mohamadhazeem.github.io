# Fix round 2, lane A: particle world, preloader, map

Read `docs/SITE-V2-REVIEW-2.md`: an independent review scored the site 6.5 by its lowest-criterion rule, about 7.8 on
average. The target is 8.5+ on every chapter. Lane B is fixing the HTML/CSS chapters in parallel.

## Files you own
`js/webgl.js`, `js/intro.js`, `js/map.js`, `js/world-masks.js`, plus new files under `assets/geo/`. **Do not edit**
`index.html`, `css/style.css`, `js/app.js`, `js/gallery.js` or `js/chat.js`. Lane B keeps these placeholders and may
resize them:
- `#home .model`;
- `#impact .number-art`;
- `#architecture .carousel`;
- `#contact .monogram`.
Follow their boxes. On phone, lane B moves `.monogram` behind the contact heading; render it at the opacity the
element's computed style gives (read `getComputedStyle(el).opacity`).

## Do all of this
1. **Preloader [00]:**
   - The MH must visibly form from particles: points fly from random positions to the `#mark` path over about 0.9 s
     (ease-out-expo), then hold. No grainy stencil fill: sample the outline edges more densely, so the letterforms
     are crisp.
   - Count to "660+" (the "+" appears at the end).
   - Make the hand-off visible: on end, tween the monogram points into the hero stack positions over about 600 ms,
     not a fade.
2. **Numbers [02]:** the particle numeral is the single focal point. Keep it crisp, using edge-weighted sampling, and
   synced to the active row. Lane B turns the list into a quiet index.
3. **Map [03]:**
   - Permanent small count tags on all five pins: 12 px, offset away from the arcs, never overlapping each other.
   - Link the list and the map: hovering or focusing a city row pulses its pin and brightens its arc, and hovering a
     pin highlights its row. Keep it accessible (rows focusable, `aria-describedby` with the count).
   - Far shore: Iran, Iraq, Jordan, UAE, Oman and Yemen dots at about 0.18 alpha, so the Gulf reads as water.
   - Pre-clip the 50m topojson to the region and ship it locally at `assets/geo/gulf-50m.json` (target ≤ 40 KB); stop
     fetching the CDN atlas.
4. **Wins [06]:**
   - The constellation must not run through text: mask or cap line alpha to 0.12 over the text columns (`#wins .wins`
     list and headings).
   - Ideal: the constellation connects the actual logo positions of `#wins .wall img`.
5. **Contact [11]:** a crisp MH from edge-weighted sampling, with slow breathing (±2 % scale, 6 s). Respect lane B's
   phone placement and opacity.
6. **Render loop:** stop completely (no rAF) when the world state has been static for more than 1.5 s and no pointer or
   scroll input arrives; resume instantly on input or scroll. Stop on a hidden tab. Keep 60 fps in transitions.
7. Reduced motion: static posters, unchanged behaviour.

## Rules
- Do not commit. Start no servers or Docker containers, open no LibreOffice, spawn no subagents, and never read `.env*`.
- Verify at **http://localhost:8766** with your Playwright browser:
  - 1440×900, 1920×1080 and 390×844 (touch);
  - the preloader mid-animation and at the end, the hero hand-off, 02, 03 (hover a row), 06 and 11;
  - reduced motion.
  - Save screenshots to `.agent-logs/shots-a3/`, look at each one, and fix what you see. 0 console errors.
- Report in at most 12 lines: what changed, fps idle/active, screenshot paths, honest scores.
