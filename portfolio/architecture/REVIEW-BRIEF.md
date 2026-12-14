# Independent review: Solution Architecture Portfolio (13 slides)

You are an independent reviewer (a different model family wrote these slides). Read-only: do not edit files.
No subagents, forks or background tasks. Never read `.env` files.

Look at every rendered slide in `portfolio/architecture/out/png/` (1920×1080 at 2×) and the PDF in
`portfolio/architecture/out/`. The brief the author worked from is `portfolio/architecture/BRIEF.md`.
Audience: senior IT buyers, CIOs and hiring managers scrolling LinkedIn, mostly on phones. The goal is
"jaw-dropping": the most polished, sophisticated architecture visuals they have seen on a personal profile.

Score each slide 0–10 on an absolute scale (10 = keynote-grade work by a top design studio; 8 = clearly premium,
nothing to fix; 6 = good but ordinary; below 6 = has visible defects). The slide's score is its LOWEST criterion:
1. Visual impact and polish (would make a viewer stop scrolling).
2. Hierarchy and clarity: one obvious story per slide; a stranger gets it in 5 seconds.
3. Legibility on a phone (text at 1920 width must be ≥ 20 px; nothing tiny, nothing low-contrast).
4. Order: alignment, spacing, no overlaps, no clipped text, no orphan arrows or connectors pointing at nothing.
5. Icons: correct real product icons for what is named, none broken, consistent size.
6. Architecture credibility: would a Microsoft solution architect find it correct and current (product names,
   layering, flows, security)? Flag anything wrong or naive.
7. Confidentiality: no customer names or logos, no prices, rates, man-days or contract values (the cover's
   personal stats are allowed).

Report (≤ 60 lines): a table slide | score | weakest criterion | the 1–3 concrete fixes that would raise it to 8.5+
(precise: element, position, change). Then 5 lines of overall direction. Be strict; do not grade on effort.
