# Lesson 21: The Control Loop 🔄🚁

## 🎯 What you'll learn

Real drones have a **battery failsafe**: when the battery gets too low, the drone stops its mission and flies home on its own. By the end of this lesson, you'll write one:

```text
Minute 1: battery 88
Minute 2: battery 76
...
Minute 6: battery 28
Low battery! Returning home.
```

You already know every piece: loops, `if`, and `break`. This lesson puts them together the way real flight code does, and adds one new tool, `#define`, for naming important numbers.

The plan:

1. Learn the **control loop**: read, decide, act, repeat.
2. Meet `#define` for naming limits like "low battery."
3. Step through a short flight with a failsafe.
4. Build the failsafe in two small steps.
5. Write the full failsafe.

---

## Read, decide, act

Remember the loop from the very first lesson? A flight controller does the same three things, over and over, the whole time it's powered on:

1. **Read:** get the latest numbers from the sensors (altitude, battery, tilt).
2. **Decide:** compare them to what *should* be happening.
3. **Act:** change the motors, or switch to a safer mode.

In C, that's a loop with `if` statements inside. Real flight controllers go around hundreds of times per second. In this lesson, one trip around the loop stands for **one minute** of flight, so the output stays short.

```quiz
In the control loop, what happens in the "decide" step?
- The motors spin faster
* The program compares sensor numbers to what should be happening
- The drone powers off
- The sensors are replaced
? Right! Decide is where the if statements live: is the battery too low? Is the drone too high? The answer chooses what the act step does.
```

---

## The problem: mystery numbers

A failsafe needs a limit, like "30 percent." You could write:

```c
if (battery <= 30) {
```

But in a big program, a bare `30` doesn't say what it means. Is it a battery level? A speed? An altitude? And if the limit changes to 25, you have to hunt down every `30` that means "low battery" (and not touch the ones that mean something else).

---

## 🆕 Meet the word: `#define`

- **What it means:** "**define** a name for this value." `#define LOW_BATTERY 30` means "everywhere I write LOW_BATTERY, use 30."
- **Kind of word:** an instruction to the compiler, like `#include`. Lines that start with `#` are handled **before** your program is built.
- **Why it exists:** `LOW_BATTERY` explains itself, and to change the limit, you change one line at the top.

```c
#define LOW_BATTERY 30
#define DRAIN 12
```

Rules:

- `#define` lines go at the top, under the `#include` lines.
- **No `=` and no semicolon.** It's not a variable; it's a find-and-replace instruction.
- By tradition, the names are ALL CAPS so they stand out.

Now `if (battery <= LOW_BATTERY)` reads like English.

## Find the bug 🐛

This won't build. Which line breaks the `#define` rules?

```bug
#include <stdio.h>
!#define LOW_BATTERY = 30;
int main(void) {
    return 0;
}
? #define takes no = and no semicolon. It should be:  #define LOW_BATTERY 30
```

---

## 🎯 Goal: a short flight with a failsafe

Here's a tiny version of the challenge: the battery starts at 100, drains **25** each minute, and the failsafe kicks in at **50** or below.

The plan in plain English (read, decide, act):

1. **For** each minute from 1 to 20:
    - **Read:** the battery drains, so subtract the drain.
    - Show the minute and battery.
    - **Decide:** **if** the battery is at or below the limit:
        - **Act:** say "Returning home," and **stop the loop** (`break`).

The loop is set to go to 20 minutes, but the failsafe will end it much sooner. That's the point: the `break` is the real exit.

## Step through it 👣

Tap **Next**.

```walk
#define LOW_BATTERY 50
#define DRAIN 25

int battery = 100;
for (int minute = 1; minute <= 20; minute++) {
    battery -= DRAIN;
    printf("Minute %d: battery %d\n", minute, battery);
    if (battery <= LOW_BATTERY) {
        printf("Returning home.\n");
        break;
    }
}
===
1 | Before building, C swaps every `LOW_BATTERY` for 50 and every `DRAIN` for 25. | |
4 | Start with a full battery. | battery = 100 |
5 | Minute 1. Is 1 <= 20? Yes. | battery = 100, minute = 1 |
6 | **Read:** drain 25. (`-=` means "subtract from.") | battery = 75, minute = 1 |
7 | Show it. | battery = 75, minute = 1 | Minute 1: battery 75
8 | **Decide:** is 75 <= 50? No. Skip the failsafe. | battery = 75, minute = 1 | Minute 1: battery 75
5 | Minute 2. Is 2 <= 20? Yes. | battery = 75, minute = 2 | Minute 1: battery 75
6 | **Read:** drain 25. | battery = 50, minute = 2 | Minute 1: battery 75
7 | Show it. | battery = 50, minute = 2 | Minute 1: battery 75\nMinute 2: battery 50
8 | **Decide:** is 50 <= 50? **Yes!** | battery = 50, minute = 2 | Minute 1: battery 75\nMinute 2: battery 50
9 | **Act:** announce it. | battery = 50, minute = 2 | Minute 1: battery 75\nMinute 2: battery 50\nReturning home.
10 | `break`: the mission loop ends. Minutes 3 through 20 never happen. | battery = 50 | Minute 1: battery 75\nMinute 2: battery 50\nReturning home.
```

