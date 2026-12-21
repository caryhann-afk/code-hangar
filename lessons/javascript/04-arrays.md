# JavaScript Lesson 4: Arrays 📋

A dashboard is mostly lists: the drones in a fleet, a minute of altitude readings, the waypoints of a mission. JavaScript keeps lists in **arrays**, and gives them powerful built-in tools.

## 🎯 What you'll learn

By the end of this lesson, you'll summarize a list of flight times without writing a single `for` loop:

```text
Flights: 6
Total: 112 minutes
Long flights: 24, 31, 27
Short flights: 3
In hours: 0.2, 0.4, 0.5, 0.1, 0.5, 0.2
```

The plan:

1. Make an array, add to it, and read its length.
2. Meet `map`, `filter`, and `reduce`.
3. Step through `filter` and `reduce`.
4. Practice each one.
5. Do the flight log summary.

---

## Making an array

```javascript
const altitudes = [30, 45, 60];

console.log(altitudes[0]);      // 30
console.log(altitudes.length);  // 3
altitudes.push(75);              // add to the end
console.log(altitudes);         // [ 30, 45, 60, 75 ]
```

Arrays count from **0**, like C and Python. `const` stops you from replacing the whole array, but you can still change what's in it.

---

## Quick check

```quiz
const legs = [120, 85, 200];  What is legs[3]?
- 200
- 85
* undefined
- An error
? Right! The last item is legs[2]. Reading past the end gives undefined rather than an error, which can hide bugs, so watch your counting.
```

---

## 🆕 Meet the words: `map`, `filter`, `reduce`

- **`map`** means "make a new list by changing **every** item."
- **`filter`** means "make a new list keeping only **some** items."
- **`reduce`** means "boil the whole list down to **one** value," like a total.
- **Kind of word:** array methods built into JavaScript. Each one takes a small arrow function telling it what to do.
- **Why they exist:** "change each item," "keep some," and "add them up" are the loops you write most. These do it in one line each.

---

## map: change every item

`map` runs a function on every item and gives back a **new** array of the results:

```javascript
const metres = [30, 45, 60];
const feet = metres.map((m) => Math.round(m * 3.281));
console.log(feet);   // [ 98, 148, 197 ]
```

This is where arrow functions shine: the function is short enough to write right inside the call.

---

## filter: keep some items

`filter` keeps only the items where your function returns true:

```javascript
const readings = [40, 95, 130, 60, 125];
const tooHigh = readings.filter((alt) => alt > 121);
console.log(tooHigh);   // [ 130, 125 ]
```

---

## Predict it 🔮

```predict
const sats = [9, 12, 6, 14];
const good = sats.filter((s) => s >= 8);
const doubled = good.map((s) => s * 2);
console.log(good.length, doubled);
console.log(sats);
===
3 [ 18, 24, 28 ]
[ 9, 12, 6, 14 ]
```

`map` and `filter` never change the original array.

---

## reduce: boil it down to one value

`reduce` walks the array carrying a running total:

```javascript
const flights = [12, 18, 25];
const total = flights.reduce((sum, mins) => sum + mins, 0);
console.log(total);   // 55
```

The `0` at the end is where the total starts. For the highest value there's a shortcut: `Math.max(...flights)`. The `...` spreads the array out into separate values.

---

## 🎯 Goal: keep some, then add them up

We want the total of only the long flights (20 minutes or more):

```text
Long total: 55
```

## Step through it 👣

Tap **Next**.

```walk
const flights = [12, 24, 31];
const long = flights.filter((m) => m >= 20);
const total = long.reduce((sum, m) => sum + m, 0);
console.log(`Long total: ${total}`);
===
1 | Three flight times. | flights = [12, 24, 31] |
2 | `filter` asks the arrow function about each item: 12 >= 20? no. 24? yes. 31? yes. It keeps the yeses in a **new** array. | flights = [12, 24, 31], long = [24, 31] |
3 | `reduce` starts its running total at 0, then adds each item: 0 + 24 = 24, then 24 + 31 = 55. | long = [24, 31], total = 55 |
4 | Show it. | total = 55 | Long total: 55
```

---

## 🎯 Your turn, step 1: filter ✍️

```write
Keep only the speeds over 12, and show them joined with commas: `Fast: 14, 18`.

1. `const fast = speeds.filter((s) => s > 12);`
2. `` console.log(`Fast: ${fast.join(", ")}`); ``
=== starter
const speeds = [14, 9, 11, 18];
=== expected
Fast: 14, 18
=== solution
const speeds = [14, 9, 11, 18];
const fast = speeds.filter((s) => s > 12);
console.log(`Fast: ${fast.join(", ")}`);
```

---

## 🎯 Your turn, step 2: map and reduce ✍️

```write
Show the total of all the speeds, then each speed doubled: `Total: 52`, then `Doubled: 28, 18, 22, 36`.

1. `const total = speeds.reduce((sum, s) => sum + s, 0);`
2. `` console.log(`Total: ${total}`); ``
3. `const doubled = speeds.map((s) => s * 2);`
4. `` console.log(`Doubled: ${doubled.join(", ")}`); ``
=== starter
const speeds = [14, 9, 11, 18];
=== expected
Total: 52
Doubled: 28, 18, 22, 36
=== solution
const speeds = [14, 9, 11, 18];
const total = speeds.reduce((sum, s) => sum + s, 0);
console.log(`Total: ${total}`);
const doubled = speeds.map((s) => s * 2);
console.log(`Doubled: ${doubled.join(", ")}`);
```

The challenge uses all three: `reduce` for the total, `filter` for long and short flights, and `map` for the hours.

---

## Fill in the blanks ✏️

Finish the program so it prints `[ 'HAWK', 'BOLT' ]`.

```blanks
const fleet = ["hawk", "bolt"];
console.log(fleet.[[map]]((name) => name.toUpperCase()));
```

---

## Find the bug 🐛

This should print the average flight time, `20`, but stops with an error. Which line?

```bug
const flights = [15, 20, 25];
const total = flights.reduce((sum, m) => sum + m, 0);
!console.log(total / flight.length);
? flight is a typo for flights. There's no variable called flight, so JavaScript stops with a ReferenceError.
```

---

## Try it ▶

Change the readings, or chain another `filter` or `map`.

```try
const readings = [0, 45, 118, 124, 96, 67];

const highest = Math.max(...readings);
const average = readings.reduce((sum, r) => sum + r, 0) / readings.length;
const over = readings.filter((r) => r > 121).length;

console.log(`Readings: ${readings.length}`);
console.log(`Highest: ${highest} m`);
console.log(`Average: ${average.toFixed(1)} m`);
console.log(`Over 121 m: ${over}`);
console.log(readings.map((r) => (r > 121 ? "!" : ".")).join(""));
```

`join("")` glues an array into one string.

---

## Match them up 🧩

```match
push = Adds an item to the end
map = Makes a new array by changing every item
filter = Makes a new array of the items that pass a test
reduce = Combines all the items into one value
length = How many items an array holds
```

---

## Exercise: flight log summary 📈

The starter has a list of flight times in minutes. Using `filter`, `map`, and `reduce` (no `for` loops!), make it print exactly:

```expected
Flights: 6
Total: 112 minutes
Long flights: 24, 31, 27
Short flights: 3
In hours: 0.2, 0.4, 0.5, 0.1, 0.5, 0.2
```

**How:**

- A long flight is 20 minutes or more. `join(", ")` puts commas between them.
- A short one is under 20.
- For hours, divide by 60 and use `toFixed(1)`.

Stuck? Press **💡 Hint** for the next line to type.
