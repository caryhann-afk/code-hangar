#!/usr/bin/env node
// Runs Lua or JavaScript the same way the site does in the browser, for the
// lesson checker. Reads {"language", "source", "stdin"} as JSON on standard
// input and prints the result as JSON.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const repo = path.join(__dirname, "..");
vm.runInThisContext(fs.readFileSync(path.join(repo, "vendor", "fengari.js"), "utf8"));
vm.runInThisContext(fs.readFileSync(path.join(repo, "runner", "core.js"), "utf8"));

const input = JSON.parse(fs.readFileSync(0, "utf8"));
globalThis.CodeHangarRunner.run(input.language, input.source, input.stdin || "").then((r) => {
  process.stdout.write(JSON.stringify(r));
  process.exit(0);
});
