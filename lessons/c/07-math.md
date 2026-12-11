# Lesson 7: Doing Math ➗

Computers are basically super-fast calculators. This lesson covers C's math operators, including one you might not have used before: the remainder.

By the end of this lesson, you'll:

- use `+ - * /` in your programs
- use `%` to get a remainder
- turn a flight's length in seconds into minutes and seconds ⏱️

---

## The basic operators

| Operator | Meaning | Example | Result |
| --- | --- | --- | --- |
| `+` | add | `10 + 3` | `13` |
| `-` | subtract | `10 - 3` | `7` |
| `*` | multiply | `10 * 3` | `30` |
| `/` | divide | `10 / 3` | `3` (whole numbers!) |
| `%` | remainder | `10 % 3` | `1` |

Multiply is `*` (not `×`) and divide is `/` (not `÷`), because those are on every keyboard.

---

## Order of operations

C follows the same order you learned in math class: multiply and divide come before add and subtract.

```c
// 14, because 3 * 4 happens first
int a = 2 + 3 * 4;
// 20, because parentheses go first
int b = (2 + 3) * 4;
```

When in doubt, add parentheses. They make it obvious to everyone, including the compiler.

---

## The remainder operator %

`%` gives the **remainder** after dividing. It's also called "mod" (short for modulo).

```c
// 3   (5 goes into 17 three times)
printf("%d\n", 17 / 5);
// 2   (with 2 left over)
printf("%d\n", 17 % 5);
```

Think of it like sharing 17 cookies among 5 friends: everyone gets 3, and there are 2 left over for you. 🍪

(Inside `printf`'s quotes, `%` starts a placeholder. Between two numbers, it means remainder. Same symbol, two jobs.)

---

## What % is good for

The remainder answers "what's left over?" questions:

- **Seconds to minutes:** 215 seconds ÷ 60 = 3 minutes, remainder 35 seconds.
- **Even or odd:** a number is even when `number % 2` is 0.
- **Every Nth thing:** `count % 10 == 0` is true on every 10th item.

---

## Quick check

```quiz
What is 23 % 4?
- 5
- 5.75
* 3
- 4
? Nice! 4 goes into 23 five times (that's 20), with 3 left over.
```

---

## Predict it 🔮

Division and remainder, side by side.

```predict
#include <stdio.h>

int main(void) {
    printf("%d %d\n", 17 / 5, 17 % 5);
    printf("%d\n", 2 + 3 * 4);
    printf("%d\n", (2 + 3) * 4);
    return 0;
}
===
3 2
14
20
```

---

## Shortcuts for updating a variable

Changing a variable based on its own value happens so often that C has shortcuts:

| Shortcut | Same as |
| --- | --- |
| `battery -= 5;` | `battery = battery - 5;` |
| `score += 10;` | `score = score + 10;` |
| `count++;` | `count = count + 1;` |
| `count--;` | `count = count - 1;` |

You'll see `++` everywhere once you get to loops in Module 4.

---

## Quick check

```quiz
What's in x after:  int x = 10;  x += 4;  x++;
- 10
- 14
* 15
- 11
? Correct! x += 4 makes it 14, then x++ adds one more: 15.
```

---

## Try it: even or odd? ▶

A number is even when `number % 2` is 0. Change `n` to different numbers and see the remainder.

```try
#include <stdio.h>

int main(void) {
    int n = 7;
    printf("%d %% 2 = %d\n", n, n % 2);
    printf("%d / 2 = %d\n", n, n / 2);
    return 0;
}
```

(Inside `printf`'s quotes, `%%` displays a single `%` sign.)

---

## Fill in the blanks ✏️

Turn 135 seconds into minutes and seconds.

```blanks
int minutes = 135 [[/]] 60;
int seconds = 135 [[%]] 60;
```

---

## Exercise: flight timer ⏱️

A drone flight lasted 215 seconds. The starter code has a variable `total_seconds` holding 215. Use `/` and `%` to display exactly:

```expected
215 seconds is 3 minutes and 35 seconds
```

**How:**

1. Make an `int` called `minutes` that gets `total_seconds / 60`.
2. Make an `int` called `seconds` that gets `total_seconds % 60`.
3. Display all three values in one `printf` with three `%d` placeholders.

Then try a longer flight, like 1000 seconds. (Your output won't match the exercise anymore, but you'll see the math work.)

---

## Lesson 7 complete! 🎉

New words:

- **Operators:** `+ - * /` and `%` for remainder.
- **Order of operations:** `*` `/` `%` before `+` `-`. Parentheses go first.
- **Shortcuts:** `+=`, `-=`, `++` (add one), `--` (subtract one).

Match them up:

```match
% = Remainder after dividing
/ = Divide (whole numbers drop the remainder)
* = Multiply
++ = Add one
+= = Add to a variable's current value
```

**Next up:** making decisions with `if`.
