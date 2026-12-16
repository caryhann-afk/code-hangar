# JavaScript Lesson 9: Final project, a ground station dashboard 🖥️

This is the last lesson of the JavaScript track. You'll build the brains of a small ground station: it replays a flight's telemetry for a whole fleet, keeps each drone's latest state, raises alerts, and draws a text dashboard.

You'll use everything from the track:

- **classes** for each drone's state
- **JSON**, **switch**, **Map** and **try/catch** to read the stream
- **async** and **await** to replay it in time
- **arrays** and **template strings** to draw the dashboard

---

## The plan

The input is a recorded log, one JSON message per line, each with a `drone` field saying which drone sent it:

```
{"drone":"Hawk","type":"HEARTBEAT","mode":"AUTO","armed":true}
{"drone":"Hawk","type":"GPS","alt":30,"speed":5}
{"drone":"Hawk","type":"BATTERY","pct":64}
```

The program:

1. reads every line into a list of messages (skipping broken ones)
2. replays them with a short `await` between each, as if they were arriving live
3. updates a `DroneState` object for each drone, kept in a `Map`
4. prints an alert the moment something needs attention
5. draws the dashboard when the replay is done

---

## Quick check

```quiz
Why keep the drones in a Map keyed by name?
- A Map is faster to print
* Each message says which drone sent it, so the name finds the right state object straight away
- JSON can only be stored in a Map
- Classes only work inside a Map
? Right! map.get(msg.drone) gives you that drone's state, and map.set adds a drone the first time it appears.
```

---

## The state class

```javascript
class DroneState {
  constructor(name) {
    this.name = name;
    this.mode = "?";
    this.armed = false;
    this.alt = 0;
    this.speed = 0;
    this.battery = 100;
    this.alerts = 0;
  }

  get bar() {
    const filled = Math.round(this.battery / 10);
    return "#".repeat(filled) + ".".repeat(10 - filled);
  }
}
```

`"#".repeat(6)` gives `######`, which turns a battery of 64% into a ten-character bar: `######....`.

---

## Predict it 🔮

```predict
const pct = 37;
const filled = Math.round(pct / 10);
console.log("[" + "#".repeat(filled) + ".".repeat(10 - filled) + "]");
console.log(String(pct).padStart(4) + "%");
===
[####......]
  37%
```

`padStart(4)` adds spaces in front until the text is 4 characters long. It lines up columns in a text dashboard.

---

## Fill in the blanks ✏️

Finish the code that finds (or adds) the state for a message's drone, so it prints `1 Hawk`.

```blanks
class DroneState {
  constructor(name) {
    this.name = name;
  }
}
const fleet = new Map();
const msg = { drone: "Hawk", type: "GPS" };
let state = fleet.[[get]](msg.drone);
if (!state) {
  state = new [[DroneState]](msg.drone);
  fleet.[[set]](msg.drone, state);
}
console.log(fleet.size, state.name);
```

---

## Find the bug 🐛

The replay prints the dashboard before any messages have been handled. Which line is wrong?

```bug
async function replay(messages) {
  for (const msg of messages) {
    await sleep(10);
    handle(msg);
  }
}
!replay(messages);
drawDashboard();
? replay is async, so the program has to wait for it to finish. It should be await replay(messages);
```

---

## Put it in order 🔢

Arrange the lines so the program counts how many messages each drone sent, and prints `Hawk 2, Kite 1`.

```order
const counts = new Map();
for (const name of ["Hawk", "Kite", "Hawk"]) {
  counts.set(name, (counts.get(name) ?? 0) + 1);
}
const parts = [...counts].map(([name, n]) => `${name} ${n}`);
console.log(parts.join(", "));
```

---

## Try it ▶

A small version of the dashboard for one drone. Change the battery or add a second drone.

```try
const drones = [
  { name: "Hawk", mode: "AUTO", alt: 30, battery: 64 },
  { name: "Kite", mode: "RTL", alt: 12, battery: 19 },
];

console.log("NAME  MODE   ALT  BATTERY");
for (const d of drones) {
  const filled = Math.round(d.battery / 10);
  const bar = "#".repeat(filled) + ".".repeat(10 - filled);
  console.log(
    `${d.name.padEnd(5)} ${d.mode.padEnd(5)} ${String(d.alt).padStart(4)}  [${bar}] ${d.battery}%`
  );
}
```

---

## Final exercise: the dashboard 🏁

The Program input box holds a recorded log for three drones, including one broken line. Finish the program so it prints exactly:

```expected
Replaying 12 messages (1 bad line skipped)
ALERT Kite: battery 24%
ALERT Kite: switched to RTL
ALERT Bolt: disarmed in the air at 8 m
ALERT Kite: battery 18%

NAME  MODE    ARMED  ALT  SPEED  BATTERY
Hawk  AUTO    yes     30      5  [######....] 64%
Kite  RTL     yes     12      3  [##........] 18%
Bolt  LOITER  no       8      0  [#######...] 71%

Alerts: 4 (Kite 3, Bolt 1)
Lowest battery: Kite at 18%
JavaScript track complete!
```

**How:**

1. Read each line with `prompt()`, `JSON.parse` it in `try`, and keep the good ones in an array.
2. Replay them with `await sleep(10)` between messages, and handle each one:
   - `HEARTBEAT` sets `mode` and `armed`. Alert `switched to RTL` when the mode becomes `RTL`, and `disarmed in the air at N m` when it goes from armed to disarmed above 0 m.
   - `GPS` sets `alt` and `speed`.
   - `BATTERY` sets `battery`, and alerts when it's under 25.
3. Each alert prints straight away and adds 1 to that drone's `alerts`.
4. Draw the dashboard in the order the drones first appeared. Use `padEnd` to make the name, mode and armed columns 6, 8 and 7 characters wide, and `padStart` to make altitude 3 and speed 7 wide.
5. Print the alert summary (only drones with alerts, most first), the lowest battery, and the closing line.
