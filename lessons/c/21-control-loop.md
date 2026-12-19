# Lesson 21: The Control Loop 🔄🚁

Remember the loop from the very first lesson? **Read the sensors, decide, act, repeat.** Every flight controller is built around that loop. Now you know enough C to write one.

By the end of this lesson, you'll:

- name important numbers with `#define`
- write a read → decide → act loop
- build a **battery failsafe**, like the ones real drones use

---

## Read, decide, act

A flight controller does the same three things, over and over, the whole time it's powered on:

1. **Read:** get the latest numbers from the sensors (altitude, battery, tilt).
2. **Decide:** compare them to what *should* be happening.
3. **Act:** change the motors, or switch to a safer mode.

In C, that's a loop with some `if` statements inside:

```c
while (1) {
    // read
    // decide (if ...)
    // act
}
```

A real flight controller repeats this hundreds of times per second. In this lesson, one trip around the loop will stand for one minute of flight, so the output stays short.

---

## Quick check

```quiz
In the control loop, what happens in the "decide" step?
- The motors spin faster
* The program compares sensor numbers to what should be happening
- The drone powers off
- The sensors are replaced
? Right! Decide is where the if statements live: is the battery too low? Is the drone too high? The answer chooses what the act step does.
```

---

## 🆕 Meet the word: `#define`

- **What it means:** "**define** a name for this value." `#define LOW_BATTERY 30` means "everywhere I write LOW_BATTERY, use 30."
- **Kind of word:** an instruction to the compiler, like `#include`. Lines that start with `#` are handled **before** your program is built, which is why they have no semicolon.
- **Why it exists:** a bare `30` in the middle of code doesn't say what it means. `LOW_BATTERY` does, and if the limit changes, you change one line.

---

## Naming numbers with #define

Flight code is full of important numbers: the lowest safe battery level, the highest allowed altitude. Typing `30` all over the place is risky. What does it mean? What if you need to change it?

`#define` gives a number a name:

```c
#define LOW_BATTERY 30
#define MAX_ALTITUDE 120
```

Now you can write `if (battery <= LOW_BATTERY)`, which explains itself. To change the limit, you change one line at the top.

- `#define` lines go at the top, under the `#include` lines.
- **No `=` and no semicolon.** It's an instruction to the compiler, not a variable.
- By tradition, the names are ALL CAPS so they stand out.

---

## Find the bug 🐛

This won't compile. Which line breaks the `#define` rules?

```bug
#include <stdio.h>
!#define LOW_BATTERY = 30;
int main(void) {
    return 0;
}
? #define takes no = and no semicolon. It should be:  #define LOW_BATTERY 30
```

---

## A failsafe

A **failsafe** is what a drone does on its own when something goes wrong. Real flight software like PX4 and ArduPilot has a battery failsafe: when the battery gets too low, the drone stops what it's doing and flies home.

Here's the idea in C:

```c
if (battery <= LOW_BATTERY) {
    printf("Low battery! Returning home.\n");
    break;
}
```

The `break` ends the mission loop, because the mission is over.

---

## Try it: a short flight ▶

Each trip around the loop is one minute. Run it, then try changing `DRAIN` to 20, or `LOW_BATTERY` to 50. See how the flight gets shorter.

```try
#include <stdio.h>

#define LOW_BATTERY 30
#define DRAIN 10

int main(void) {
    int battery = 100;
    for (int minute = 1; minute <= 20; minute++) {
        battery -= DRAIN;
        printf("Minute %d: battery %d\n", minute, battery);
        if (battery <= LOW_BATTERY) {
            printf("Low battery! Returning home.\n");
            break;
        }
    }
    return 0;
}
```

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

---

## Put it in order 🧩

Arrange one trip around the control loop: read, then decide, then act.

```order
battery -= DRAIN;
printf("Battery: %d\n", battery);
if (battery <= LOW_BATTERY) {
    printf("Returning home\n");
    break;
}
```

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

---

## Lesson 21 complete! 🎉

New words:

- **Control loop:** read the sensors, decide, act, repeat.
- **`#define`:** gives a number a name. No `=`, no semicolon.
- **Failsafe:** an automatic safety action, like flying home on low battery.

Match them up:

```match
control loop = Read, decide, act, repeat
#define = Gives a number a name
failsafe = An automatic safety action
LOW_BATTERY = A named limit, written in caps
break = Ends the mission loop
```

**Next up:** bits and bytes, the way sensors actually send their numbers.
