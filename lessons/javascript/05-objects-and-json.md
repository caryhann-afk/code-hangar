# JavaScript Lesson 5: Objects and JSON 📦

Telemetry, mission plans, and flight logs are passed around the web as **JSON**, a text format built from JavaScript's own objects. Learn objects and you can read almost any drone data on the web.

By the end of this lesson, you'll:

- make objects with named fields
- work with arrays of objects
- turn objects into JSON text and back again

---

## Objects

```javascript
const drone = { name: "Hawk", battery: 82, armed: false };

console.log(drone.name);     // Hawk
drone.battery = 79;           // change a field
drone.mode = "AUTO";          // add a new one
console.log(drone);
// { name: 'Hawk', battery: 79, armed: false, mode: 'AUTO' }
```

Use `drone["name"]` when the field's name is in a variable, for example `drone[field]`.

---

## Quick check

```quiz
const d = { name: "Kite" };  What is d.battery?
- 0
- null
* undefined
- An error
? Right! A field that doesn't exist reads as undefined. It's not an error until you try to use it, like d.battery.toFixed(1).
```

---

## Arrays of objects

```javascript
const fleet = [
  { name: "Hawk", battery: 82 },
  { name: "Bolt", battery: 25 },
  { name: "Kite", battery: 18 },
];

const low = fleet.filter((d) => d.battery < 30).map((d) => d.name);
console.log(low);   // [ 'Bolt', 'Kite' ]
```

`find` gives the first item that passes a test, and `sort` puts an array in order:

```javascript
fleet.sort((a, b) => a.battery - b.battery);   // lowest battery first
```

`sort` changes the array it's called on.

---

## Predict it 🔮

```predict
const fleet = [
  { name: "Hawk", battery: 82 },
  { name: "Wasp", battery: 91 },
  { name: "Bolt", battery: 25 },
];
const best = fleet.find((d) => d.battery > 80);
console.log(best.name);
fleet.sort((a, b) => b.battery - a.battery);
console.log(fleet.map((d) => d.name).join(" > "));
===
Hawk
Wasp > Hawk > Bolt
```

---

## JSON

**JSON** (JavaScript Object Notation) is text that looks just like an object, with every name in double quotes:

```
{"type":"BATTERY","drone":"Hawk","pct":64}
```

Two built-in functions convert between the two:

```javascript
const msg = JSON.parse('{"type":"BATTERY","pct":64}');   // text -> object
console.log(msg.pct);              // 64

const text = JSON.stringify({ name: "Hawk", alt: 30 });   // object -> text
console.log(text);                 // {"name":"Hawk","alt":30}
```

Web ground stations receive drone data as JSON over the network, parse it, and update the screen.

---

## Fill in the blanks ✏️

Finish the program so it prints `Hawk at 30 m`.

```blanks
const msg = JSON.[[parse]]('{"drone":"Hawk","alt":30}');
console.log(`${msg.[[drone]]} at ${msg.alt} m`);
```

---

## Find the bug 🐛

This stops with "SyntaxError" on the first line. Which line?

```bug
!const msg = JSON.parse("{'drone':'Hawk','pct':64}");
console.log(msg.pct);
? JSON only allows double quotes around names and text. Single quotes aren't valid JSON, so JSON.parse rejects it. It should be '{"drone":"Hawk","pct":64}'.
```

---

## Try it ▶

Each line in the input box is a JSON message. Add another line, like `{"drone":"Wasp","pct":12}`.

```try input={"drone":"Hawk","pct":64}\n{"drone":"Bolt","pct":22}\n{"drone":"Kite","pct":47}
const messages = [];
let line = prompt();
while (line !== null) {
  messages.push(JSON.parse(line));
  line = prompt();
}

for (const m of messages) {
  console.log(`${m.drone}: ${m.pct}%${m.pct < 30 ? " LOW" : ""}`);
}
console.log(JSON.stringify(messages.map((m) => m.drone)));
```

---

## Match them up 🧩

```match
drone.name = Reads the name field of an object
JSON.parse = Turns JSON text into an object
JSON.stringify = Turns an object into JSON text
find = Gives the first item that passes a test
sort = Puts an array in order, changing the array itself
```

---

## Exercise: fleet report from JSON 🛩️

The Program input box holds one JSON message per drone. Read them all, then print exactly:

```expected
Wasp: 91%
Hawk: 82%
Bolt: 25% (charge)
Kite: 18% (charge)
Need charging: Bolt, Kite
{"drones":4,"average":54}
```

**How:**

1. Read each line with `prompt()` and `JSON.parse` it into an array.
2. Sort the array from highest battery to lowest, and print each drone. Add ` (charge)` under 30%.
3. Print the names of the ones that need charging, joined with `, `.
4. Print a summary object with `JSON.stringify`: the number of drones, and the average battery rounded down with `Math.floor`.
