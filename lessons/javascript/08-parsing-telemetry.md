# JavaScript Lesson 8: Parsing telemetry 📡

A ground station's real job is reading a stream of messages from the drone and making sense of them. Some lines are position, some are battery, some are warnings, and now and then one arrives broken.

## 🎯 What you'll learn

By the end of this lesson, you'll read a stream of telemetry messages, react to each kind, survive a broken one, and finish with a summary:

```text
Mode changed to GUIDED
Mode changed to AUTO
WARNING: Low battery 28%
Messages: HEARTBEAT 3, GPS 2, BATTERY 2, STATUSTEXT 1
Bad lines: 1
...
```

The plan:

1. Pick what to do with `switch`.
2. Keep counts in a `Map`.
3. Survive a broken message with `try` and `catch`.
4. Step through reading a stream.
5. Practice, then write the telemetry reader.

---

## 🆕 Meet the words: `switch`, `Map`, `try`/`catch`

- **`switch`** picks one path by matching a value against each `case`, like a railway switch picking a track.
- **`Map`** stores values by key, and remembers the order they were added. Good for counting.
- **`try`/`catch`**: **try** some code, and if it throws an error, **catch** it here instead of crashing.
- **Why they exist:** a telemetry stream mixes many message types (switch), you want totals per type (Map), and radio links garble lines now and then (try/catch).

---

## switch

When one value decides between many paths, `switch` reads more clearly than a chain of `if`s:

```javascript
function describe(type) {
  switch (type) {
    case "GPS":
      return "position";
    case "BATTERY":
      return "power";
    case "HEARTBEAT":
      return "still alive";
    default:
      return "unknown";
  }
}
```

Each `case` needs a `return` or a `break`, or the code carries on into the next case.

---

## Quick check

```quiz
In a switch, what happens when no case matches?
- An error is thrown
* The default branch runs, if there is one
- The first case runs
- The switch repeats
? Right! default catches everything else. Without a default, nothing in the switch runs.
```

---

## Map

A `Map` stores values by key, like an object, but any value can be a key and it remembers the order things were added:

```javascript
const counts = new Map();
for (const type of ["GPS", "BATTERY", "GPS"]) {
  counts.set(type, (counts.get(type) ?? 0) + 1);
}
console.log(counts.get("GPS"));   // 2
for (const [type, n] of counts) {
  console.log(type, n);
}
```

`??` gives the right-hand value when the left is `undefined` or `null`, so a missing count starts at 0.

---

## Predict it 🔮

```predict
const latest = new Map();
latest.set("alt", 10);
latest.set("speed", 4);
latest.set("alt", 25);
console.log(latest.size);
console.log([...latest.keys()].join(","));
console.log(latest.get("alt"));
===
2
alt,speed
25
```

---

## When a message is broken

Radio links drop bytes, so some lines won't be valid JSON. `JSON.parse` then **throws** an error, which would stop the whole program. `try` and `catch` let you handle it and carry on:

```javascript
for (const line of ['{"type":"GPS"}', '{"type":"BATT', '{"type":"HEARTBEAT"}']) {
  try {
    const msg = JSON.parse(line);
    console.log("got", msg.type);
  } catch (err) {
    console.log("skipped a bad line");
  }
}
```

---

## 🎯 Goal: count types, skip broken lines

The input box has three lines: a GPS message, a broken line, and another GPS message. We want:

```text
GPS: 2
Bad lines: 1
```

## Step through it 👣

Tap **Next**.

```walk
const counts = new Map();
let bad = 0;
let line = prompt();
while (line !== null) {
  try {
    const msg = JSON.parse(line);
    counts.set(msg.type, (counts.get(msg.type) ?? 0) + 1);
  } catch (err) {
    bad++;
  }
  line = prompt();
}
console.log(`GPS: ${counts.get("GPS")}`);
console.log(`Bad lines: ${bad}`);
===
1 | An empty Map for the counts. | counts = {} , bad = 0 |
3 | Read the first line: `{"type":"GPS"}`. | counts = {}, bad = 0 |
6 | It parses fine. | msg.type = "GPS" |
7 | GPS has no count yet, so `?? 0` starts it at 0. Add 1. | counts = {GPS: 1}, bad = 0 |
6 | Next line is broken: `JSON.parse` **throws**. The rest of the `try` is skipped... | counts = {GPS: 1}, bad = 0 |
9 | ...and the `catch` runs instead. Count it and carry on. | counts = {GPS: 1}, bad = 1 |
7 | Third line: GPS again. | counts = {GPS: 2}, bad = 1 |
13 | Show the totals. | counts = {GPS: 2}, bad = 1 | GPS: 2\nBad lines: 1
```

---

## 🎯 Your turn, step 1: switch ✍️

