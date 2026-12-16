// Code Hangar — runs Lua and JavaScript right in the browser, with no trip to
// the Worker. Used by runner/worker.js (in a Web Worker on the site) and by
// tools/run_local.js (for the lesson checker in Node).
//
// Both return the same shape as the Worker:
//   { compiled, ran, exitCode, stdout, stderr, compilerOutput }
//
// Lua is Lua 5.3 through Fengari (vendor/fengari.js), the same version
// ArduPilot scripts use. Every Lua run also loads a small ArduPilot simulator
// (SIM_LUA below), so lessons can use gcs, battery, ahrs, vehicle, arming,
// param and millis like a real ArduPilot script.

(function (root) {
  "use strict";

  const TIME_LIMIT_MS = 4000;
  const MAX_OUTPUT = 100000;

  // ---------------------------------------------------------------------------
  // Lua
  // ---------------------------------------------------------------------------

  // print, io.write, and io.read, sending output to JavaScript.
  const BASE_LUA = String.raw`
local __write, __stdin = __ch_write, __ch_stdin
__ch_write, __ch_stdin = nil, nil

local function out(v)
  if math.type(v) == "float" then __write(string.format("%.14g", v)) else __write(tostring(v)) end
end

function print(...)
  local n = select("#", ...)
  for i = 1, n do
    if i > 1 then __write("\t") end
    __write(tostring((select(i, ...))))
  end
  __write("\n")
end

io = {}
function io.write(...)
  for i = 1, select("#", ...) do
    local v = select(i, ...)
    local t = type(v)
    if t ~= "string" and t ~= "number" then
      error("bad argument #" .. i .. " to 'write' (string expected, got " .. t .. ")", 2)
    end
    out(v)
  end
  return io
end

local pos = 1
local function read_line()
  if pos > #__stdin then return nil end
  local nl = __stdin:find("\n", pos, true)
  local line
  if nl then line = __stdin:sub(pos, nl - 1); pos = nl + 1
  else line = __stdin:sub(pos); pos = #__stdin + 1 end
  return (line:gsub("\r$", ""))
end
local function read_number()
  local s, e = __stdin:find("^%s*%S+", pos)
  if not s then pos = #__stdin + 1; return nil end
  local word = __stdin:sub(s, e):match("%S+")
  pos = e + 1
  return tonumber(word)
end
function io.read(fmt)
  fmt = fmt or "l"
  if type(fmt) == "number" then
    local s = __stdin:sub(pos, pos + fmt - 1); pos = pos + fmt
    if s == "" then return nil end
    return s
  end
  fmt = fmt:gsub("^%*", "")
  local c = fmt:sub(1, 1)
  if c == "n" then return read_number()
  elseif c == "l" or c == "L" then
    local line = read_line()
    if line and c == "L" then line = line .. "\n" end
    return line
  elseif c == "a" then
    local s = __stdin:sub(pos); pos = #__stdin + 1
    return s
  end
  error("bad argument #1 to 'read' (invalid format)", 2)
end
function io.lines() return read_line end
io.stdout = { write = function(self, ...) io.write(...) return self end }
`;

  // A tiny ArduPilot Copter simulator. Lessons can change the sim table at the
  // top of a script, before returning the update function.
  const SIM_LUA = String.raw`
local SEV = { [0] = "EMERGENCY", "ALERT", "CRITICAL", "ERROR", "WARNING", "NOTICE", "INFO", "DEBUG" }
local HOME_LAT, HOME_LNG, HOME_ALT_CM = 351234567, -851234567, 20000

sim = {
  duration = 20,        -- seconds of flight to simulate
  battery_start = 100,  -- percent at the start
  battery_drain = 2,    -- percent per second while armed
  arm_at = 1,           -- seconds until the pilot arms and starts the mission
  climb_rate = 3,       -- metres per second
  cruise_alt = 30,      -- metres above home
  speed = 5,            -- metres per second, flying away from home in AUTO
  land_rate = 3,        -- metres per second coming down in RTL and LAND
}

local st = { now = 0, armed = false, mode = 3, alt = 0, north = 0, pct = nil }
local MODE_NAMES = { [0] = "STABILIZE", [3] = "AUTO", [4] = "GUIDED", [5] = "LOITER", [6] = "RTL", [9] = "LAND" }

local Location = {}
Location.__index = Location
local function new_location(north, alt)
  return setmetatable({ _north = north, _alt = alt }, Location)
end
function Location:lat() return HOME_LAT + math.floor(self._north * 89.83 + 0.5) end
function Location:lng() return HOME_LNG end
function Location:alt() return HOME_ALT_CM + math.floor(self._alt * 100 + 0.5) end
function Location:get_distance(other) return math.abs(self._north - other._north) + 0.0 end

local function step(dt)            -- dt in seconds
  if st.pct == nil then st.pct = sim.battery_start end
  if not st.armed then
    if st.now / 1000 >= sim.arm_at and st.alt == 0 and st.mode == 3 and not st.landed then st.armed = true end
    return
  end
  st.pct = math.max(0, st.pct - sim.battery_drain * dt)
  if st.mode == 3 then
    if st.alt < sim.cruise_alt then st.alt = math.min(sim.cruise_alt, st.alt + sim.climb_rate * dt)
    else st.north = st.north + sim.speed * dt end
  elseif st.mode == 6 then
    if st.north > 0 then st.north = math.max(0, st.north - sim.speed * dt)
    else st.alt = math.max(0, st.alt - sim.land_rate * dt) end
  elseif st.mode == 9 then
    st.alt = math.max(0, st.alt - sim.land_rate * dt)
  end
  -- Keep the numbers tidy (0.1 s steps would otherwise build up rounding error).
  st.alt = math.floor(st.alt * 1e6 + 0.5) / 1e6
  st.north = math.floor(st.north * 1e6 + 0.5) / 1e6
  st.pct = math.floor(st.pct * 1e6 + 0.5) / 1e6
  if st.alt == 0 and (st.mode == 6 or st.mode == 9) then st.armed = false; st.landed = true end
end

function sim._advance_to(ms)
  while st.now < ms do
    local stepms = math.min(100, ms - st.now)
    st.now = st.now + stepms
    step(stepms / 1000)
  end
end

-- On a real flight controller millis() returns a special number type, and
-- scripts call :tofloat() or :toint() on it. These make that work here too.
debug.setmetatable(0, { __index = {
  tofloat = function(n) return n + 0.0 end,
  toint = function(n) return math.floor(n) end,
} })

function millis() return st.now end

gcs = {}
function gcs:send_text(severity, text)
  print(string.format("%.1fs [%s] %s", st.now / 1000, SEV[severity] or tostring(severity), tostring(text)))
end

battery = {}
function battery:num_instances() return 1 end
function battery:capacity_remaining_pct(instance)
  if st.pct == nil then st.pct = sim.battery_start end
  return math.floor(st.pct + 0.5)
end
function battery:voltage(instance)
  if st.pct == nil then st.pct = sim.battery_start end
  return 10.5 + 2.1 * st.pct / 100
end

arming = {}
function arming:is_armed() return st.armed end

vehicle = {}
function vehicle:get_mode() return st.mode end
function vehicle:set_mode(mode)
  if MODE_NAMES[mode] == nil then return false end
  st.mode = mode
  return true
end

ahrs = {}
function ahrs:get_location() return new_location(st.north, st.alt) end
function ahrs:get_home() return new_location(0, 0) end

local params = { SCR_USER1 = 0, SCR_USER2 = 0, SCR_USER3 = 0, SCR_USER4 = 0, SCR_USER5 = 0, SCR_USER6 = 0, RTL_ALT = 1500 }
param = {}
function param:get(name) return params[name] end
function param:set(name, value)
  if params[name] == nil then return false end
  params[name] = value
  return true
end

-- Runs a script's update loop the way ArduPilot does: call the function it
-- returned, wait the milliseconds it asked for, and repeat.
function sim._schedule(fn, ms)
  local limit = sim.duration * 1000
  while type(fn) == "function" do
    local wake = st.now + (ms or 0)
    if wake > limit then break end
    sim._advance_to(wake)
    fn, ms = fn()
  end
end
`;

  function runLua(F, source, stdin) {
    const { lua, lauxlib, lualib, to_luastring } = F;
    const L = lauxlib.luaL_newstate();
    lualib.luaL_openlibs(L);
    let stdout = "";
    const started = Date.now();
    let stopReason = null;

    lua.lua_pushcfunction(L, (L) => {
      stdout += lua.lua_tojsstring(L, 1);
      if (stdout.length > MAX_OUTPUT) { stopReason = "The program printed too much output."; return lauxlib.luaL_error(L, to_luastring(stopReason)); }
      return 0;
    });
    lua.lua_setglobal(L, to_luastring("__ch_write"));
    lua.lua_pushstring(L, to_luastring(stdin || ""));
    lua.lua_setglobal(L, to_luastring("__ch_stdin"));

    lua.lua_sethook(L, (L) => {
      if (Date.now() - started > TIME_LIMIT_MS) {
        stopReason = "The program ran too long (more than 4 seconds). Check for a loop that never ends.";
        lauxlib.luaL_error(L, to_luastring(stopReason));
      }
    }, lua.LUA_MASKCOUNT, 10000);

    const prep = (code, name) => {
      if (lauxlib.luaL_loadbuffer(L, to_luastring(code), null, to_luastring(name)) !== lua.LUA_OK) throw new Error(lua.lua_tojsstring(L, -1));
      if (lua.lua_pcall(L, 0, 0, 0) !== lua.LUA_OK) throw new Error(lua.lua_tojsstring(L, -1));
    };
    prep(BASE_LUA, "=base");
    prep(SIM_LUA, "=sim");

    // Load the student's code. A failure here is a syntax error.
    if (lauxlib.luaL_loadbuffer(L, to_luastring(source), null, to_luastring("=script")) !== lua.LUA_OK) {
      return { compiled: false, ran: false, exitCode: 1, stdout: "", stderr: "", compilerOutput: lua.lua_tojsstring(L, -1) };
    }
    // Run it with sim._schedule(script()) so a returned update function keeps running.
    lua.lua_getglobal(L, to_luastring("sim"));
    lua.lua_getfield(L, -1, to_luastring("_schedule"));
    lua.lua_remove(L, -2);
    lua.lua_insert(L, -2);                         // _schedule, chunk
    let status = lua.lua_pcall(L, 0, 2, 0);        // chunk() -> fn, ms
    if (status === lua.LUA_OK) status = lua.lua_pcall(L, 2, 0, 0);
    if (status !== lua.LUA_OK) {
      const msg = stopReason || lua.lua_tojsstring(L, -1);
      return { compiled: true, ran: true, exitCode: 1, stdout, stderr: msg, compilerOutput: "" };
    }
    return { compiled: true, ran: true, exitCode: 0, stdout, stderr: "", compilerOutput: "" };
  }

  // ---------------------------------------------------------------------------
  // JavaScript
  // ---------------------------------------------------------------------------

  // console.log formatting, close to what Node and browser consoles print.
  function show(v, depth, seen) {
    if (typeof v === "string") return depth === 0 ? v : "'" + v.replace(/'/g, "\\'") + "'";
    if (v === null) return "null";
    if (v === undefined) return "undefined";
    if (typeof v === "number") return Object.is(v, -0) ? "-0" : String(v);
    if (typeof v === "bigint") return v + "n";
    if (typeof v === "function") return v.name ? `[Function: ${v.name}]` : "[Function (anonymous)]";
    if (typeof v !== "object") return String(v);
    if (seen.includes(v)) return "[Circular]";
    if (depth > 2) return Array.isArray(v) ? "[Array]" : "[Object]";
    const next = seen.concat([v]);
    if (Array.isArray(v)) {
      if (v.length === 0) return "[]";
      return "[ " + v.map((x) => show(x, depth + 1, next)).join(", ") + " ]";
    }
    if (v instanceof Map) {
      if (v.size === 0) return "Map(0) {}";
      return `Map(${v.size}) { ` + [...v].map(([k, x]) => show(k, depth + 1, next) + " => " + show(x, depth + 1, next)).join(", ") + " }";
    }
    if (v instanceof Set) {
      if (v.size === 0) return "Set(0) {}";
      return `Set(${v.size}) { ` + [...v].map((x) => show(x, depth + 1, next)).join(", ") + " }";
    }
    if (v instanceof Error) return v.name + ": " + v.message;
    const keys = Object.keys(v);
    const ctor = v.constructor && v.constructor !== Object ? v.constructor.name + " " : "";
    if (keys.length === 0) return ctor + "{}";
    const key = (k) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : "'" + k + "'");
    return ctor + "{ " + keys.map((k) => key(k) + ": " + show(v[k], depth + 1, next)).join(", ") + " }";
  }

  async function runJS(source, stdin) {
    let stdout = "", stderr = "";
    const lines = (stdin || "").replace(/\r/g, "").split("\n");
    if (lines.length && lines[lines.length - 1] === "") lines.pop();
    const line = (args) => args.map((a) => show(a, 0, [])).join(" ") + "\n";
    const add = (s) => { stdout += s; if (stdout.length > MAX_OUTPUT) throw new Error("The program printed too much output."); };
    const con = {
      log: (...a) => add(line(a)),
      info: (...a) => add(line(a)),
      warn: (...a) => { stderr += line(a); },
      error: (...a) => { stderr += line(a); },
    };
    const promptFn = () => (lines.length ? lines.shift() : null);

    // Timers are tracked so the run ends once every pending timer has fired.
    const timers = new Map();
    let nextId = 1, failed = null, wake = null;
    const fire = (id, fn, args, repeat) => {
      try { fn(...args); } catch (e) { failed = failed || e; }
      if (!repeat) timers.delete(id);
      if (wake) wake();
    };
    const setT = (fn, ms, ...args) => { const id = nextId++; timers.set(id, setTimeout(() => fire(id, fn, args, false), ms)); return id; };
    const setI = (fn, ms, ...args) => { const id = nextId++; timers.set(id, setInterval(() => fire(id, fn, args, true), Math.max(ms, 1))); return id; };
    const clearT = (id) => { const t = timers.get(id); if (t !== undefined) { clearTimeout(t); clearInterval(t); timers.delete(id); } if (wake) wake(); };

    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
    let fn;
    try {
      fn = new AsyncFunction("console", "prompt", "setTimeout", "setInterval", "clearTimeout", "clearInterval", "process", "require",
        '"use strict";\n' + source);
    } catch (e) {
      return { compiled: false, ran: false, exitCode: 1, stdout: "", stderr: "", compilerOutput: e.name + ": " + e.message };
    }
    const finish = (code, err) => {
      for (const t of timers.values()) { clearTimeout(t); clearInterval(t); }
      if (err) stderr += (err && err.name ? err.name + ": " + err.message : "Error: " + String(err)) + "\n";
      return { compiled: true, ran: true, exitCode: code, stdout, stderr: stderr.replace(/\n$/, ""), compilerOutput: "" };
    };
    const started = Date.now();
    try {
      await fn(con, promptFn, setT, setI, clearT, clearT, undefined, undefined);
      while (timers.size > 0 && !failed) {
        if (Date.now() - started > TIME_LIMIT_MS) return finish(1, new Error("The program ran too long (more than 4 seconds). Check for a timer that never stops."));
        await new Promise((r) => { wake = r; setTimeout(r, 50); });
        wake = null;
      }
      if (failed) return finish(1, failed);
    } catch (e) {
      return finish(1, e);
    }
    return finish(0, null);
  }

  // ---------------------------------------------------------------------------

  async function run(language, source, stdin) {
    try {
      if (language === "lua") return runLua(root.fengari, source, stdin);
      if (language === "javascript") return await runJS(source, stdin);
      return { error: "This language does not run in the browser." };
    } catch (e) {
      return { error: "The runner had a problem: " + (e && e.message ? e.message : String(e)) };
    }
  }

  root.CodeHangarRunner = { run, LOCAL_LANGUAGES: ["lua", "javascript"] };
})(typeof self !== "undefined" ? self : globalThis);
