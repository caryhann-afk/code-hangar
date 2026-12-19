# Lesson 10: Repeating with while 🔁

Before takeoff, a drone app counts down: 5, 4, 3, 2, 1. You could write five `printf` lines. But a flight controller repeats its work hundreds of times a second, for the whole flight. Nobody can write that many lines. Loops repeat code for you.

By the end of this lesson, you'll:

- repeat code with a `while` loop
- use a counter to control how many times it runs
- avoid the loop that never ends

---

## 🆕 Meet the word: `while`

- **What it means:** "**as long as**." It's the same *while* as in English: "*while* the light is green, keep driving."
- **Kind of word:** a C keyword. Built in, like `if`.
- **Why it exists:** some jobs repeat. A flight controller checks its sensors over and over for the whole flight. Without a way to repeat, you'd have to type the same lines thousands of times.
- **Read it out loud:**

```c
while (battery > 20) {
    printf("Hovering\n");
}
```

→ "**As long as** the battery is above 20, keep showing *Hovering*."

It looks a lot like `if`, and that's on purpose. `if` asks its question **once**. `while` asks it **again and again**, running the braces each time the answer is yes, and stops the first time the answer is no.

---

## A loop is like a drone hovering

A hovering drone holds its spot again and again, **while** the battery has charge left. When the battery gets low, it stops hovering and lands.

A `while` loop works the same way. It repeats a block of code **while** a condition is true, and stops as soon as it's false.

```c
while (condition) {
    // this repeats as long as the condition is true
}
```

---

## Counting down

```c
int count = 5;

while (count > 0) {
    printf("%d\n", count);
    count--;            // subtract one
}
printf("Liftoff!\n");
```

Output:

```text
5
4
3
2
1
Liftoff!
```

---

## Tracing it step by step

Each trip through the loop is called an **iteration**.

1. `count` is 5. Is 5 > 0? Yes, so display 5, then count becomes 4.
2. Is 4 > 0? Yes, so display 4, then count becomes 3.
3. …same thing down to 1…
4. count becomes 0. Is 0 > 0? **No**, so the loop ends.
5. The program keeps going after the loop and displays `Liftoff!` 🚀

The condition gets checked **before** every trip, including the very first one.

---

## Quick check

```quiz
How many times does this loop run?  int n = 1; while (n <= 3) { printf("Hi\n"); n++; }
- 2
* 3
- 4
- It never stops
? Right! It runs with n = 1, 2, and 3. When n becomes 4, the condition 4 <= 3 is false and the loop ends.
```

---

## Try it: loop playground ▶

Change the starting number, the condition, or the message. Try making it count down from 10.

```try
#include <stdio.h>

int main(void) {
    int count = 3;
    while (count > 0) {
        printf("%d...\n", count);
        count--;
    }
    printf("Go!\n");
    return 0;
}
```

---

## The loop that never ends 😱

What if the condition never becomes false?

```c
int count = 5;
while (count > 0) {
    printf("%d\n", count);
    // oops: forgot count--
}
```

`count` stays 5 forever, so the loop never stops. That's called an **infinite loop**.

In Code Hangar, the computer running your code stops it after a few seconds, so nothing breaks. On a normal computer, you'd stop it by pressing Ctrl+C.

**Rule:** something inside the loop has to eventually make the condition false.

🚁 **Drone fact:** a flight controller's main loop is infinite *on purpose*. It runs from the moment the drone powers on until it powers off: read the sensors, adjust the motors, repeat.

---

## Counting up

Loops can count either direction:

```c
int waypoint = 1;
while (waypoint <= 3) {
    printf("Flying to waypoint %d\n", waypoint);
    waypoint++;
}
```

Output:

```text
Flying to waypoint 1
Flying to waypoint 2
Flying to waypoint 3
```

---

## Quick check

```quiz
What's missing that turns this into an infinite loop?  int x = 0; while (x < 10) { printf("%d\n", x); }
- A semicolon after while
* Something that changes x, like x++
- An else block
- A second condition
? Correct! Nothing inside the loop changes x, so x < 10 stays true forever. Adding x++ inside the braces fixes it.
```

---

## Predict it 🔮

The drone climbs 10 meters on each trip around the loop. What altitudes get shown?

```predict
#include <stdio.h>

int main(void) {
    int n = 1;
    while (n <= 4) {
        printf("%d ", n * 10);
        n++;
    }
    printf("\n");
    return 0;
}
===
10 20 30 40
```

---

## Find the bug 🐛

This countdown never ends. Which line is the problem?

```bug
int count = 5;
while (count > 0) {
    printf("%d\n", count);
!    count++;
}
? count++ makes count go UP, so it's always more than 0. A countdown needs count-- to go down.
```

---

## Put it in order 🧩

Build a loop that displays 1, 2, 3.

```order
int n = 1;
while (n <= 3) {
    printf("%d\n", n);
    n++;
}
```

---

## Exercise: takeoff countdown 🚀

Write a countdown from 5 to 1, followed by `Liftoff!`. The output must be exactly:

```expected
5
4
3
2
1
Liftoff!
```

**How:**

1. Create an `int` called `count` starting at 5.
2. Write a `while` loop that runs while `count > 0`.
3. Inside the loop: display `count` with `%d\n`, then subtract one with `count--;`.
4. After the loop's closing brace, display `Liftoff!`.

Then try counting down from 10 instead.

---

## Lesson 10 complete! 🎉

New words:

- **Loop:** code that repeats.
- **`while`:** repeats a block as long as its condition is true.
- **Iteration:** one trip through a loop.
- **Infinite loop:** a loop whose condition never becomes false. Something inside has to change it.

Match them up:

```match
loop = Code that repeats
while = Repeats while its condition is true
iteration = One trip through a loop
infinite loop = A loop that never stops
count-- = Subtracts one from count
```

**Next up:** the `for` loop, a neater way to count.
