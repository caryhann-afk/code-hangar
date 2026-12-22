# Code Hangar

A personal site for learning C, C++, and Python by writing and running code in the browser.

## What's here

| Path | What it is |
| --- | --- |
| `index.html` | The site: lesson panel, code editor (Monaco), program input, and output with automatic exercise checking. Served by Cloudflare Pages. |
| `vendor/marked.min.js` | Markdown formatter for lesson text (marked 12.0.2). |
| `vendor/codemirror.js` | The code editor (CodeMirror 6 with C, C++, Python, Lua, JavaScript, and Rust support), bundled into one file. It works on phones and desktops. |
| `vendor/fengari.js` | Fengari 0.1.5, Lua 5.3 written in JavaScript (MIT license), so Lua runs in the browser. |
| `runner/core.js`, `runner/worker.js` | Runs Lua and JavaScript right in the browser, in a Web Worker, with no trip to the Worker. `core.js` also holds the small ArduPilot simulator that Lua lessons use (`gcs`, `battery`, `ahrs`, `vehicle`, `arming`, `param`, `millis`, and the `sim` settings table). |
| `lessons/index.json` | The lesson list: id, track, module, title, lesson file, language, and starter code. |
| `lessons/c/*.md` | C track: 26 lessons in 11 modules, in Markdown (format below). |
| `lessons/cpp/*.md` | C++ track: 16 lessons in 7 modules, ending with PX4-style publish/subscribe and a mini flight controller. |
| `lessons/python/*.md` | Python track: 15 lessons in 3 modules. |
| `lessons/lua/*.md` | Lua track: 9 lessons in 3 modules, ending with ArduPilot scripts run against the built-in simulator. |
| `lessons/javascript/*.md` | JavaScript track: 9 lessons in 3 modules, ending with a ground station dashboard that replays telemetry. Runs in the browser. |
| `lessons/rust/*.md` | Rust track: 9 lessons in 3 modules, ending with a failsafe monitor that reads telemetry. Runs through the Worker. |
| `lessons/<track>/starters/`, `lessons/<track>/solutions/` | Starter code each lesson opens with, and a working answer for each exercise. |
| `tools/check_lessons.py` | Runs every solution and confirms it prints exactly the expected output. Run it after editing lessons. C, C++, Python, and Rust go through the Worker; Lua and JavaScript run in Node through `tools/run_local.js`, so Node has to be installed. |

## Writing lessons

- A line with only `---` splits the lesson into steps. Each step is one screen. Steps are grouped into levels for the map (see The game).
- A ` ```expected ` block holds the exercise's exact expected output. Running code that prints it marks the lesson complete.
- A ` ```quiz ` block is a quick-check question:

```
What does the compiler do?
- A wrong answer
* The right answer (marked with *)
- Another wrong answer
? Explanation shown after the right answer is picked.
```

- In `lessons/index.json`, `starterFile` and `solutionFile` point at the code files, `stdin` pre-fills the Program input box, and `starterBroken: true` marks starter code that has mistakes on purpose.
- Every lesson should have at least 5 activities (quick checks count). The checker enforces it. Activity blocks:

| Block | What the learner does | Format |
| --- | --- | --- |
| ` ```try ` | Edits and runs a program inside the lesson | A complete program. Add `input=4 8` after `try` to feed it input. Write `\n` between lines for multi-line input (it shows as a bigger box). |
| ` ```write [input=...] ` | A small coding task with its own editor: the task in words, then `=== starter`, `=== expected` and `=== solution` sections. **Run & check** compares the output; 💡 Hint walks to the solution one line at a time. Put a few right before a challenge so each one practices a piece of it. |
| ` ```walk ` | Step through code one line at a time: the code, then `===`, then one step per line: `line number \| what happens \| variables \| screen so far` (use `\n` in the screen). The current line is highlighted; reaching the last step completes it. |
| ` ```predict ` | Types what a program will print (spaces and capital letters are ignored when checking) | The program, a line with only `===`, then the exact output. |
| ` ```blanks ` | Fills in missing pieces of code | Code with `[[answer]]` gaps; `[[a ¦ b]]` accepts either (¦ rather than \|, because \| and \|\| can be answers). |
| ` ```order ` | Puts scrambled lines back in order | The lines in the correct order (shown shuffled). |
| ` ```bug ` | Taps the broken line | Code lines; start the broken one with `!`; `? ` lines explain the fix. |
| ` ```match ` | Matches terms to meanings | One `term = meaning` per line, 3 or more. |

- Each activity done right earns a star, saved as `ch-star-<lesson>-<hash>` and counted on Home. The checker runs every `try`, `predict`, and complete `blanks`/`order` program through the Worker.
- Bump a lesson's `v` in `lessons/index.json` when you rewrite its starter code, so devices load the new starter instead of old saved code.
- Lesson ids in `lessons/index.json` are permanent. Progress and saved code are stored under them, so changing an id resets that lesson.

