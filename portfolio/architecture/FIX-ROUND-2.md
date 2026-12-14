# Fix round 2 (final): Solution Architecture Portfolio

Same rules as `BRIEF.md` (only `portfolio/architecture/`, no subagents/background tasks, never read `.env`, no Docker,
no LibreOffice). Apply every concrete fix in `.agent-logs/arch-review2.md` (the table, the confidentiality note and
the 5 overall directions), with these owner decisions where they differ:
- Cover subtitle stays "Solution Architecture Portfolio" (the role line carries the roles). Fix the kicker to
  "SOLUTION ARCHITECTURE PORTFOLIO · 01" and tighten the stat tiles as the reviewer says.
- Slide 7: keep "16 entity sites" but add the word "illustrative" next to the 80+ / 45 numbers; fix all layout items.
- Slide 11: replace Microsoft product icons on the Netways accelerator tiles with one neutral line-glyph set (gold
  line icons, same stroke), make the last tile a gold "20+" tile, and join G1–G4 with a continuous spine.
- Slide 6: the answer appears in Arabic with the citation, English as a small gloss under it; embeddings label
  "multilingual embeddings".
- Phone legibility (direction 2): key labels 28 px or more on every diagram slide; cut secondary words, keep ≤ ~12
  labels where you can without losing the architecture.
- Snap every slide to a shared 12-column grid (direction 3); remove dots and connectors that end on nothing.
Re-render the PDF and 13 PNGs (3840×2160) with the same pipeline, check every slide visually, and report (≤ 15 lines)
what changed and your honest score per slide.
