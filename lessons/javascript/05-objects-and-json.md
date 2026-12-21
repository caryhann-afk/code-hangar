# JavaScript Lesson 5: Objects and JSON 📦

Telemetry, mission plans, and flight logs are passed around the web as **JSON**, a text format built from JavaScript's own objects. Learn objects and you can read almost any drone data on the web.

## 🎯 What you'll learn

By the end of this lesson, you'll read one JSON message per drone, sort the fleet, flag who needs charging, and send back a JSON summary:

```text
Wasp: 91%
Hawk: 82%
Bolt: 25% (charge)
Kite: 18% (charge)
Need charging: Bolt, Kite
{"drones":4,"average":54}
```

The plan:

1. Make objects with named fields.
2. Work with arrays of objects.
3. Meet `JSON.parse` and `JSON.stringify`.
4. Step through reading JSON messages.
5. Practice, then do the fleet report.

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

## 🆕 Meet the words: `JSON.parse` and `JSON.stringify`

- **`JSON.parse`** means "read JSON text and turn it into an object." (To **parse** is to read something and work out its parts.)
- **`JSON.stringify`** means "turn an object into JSON text," a **string**.
- **Kind of word:** built-in JavaScript functions.
- **Why they exist:** data travels across the internet as text. These convert between that text and objects your code can use.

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

## 🎯 Goal: read JSON messages into a list

The input box has two lines of JSON. We want:

```text
Hawk: 82%
Count: 2
```

## Step through it 👣

The input lines are `{"name":"Hawk","pct":82}` and `{"name":"Bolt","pct":25}`. Tap **Next**.

```walk
const fleet = [];
let line = prompt();
while (line !== null) {
  fleet.push(JSON.parse(line));
  line = prompt();
}
console.log(`${fleet[0].name}: ${fleet[0].pct}%`);
console.log(`Count: ${fleet.length}`);
===
1 | An empty list for the drones. | fleet = [] |
2 | Read the first line: JSON **text**. | line = '{"name":"Hawk","pct":82}' |
4 | `JSON.parse` turns it into an object, and `push` adds it to the list. | fleet = [Hawk 82] |
5 | Read the next line, parse it, add it. | fleet = [Hawk 82, Bolt 25] |
5 | No lines left, so `prompt()` gives `null` and the loop ends. | fleet = [Hawk 82, Bolt 25] |
7 | `fleet[0]` is Hawk's object; read its fields with dots. | fleet = [Hawk 82, Bolt 25] | Hawk: 82%
8 | Show how many. | fleet = [Hawk 82, Bolt 25] | Hawk: 82%\nCount: 2
```

---

## 🎯 Your turn, step 1: parse JSON ✍️

```write
Parse the JSON text and show the drone's battery: `Kite: 47%`.

1. `const d = JSON.parse(text);`
2. `` console.log(`${d.name}: ${d.pct}%`); ``
=== starter
const text = '{"name":"Kite","pct":47}';
=== expected
Kite: 47%
=== solution
const text = '{"name":"Kite","pct":47}';
const d = JSON.parse(text);
console.log(`${d.name}: ${d.pct}%`);
```

---

## 🎯 Your turn, step 2: stringify ✍️

```write
Turn a summary object into JSON text and show it: `{"drones":2,"low":1}`.

Use `console.log(JSON.stringify({ drones: 2, low: 1 }));`
=== starter
// Show the summary as JSON.
=== expected
{"drones":2,"low":1}
=== solution
// Show the summary as JSON.
console.log(JSON.stringify({ drones: 2, low: 1 }));
```

The challenge reads every line (like the step-through), sorts and filters the list, and ends with a `JSON.stringify` summary.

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

Stuck? Press **💡 Hint** for the next line to type.
