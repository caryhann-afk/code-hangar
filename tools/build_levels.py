"""Split every lesson into short levels and save them in lessons/index.json.

Run from the repo folder after adding or editing a lesson:
    python3 tools/build_levels.py

A lesson's screens (split by ---) are grouped into levels:
  - Before the exercise: levels of about 3 screens, each ending on a screen
    with an activity where possible, so every level has something to do.
  - The exercise screen and everything after it is the final "Challenge" level.
Each level is saved as {"s": first screen, "e": last screen, "title": ...}.
Use --check to only report lessons whose saved levels are out of date.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ACTS = re.compile(r"```(quiz|try|write|walk|predict|blanks|order|bug|match)\b")
PER_LEVEL = 3   # about this many screens per level


def screens(md):
    return [s.strip() for s in re.split(r"\n---\s*\n", md) if s.strip()]


ACTIVITY_HEADINGS = re.compile(
    r"^(Quick check|Step through|Find the bug|Fill in|Predict|Try it|Put it in order|Match|Type it|Type the|Exercise|Ready|"
    r"(\S+ )?Lesson \d+ complete|Module \d+|Core C|\S+ track)", re.I)


def headings(screen):
    in_code = False
    for line in screen.splitlines():
        if line.startswith("```"):
            in_code = not in_code
            continue
        m = None if in_code else re.match(r"#{1,3}\s+(.*)", line)
        if m:
            t = re.sub(r"^(\S+ )?Lesson \d+:\s*", "", m.group(1)).strip()
            yield re.sub(r"^(Start Here|Exercise):\s*", "", t).strip()


def tidy(t):
    t = re.sub(r"^[\u2600-\u27BF\U0001F000-\U0001FFFF\uFE0F]+\s*", "", t)   # leading emoji like 🎯
    t = re.sub(r"^(Goal|Your turn)(,\s*step \d+)?:\s*", "", t)
    t = re.sub(r"[\s\u2300-\u23FF\u25A0-\u25FF\u2600-\u27BF\U0001F000-\U0001FFFF\uFE0F\u2190-\u21FF\u3030]+$", "", t).strip()
    return t[:1].upper() + t[1:]


def concept(h):
    """A heading that names a topic, or None for activity headings like "Predict it"."""
    m = re.match(r"Try it:\s*(.+)", h, re.I)
    if m:
        return m.group(1)
    return None if ACTIVITY_HEADINGS.match(h) else h


def title_for(sc, s, e, first):
    if first:
        return tidy(next(headings(sc[s]), "Getting started"))
    for i in range(s, e + 1):
        for h in headings(sc[i]):
            if concept(h) and not h.lower().startswith("try it"):
                return tidy(h)
    for i in range(s, e + 1):
        for h in headings(sc[i]):
            if concept(h):
                return "Practice: " + tidy(concept(h))
    for i in range(s - 1, -1, -1):
        for h in reversed(list(headings(sc[i]))):
            if concept(h):
                return "Practice: " + tidy(concept(h))
    return "Practice"


def levels_for(md):
    sc = screens(md)
    ex = next((i for i, s in enumerate(sc) if "```expected" in s), None)
    n = ex if ex is not None else len(sc)
    has = [bool(ACTS.search(x)) for x in sc]
    k = max(1, round(n / PER_LEVEL))
    cuts, prev = [], -1
    for j in range(1, k):
        ideal = round(j * n / k) - 1           # last screen of level j
        best = None
        for d in (0, 1, -1, 2, -2):
            c = ideal + d
            if prev + 1 <= c < n - 1 and has[c]:
                best = c
                break
        if best is None:
            best = ideal
        if best > prev and best < n - 1:
            cuts.append(best)
            prev = best
    bounds, start = [], 0
    for c in cuts:
        bounds.append((start, c))
        start = c + 1
    if start < n:
        bounds.append((start, n - 1))
    # A one-screen level joins a neighbor, as long as that keeps levels short.
    i = 0
    while i < len(bounds):
        s0, e0 = bounds[i]
        if e0 == s0 and len(bounds) > 1:
            if i > 0 and bounds[i - 1][1] - bounds[i - 1][0] + 1 <= 4:
                bounds[i - 1] = (bounds[i - 1][0], e0)
                bounds.pop(i)
                continue
            if i + 1 < len(bounds) and bounds[i + 1][1] - bounds[i + 1][0] + 1 <= 4:
                bounds[i + 1] = (s0, bounds[i + 1][1])
                bounds.pop(i)
                continue
        i += 1
    levels = [{"s": s, "e": e, "title": title_for(sc, s, e, i == 0)} for i, (s, e) in enumerate(bounds)]
    if ex is not None:
        t = tidy(next(headings(sc[ex]), "Challenge"))
        levels.append({"s": ex, "e": len(sc) - 1, "title": "Challenge" if t.lower() == "exercise" or not t else t, "challenge": True})
    return levels


def main():
    check = "--check" in sys.argv
    idx_path = ROOT / "lessons" / "index.json"
    lessons = json.loads(idx_path.read_text())
    stale = []
    for l in lessons:
        lv = levels_for((ROOT / l["file"]).read_text())
        if l.get("levels") != lv:
            stale.append(l["id"])
            l["levels"] = lv
    if check:
        for s in stale:
            print(f"levels out of date: {s} (run python3 tools/build_levels.py)")
        sys.exit(1 if stale else 0)
    idx_path.write_text(json.dumps(lessons, indent=2, ensure_ascii=False) + "\n")
    for l in lessons:
        print(f"{l['id']:<32} {len(l['levels'])} levels: " + " | ".join(
            ("🏁 " if v.get("challenge") else "") + f"{v['title']} [{v['e'] - v['s'] + 1}]" for v in l["levels"]))


if __name__ == "__main__":
    main()