---

## 🎯 Your turn, step 1: drain the battery ✍️

First, just the "read" part: a loop that drains the battery and shows it each minute.

```write
The battery starts at 100 and `DRAIN` is 10. Show the battery for minutes 1 to 3:

`Minute 1: battery 90`, then 80, then 70.

1. `for (int minute = 1; minute <= 3; minute++) {`
2. Inside: `battery -= DRAIN;`
3. Inside: `printf("Minute %d: battery %d\n", minute, battery);`
4. Close the loop with `}`
=== starter
#include <stdio.h>

#define DRAIN 10

int main(void) {
    int battery = 100;

    return 0;
}
=== expected
Minute 1: battery 90
Minute 2: battery 80
Minute 3: battery 70
=== solution
#include <stdio.h>

#define DRAIN 10

int main(void) {
    int battery = 100;
    for (int minute = 1; minute <= 3; minute++) {
        battery -= DRAIN;
        printf("Minute %d: battery %d\n", minute, battery);
    }

    return 0;
}
```

---

## 🎯 Your turn, step 2: add the failsafe ✍️

Now add the "decide" and "act" parts. The loop is already written; it's set to go up to 20 minutes, which would drain the battery way below zero without a failsafe.

```write
Add the failsafe inside the loop, right after the `printf`, so the flight stops once the battery is at or below `LOW_BATTERY` (50).

1. `if (battery <= LOW_BATTERY) {`
2. `printf("Returning home.\n");`
3. `break;`
4. `}`

The screen should show minutes 1 and 2 (75, then 50), then `Returning home.`
=== starter
#include <stdio.h>

#define LOW_BATTERY 50
#define DRAIN 25

int main(void) {
    int battery = 100;
    for (int minute = 1; minute <= 20; minute++) {
        battery -= DRAIN;
        printf("Minute %d: battery %d\n", minute, battery);
        // Add the failsafe here.

    }
    return 0;
}
=== expected
Minute 1: battery 75
Minute 2: battery 50
Returning home.
=== solution
#include <stdio.h>

#define LOW_BATTERY 50
#define DRAIN 25

int main(void) {
    int battery = 100;
    for (int minute = 1; minute <= 20; minute++) {
        battery -= DRAIN;
        printf("Minute %d: battery %d\n", minute, battery);
        // Add the failsafe here.
        if (battery <= LOW_BATTERY) {
            printf("Returning home.\n");
            break;
        }
    }
    return 0;
}
```

That's the whole challenge. The real one just uses different numbers and a longer message.

---

## Predict it 🔮

Two checks in one loop: altitude and battery. Which one triggers first?

```predict
#include <stdio.h>

#define MAX_ALTITUDE 100
#define LOW_BATTERY 40

int main(void) {
    int altitude = 0;
    int battery = 100;
    while (1) {
        altitude += 30;
        battery -= 15;
        if (altitude > MAX_ALTITUDE) {
            printf("Too high at %d m\n", altitude);
            break;
        }
        if (battery <= LOW_BATTERY) {
            printf("Battery low at %d\n", battery);
            break;
        }
    }
    return 0;
}
===
Too high at 120 m
```

(After 4 trips: altitude 120, battery 40. The altitude check comes first in the loop, so it wins.)

---

## Fill in the blanks ✏️

Name the limit, then use it.

```blanks
#[[define]] LOW_BATTERY 30
if (battery [[<=]] LOW_BATTERY) {
    printf("Returning home\n");
    [[break]];
}
```

---

## Exercise: battery failsafe 🔋

The battery starts at 100 and drains 12 every minute. Show the battery each minute, and trigger the failsafe when it drops to 30 or below. The output must be exactly:

```expected
Minute 1: battery 88
Minute 2: battery 76
Minute 3: battery 64
Minute 4: battery 52
Minute 5: battery 40
Minute 6: battery 28
Low battery! Returning home.
```

**How:**

1. The starter already has `#define LOW_BATTERY 30` and `#define DRAIN 12`, plus `int battery = 100;`.
2. Write a `for` loop where `minute` goes from 1 to 20.
3. Inside: subtract `DRAIN` from `battery`, then display it with `"Minute %d: battery %d\n"`.
4. Still inside: if `battery <= LOW_BATTERY`, display `Low battery! Returning home.` and `break`.

Then change `DRAIN` to 8 and watch the flight get longer.

Stuck? Press **💡 Hint** for the next line to type.

---

## Lesson 21 complete! 🎉

What you learned:

- **Control loop:** read the sensors, decide, act, repeat. Every flight controller is built on it.
- **`#define`** gives a number a name. No `=`, no semicolon, ALL CAPS by tradition.
- **Failsafe:** an automatic safety action. A `break` inside the loop is its exit.

Match them up:

```match
control loop = Read, decide, act, repeat
#define = Gives a number a name
failsafe = An automatic safety action
LOW_BATTERY = A named limit, written in caps
break = Ends the mission loop
```

**Next up:** bits and bytes, the way sensors actually send their numbers.