```write
Finish `describe` with a `switch`, so it returns `"position"` for `"GPS"`, `"power"` for `"BATTERY"`, and `"unknown"` for anything else. It should show `position`, `power`, `unknown`.

1. `switch (type) {`
2. `case "GPS": return "position";`
3. `case "BATTERY": return "power";`
4. `default: return "unknown";` then `}`
=== starter
function describe(type) {
}

console.log(describe("GPS"));
console.log(describe("BATTERY"));
console.log(describe("RADIO"));
=== expected
position
power
unknown
=== solution
function describe(type) {
  switch (type) {
    case "GPS": return "position";
    case "BATTERY": return "power";
    default: return "unknown";
  }
}

console.log(describe("GPS"));
console.log(describe("BATTERY"));
console.log(describe("RADIO"));
```

---

## 🎯 Your turn, step 2: try and catch ✍️

```write
Parse each line inside `try`. Show the type for good lines, and `bad line` for broken ones. It should show `GPS`, `bad line`, `HEARTBEAT`.

1. `try {` then `console.log(JSON.parse(line).type);`
2. `} catch (err) {` then `console.log("bad line");` then `}`
=== starter
for (const line of ['{"type":"GPS"}', '{"type":"BA', '{"type":"HEARTBEAT"}']) {
}
=== expected
GPS
bad line
HEARTBEAT
=== solution
for (const line of ['{"type":"GPS"}', '{"type":"BA', '{"type":"HEARTBEAT"}']) {
  try {
    console.log(JSON.parse(line).type);
  } catch (err) {
    console.log("bad line");
  }
}
```

The challenge does all three in one loop: parse inside `try`, count in a `Map`, and `switch` on the type to react.

---

## Fill in the blanks ✏️

Finish the program so it prints `bad: 1`.

```blanks
let bad = 0;
for (const line of ["{}", "{oops"]) {
  [[try]] {
    JSON.parse(line);
  } [[catch]] (err) {
    bad += 1;
  }
}
console.log(`bad: ${bad}`);
```

---

## Find the bug 🐛

A `BATTERY` message prints both `power` and `alive`. Which line is missing something?

```bug
switch (msg.type) {
  case "BATTERY":
!    console.log("power");
  case "HEARTBEAT":
    console.log("alive");
    break;
}
? Without break, the BATTERY case falls through into HEARTBEAT. Add break; after console.log("power");
```

---

## Try it ▶

Each input line is one message from the drone. Add a broken line, or a new `STATUSTEXT` message.

```try input={"type":"HEARTBEAT","mode":"AUTO"}\n{"type":"GPS","lat":-35.3632,"lng":149.1652,"alt":30}\n{"type":"BATTERY","pct":71\n{"type":"STATUSTEXT","text":"Waypoint 2 reached"}
const counts = new Map();
let line = prompt();
while (line !== null) {
  try {
    const msg = JSON.parse(line);
    counts.set(msg.type, (counts.get(msg.type) ?? 0) + 1);
    switch (msg.type) {
      case "GPS":
        console.log(`Position ${msg.lat}, ${msg.lng} at ${msg.alt} m`);
        break;
      case "STATUSTEXT":
        console.log(`Drone says: ${msg.text}`);
        break;
      default:
        console.log(`${msg.type} message`);
    }
  } catch (err) {
    console.log("Bad line skipped");
  }
  line = prompt();
}
console.log(counts);
```

---

## Put it in order 🔢

Arrange the lines so the program counts good and bad lines.

```order
let good = 0;
let bad = 0;
for (const line of ["{}", "{x", "[]"]) {
  try {
    JSON.parse(line);
    good += 1;
  } catch (err) {
    bad += 1;
  }
}
console.log(good, bad);
```

---

## Exercise: telemetry reader 🛩️

The Program input box holds a short telemetry stream, one message per line, with one broken line. Read it and print exactly:

```expected
Mode changed to GUIDED
Mode changed to AUTO
WARNING: Low battery 28%
Messages: HEARTBEAT 3, GPS 2, BATTERY 2, STATUSTEXT 1
Bad lines: 1
Last position: -35.3611, 149.1657 at 42 m
Lowest battery: 28%
Last message from drone: Mission started
```

**How:**

1. Read each line with `prompt()` and `JSON.parse` it inside `try`. Count the lines that fail.
2. Count each message type in a `Map`.
3. With `switch` on the type:
   - `HEARTBEAT`: when `mode` is different from the last mode seen, print `Mode changed to ...`
   - `GPS`: remember it as the last position
   - `BATTERY`: track the lowest `pct`, and print the warning when it's under 30
   - `STATUSTEXT`: remember the `text`
4. Print the summary lines at the end.

Stuck? Press **💡 Hint** for the next line to type.