### Home: lesson tiles

Home shows one tile per lesson, grouped by module, with its level count, a progress bar and a state (done, up next, open, locked). Tapping a tile opens a panel (`#levelSheet`) listing that lesson's levels; tap one to play it.

### Review and "try first, then peek"

- **Review:** a wrong answer on a quiz, predict, blanks, order, bug or match in a lesson saves that question as `ch-rev-<hash>` (one item per question, so sync merges). It comes back on Home the next day, then after 3, 7 and 14 days; right on the first try moves it along, a miss sends it back to day 1. After the last gap it's learned. Each review right on the first try is worth 10 XP once a day (`ch-revok-<date>-<hash>`). Review items are mixed across lessons.
- **Peek:** a lesson's first `write` task shows its code. In later ones, code inside **numbered** steps (`1.`, `2.`…) that contains a space or a symbol is blurred until tapped. Bulleted lists aren't blurred, so use them for target output and numbered steps for what to type. Challenges get the same treatment for real statements only (code with `;`, `=`, `(`, `<<`, `++`, `--` or a spaced operator, at least 5 characters, not a quoted pattern, not in a "the starter already has" step), except the opener, Keyboard Guide and Lessons 1–3, and only in lessons that have `write` tasks.

### Lesson template (every C lesson follows it)

1. `## 🎯 What you'll learn`: show the challenge's exact output first, say in one line what new idea makes it possible, then a numbered plan.
2. **The problem**: what goes wrong without the new idea, before the idea appears.
3. `## 🆕 Meet the word` card for each new keyword or symbol, then a quiz. Show code inside quizzes with `> ` lines.
4. `## 🎯 Goal: …`: a smaller version of the challenge, its plan in plain English (and a Plan → Code table when it helps), then `## Step through it 👣` with a `walk` block.
5. `## 🎯 Your turn, step N: …` with `write` blocks, each practicing one piece of the challenge, ending with a line that says how the challenge differs.
6. Predict / bug / blanks / order for review, then `## Exercise: <name> <emoji>` (unchanged `expected`), ending "Stuck? Press **💡 Hint**". Nothing but the complete screen comes after the exercise.
7. Use only ideas taught in earlier lessons. A `write` starter must build (no deliberate errors).
| `worker/worker.js` | Copy of the `code-hangar-run` Cloudflare Worker. It compiles and runs code through the free Compiler Explorer (godbolt.org) API, and stores synced progress (`/sync`). |

## How running code works

1. The page sends `{ language, source, stdin }` to `https://code-hangar-run.caryhann.workers.dev/`.
2. The Worker passes it to Compiler Explorer:
   - C: GCC 15.2, `-std=c17 -Wall`
   - C++: GCC 15.2, `-std=c++20 -Wall`
   - Python: 3.14
   - Rust: the newest stable rustc Compiler Explorer has, `--edition 2021` (the Worker looks it up once an hour, and falls back to 1.83.0)
3. The Worker returns `compiled`, `ran`, `exitCode`, `stdout`, `stderr`, and `compilerOutput`.

Opening the Worker address in a browser runs a built-in test program. Add `?lang=cpp`, `?lang=python`, or `?lang=rust` to test those languages.

## Updating the Worker

The live Worker is edited in the Cloudflare dashboard, not deployed from this repo. After changing `worker/worker.js` here, paste it into **Workers & Pages → code-hangar-run → Edit code** and click **Deploy**.

## Home screen: the level map

The app opens on Home: rank, streak, battery, and daily goal cards; an **Up next** button; the daily challenge; and a winding map of levels for each track (C, Python). Rotor, the drone buddy, sits next to the level you're on. The **⌂** button at the top left returns to it from anywhere. The lesson menu at the top still opens any lesson directly.

## The game

Code Hangar plays like Coddy or Duolingo:

- **Levels.** Every lesson is split into short levels of about 3 screens. The exercise and the screens after it are the lesson's 🏁 Challenge level. `tools/build_levels.py` works out the levels and saves them in `lessons/index.json` (`levels`). **Run `python3 tools/build_levels.py` after adding or editing a lesson.** The checker fails if the saved levels are out of date.
- **New words.** Lesson 2 explains where the words in code come from (keywords, library tools, your own names). The first time a C lesson uses a new keyword or library tool, a **🆕 Meet the word** screen says what it means in plain English, what kind of word it is, why it exists, and how to read it out loud.
- **Challenge help.** Every challenge screen has 💡 **Hint** and 👀 **Show answer**. Hint lines your code up against the lesson's solution file (ignoring comments and spacing) and gives one step at a time: add a line after line N, change line N, or delete line N. Following every hint from the starter always ends at the solution (checked for all lessons). Show answer shows the solution and can put it in the editor; it costs the perfect-level bonus. A failed run compares the output line by line and names the first difference on each wrong line.
- **No skipping.** Continue stays locked until every activity on the screen is answered ("Show answer" counts), and on the exercise screen until the code passes.
- **Unlocking.** Everything up to one level past your furthest finished level is open; the rest shows a lock.
- **XP.** Activity right the first time +10 (a star), level finished +20, perfect level (no battery used) +10, challenge passed +50, daily challenge +30. XP is worked out from small saved items (`ch-star-*`, `ch-lvl-<lesson>-<n>`, `ch-perfect-*`, `ch-done-*`, `ch-daily-<date>`), so synced devices never overwrite each other.
- **Ranks.** Ground Crew → Student Pilot → Remote Pilot → Flight Lead → Mission Pilot → Instructor → Chief Pilot → Test Pilot → Ace.
- **Battery.** 5 cells. A wrong answer in a new level uses one; one recharges every 10 minutes; replaying a finished level gives one back. Reviews and the daily challenge never use battery. At zero, new levels wait for a recharge.
- **Daily goal.** 50 XP a day (`ch-xpday-<date>`).
- **Daily challenge.** One quick puzzle a day, picked from lessons you've reached.
- **Badges.** 21 badges for things like perfect levels, streaks, stars, modules, and finishing each track (`ch-badge-*`).
- Progress saved before levels existed carries over: a level you'd already moved past counts as done.

## Sync across devices

The **☁ Sync** button keeps progress, saved code, and your place in each lesson the same on every device.

- The first device creates a sync code (`HANGAR-XXXX-XXXX-XXXX-XXXX`). Other devices enter it to join.
- Everything the site saves starts with `ch-` in the browser's localStorage. Each change is timestamped, and when two devices changed the same thing, the newer change wins.
- A device joining with a code takes the saved progress first, so a fresh device never overwrites real progress.
- Data is stored by the Worker (`/sync`) in a Cloudflare KV namespace bound as `SYNC`, under a SHA-256 hash of the sync code.
- Sync runs when the page opens, about 2.5 seconds after a change, when you switch back to the tab, and when you leave it.

## Installing as an app

The site is a PWA (`manifest.webmanifest`, `sw.js`, `icons/`), so it can be installed to a phone home screen or a computer's app list and opens in its own window.

- `sw.js` loads the page, lessons, and manifest from the network first (so updates show right away) and falls back to the saved copy offline. `vendor/` and `icons/` come from the saved copy. **After changing anything in `vendor/` or `icons/`, bump `VERSION` in `sw.js`.**
- Running code and sync always need internet.

## Phones

On screens narrower than 800 px, lessons work like Coddy: one scrolling column with a slim top bar (✕ back to the map, level progress, battery, XP) and one big button at the bottom. On the challenge screen, the code editor, its row of one-tap symbol keys (`{ } ( ) ; " < > #` and more, which phone keyboards hide), the input box (only for lessons that read input), and the output all sit right under the instructions, and the big button runs the code until it passes. `layoutPhone()` moves those panels into the lesson and back.

Free practice on a phone still uses three tabs (Lesson, Code, Run).

On a computer, reading screens show only the lesson in one centered column; the code editor and output panels appear on the challenge screen, and the input box only for lessons that read input (`reading` and `challenge-desk` classes on `body`).

## Rebuilding the editor bundle

Only needed to update CodeMirror. In an empty folder:

```
npm install codemirror @codemirror/lang-cpp @codemirror/lang-python @codemirror/lang-javascript @codemirror/lang-rust @codemirror/legacy-modes @codemirror/theme-one-dark @codemirror/state @codemirror/view @codemirror/language @codemirror/commands esbuild
npx esbuild entry.js --bundle --minify --format=esm --outfile=vendor/codemirror.js
```

`entry.js` re-exports: `EditorView, basicSetup` (codemirror), `EditorState, Prec` (state), `keymap` (view), `indentUnit, StreamLanguage` (language), `indentWithTab` (commands), `cpp`, `python`, `javascript`, `rust`, `lua as luaMode` (from `@codemirror/legacy-modes/mode/lua`), `oneDark`.

`vendor/fengari.js` is built the same way from `npm install fengari`, with an `entry` file of `module.exports = require("fengari");`:

```
npx esbuild fen-entry.js --bundle --minify --format=iife --global-name=fengari --platform=browser --define:process.env.FENGARICONF=undefined --external:fs --external:os --external:path --external:crypto --external:readline --external:child_process --external:tmp --outfile=fen-inner.js
```

then wrapped in `(function (process) { ... globalThis.fengari = fengari; })(undefined);` so it behaves the same in a browser and in Node.
