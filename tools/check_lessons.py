#!/usr/bin/env python3
"""Check every lesson in lessons/index.json.

For each lesson this:
  - confirms the lesson file, starter, and solution files exist
  - checks every ```quiz block has exactly one right answer (*) and an explanation (?)
  - runs the starter through the Worker and confirms it compiles
  - runs the solution through the Worker and confirms its output matches
    the lesson's ```expected block exactly (same rules as the site)

Lua and JavaScript run in the browser on the site, so the checker runs them
the same way with Node (tools/run_local.js) instead of the Worker.

Run from the repo folder:  python3 tools/check_lessons.py
"""
import ast
import json
import os
import re
import subprocess
import sys
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor

RUN_URL = "https://code-hangar-run.caryhann.workers.dev/"
LOCAL_LANGUAGES = ("lua", "javascript")
RUN_LOCAL = os.path.join(os.path.dirname(os.path.abspath(__file__)), "run_local.js")


def normalize(text):
    lines = [line.rstrip() for line in text.replace("\r", "").split("\n")]
    return "\n".join(lines).rstrip("\n")


def run_local(language, source, stdin):
    body = json.dumps({"language": language, "source": source, "stdin": stdin})
    try:
        r = subprocess.run(["node", RUN_LOCAL], input=body, capture_output=True, text=True, timeout=30)
        return json.loads(r.stdout)
    except Exception as e:
        return {"compiled": False, "compilerOutput": f"Could not run Node: {e}"}


def run(language, source, stdin):
    if language in LOCAL_LANGUAGES:
        return run_local(language, source, stdin)
    body = json.dumps({"language": language, "source": source, "stdin": stdin}).encode()
    headers = {
        "Content-Type": "application/json",
        # Cloudflare blocks the default Python user agent as a bot.
        "User-Agent": "Mozilla/5.0 (code-hangar lesson checker)",
    }
    last = None
    for attempt in range(3):
        try:
            req = urllib.request.Request(RUN_URL, data=body, headers=headers)
            with urllib.request.urlopen(req, timeout=90) as resp:
                return json.load(resp)
        except Exception as e:      # retry briefly; the compiler service can be busy
            last = e
            time.sleep(3 * (attempt + 1))
    return {"compiled": False, "compilerOutput": f"Could not reach the Worker: {last}"}


def read(path):
    with open(path, encoding="utf-8") as f:
        return f.read()


def check_activities(lesson, md):
    """Verify the interactive blocks in a lesson against the real compiler."""
    problems = []
    lang = lesson["language"]
    counts = {}
    for kind, info, body in re.findall(r"```(try|write|walk|predict|blanks|order|bug|match)([^\n]*)\n(.*?)```", md, re.S):
        counts[kind] = counts.get(kind, 0) + 1
        body = body.rstrip("\n")
        label = f"{kind}: {body.splitlines()[0][:50] if body else ''}"
        if kind == "try":
            m = re.search(r"input=(.*)$", info.strip())
            r = run(lang, body, m.group(1).replace("\\n", "\n") if m else "")
            if not r.get("compiled") or r.get("exitCode") != 0:
                problems.append(f"{label} does not run cleanly:\n{r.get('compilerOutput','')}{r.get('stderr','')}")
            elif r.get("compilerOutput"):
                problems.append(f"{label} has warnings:\n{r['compilerOutput']}")
        elif kind == "write":
            sec, name = {"task": []}, "task"
            for line in body.split("\n"):
                m = re.match(r"^=== (starter|expected|solution)\s*$", line)
                if m:
                    name = m.group(1); sec[name] = []; continue
                sec[name].append(line)
            if not all(k in sec for k in ("starter", "expected", "solution")):
                problems.append(f"{label} needs === starter, === expected and === solution sections"); continue
            m = re.search(r"input=(.*)$", info.strip())
            stdin = m.group(1).replace("\\n", "\n") if m else ""
            r = run(lang, "\n".join(sec["solution"]), stdin)
            if not r.get("compiled") or normalize(r.get("stdout", "")) != normalize("\n".join(sec["expected"])):
                problems.append(f"{label} solution output doesn't match expected:\n{r.get('compilerOutput','')}{r.get('stdout','')}")
            elif r.get("compilerOutput"):
                problems.append(f"{label} solution has warnings:\n{r['compilerOutput']}")
            r = run(lang, "\n".join(sec["starter"]), stdin)
            if not r.get("compiled"):
                problems.append(f"{label} starter does not compile:\n{r.get('compilerOutput','')}")
        elif kind == "walk":
            if "\n===\n" not in body:
                problems.append(f"{label} has no === line"); continue
            code, st = body.split("\n===\n", 1)
            n = len(code.split("\n"))
            rows = [r for r in st.split("\n") if r.strip()]
            if len(rows) < 2:
                problems.append(f"{label} needs at least 2 steps")
            for r in rows:
                parts = [x.strip() for x in r.split("|")]
                if not parts[0].isdigit() or not 1 <= int(parts[0]) <= n or len(parts) < 2 or not parts[1]:
                    problems.append(f"{label} bad step (line number 1-{n} | text | vars | screen): {r[:60]}")
        elif kind == "predict":
            if "\n===\n" not in body:
                problems.append(f"{label} has no === line"); continue
            code, answer = body.split("\n===\n", 1)
            m = re.search(r"input=(.*)$", info.strip())
            r = run(lang, code, m.group(1).replace("\\n", "\n") if m else "")
            if not r.get("compiled"):
                problems.append(f"{label} does not compile:\n{r.get('compilerOutput','')}")
            elif normalize(r.get("stdout", "")) != normalize(answer):
                problems.append(f"{label} answer is wrong.\n--- stated ---\n{answer}\n--- actual ---\n{r.get('stdout','')}")
        elif kind in ("blanks", "order"):
            filled = re.sub(r"\[\[(.+?)\]\]", lambda m: m.group(1).split("¦")[0].strip(), body) if kind == "blanks" else body
            if kind == "blanks":
                for gap in re.findall(r"\[\[(.+?)\]\]", body):
                    if any(not a.strip() for a in gap.split("¦")):
                        problems.append(f"{label} has an empty answer in [[{gap}]]")
            if kind == "blanks" and "[[" not in body:
                problems.append(f"{label} has no [[blanks]]")
            if kind == "order" and len(body.splitlines()) < 3:
                problems.append(f"{label} needs at least 3 lines")
            if lang == "python":
                try:
                    ast.parse(filled)
                except SyntaxError as e:
                    problems.append(f"{label} answer is not valid Python: {e}")
            if "int main" in filled or "fn main" in filled or lang in LOCAL_LANGUAGES:
                r = run(lang, filled, "")
                if not r.get("compiled") or r.get("exitCode") != 0:
                    problems.append(f"{label} answer does not run:\n{r.get('compilerOutput','')}")
                elif r.get("compilerOutput"):
                    problems.append(f"{label} answer has warnings:\n{r['compilerOutput']}")
        elif kind == "bug":
            lines = body.splitlines()
            bugs = [l for l in lines if l.startswith("!")]
            if len(bugs) != 1:
                problems.append(f"{label} needs exactly one ! line (has {len(bugs)})")
            if not any(l.startswith("? ") for l in lines):
                problems.append(f"{label} has no ? explanation")
        elif kind == "match":
            pairs = [l for l in body.splitlines() if l.strip()]
            if len(pairs) < 3 or any(" = " not in l for l in pairs):
                problems.append(f"{label} needs 3+ lines of 'term = meaning'")
            defs = [l.split(" = ", 1)[1] for l in pairs if " = " in l]
            if len(set(defs)) != len(defs):
                problems.append(f"{label} has duplicate meanings")
    total = sum(counts.values()) + len(re.findall(r"```quiz", md))
    if total < 5:
        problems.append(f"only {total} activities (want 5 or more, counting quick checks)")
    return problems


