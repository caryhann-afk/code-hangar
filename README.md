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
| `lessons/rust/*.md` | Rust track: 9 lessons in 3 modules, ending with a failsafe monitor that reads telemetry. Runs through the Worker. The track shows as "Coming soon" until `soon: true` is removed from its entry in `TRACKS` in `index.html`. |
| `lessons/<track>/starters/`, `lessons/<track>/solutions/` | Starter code each lesson opens with, and a working answer for each exercise. |
| `tools/check_lessons.py` | Runs every solution and confirms it prints exactly the expected output. Run it after editing lessons. C, C++, Python, and Rust go through the Worker; Lua and JavaScript run in Node through `tools/run_local.js`, so Node has to be installed. |

## Writing lessons

- A line with only `---` splits the lesson into steps. Each step is one screen with Back / Next.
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
| ` ```predict ` | Types what a program will print | The program, a line with only `===`, then the exact output. |
| ` ```blanks ` | Fills in missing pieces of code | Code with `[[answer]]` gaps; `[[a ¦ b]]` accepts either (¦ rather than \|, because \| and \|\| can be answers). |
| ` ```order ` | Puts scrambled lines back in order | The lines in the correct order (shown shuffled). |
| ` ```bug ` | Taps the broken line | Code lines; start the broken one with `!`; `? ` lines explain the fix. |
| ` ```match ` | Matches terms to meanings | One `term = meaning` per line, 3 or more. |

- Each activity done right earns a star, saved as `ch-star-<lesson>-<hash>` and counted on Home. The checker runs every `try`, `predict`, and complete `blanks`/`order` program through the Worker.
- Bump a lesson's `v` in `lessons/index.json` when you rewrite its starter code, so devices load the new starter instead of old saved code.
- Lesson ids in `lessons/index.json` are permanent. Progress and saved code are stored under them, so changing an id resets that lesson.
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

## Home screen

The app opens on Home: a Continue button (last lesson and step, or the next unfinished lesson), overall progress, and every track, module, and lesson with checkmarks and step progress. The **⌂** button at the top left returns to it from anywhere.

## Fun stuff

- Passing an exercise sets off confetti and a random cheer. Reduced-motion settings turn the confetti off.
- Quick-check answers get varied cheers.
- Home shows a daily streak: a day counts when you run code or answer a quick check (`ch-days`, synced).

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

On screens narrower than 800 px, the site switches to three tabs (Lesson, Code, Run). The Code tab has a row of one-tap symbol keys (`{ } ( ) ; " < > #` and more) that phone keyboards hide. Pressing Run jumps to the Run tab.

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
