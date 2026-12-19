# Lesson 5: Decimals and Letters 🔢

## 🎯 What you'll learn

By the end of this lesson, you'll show three facts about a drone, each a different kind of value:

```text
Motors: 4
Height: 5.9 meters
Heading: N
```

4 is a whole number, which `int` handles. But 5.9 has a decimal point, and N is a letter. `int` can't hold either. C has other types for those.

The plan:

1. Meet `double` (decimals) and `char` (one letter).
2. Learn which `printf` placeholder goes with which type.
3. Step through a program that uses all three.
4. Practice each one.
5. Do the challenge.

---

## The problem: not everything is a whole number

Try `int height = 5.9;` and C quietly **chops** it to 5. The .9 is just gone. And a compass heading like N isn't a number at all.

You need differently shaped boxes for different kinds of values.

---

## The three types you'll use most

| Type | Holds | Example |
| --- | --- | --- |
| `int` | whole numbers | `int motors = 4;` |
| `double` | numbers with a decimal point | `double height = 5.9;` |
| `char` | one single character | `char heading = 'N';` |

Think of each type as a differently shaped box. A `double` box can hold 5.9. An `int` box can't.

---

## 🆕 Meet the words: `double` and `char`

**`double`**

- **What it means:** a number with a decimal point, like 16.8 or 0.5. The name is short for "double precision": it stores about twice as many digits as C's older decimal type.
- **Why it exists:** `int` can't hold 16.8 volts. It would chop it to 16.
- **Read it out loud:** `double voltage = 16.8;` → "Make a box for a decimal number, call it voltage, put 16.8 in it."

**`char`**

- **What it means:** short for **character**: one single letter, digit, or symbol, like `'N'` or `'7'`.
- **Why it exists:** sometimes you only need one letter, like a compass heading (N, E, S, W).
- **Read it out loud:** `char heading = 'N';` → "Make a box for one character, call it heading, put N in it."

Both are C keywords, built in like `int`.

---

## double: decimal numbers

```c
double height = 5.9;
double speed = 4.99;
```

The name comes from "double precision," meaning it holds numbers really precisely. Use it for anything that can have a decimal: speeds, voltages, distances, flight times.

---

## Displaying a double

Doubles use a different placeholder: **`%f`**.

```c
double speed = 4.99;
printf("Speed: %f\n", speed);
```

Output:

```text
Speed: 4.990000
```

Six decimal places is way too many! Add `.1` for one place, or `.2` for two:

```c
// Speed: 4.99
printf("Speed: %.2f\n", speed);
// Speed: 5.0  (rounded)
printf("Speed: %.1f\n", speed);
```

---

## char: a single character

A `char` holds exactly one character: a letter, a digit, or a symbol. Put it in **single** quotes:

```c
char heading = 'N';
printf("Flying %c\n", heading);
```

Output:

```text
Flying N
```

The placeholder for a `char` is **`%c`**.

**Watch the quotes:** single quotes `'N'` are for one character. Double quotes `"Hello"` are for text, which is a different thing you'll meet later.

---

## Quick check

```quiz
Which line correctly stores a speed of 12.75?
- int speed = 12.75;
* double speed = 12.75;
- char speed = 12.75;
- double speed = "12.75";
? Correct! 12.75 has a decimal, so it needs a double. An int would chop it down to 12, and quote marks would turn it into text instead of a number.
```

---

## Try it: decimals ▶

Play with the number of decimal places: try `%.0f`, `%.3f`, and plain `%f`.

```try
#include <stdio.h>

int main(void) {
    double speed = 4.99;
    char heading = 'N';
    printf("Speed: %.2f\n", speed);
    printf("Heading: %c\n", heading);
    return 0;
}
```

---

## Matching placeholders to types

The placeholder has to match the variable's type:

| Type | Placeholder |
| --- | --- |
| `int` | `%d` |
| `double` | `%f` (or `%.1f`, `%.2f`…) |
| `char` | `%c` |

Mix them up and you'll get garbage output, plus a compiler **warning** saying the format doesn't match. That's a warning worth reading.

---

## 🎯 Goal: one of each

Here's a small program with all three types. We want:

```text
Motors: 4
Speed: 4.99
Heading: E
```

The plan in plain English:

1. Make an `int` box for the motors, a `double` box for the speed, and a `char` box for the heading.
2. Show each one, using the placeholder that **matches** its type.

## Step through it 👣

Tap **Next**.

