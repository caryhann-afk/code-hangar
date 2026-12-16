# JavaScript Lesson 7: Timers and async ⏱️

A ground station never just runs top to bottom and stops. It waits for telemetry, refreshes the screen every second, and times out when a drone goes quiet. JavaScript does all of this with **timers** and **async** code.

By the end of this lesson, you'll:

- run code later with `setTimeout`, and again and again with `setInterval`
- stop a repeating timer with `clearInterval`
- wait for something with a Promise and `await`

---

## Later, not now

```javascript
console.log("Arming");
setTimeout(() => console.log("Motors spinning"), 500);
console.log("Waiting...");
```

prints

```
Arming
Waiting...
Motors spinning
```

`setTimeout(fn, ms)` asks JavaScript to call `fn` after `ms` milliseconds. It doesn't pause the program: the next line runs straight away.

---

## Quick check

```quiz
setTimeout(() => console.log("B"), 0); console.log("A");  What prints first?
* A
- B
- They print at the same time
- Only B prints
? Right! Even with 0 ms, the timer's function waits until the code that's running now has finished.
```

---

## Again and again

`setInterval` repeats until you stop it with `clearInterval`:

```javascript
let battery = 60;
const id = setInterval(() => {
  battery -= 20;
  console.log(`Battery ${battery}%`);
  if (battery <= 0) clearInterval(id);
}, 100);
```

That prints `Battery 40%`, `Battery 20%` and `Battery 0%`, a tenth of a second apart, then stops. A dashboard uses this to refresh every second.

---

## Predict it 🔮

```predict
console.log("start");
setTimeout(() => console.log("slow"), 300);
setTimeout(() => console.log("fast"), 100);
console.log("end");
===
start
end
fast
slow
```

---

## Promises and await

A **Promise** stands for a result that isn't ready yet, like a reply from a drone. `await` pauses *this* code until the Promise is ready, without freezing everything else.

A small helper that waits a number of milliseconds:

```javascript
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

console.log("Taking off");
await sleep(200);
console.log("At 10 m");
await sleep(200);
console.log("At 20 m");
```

A function that uses `await` inside it is marked `async`, and it returns a Promise too:

```javascript
async function climbTo(alt) {
  for (let a = 10; a <= alt; a += 10) {
    await sleep(100);
    console.log(`Altitude ${a} m`);
  }
  return "reached";
}

const result = await climbTo(30);
console.log(result);   // reached
```

On Code Hangar you can use `await` at the top of your program, like the examples here.

---

## Fill in the blanks ✏️

Finish the program so it prints `Ping`, then `Pong` a fifth of a second later.

```blanks
function sleep(ms) {
  return new [[Promise]]((resolve) => setTimeout(resolve, ms));
}
console.log("Ping");
[[await]] sleep(200);
console.log("Pong");
```

---

## Find the bug 🐛

This was meant to print three heartbeats and stop, but it runs until the time limit. Which line is wrong?

```bug
let beats = 0;
const id = setInterval(() => {
  beats += 1;
  console.log(`Heartbeat ${beats}`);
!  if (beats === 3) clearTimeout(beats);
}, 100);
? clearInterval needs the timer's id, not the count. It should be if (beats === 3) clearInterval(id);
```

---

## Try it ▶

Change the countdown to start at 5, or make the interval faster.

```try
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

for (let n = 3; n > 0; n--) {
  console.log(`Launch in ${n}...`);
  await sleep(200);
}
console.log("Liftoff!");

let alt = 0;
const id = setInterval(() => {
  alt += 15;
  console.log(`Altitude ${alt} m`);
  if (alt >= 60) {
    clearInterval(id);
    console.log("Cruise altitude reached");
  }
}, 100);
```

---

## Match them up 🧩

```match
setTimeout = Runs a function once, after a delay
setInterval = Runs a function over and over, with a gap between
clearInterval = Stops a repeating timer
Promise = A result that isn't ready yet
await = Waits for a Promise without freezing the program
```

---

## Exercise: preflight sequence 🛩️

Write an async preflight that checks each system in turn, waiting 100 ms for each one, then counts down with `setInterval`. Print exactly:

```expected
Checking GPS... OK
Checking compass... OK
Checking battery... OK
Checking motors... OK
All checks passed in 4 steps
3
2
1
Takeoff!
```

**How:**

1. Write `sleep(ms)` that returns a Promise.
2. Write `async function check(name)` that waits 100 ms, then prints `Checking <name>... OK`.
3. `await` a check for each system, in order, and count them.
4. Count down from 3 with `setInterval` every 100 ms, then `clearInterval` and print `Takeoff!`.
