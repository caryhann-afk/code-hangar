# Lesson 8: Making Decisions

So far, every program ran every line, top to bottom, every time. Real programs need to choose: *if* the fuel is low, *then* warn the pilot. That's what `if` does.

By the end of this lesson, you will:

- compare two values
- run code only when something is true, using `if`
- choose between two paths with `if` / `else`

---

## A decision you already make

Before every flight: **if** fuel is below the minimum, **then** refuel. **Otherwise**, continue.

That's a **condition** (is fuel below minimum?) and two possible actions. C writes it almost the same way:

```c
if (fuel < 20) {
    printf("Refuel before flight\n");
} else {
    printf("Fuel OK\n");
}
```

---

## Comparisons

A condition is usually a comparison. It's either **true** or **false**.

| Operator | Meaning | Example |
| --- | --- | --- |
| `<` | less than | `fuel < 20` |
| `>` | greater than | `speed > 100` |
| `<=` | less than or equal to | `wind <= 15` |
| `>=` | greater than or equal to | `altitude >= 1000` |
| `==` | equal to | `gear == 1` |
| `!=` | not equal to | `seats != 0` |

---

## The == trap

**Equal to** is written with **two** equals signs: `==`.

A single `=` means "put this value in" (from Lesson 4). So:

```c
if (fuel == 0)   // asks: is fuel equal to 0?
if (fuel = 0)    // WRONG: sets fuel to 0!
```

This is one of the most common bugs in C. Luckily, the compiler usually warns you when you write `=` inside an `if`.

---

## Quick check

```quiz
Which condition asks "is altitude exactly 3000?"
- if (altitude = 3000)
* if (altitude == 3000)
- if (altitude => 3000)
- if (altitude is 3000)
? Correct. Two equals signs asks a question. One equals sign would put 3000 into altitude instead.
```

---

## if on its own

The simplest form runs a block of code only when the condition is true:

```c
if (fuel < 20) {
    printf("Warning: low fuel\n");
}
printf("Checklist complete\n");
```

- When fuel is 12, both lines display.
- When fuel is 30, only "Checklist complete" displays. The warning is skipped.

The code inside the braces `{ }` belongs to the `if`. The last `printf` is outside the braces, so it always runs.

---

## if / else

Add `else` when there should be exactly one of two outcomes:

```c
if (fuel < 20) {
    printf("Refuel before flight\n");
} else {
    printf("Fuel OK\n");
}
```

Exactly one of the two blocks runs, never both, and never neither. Like a fork in a taxiway: you take one branch.

---

## Quick check

```quiz
With speed = 85, what does this display?  if (speed > 100) { printf("Fast\n"); } else { printf("Slow\n"); }
- Fast
* Slow
- Fast, then Slow
- Nothing
? Right. 85 > 100 is false, so the if block is skipped and the else block runs.
```

---

## Exercise: fuel check

Write a program that reads the fuel on board (whole gallons) and decides whether the flight can go. The minimum is 20 gallons.

- 20 or more: display `Fuel OK`
- Less than 20: display `Refuel before flight`

The input box contains `12`. With that input, the output must be exactly:

```expected
Refuel before flight
```

**How:**

1. Create an `int` called `fuel` and read it with `scanf`.
2. Write an `if` that checks `fuel < 20`, with an `else`.
3. Put the matching `printf` in each block.

Then change the input to `35` and run again. You should see `Fuel OK`.

---

## Lesson 8 complete

Here are the new words:

- **Condition:** a question that's either true or false, like `fuel < 20`.
- **Comparison operators:** `<` `>` `<=` `>=` `==` `!=`.
- **`if`:** runs a block only when its condition is true.
- **`else`:** runs when the condition is false.
- **`==` vs `=`:** two equals signs compare, one assigns.

**Next up:** more than two choices, and combining conditions.
