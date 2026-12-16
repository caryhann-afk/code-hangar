// Code Hangar — code-hangar-run Worker
//
//   POST /       Compile and run code. Sends it to the free Compiler Explorer
//                (godbolt.org) API and returns the output.
//   GET  /       Runs a built-in test program (add ?lang=cpp, ?lang=python or ?lang=rust).
//   GET  /sync   Returns this sync code's saved progress.
//   POST /sync   Merges a device's progress into the saved copy and returns the result.
//
// Sync needs a KV namespace bound to this Worker with the variable name SYNC.

const COMPILERS = {
  c:   { id: "cg152", lang: "c",   flags: "-std=c17 -Wall" },   // GCC 15.2, C17
  cpp: { id: "g152",  lang: "c++", flags: "-std=c++20 -Wall" }, // GCC 15.2, C++20
  python: { id: "python314", lang: "python", flags: "" },         // Python 3.14
  rust: { id: "auto", lang: "rust", flags: "--edition 2021" },     // newest stable rustc
};

// Compiler Explorer names Rust compilers by version (r1830 is rustc 1.83.0) and
// adds a new one with each release. Ask it for the newest stable one, and keep
// the answer for an hour. If the list can't be read, use a known version.
const RUST_FALLBACK = "r1830";
let rustCompiler = { id: null, checked: 0 };

async function rustCompilerId() {
  if (rustCompiler.id && Date.now() - rustCompiler.checked < 3600_000) return rustCompiler.id;
  try {
    const res = await fetch("https://godbolt.org/api/compilers/rust?fields=id,semver", {
      headers: { Accept: "application/json" },
    });
    const list = await res.json();
    const stable = list
      .filter((c) => /^r\d+$/.test(c.id) && /^\d+\.\d+\.\d+$/.test(c.semver || ""))
      .map((c) => ({ id: c.id, v: c.semver.split(".").map(Number) }))
      .sort((a, b) => b.v[0] - a.v[0] || b.v[1] - a.v[1] || b.v[2] - a.v[2]);
    rustCompiler = { id: stable.length ? stable[0].id : RUST_FALLBACK, checked: Date.now() };
  } catch {
    rustCompiler = { id: RUST_FALLBACK, checked: Date.now() };
  }
  return rustCompiler.id;
}

const MAX_SOURCE_CHARS = 20000;
const MAX_SYNC_BYTES = 1_000_000;

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, X-Sync-Key",
};

// Built-in test programs, run when you visit the Worker address in a browser.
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
  rust: `fn main() {
    println!("Hello from Code Hangar! (Rust)");
}`,
};

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: CORS });
    }
    const url = new URL(request.url);
    if (url.pathname === "/sync") return handleSync(request, env);
    return handleRun(request, url);
  },
};

// ---------------------------------------------------------------------------
// Sync
// ---------------------------------------------------------------------------
// Saved data looks like { "ch-done-c-01": { v: "1", t: 1733250000000 }, ... }
// where v is the value and t is when it last changed. When two devices both
// changed the same item, the newer change wins.

async function handleSync(request, env) {
  if (!env.SYNC) {
    return json({ error: "Sync storage is not connected to this Worker yet." }, 503);
  }
  const key = (request.headers.get("X-Sync-Key") || "").trim().toUpperCase();
  if (!/^HANGAR(-[A-Z0-9]{4}){4}$/.test(key)) {
    return json({ error: "Missing or invalid sync code." }, 401);
  }
  const storageKey = "sync:" + (await sha256(key));
  const saved = (await env.SYNC.get(storageKey, "json")) || {};

  if (request.method === "GET") {
    return json({ data: saved });
  }
  if (request.method !== "POST") {
    return json({ error: "Use GET or POST." }, 405);
  }

  const raw = await request.text();
  if (raw.length > MAX_SYNC_BYTES) return json({ error: "Too much data to sync." }, 413);
  let incoming;
  try {
    incoming = JSON.parse(raw).data || {};
  } catch {
    return json({ error: "Request body must be JSON." }, 400);
  }

  let changed = false;
  for (const [k, item] of Object.entries(incoming)) {
    if (!k.startsWith("ch-") || !item || typeof item.t !== "number") continue;
    if (item.v !== null && typeof item.v !== "string") continue;
    if (!saved[k] || item.t > saved[k].t) {
      saved[k] = { v: item.v, t: item.t };
      changed = true;
    }
  }
  if (changed) {
    const out = JSON.stringify(saved);
    if (out.length > MAX_SYNC_BYTES) return json({ error: "Too much data to sync." }, 413);
    await env.SYNC.put(storageKey, out);
  }
  return json({ data: saved });
}

async function sha256(text) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// ---------------------------------------------------------------------------
// Compile and run
// ---------------------------------------------------------------------------

async function handleRun(request, url) {
  let language, source, stdin;

  if (request.method === "GET") {
    // Visiting the Worker address in a browser runs a built-in test program.
    language = url.searchParams.get("lang") || "c";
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
    return json({ error: 'language must be "c", "cpp", "python", or "rust".' }, 400);
  }
  if (typeof source !== "string" || source.length === 0) {
    return json({ error: "source is required." }, 400);
  }
  if (source.length > MAX_SOURCE_CHARS) {
    return json({ error: "Program is too long." }, 400);
  }

  const compilerId = compiler.id === "auto" ? await rustCompilerId() : compiler.id;
  const ceResponse = await fetch(
    `https://godbolt.org/api/compiler/${compilerId}/compile`,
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
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: { "Content-Type": "application/json", ...CORS },
  });
}
