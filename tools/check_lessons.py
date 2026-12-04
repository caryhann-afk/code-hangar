#!/usr/bin/env python3
"""Check every lesson in lessons/index.json.

For each lesson this:
  - confirms the lesson file, starter, and solution files exist
  - checks every ```quiz block has exactly one right answer (*) and an explanation (?)
  - runs the starter through the Worker and confirms it compiles
  - runs the solution through the Worker and confirms its output matches
    the lesson's ```expected block exactly (same rules as the site)

Run from the repo folder:  python3 tools/check_lessons.py
"""
import json
import re
import sys
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor

RUN_URL = "https://code-hangar-run.caryhann.workers.dev/"


def normalize(text):
    lines = [line.rstrip() for line in text.replace("\r", "").split("\n")]
    return "\n".join(lines).rstrip("\n")


def run(language, source, stdin):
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
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
