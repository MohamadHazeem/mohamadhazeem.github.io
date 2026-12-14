# Status: personal brand (site, CV, LinkedIn, architecture portfolio)

Updated 14 Dec 2026 (site v2 launched; won value corrected to 430M+ SAR from CRM).

## Done
- **Positioning:** Pre-Sales & Solution Architecture Lead first, then Innovation & Adoption Manager (team of five). Both roles are current.
- **CV:** `cv/index.html` (4 pages); build with `cv/build.sh` (PDF) and `cv/build_docx.py` (Word). Copies are in Google Drive `02 CVs & Cover Letters/`.
- **Site v2 (live 14 Dec 2026):** a cinematic one-page scroll story on GitHub Pages (branch `innovation-adoption-manager`, pushed to `main`).
  - Persistent Three.js particle world: brand-mark preloader, exploded solution stack, particle numerals, engine path, gallery floor, logo constellation and monogram.
  - Gulf wins map from `docs/wins-by-office.json` (local atlas `assets/geo/gulf-50m.json`).
  - Pre-sales engine, a 3D gallery of the 13 portfolio slides (`assets/portfolio/*.webp`), wins, the Innovation bento, platforms, glass certification badges, the AI twin (live on production only) and contact.
  - Briefs and the review history are in `docs/SITE-V2-*`. Independent re-check: every chapter scored 8 or more (average about 8.4).
- **Architecture portfolio:** `portfolio/architecture/` holds 13 HTML slides. Build with `./build.sh --chrome`; the output goes to `out/` (PNGs are git-ignored).
  - The PDF is compressed with PyMuPDF (`garbage=4, deflate`) so it stays under LinkedIn's upload limit.
  - Fonts are local-only and git-ignored.
  - Review history is in `FIX-ROUND-*.md`.
- **LinkedIn (Chrome):**
  - Headline and About in English and Arabic.
  - Both roles, 16 projects, skills and 14 certifications.
  - Featured, in order: the portfolio PDF, the CV PDF, the site link.
  - The portfolio PDF is also attached to the Pre-Sales role.
  - The cover is the original gold-particle image.

## Rules
- Never post to the LinkedIn feed; skip share prompts.
- No deal values, customer contract details or prices anywhere public.
- Personal work runs in Chrome, never Edge.

## Open
- Recommendations from colleagues and customers (drafts only, sent by him).
- Open-to-work / "providing services" settings: not changed.
