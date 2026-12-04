# Lesson 12: Steering Loops 🕹️

Sometimes you don't know ahead of time how many times a loop should run. Think of a game that keeps going until you lose all your lives, not for a set number of rounds. This lesson shows how to stop or skip from inside a loop.

By the end of this lesson, you'll:

- leave a loop early with `break`
- skip ahead with `continue`
- add up numbers until a "stop" signal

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

- **break:** quit the whole thing. *Close the app.*
- **continue:** skip this one, keep going. *Skip this song, play the next one.* ⏭️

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

## Loops that run "until"

Sometimes the data itself tells you when to stop. A common trick is a **stop value**: a special number that means "that's the end."

For example: keep reading points scored, and stop when you read a 0.

```c
int points;
int total = 0;

while (1) {
    scanf("%d", &points);
    if (points == 0) {
        break;
    }
    total += points;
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

## Exercise: add up the points 🏀

Write a program that reads points one at a time and adds them up, stopping when it reads a `0`. Then display the total.

The input box has `15 22 8 0`. With that input, the output must be exactly:

```expected
Total: 45
```

**How:**

1. Create `int points;` and `int total = 0;`.
2. Write a `while (1)` loop.
3. Inside: read one number into `points`. If it's 0, `break`. Otherwise add it to `total`.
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

**Next up, Module 5:** functions, which let you name a chunk of code and reuse it.