```walk
int motors = 4;
double speed = 4.99;
char heading = 'E';
printf("Motors: %d\n", motors);
printf("Speed: %.2f\n", speed);
printf("Heading: %c\n", heading);
===
1 | An `int` box: whole number 4. | motors = 4 |
2 | A `double` box: decimal number 4.99. | motors = 4, speed = 4.99 |
3 | A `char` box: the single letter E, in **single** quotes. | motors = 4, speed = 4.99, heading = 'E' |
4 | `%d` is for an `int`. | motors = 4, speed = 4.99, heading = 'E' | Motors: 4
5 | `%.2f` is for a `double`, with 2 decimal places. | motors = 4, speed = 4.99, heading = 'E' | Motors: 4\nSpeed: 4.99
6 | `%c` is for a `char`. | motors = 4, speed = 4.99, heading = 'E' | Motors: 4\nSpeed: 4.99\nHeading: E
```

---

## 🎯 Your turn, step 1: a decimal ✍️

```write
Make a `double` called `voltage` holding `16.8`, and show it with one decimal place, so the screen shows `Voltage: 16.8`.

1. `double voltage = 16.8;`
2. `printf("Voltage: %.1f\n", voltage);`
=== starter
#include <stdio.h>

int main(void) {

    return 0;
}
=== expected
Voltage: 16.8
=== solution
#include <stdio.h>

int main(void) {
    double voltage = 16.8;
    printf("Voltage: %.1f\n", voltage);

    return 0;
}
```

---

## 🎯 Your turn, step 2: a letter ✍️

```write
Make a `char` called `mode` holding the letter `'H'` (for Hover), and show it, so the screen shows `Mode: H`.

1. `char mode = 'H';` (single quotes!)
2. `printf("Mode: %c\n", mode);`
=== starter
#include <stdio.h>

int main(void) {

    return 0;
}
=== expected
Mode: H
=== solution
#include <stdio.h>

int main(void) {
    char mode = 'H';
    printf("Mode: %c\n", mode);

    return 0;
}
```

The challenge uses all three types, like the step-through.

---

## A sneaky trap: dividing whole numbers

When you divide two `int`s, C throws away the remainder:

```c
int a = 7;
int b = 2;
// displays 3, not 3.5!
printf("%d\n", a / b);
```

If you want 3.5, at least one number has to be a `double`:

```c
double a = 7;
printf("%.1f\n", a / 2);  // displays 3.5
```

This trips up literally everyone at least once. Now you know.

---

## Quick check

```quiz
What does this display?  printf("%d\n", 9 / 2);
- 4.5
* 4
- 5
- An error
? Right! 9 and 2 are both whole numbers, so C drops the remainder. The answer is 4.
```

---

## Predict it 🔮

Remember the trap with whole-number division.

```predict
#include <stdio.h>

int main(void) {
    printf("%d\n", 7 / 2);
    printf("%.1f\n", 7.0 / 2);
    return 0;
}
===
3
3.5
```

---

## Find the bug 🐛

One line uses the wrong placeholder for its variable's type.

```bug
double speed = 4.99;
int motors = 4;
char heading = 'E';
!printf("Speed: %d\n", speed);
printf("Motors: %d\n", motors);
printf("Heading: %c\n", heading);
? speed is a double, so it needs %f (like %.2f), not %d. With %d you'd get garbage.
```

---

## Exercise: drone facts 🧾

Create three variables and display them so the output is exactly:

```expected
Motors: 4
Height: 5.9 meters
Heading: N
```

**How:**

1. Make an `int` called `motors` holding 4.
2. Make a `double` called `height` holding 5.9.
3. Make a `char` called `heading` holding `'N'`.
4. Display each one with the matching placeholder: `%d`, `%.1f`, and `%c`.

Stuck? Press **💡 Hint** for the next line to type.

---

## Lesson 5 complete! 🎉

New words:

- **`double`:** a number with a decimal point. Placeholder `%f`, or `%.1f` for one decimal place.
- **`char`:** one character in single quotes, like `'N'`. Placeholder `%c`.
- **Whole-number division:** `int / int` drops the remainder. Use a `double` to keep it.

Match each type or placeholder to what it's for:

```match
int = Whole numbers like 3 or -40
double = Numbers with a decimal point like 5.9
char = One single character like 'N'
%f = Placeholder for a double
%c = Placeholder for a char
```

**Next up:** letting the user type numbers into your program.
