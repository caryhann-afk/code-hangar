# JavaScript Lesson 3: Functions 🧰

Every button on a dashboard runs a function, and every number on the screen was worked out by one. JavaScript has two ways to write them, and you'll see both everywhere.

By the end of this lesson, you'll:

- write functions with `function`
- write short **arrow functions** with `=>`
- give parameters default values
- return several values with an object

---

## The function keyword

```javascript
function minutesLeft(battery, drainPerMinute) {
  return Math.floor(battery / drainPerMinute);
}

console.log(minutesLeft(80, 4));   // 20
```

JavaScript names are usually **camelCase**: each new word starts with a capital, like `minutesLeft`.

Functions written with `function` can be called even from lines **above** them in the file.

---

## Arrow functions

The same thing, written as an arrow function:

```javascript
const minutesLeft = (battery, drain) => Math.floor(battery / drain);
```

When the arrow is followed by one expression, that value is returned automatically. With braces, you write `return` yourself:

```javascript
const status = (pct) => {
  if (pct < 20) return "RTL";
  return "OK";
};
```

Arrow functions are everywhere in web code, especially when one function is handed to another, as you'll see in Lesson 4.

---

## Quick check

```quiz
What does  const square = (n) => n * n;  give for square(7)?
- undefined, because there's no return
* 49
- An error, because arrow functions need braces
- 14
? Right! Without braces, an arrow function returns its one expression automatically. Add braces and you'd need to write return yourself.
```

---

## Default values

A parameter can have a default for when it's left out:

```javascript
function warn(text, level = "WARNING") {
  console.log(`[${level}] ${text}`);
}

warn("Battery low");               // [WARNING] Battery low
warn("Battery critical", "ALERT"); // [ALERT] Battery critical
```

Without a default, a missing parameter is **`undefined`**, JavaScript's word for "no value given".

---

## Predict it 🔮

```predict
const climb = (alt, rate = 2, seconds = 5) => alt + rate * seconds;
console.log(climb(10));
console.log(climb(10, 3));
console.log(climb(10, 3, 10));
===
20
25
40
```

---

## Returning more than one thing

A function returns one value, but that value can be an **object** holding several things (more on objects in Lesson 5):

```javascript
function checkWind(speed) {
  if (speed > 10) return { ok: false, reason: "too windy" };
  return { ok: true, reason: "OK to fly" };
}

const { ok, reason } = checkWind(14);
console.log(ok, reason);   // false too windy
```

`const { ok, reason } = ...` pulls both values out into variables in one go.

---

## Fill in the blanks ✏️

Finish the arrow function so it prints `1.5 km`.

```blanks
const toKm = (metres) [[=>]] metres / 1000;
console.log(`${toKm(1500).toFixed([[1]])} km`);
```

---

## Find the bug 🐛

This prints `undefined` instead of `WASP`. Which line?

```bug
const pickName = (drone) => {
!  drone.toUpperCase();
};
console.log(pickName("wasp"));
? With braces, an arrow function doesn't return anything unless you write return. It should be return drone.toUpperCase(); (or drop the braces).
```

---

## Try it ▶

Change the readings passed to `check`.

```try
function check(battery, wind, sats = 12) {
  if (battery < 30) return { ok: false, reason: "battery too low" };
  if (wind > 10) return { ok: false, reason: "too windy" };
  if (sats < 8) return { ok: false, reason: "not enough satellites" };
  return { ok: true, reason: "go" };
}

for (const [b, w, s] of [[85, 6, 14], [25, 6, 14], [85, 6, 5]]) {
  const { ok, reason } = check(b, w, s);
  console.log(ok ? "GO" : "NO GO", "-", reason);
}
```

---

## Match them up 🧩

```match
=> = Writes an arrow function
return = Sends a value back from a function
level = "WARNING" = Gives a parameter a default value
undefined = The value of a parameter that wasn't given
const { a, b } = obj = Pulls two values out of an object
```

---

## Exercise: preflight check ✅

Write a function `preflight(battery, satellites)` that returns an object `{ ok, reason }`:

- battery under 30: `{ ok: false, reason: "battery 25%" }` with the real number
- otherwise satellites under 8: `{ ok: false, reason: "only 5 satellites" }`
- otherwise: `{ ok: true, reason: "all checks passed" }`

The starter calls it for three drones. Make it print exactly:

```expected
Hawk: GO (all checks passed)
Bolt: NO GO (battery 25%)
Kite: NO GO (only 5 satellites)
```
