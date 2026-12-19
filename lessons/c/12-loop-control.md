# Lesson 12: Steering Loops 🕹️

Sometimes you don't know ahead of time how many times a loop should run. Think of a drone that keeps flying until its battery gets low, not for a set number of minutes. This lesson shows how to stop or skip from inside a loop.

By the end of this lesson, you'll:

- leave a loop early with `break`
- skip ahead with `continue`
- add up numbers until a "stop" signal

---

## 🆕 Meet the words: `break` and `continue`

- **`break`** means "**stop the loop right now**," like breaking out of a line you were standing in.
- **`continue`** means "**skip the rest of this round and continue with the next one**."
- **Kind of word:** C keywords, built in.
- **Why they exist:** sometimes you find out partway through a loop that you're done early (the battery hit the failsafe level), or that this one round should be skipped (a waypoint is blocked). These two words let you steer a loop from the inside.
- **Read it out loud:** `if (battery < 20) { break; }` → "If the battery is below 20, stop looping."

---

## break: get out of the loop now

`break` jumps straight out of the loop, no matter what the condition says.

```c
for (int i = 1; i <= 10; i++) {
    if (i == 4) {
        break;
    }
    printf("%d\n", i);
}
printf("Done\n");
```

Output:

```text
1
2
3
Done
```

When `i` hits 4, `break` ends the loop right away, before the `printf`. The program carries on after the loop.

---

## continue: skip to the next round

`continue` skips the rest of *this* trip and jumps to the next one. The loop keeps going.

```c
for (int i = 1; i <= 5; i++) {
    if (i == 3) {
        continue;
    }
    printf("%d\n", i);
}
```

Output: `1 2 4 5`, each on its own line. 3 got skipped, but the loop kept going.

- **break:** quit the whole thing. *Land now.*
- **continue:** skip this one, keep going. *Skip this waypoint, fly to the next one.* ⏭️

---

## Quick check

```quiz
What does this display?  for (int i = 1; i <= 5; i++) { if (i == 2) { continue; } if (i == 4) { break; } printf("%d ", i); }
- 1 2 3
* 1 3
- 1 3 5
- 1
? Nice work! i = 1 displays. i = 2 is skipped by continue. i = 3 displays. At i = 4, break ends the loop, so 4 and 5 never show up.
```

---

## Predict it 🔮

break and continue in the same loop. Careful!

```predict
#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 6; i++) {
        if (i == 3) {
            continue;
        }
        if (i == 5) {
            break;
        }
        printf("%d ", i);
    }
    printf("\n");
    return 0;
}
===
1 2 4
```

---

## Loops that run "until"

Sometimes the data itself tells you when to stop. A common trick is a **stop value**: a special number that means "that's the end."

For example: keep reading the length of each leg of a flight, in meters, and stop when you read a 0.

```c
int meters;
int total = 0;

while (1) {
    scanf("%d", &meters);
    if (meters == 0) {
        break;
    }
    total += meters;
}
printf("Total: %d\n", total);
```

---

## What while (1) means

`while (1)` looks strange. In C, **1 counts as true** and **0 counts as false**. So `while (1)` means "repeat forever."

That's fine here, because the `break` inside is the exit door. Read it as: *"keep going until I say stop."*

---

## Quick check

```quiz
In C, which of these counts as false?
- 1
- -1
* 0
- 100
? Correct! In C, 0 is false and any other number counts as true. That's why while (1) repeats until it hits a break.
```

---

## Try it: stop value ▶

The input is `3 4 5 0`. The program adds numbers until it reads 0. Try changing the code to count how many numbers it read, too.

```try input=3 4 5 0
#include <stdio.h>

int main(void) {
    int n;
    int total = 0;
    while (1) {
        scanf("%d", &n);
        if (n == 0) {
            break;
        }
        total += n;
    }
    printf("Total: %d\n", total);
    return 0;
}
```

---

## Find the bug 🐛

This is supposed to stop when it reads a 0, but it never does. Which line?

```bug
while (1) {
    scanf("%d", &meters);
    if (meters == 0) {
!        continue;
    }
    total += meters;
}
? continue just skips to the next round, so the loop keeps going forever. To leave the loop, use break.
```

---

## Put it in order 🧩

Arrange the lines of the "add until 0" loop.

```order
while (1) {
    scanf("%d", &meters);
    if (meters == 0) {
        break;
    }
    total += meters;
}
```

---

## Exercise: total flight distance 🗺️

A drone's route is made of several straight legs. Write a program that reads the length of each leg one at a time and adds them up, stopping when it reads a `0`. Then display the total.

The input box has `15 22 8 0`. With that input, the output must be exactly:

```expected
Total: 45 meters
```

**How:**

1. Create `int meters;` and `int total = 0;`.
2. Write a `while (1)` loop.
3. Inside: read one number into `meters` with `scanf("%d", &meters);`. If it's 0, `break`. Otherwise add it to `total`.
4. After the loop, display the total.

Then try your own numbers, like `5 5 5 5 0`, and check the answer.

---

## Lesson 12 complete! 🎉

New words:

- **`break`:** leaves the loop immediately.
- **`continue`:** skips the rest of this trip and starts the next one.
- **Stop value:** a special input that means "the end," like 0.
- **True and false in C:** 0 is false, any other number is true.

**Module 4 done!** You now know the core of almost every program ever written: variables, input, decisions, and loops. 💪

Match them up:

```match
break = Leaves the loop immediately
continue = Skips to the next trip around
while (1) = Repeat until something says stop
stop value = A special input that means "the end"
0 = Counts as false in C
```

**Next up, Module 5:** functions, which let you name a chunk of code and reuse it.
