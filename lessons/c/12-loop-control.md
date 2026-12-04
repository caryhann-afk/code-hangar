# Lesson 12: Steering Loops

Sometimes you don't know ahead of time how many times a loop should run. A pilot logs legs until the trip is over, not for a fixed count. This lesson shows how to stop or skip from inside a loop.

By the end of this lesson, you will:

- leave a loop early with `break`
- skip ahead with `continue`
- read numbers until a stop signal and add them up

---

## break: leave the loop now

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

When `i` reaches 4, `break` ends the loop immediately, before the `printf`. The program continues after the loop.

---

## continue: skip to the next pass

`continue` skips the rest of *this* pass and jumps to the next one. The loop keeps going.

```c
for (int i = 1; i <= 5; i++) {
    if (i == 3) {
        continue;
    }
    printf("%d\n", i);
}
```

Output: `1 2 4 5`, each on its own line. 3 was skipped, but the loop carried on.

- **break:** stop the whole loop. *Abort the approach.*
- **continue:** skip this one, keep going. *Skip this checklist item, go to the next.*

---

## Quick check

```quiz
What does this display?  for (int i = 1; i <= 5; i++) { if (i == 2) { continue; } if (i == 4) { break; } printf("%d ", i); }
- 1 2 3
* 1 3
- 1 3 5
- 1
? Right. i = 1 displays. i = 2 is skipped by continue. i = 3 displays. At i = 4, break ends the loop, so 4 and 5 never display.
```

---

## Loops that run "until"

Sometimes the data itself says when to stop. A common approach is a **stop value**: a special number that means "that's the end."

For example: keep reading fuel purchases, and stop when you read a 0.

```c
int amount;
int total = 0;

while (1) {
    scanf("%d", &amount);
    if (amount == 0) {
        break;
    }
    total += amount;
}
printf("Total: %d\n", total);
```

---

## What while (1) means

`while (1)` looks strange. In C, the number **1 counts as true** and **0 counts as false**. So `while (1)` means "repeat forever."

That's safe here because the `break` inside provides the exit. Read it as: *"keep going until I say stop."*

It's like an open-ended holding pattern: you stay in it until the controller clears you out.

---

## Quick check

```quiz
In C, which of these counts as false?
- 1
- -1
* 0
- 100
? Correct. In C, 0 is false and any other number counts as true. That's why while (1) repeats until a break.
```

---

## Exercise: add up fuel purchases

Write a program that reads whole numbers one at a time and adds them up, stopping when it reads a `0`. Then display the total.

The input box contains `15 22 8 0`. With that input, the output must be exactly:

```expected
Total: 45
```

**How:**

1. Create `int amount;` and `int total = 0;`.
2. Write a `while (1)` loop.
3. Inside: read one number into `amount`. If it's 0, `break`. Otherwise add it to `total`.
4. After the loop, display the total.

Then try a different input, like `5 5 5 5 0`, and check the answer.

---

## Lesson 12 complete

Here are the new words:

- **`break`:** leaves the loop immediately.
- **`continue`:** skips the rest of this pass and starts the next one.
- **Stop value:** a special input that means "the end," like 0.
- **True and false in C:** 0 is false, and any other number is true.

**Module 4 done.** You now know the core of nearly every program: variables, input, decisions, and loops.

**Next up, Module 5:** functions, which let you name a chunk of code and reuse it.
