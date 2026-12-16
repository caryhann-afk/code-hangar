// Code Hangar — Web Worker that runs Lua and JavaScript in the browser.
// The page starts one of these per run and stops it if the program hangs.
importScripts("../vendor/fengari.js", "core.js");

self.onmessage = async (event) => {
  const { language, source, stdin } = event.data;
  self.postMessage(await self.CodeHangarRunner.run(language, source, stdin));
};
