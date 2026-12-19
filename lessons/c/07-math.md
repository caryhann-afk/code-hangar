# Lesson 7: Doing Math ➗

Computers are basically super-fast calculators.

## 🎯 What you'll learn

A drone flight lasted 215 seconds. That's hard to picture. By the end of this lesson, you'll write a program that turns it into minutes and seconds:

```text
215 seconds is 3 minutes and 35 seconds
```

To do it, you'll learn C's math symbols, including one you might not have used before: `%`, the **remainder**.

The plan:

1. Learn the math symbols: `+ - * /`.
2. Meet `%`, which gives the remainder.
3. Step through splitting seconds into minutes and seconds.
4. Practice dividing and finding remainders.
5. Do the challenge.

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

## 🎯 Goal: split seconds into minutes and seconds

How would you do it by hand? 60 seconds make a minute. So:

1. **How many whole minutes?** Divide by 60. `/` with whole numbers drops the leftover, which is exactly what you want here.
2. **How many seconds are left over?** That's the remainder: `% 60`.

Let's try it with 135 seconds. We want:

```text
2 min 15 sec
```

## Step through it 👣

Tap **Next**.

```walk
int total = 135;
int minutes = total / 60;
int seconds = total % 60;
printf("%d min %d sec\n", minutes, seconds);
===
1 | The flight lasted 135 seconds. | total = 135 |
2 | 135 ÷ 60 = 2.25, but whole-number division drops the .25. So 2 whole minutes. | total = 135, minutes = 2 |
3 | The remainder: 2 minutes is 120 seconds, and 135 − 120 = 15 left over. | total = 135, minutes = 2, seconds = 15 |
4 | Fill the two placeholders in order. | total = 135, minutes = 2, seconds = 15 | 2 min 15 sec
```

`/` gives the whole part, `%` gives what's left over. They're a team.

---

## 🎯 Your turn, step 1: divide and remainder ✍️

```write
Split 100 seconds into minutes and seconds, so the screen shows `1 min 40 sec`.

1. `int minutes = total / 60;`
2. `int seconds = total % 60;`
3. `printf("%d min %d sec\n", minutes, seconds);`
=== starter
#include <stdio.h>

int main(void) {
    int total = 100;

    return 0;
}
=== expected
1 min 40 sec
=== solution
#include <stdio.h>

int main(void) {
    int total = 100;
    int minutes = total / 60;
    int seconds = total % 60;
    printf("%d min %d sec\n", minutes, seconds);

    return 0;
}
```

---

## 🎯 Your turn, step 2: three numbers in one line ✍️

The challenge shows **three** numbers in one sentence. Practice that first.

```write
Show the total, the minutes, and the seconds in one sentence, so the screen shows `100 seconds is 1 min 40 sec`.

Use one `printf` with **three** `%d` placeholders: `printf("%d seconds is %d min %d sec\n", total, minutes, seconds);`
=== starter
#include <stdio.h>

int main(void) {
    int total = 100;
    int minutes = total / 60;
    int seconds = total % 60;

    return 0;
}
=== expected
100 seconds is 1 min 40 sec
=== solution
#include <stdio.h>

int main(void) {
    int total = 100;
    int minutes = total / 60;
    int seconds = total % 60;
    printf("%d seconds is %d min %d sec\n", total, minutes, seconds);

    return 0;
}
```

The placeholders fill **in order**: the first `%d` gets `total`, the second gets `minutes`, the third gets `seconds`.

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

Stuck? Press **💡 Hint** for the next line to type.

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