def check(lesson):
    problems = []
    lid = lesson["id"]
    md = read(lesson["file"])

    for block in re.findall(r"```quiz\n(.*?)```", md, re.S):
        lines = [l.strip() for l in block.splitlines() if l.strip()]
        right = [l for l in lines if l.startswith("* ")]
        if len(right) != 1:
            problems.append(f"quiz has {len(right)} right answers: {lines[0][:60]}")
        if not any(l.startswith("? ") for l in lines):
            problems.append(f"quiz has no explanation: {lines[0][:60]}")

    problems += check_activities(lesson, md)

    m = re.search(r"```expected\n(.*?)```", md, re.S)
    expected = m.group(1) if m else None
    stdin = lesson.get("stdin", "")

    starter = lesson.get("starter")
    if starter is None and lesson.get("starterFile"):
        starter = read(lesson["starterFile"])
    if starter is not None and not lesson.get("starterBroken"):
        # starterBroken: the lesson hands you code with mistakes on purpose.
        r = run(lesson["language"], starter, stdin)
        if not r.get("compiled"):
            problems.append("starter does not compile:\n" + r.get("compilerOutput", ""))

    if expected is not None:
        sol_path = lesson.get("solutionFile")
        if not sol_path:
            problems.append("has an exercise but no solutionFile")
        else:
            r = run(lesson["language"], read(sol_path), stdin)
            got = r.get("stdout", "")
            if not r.get("compiled"):
                problems.append("solution does not compile:\n" + r.get("compilerOutput", ""))
            elif normalize(got) != normalize(expected):
                problems.append(f"solution output differs.\n--- expected ---\n{expected}\n--- got ---\n{got}")
            elif r.get("compilerOutput"):
                problems.append("solution has compiler warnings:\n" + r["compilerOutput"])
    return lid, problems


def main():
    lessons = json.load(open("lessons/index.json", encoding="utf-8"))
    with ThreadPoolExecutor(max_workers=2) as pool:
        results = list(pool.map(check, lessons))
    bad = 0
    for lid, problems in results:
        if problems:
            bad += 1
            print(f"FAIL {lid}")
            for p in problems:
                print("   " + p.replace("\n", "\n   "))
        else:
            print(f"ok   {lid}")
    print(f"\n{len(results) - bad} of {len(results)} lessons passed.")
    # The map's levels are saved in index.json; make sure they match the lesson files.
    import subprocess
    stale = subprocess.run([sys.executable, "tools/build_levels.py", "--check"], capture_output=True, text=True)
    if stale.returncode:
        print(stale.stdout.strip())
        bad += 1
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
