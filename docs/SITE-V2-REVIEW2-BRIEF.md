# Independent review: mohamadhazeem.github.io v2 (read-only)

You are an independent design reviewer at the level of an Awwwards jury member. Do not edit any file except your
report. Spawn no subagents; start no servers.

**What to review:** the new personal site in this folder (branch `site-v2`).
- If you can browse, a static server is running at http://localhost:8765. Use it: scroll every chapter, hover, open
  the gallery and lightbox, and try the phone width (390×844).
- Otherwise, use the 55 screenshots in `.agent-logs/v2-shots/`: 1440, 1920 and 390 widths, interaction states and
  reduced motion. Look at every one at full size.
- Read `index.html`, `css/style.css` and `js/*.js` where needed.

**The bar:** the brief is `docs/SITE-V2-BRIEF.md`. The goal is a site that makes a CIO, bid evaluator or recruiter's
jaw drop within 5 seconds and leaves them convinced, within 60 seconds, of two things: he is a Pre-Sales & Solution
Architecture lead (660+ won opportunities, 430M+ SAR, 190+ customers), and he also leads Innovation & Adoption.
Score on an **absolute** scale against real Awwwards Site of the Day winners (e.g. Lusion, Active Theory, Igloo,
Locomotive-built sites), not "better than before".

**For each of chapters 00–11, and for phone:**
- a score 0–10 per criterion: visual impact, craft/alignment, typography, motion design, clarity of story,
  credibility, legibility, phone quality;
- the chapter's score is its lowest criterion;
- the 3 most valuable concrete fixes, specific enough to implement (element, what to change, target values).

**Then:**
1. Overall direction: what would take this from "very good" to "jaw-dropping".
2. Bugs: anything broken, clipped, overlapping, empty, slow, confusing, or not true to the facts in `cv/index.html`
   and `docs/wins-by-office.json`.
3. Confidentiality: no per-deal or per-region money values.

Round 1 found the issues in `docs/SITE-V2-REVIEW-1.md`; judge the new build on the same absolute scale, not relative to round 1, and say which round-1 items are still open. Write the report to `.agent-logs/site-v2-review2.md`, at most 120 lines.
