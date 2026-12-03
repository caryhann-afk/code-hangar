// Code Hangar — /run Worker
// Receives code from the Code Hangar site, sends it to the free
// Compiler Explorer (godbolt.org) API to compile and run, and returns the output.

const COMPILERS = {
  c:   { id: "cg152", lang: "c",   flags: "-std=c17 -Wall" },   // GCC 15.2, C17
  cpp: { id: "g152",  lang: "c++", flags: "-std=c++20 -Wall" }, // GCC 15.2, C++20
  python: { id: "python314", lang: "python", flags: "" },         // Python 3.14
};

const MAX_SOURCE_CHARS = 20000;

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

// Built-in test programs, run when you visit the Worker address in a browser.
// Add ?lang=cpp or ?lang=python to the address to test those languages.
const TESTS = {
  c: `#include <stdio.h>

int main(void) {
    printf("Hello from Code Hangar! (C)\\n");
    return 0;
}`,
  cpp: `#include <iostream>

int main() {
    std::cout << "Hello from Code Hangar! (C++)" << std::endl;
    return 0;
}`,
  python: `print("Hello from Code Hangar! (Python)")`,
};

export default {
  async fetch(request) {
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: CORS });
    }

    let language, source, stdin;

    if (request.method === "GET") {
      // Visiting the Worker address in a browser runs a built-in test program.
      language = new URL(request.url).searchParams.get("lang") || "c";
      source = TESTS[language];
      stdin = "";
    } else if (request.method === "POST") {
      let body;
      try {
        body = await request.json();
      } catch {
        return json({ error: "Request body must be JSON." }, 400);
      }
      language = body.language;
      source = body.source;
      stdin = body.stdin || "";
    } else {
      return json({ error: "Use GET or POST." }, 405);
    }

    const compiler = COMPILERS[language];
    if (!compiler) {
      return json({ error: 'language must be "c", "cpp", or "python".' }, 400);
    }
    if (typeof source !== "string" || source.length === 0) {
      return json({ error: "source is required." }, 400);
    }
    if (source.length > MAX_SOURCE_CHARS) {
      return json({ error: "Program is too long." }, 400);
    }

    const ceResponse = await fetch(
      `https://godbolt.org/api/compiler/${compiler.id}/compile`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          source,
          lang: compiler.lang,
          options: {
            userArguments: compiler.flags,
            executeParameters: { args: [], stdin },
            compilerOptions: { executorRequest: true },
            filters: { execute: true },
            tools: [],
            libraries: [],
          },
          allowStoreCodeDebug: true,
        }),
      }
    );

    if (!ceResponse.ok) {
      return json(
        { error: `Compiler service returned HTTP ${ceResponse.status}.` },
        502
      );
    }

    const r = await ceResponse.json();
    const lines = (arr) => (arr || []).map((l) => l.text).join("\n");
    const build = r.buildResult || {};

    return json({
      // Python has no separate compile step, so it counts as "compiled" if it ran.
      compiled: build.code === undefined ? !!r.didExecute : build.code === 0,
      ran: !!r.didExecute,
      exitCode: r.code,
      stdout: lines(r.stdout),
      stderr: lines(r.stderr),
      compilerOutput: [lines(build.stdout), lines(build.stderr)]
        .filter(Boolean)
        .join("\n"),
    });
  },
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: { "Content-Type": "application/json", ...CORS },
  });
}
