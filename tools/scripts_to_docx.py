"""Turn episodes/SCRIPTS_V3.md into the user's per-season Word docs (for Drive, "Manage versions" → upload).

  python3 -I tools/scripts_to_docx.py OLD_SEASON.docx SEASON_NUMBER OUT.docx
  python3 -I tools/scripts_to_docx.py - 1 OUT.docx        (no old doc: S1 = EP01-05, S2 = EP06-15)

OLD_SEASON.docx = the season's v2 Drive doc: each episode's title, "Upload Title | Banner" line and Fact Notes are
kept from it. Without one ("-"), they come from the block's heading and its `Upload:` / `Facts:` lines.
Everything else (the script, voice directions, edit cues) comes from SCRIPTS_V3.md.
"""
import re
import sys
from pathlib import Path

import docx
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt, RGBColor

ROOT = Path(__file__).resolve().parent.parent
old_path, season, out = sys.argv[1], int(sys.argv[2]), sys.argv[3]
if season == 1:
    eps = list(range(1, 6))
elif season == 2:
    eps = list(range(6, 16))
else:
    first = 16 + (season - 3) * 10
    eps = list(range(first, first + 10))

# ---- old doc: titles, upload/banner lines, fact notes
meta = {}
cur = None
for t in (docx.Document(old_path).tables if old_path != "-" else []):
    txt = t.cell(0, 0).text.strip()
    m = re.match(r"EP(\d+):", txt)
    if m and len(t.rows) == 1:
        cur = int(m.group(1))
        lines = [x.strip() for x in txt.split("\n") if x.strip()]
        meta[cur] = {"title": lines[0], "upload": next((x for x in lines if x.startswith("Upload Title")), "")}
    elif cur and len(t.columns) == 2:
        for r in t.rows:
            if r.cells[0].text.strip().startswith("Fact Notes"):
                meta[cur]["facts"] = r.cells[1].text.strip()

# ---- v3 scripts
md = (ROOT / "episodes/SCRIPTS_V3.md").read_text()
blocks = {int(m.group(1)): m.group(0) for m in re.finditer(r"^## EP(\d+) ·.*?(?=^## |\n---\n)", md, re.S | re.M)}
for ep, b in blocks.items():
    if ep in meta:
        continue
    head = b.splitlines()[0][3:].split(" · ", 1)
    up = re.search(r"^Upload: (.*)$", b, re.M)
    fa = re.search(r"^Facts: (.*)$", b, re.M)
    meta[ep] = {"title": f"{head[0]}: {head[1]}", "upload": ("Upload Title: " + up.group(1)) if up else ""}
    if fa:
        meta[ep]["facts"] = fa.group(1)
rules = md.split("## The rules these scripts follow")[1].split("## How to make the voice")[0]
voice = md.split("## How to make the voice (Google AI Studio, Fenrir)")[1].split("## Legend")[0]
style_prompt = re.search(r"> (A 22-year-old.*?)\n- ", voice, re.S).group(1).replace("\n  > ", " ").replace("\n>", " ").strip()


def parse(block):
    rows = []
    for ln in block.splitlines()[1:]:
        ln = ln.strip()
        if not ln or ln.startswith(("Upload:", "Facts:")):
            continue
        cues = " ".join(c.strip("[]") for c in re.findall(r"`([^`]*)`", ln))
        text = re.sub(r"`[^`]*`", "", ln)
        text = re.sub(r"✔.*$", "", text).strip()
        if ln.startswith("⏸"):
            rows.append(("⏸", "", text.lstrip("⏸ ").strip(), cues))
        else:
            m = re.match(r"(\d+)\. \(([^)]*)\) (.*)", text)
            rows.append((m.group(1), m.group(2), m.group(3).strip(), cues))
    return rows


# how each short direction is phrased for Gemini TTS ("Say this <phrase>: <line>")
PHRASE = {
    "explaining": "casually, like explaining it to a friend", "closer": "as a dry, flat punchline", "closer, dry": "as a dry, flat punchline", "dry": "dryly",
    "fun fact voice": "like sharing a fun fact", "simple": "simply and plainly", "laughing": "while half laughing",
    "deadpan": "completely deadpan", "wincing": "wincing, like it hurts to watch", "relatable": "casually, like it happens to everyone",
    "flat": "flatly", "pointing it out": "like pointing at something on screen", "losing it": "like you can't believe what you're seeing",
    "confused": "confused", "suspicious": "suspiciously", "smiling": "with a smile", "nostalgic": "nostalgically",
    "matter of fact": "matter of factly", "honest": "honestly", "disbelief": "in disbelief", "counting": "like doing quick math out loud",
    "counting it out": "like doing quick math out loud", "real life": "like a real life complaint", "dark": "with dark humor",
    "half laughing": "half laughing", "fond": "fondly", "worried": "a little worried", "walking through it": "slowly, walking through it step by step",
    "unimpressed": "unimpressed", "tired of it": "like you're tired of this argument", "surprised": "surprised", "squinting": "squinting, unsure",
    "shocked": "shocked", "serious": "seriously", "respect, then the twist": "respectfully, then with a twist", "respect": "with respect",
    "relatable, annoyed": "a little annoyed, like it happened to you", "preemptive, smiling": "smiling, heading off the comments",
    "preempting the comments": "heading off the comments", "listing, dry": "dryly, listing things", "listing": "listing things off",
    "laughing a bit": "laughing a little", "joking": "jokingly", "impressed, joking": "impressed and joking", "impressed": "impressed",
    "genuinely impressed": "genuinely impressed", "generous": "generously, giving them the benefit of the doubt",
    "fine, say they made it": "like okay, fine, say they made it", "fine, let's say": "like okay, fine, let's say", "fair": "fairly, giving the movie some credit",
    "explaining, casual": "casually, like explaining it to a friend", "excited": "excited", "curious": "curiously", "correcting": "correcting someone",
    "cool": "coolly", "can't believe it": "like you can't believe what you just saw", "but": "like there's a catch", "building": "building up",
    "blunt": "bluntly", "beat, then flat": "after a beat, flatly", "asking, deadpan": "deadpan, asking", "amused": "amused",
}


