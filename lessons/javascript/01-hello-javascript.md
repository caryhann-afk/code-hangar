# JavaScript Lesson 1: Hello, JavaScript 🌐

JavaScript is the language of the web. Every web ground station, flight log viewer, and live drone dashboard you open in a browser runs on it. QGroundControl's web tools, Mission Planner's online map tools, and most fleet-tracking sites are built with JavaScript.

By the end of this lesson, you'll:

- print with `console.log`
- make variables with `const` and `let`
- build text with template literals
- know how JavaScript does math

---

## Your first program

```javascript
console.log("Hello from the ground station!");
```

`console.log` prints a line. In a browser it goes to the developer console. In Code Hangar it goes to the Output box.

The semicolon at the end is optional in JavaScript, but most code uses it, and so will these lessons.

---

## Variables

```javascript
const name = "Hawk";
let battery = 92;
battery = 88;
```

- **`const`** makes a variable that can't be given a new value. Use it by default.
- **`let`** makes one you plan to change.
- You'll see `var` in older code. It works, but it has odd rules, so modern JavaScript avoids it.

---

## Quick check

```quiz
What happens when this runs?  const alt = 30;  alt = 45;
- alt becomes 45
- alt stays 30 and nothing else happens
* JavaScript stops with an error, because a const can't be reassigned
- alt becomes 75
? Right! Assigning to a const is a TypeError. That's the point: const tells you, and JavaScript, that the value won't change.
```

---

## Template literals

Text in **backticks** can hold values inside `${ }`:

```javascript
const name = "Hawk";
const battery = 92;
console.log(`${name} has ${battery}% battery`);
// Hawk has 92% battery
```

Anything can go inside the braces, even math: `${battery - 20}`.

You can also join strings with `+`, and `console.log` can take several values separated by commas. It puts a space between them.

---

## Numbers

JavaScript has one number type for both whole numbers and decimals:

```javascript
console.log(10 / 4);          // 2.5
console.log(Math.floor(10 / 4)); // 2
console.log(10 % 4);          // 2 (the remainder)
console.log((11.567).toFixed(1)); // 11.6
```

`toFixed(n)` rounds to `n` digits after the point and gives back text, which is handy for display.

---

## Predict it 🔮

```predict
const minutes = 25;
const reserve = 5;
console.log(minutes / reserve, minutes / 10);
console.log(Math.floor(minutes / 10), minutes % 10);
console.log(`${minutes - reserve} min usable`);
===
5 2.5
2 5
20 min usable
```

---

## Fill in the blanks ✏️

Finish the program so it prints `Callsign: Hawk-1`.

```blanks
const callsign = "Hawk-1";
console.log(`Callsign: [[${]]callsign}`);
```

---

## A sneaky one: + with text

`+` adds numbers, but if either side is text, it **joins** them instead:

```javascript
console.log(5 + 5);     // 10
console.log("5" + 5);   // 55
```

Data from a form or a telemetry message often arrives as text. `Number("42")` turns text into a number.

---

## Find the bug 🐛

This should print `Total: 30 minutes`, but prints `Total: 1218 minutes`. Which line?

```bug
const flight1 = 12;
!const flight2 = "18";
const total = flight1 + flight2;
console.log(`Total: ${total} minutes`);
? flight2 is text, so + joins "12" and "18" into "1218". Make it the number 18, or use Number(flight2).
```

---

## Try it ▶

Change the values and run it again.

```try
const name = "Hawk";
const battery = 92;
const volts = 12.4567;
let minutesLeft = Math.floor(battery / 5);

console.log(`Drone: ${name}`);
console.log(`Battery: ${battery}% (${volts.toFixed(2)} V)`);
console.log("Flight time left:", minutesLeft, "minutes");
```

---

## Match them up 🧩

```match
const = A variable that can't be reassigned
let = A variable you plan to change
`${x}` = Puts a value inside text
toFixed(1) = Rounds to one digit after the point
Math.floor = Rounds down to a whole number
```

---

## Exercise: preflight report 🚁

Finish the program so it prints exactly:

```expected
Drone: Bolt
Battery: 87% (12.33 V)
Flight time left: 17 minutes
```

**How:**

1. Use template literals for each line.
2. Show the voltage with `toFixed(2)`.
3. The drone uses 5% per minute, so the minutes left is `Math.floor(battery / 5)`.
