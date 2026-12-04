# Lesson 7: Doing Math

Computers are very fast calculators. This lesson covers C's math operators, including one you may not have used before: the remainder.

By the end of this lesson, you will:

- use `+ - * /` in your programs
- use `%` to get a remainder
- convert minutes into hours and minutes

---

## The basic operators

| Operator | Meaning | Example | Result |
| --- | --- | --- | --- |
| `+` | add | `10 + 3` | `13` |
| `-` | subtract | `10 - 3` | `7` |
| `*` | multiply | `10 * 3` | `30` |
| `/` | divide | `10 / 3` | `3` (whole numbers!) |
| `%` | remainder | `10 % 3` | `1` |

Multiply is `*` (not `×`), and divide is `/` (not `÷`), because those are on every keyboard.

---

## Order of operations

C follows the same order you learned in school: multiply and divide happen before add and subtract.

```c
int a = 2 + 3 * 4;      // 14, because 3 * 4 happens first
int b = (2 + 3) * 4;    // 20, because the parentheses go first
```

When in doubt, add parentheses. They make your intent clear to both the compiler and anyone reading the code.

---

## The remainder operator %

`%` gives the **remainder** after whole-number division. It's sometimes called "mod" (short for modulo).

```c
printf("%d\n", 17 / 5);   // 3   (5 goes into 17 three times)
printf("%d\n", 17 % 5);   // 2   (with 2 left over)
```

Think of it like this: 17 minutes split into 5-minute legs is 3 full legs, with 2 minutes left over.

(Inside `printf`'s text, `%` starts a placeholder. In math, between two numbers, it means remainder. Same symbol, two jobs.)

---

## What % is good for

The remainder answers "what's left over?" questions:

- **Minutes to hours:** 125 minutes ÷ 60 = 2 hours, remainder 5 minutes.
- **Even or odd:** a number is even when `number % 2` is 0.
- **Every Nth item:** `count % 10 == 0` is true on every 10th item.

---

## Quick check

```quiz
What is 23 % 4?
- 5
- 5.75
* 3
- 4
? Right. 4 goes into 23 five times (20), leaving a remainder of 3.
```

---

## Shortcuts for updating a variable

Changing a variable based on its own value is so common that C has shortcuts:

| Shortcut | Same as |
| --- | --- |
| `fuel -= 5;` | `fuel = fuel - 5;` |
| `total += 10;` | `total = total + 10;` |
| `count++;` | `count = count + 1;` |
| `count--;` | `count = count - 1;` |

You'll see `++` constantly in loops, coming up in Module 4.

---

## Quick check

```quiz
What is in x after:  int x = 10;  x += 4;  x++;
- 10
- 14
* 15
- 11
? Correct. x += 4 makes it 14, then x++ adds one more, making 15.
```

---

## Exercise: flight time

A flight takes 125 minutes. The starter code has a variable `total_minutes` holding 125. Use `/` and `%` to display exactly:

```expected
125 minutes is 2 hours and 5 minutes
```

**How:**

1. Make an `int` called `hours` that gets `total_minutes / 60`.
2. Make an `int` called `minutes` that gets `total_minutes % 60`.
3. Display all three values in one `printf` using three `%d` placeholders.

Then try changing 125 to 200 and run it again. (Your output won't match the exercise anymore, but you'll see the math work.)

---

## Lesson 7 complete

Here are the new words:

- **Operators:** `+ - * /` and `%` for remainder.
- **Order of operations:** `*` `/` `%` before `+` `-`. Parentheses go first.
- **Shortcuts:** `+=`, `-=`, `++` (add one), `--` (subtract one).

**Next up:** making decisions with `if`.
