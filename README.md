# Code Hangar

A personal site for learning C, C++, and Python by writing and running code in the browser.

## What's here

| Path | What it is |
| --- | --- |
| `index.html` | Practice Bay: a code editor (Monaco) with a Run button. Served by Cloudflare Pages. |
| `worker/worker.js` | Backup copy of the `code-hangar-run` Cloudflare Worker. It receives code from the page, sends it to the free Compiler Explorer (godbolt.org) API to compile and run, and returns the output. |

## How running code works

1. The page sends `{ language, source, stdin }` to `https://code-hangar-run.caryhann.workers.dev/`.
2. The Worker passes it to Compiler Explorer:
   - C: GCC 15.2, `-std=c17 -Wall`
   - C++: GCC 15.2, `-std=c++20 -Wall`
   - Python: 3.14
3. The Worker returns `compiled`, `ran`, `exitCode`, `stdout`, `stderr`, and `compilerOutput`.

Opening the Worker address in a browser runs a built-in test program. Add `?lang=cpp` or `?lang=python` to test those languages.

## Updating the Worker

The live Worker is edited in the Cloudflare dashboard, not deployed from this repo. After changing `worker/worker.js` here, paste it into **Workers & Pages → code-hangar-run → Edit code** and click **Deploy**.