def say(direction):
    if direction in PHRASE:
        return PHRASE[direction]
    parts = [x.strip() for x in direction.split(",")]
    return " and ".join(PHRASE.get(x, x) for x in parts)


def shade(cell, hexcolor):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hexcolor)
    tcPr.append(shd)


d = docx.Document()
st = d.styles["Normal"]
st.font.name = "Arial"
st.font.size = Pt(10)
h = d.add_heading(f"PHYSICS NERD — SEASON {season} SCRIPTS (EP{eps[0]:02d}–EP{eps[-1]:02d})", 0)
p = d.add_paragraph("v3 · Scene Mechanics style · rewritten 2026-12-12 · same fact-checked physics as the v2 doc, new delivery")
p.runs[0].italic = True

d.add_heading("How to record (Google AI Studio · Fenrir)", 1)
for b in [
    "ONE LINE PER GENERATION. Never paste the whole script. Save each line as ep%02d_01.wav, ep%02d_02.wav, … and upload the folder to Drive Audio/S%dv3." % (eps[0], eps[0], season),
    "Paste the style prompt below into the style instructions, the same for every line.",
    "Each line starts with its direction, written the way Gemini expects: “Say this <how>: <line>”. If a take ever reads the direction out loud, move the direction into the style box for that line.",
    "Make 2 or 3 takes of every line and keep the one that sounds least like reading. Redo any take with a radio voice, a weird stress or a breath mid-word. This is the biggest quality lever.",
    "The ⏸ rows are NOT recorded: they are where the movie plays with its own sound.",
]:
    d.add_paragraph(b, style="List Bullet")
p = d.add_paragraph()
r = p.add_run("Style prompt: ")
r.bold = True
p.add_run(style_prompt)

d.add_heading("Script rules", 1)
for ln in rules.strip().splitlines():
    m = re.match(r"\d+\. (.*)", ln.strip())
    if m:
        d.add_paragraph(re.sub(r"\*\*", "", m.group(1)), style="List Number")
    elif ln.strip() and d.paragraphs[-1].style.name == "List Number":
        d.paragraphs[-1].add_run(" " + ln.strip().replace("**", ""))
d.add_paragraph("Edit cues (for the editor/agent): PHOTO = big inset cutaway on that word · REACT = keyed reaction meme from studio/public/memes · NUM = bold number on the object · ARROW = the one freeze with a vector.").runs[0].italic = True

for ep in eps:
    d.add_page_break()
    m = meta.get(ep, {})
    d.add_heading(m.get("title", f"EP{ep}"), 1)
    if m.get("upload"):
        d.add_paragraph(m["upload"]).runs[0].bold = True
    if m.get("facts"):
        p = d.add_paragraph()
        p.add_run("Fact notes: ").bold = True
        rr = p.add_run(m["facts"])
        rr.font.size = Pt(8.5)
        rr.font.color.rgb = RGBColor(0x55, 0x55, 0x55)
    rows = parse(blocks[ep])
    t = d.add_table(rows=1, cols=4)
    t.style = "Table Grid"
    for c, txt in zip(t.rows[0].cells, ["#", "Say it like", "Line", "Edit cue"]):
        c.text = txt
        c.paragraphs[0].runs[0].bold = True
        shade(c, "1F2937")
        c.paragraphs[0].runs[0].font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
    for num, direction, text, cues in rows:
        cells = t.add_row().cells
        cells[0].text, cells[1].text, cells[2].text, cells[3].text = num, direction, text, cues
        if num == "⏸":
            for c in cells:
                shade(c, "E5E7EB")
            cells[2].paragraphs[0].runs[0].italic = True
    for row in t.rows:
        for c, w in zip(row.cells, [0.35, 1.3, 3.6, 1.6]):
            c.width = docx.shared.Inches(w)
    d.add_paragraph()
    p = d.add_paragraph()
    p.add_run("Paste into AI Studio, one at a time:").bold = True
    for num, direction, text, cues in rows:
        if num != "⏸":
            q = d.add_paragraph(f"ep{ep:02d}_{int(num):02d}  →  Say this {say(direction)}: {text}")
            q.paragraph_format.space_after = Pt(2)
d.save(out)
print(out, "episodes:", len(eps), "with old meta:", sum(1 for e in eps if e in meta))
