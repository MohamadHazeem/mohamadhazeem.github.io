#!/usr/bin/env python3
"""Builds a plain, ATS-friendly Word version of the CV from cv/index.html.

The designed PDF (cv/build.sh) and this .docx share one source of truth:
cv/index.html. Usage: python3 cv/build_docx.py [output.docx]
"""
import sys
from pathlib import Path

import lxml.html
from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.shared import Pt, RGBColor, Cm

ROOT = Path(__file__).resolve().parent.parent
OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "cv" / "Mohamad-Hazeem-CV.docx"
INK = RGBColor(0x17, 0x15, 0x0E)
GOLD = RGBColor(0x9C, 0x7A, 0x1E)
MUTED = RGBColor(0x5E, 0x59, 0x50)

tree = lxml.html.parse(str(ROOT / "cv" / "index.html")).getroot()


def text(el):
    return " ".join(el.text_content().split())


def has(el, cls):
    return cls in (el.get("class") or "").split()


def q(el, sel):
    """Tiny selector: 'tag', '.cls', 'tag.cls' or 'a b' (descendant)."""
    parts = sel.split()
    found = [el]
    for part in parts:
        tag, _, cls = part.partition(".")
        nxt = []
        for f in found:
            for d in f.iterdescendants():
                if (not tag or d.tag == tag) and (not cls or has(d, cls)):
                    nxt.append(d)
        found = nxt
    return found


doc = Document()
sec = doc.sections[0]
sec.page_height, sec.page_width = Cm(29.7), Cm(21.0)
sec.left_margin = sec.right_margin = Cm(2.0)
sec.top_margin = sec.bottom_margin = Cm(1.8)
normal = doc.styles["Normal"]
normal.font.name = "Calibri"
normal.element.rPr.rFonts.set(qn("w:eastAsia"), "Calibri")
normal.font.size = Pt(10.5)
normal.paragraph_format.space_after = Pt(3)


def para(t="", size=None, bold=False, color=None, italic=False, after=None, before=None, align=None):
    p = doc.add_paragraph()
    if t:
        r = p.add_run(t)
        r.bold, r.italic = bold, italic
        if size:
            r.font.size = Pt(size)
        if color:
            r.font.color.rgb = color
    if after is not None:
        p.paragraph_format.space_after = Pt(after)
    if before is not None:
        p.paragraph_format.space_before = Pt(before)
    if align:
        p.alignment = align
    return p


def heading(t):
    p = para(t.upper(), size=10, bold=True, color=GOLD, before=10, after=4)
    pPr = p._p.get_or_add_pPr()
    bdr = pPr.makeelement(qn("w:pBdr"), {})
    bottom = bdr.makeelement(qn("w:bottom"), {qn("w:val"): "single", qn("w:sz"): "4", qn("w:space"): "1", qn("w:color"): "C9B58A"})
    bdr.append(bottom)
    pPr.append(bdr)


def bullet(t):
    p = doc.add_paragraph(style="List Bullet")
    p.add_run(t)
    p.paragraph_format.space_after = Pt(2)
    return p


# Header
name = "Mohamad Hazeem"
para(name, size=22, bold=True, color=INK, after=2)
para(text(q(tree, ".tagline")[0]), size=11.5, color=MUTED, after=4)
para("  ·  ".join(text(c).replace("✦ ", "") for c in q(tree, ".chips .chip")), size=9, color=MUTED, after=6)

for page in q(tree, "section.page"):
    for el in page:
        if el.tag != "div" and el.tag != "p":
            continue
        if has(el, "label"):
            heading(text(el))
        elif has(el, "lead"):
            para(text(el), after=4).alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        elif has(el, "numbers"):
            for n in q(el, ".num"):
                bullet(f"{text(q(n, '.v')[0])} — {text(q(n, '.k')[0])}")
        elif has(el, "role"):
            title = text(q(el, ".role-title")[0])
            meta = text(q(el, ".role-meta")[0])
            p = para(title, size=11.5, bold=True, color=INK, before=4, after=0)
            para(meta, size=9.5, color=MUTED, after=2)
            for li in q(el, "li"):
                bullet(text(li))
        elif has(el, "grid2") or has(el, "grid3"):
            for card in q(el, ".card"):
                h = " ".join(q(card, "h3")[0].text_content().split()).removesuffix(" Live")
                tag = q(card, ".t")
                body = [text(x) for x in q(card, "p") if not has(x, "t")]
                line = h + (f" ({text(tag[0])})" if tag else "") + ": " + " ".join(body)
                bullet(line)
        elif has(el, "rec"):
            for row in q(el, "div"):
                a, b = (text(s) for s in q(row, "span"))
                bullet(f"{a} — {b}")
        elif has(el, "toolkit"):
            para(" · ".join(text(s) for s in q(el, "span")), after=4)
        elif el.tag == "p" and not has(el, "foot") and not has(el, "tagline") and text(el):
            para(text(el), after=4)

doc.core_properties.title = "Mohamad Hazeem — CV"
doc.core_properties.author = "Mohamad Hazeem"
doc.save(str(OUT))
print(f"Wrote {OUT}")
