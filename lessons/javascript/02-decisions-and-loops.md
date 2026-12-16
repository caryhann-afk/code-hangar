# JavaScript Lesson 2: Decisions and Loops 🔁

Dashboards decide things constantly: turn this tile red, show that warning, count the readings. In this lesson you'll learn JavaScript's `if` and loops.

By the end of this lesson, you'll:

- write `if`, `else if`, and `else`
- compare with `===` and `!==`
- repeat code with `for`, `while`, and `for...of`
- read input with `prompt`

---

## if and else

```javascript
const battery = 18;

if (battery < 20) {
  console.log("Return to launch");
} else if (battery < 40) {
  console.log("Battery low");
} else {
  console.log("Battery OK");
}
```

Just like C: the test goes in parentheses and the block in braces. Combine tests with `&&` (and), `||` (or), and `!` (not).

---

## Three equals signs

JavaScript has two kinds of "equal":

- `===` checks the value **and** the type. `5 === "5"` is false.
- `==` converts types first. `5 == "5"` is true, and it has some very strange rules.

Always use **`===`** and **`!==`**. Every modern style guide says the same.

---

## Quick check

```quiz
Which of these counts as false in an if?
- "0"
- " " (a space)
* 0
- []
? Right! 0, "", null, undefined, NaN, and false are the "falsy" values. Everything else is true, even the text "0" and an empty list. That's different from Lua and Python, so watch out when a reading could be 0.
```

---

## Loops

```javascript
for (let i = 1; i <= 3; i++) {
  console.log(`Waypoint ${i}`);
}

let alt = 0;
while (alt < 30) {
  alt += 10;
}
```

The `for` and `while` loops work just like C. JavaScript also has `+=`, `-=`, and `++`.

---

## Predict it 🔮

```predict
let total = 0;
for (let i = 10; i > 0; i -= 3) {
  total += i;
  console.log(i);
}
console.log("total", total);
===
10
7
4
1
total 22
```

---

## for...of

To go through every item in a list, `for...of` is the easy way:

```javascript
const readings = [40, 95, 130];
for (const alt of readings) {
  console.log(alt > 121 ? "too high" : "OK");
}
```

`test ? a : b` is a one-line if/else: it gives `a` when the test is true and `b` when it isn't.

---

## Reading input

In a real web page, `prompt("Altitude?")` pops up a box for the user to type in. In Code Hangar, `prompt()` reads the next line of the **Program input** box instead, and gives `null` when there are no lines left. The answer is always text, so wrap it in `Number()`.

```javascript
let line = prompt();
while (line !== null) {
  console.log(Number(line) * 2);
  line = prompt();
}
```

---

## Find the bug 🐛

This should stop after printing 3, 2, 1, but it never ends. Which line?

```bug
let count = 3;
while (count > 0) {
  console.log(count);
!  count++;
}
? count++ adds one, so count only grows and count > 0 stays true. It should be count-- (or count -= 1).
```

---

## Try it ▶

Edit the numbers in the input box, or the 121 m limit.

```try input=40\n95\n130\n60
let count = 0;
let line = prompt();
while (line !== null) {
  const alt = Number(line);
  count++;
  if (alt > 121) {
    console.log(`${alt} m: too high`);
  } else {
    console.log(`${alt} m: OK`);
  }
  line = prompt();
}
console.log(`Readings: ${count}`);
```

---

## Put it in order 🧩

Arrange the lines to print every reading over 100.

```order
const readings = [80, 120, 150];
for (const r of readings) {
  if (r > 100) {
    console.log(r);
  }
}
```

---

## Exercise: battery log 🔋

The Program input box has one battery reading per line: `92`, `71`, `48`, `33`, `19`. Read them all and print exactly:

```expected
Minute 1: 92% OK
Minute 2: 71% OK
Minute 3: 48% LOW
Minute 4: 33% LOW
Minute 5: 19% RTL
Lowest: 19%
```

Under 20 is `RTL`, under 50 is `LOW`, anything else is `OK`. Keep track of the lowest reading as you go.
