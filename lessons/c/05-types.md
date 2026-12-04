# Lesson 5: Decimals and Letters 🔢

`int` only holds whole numbers. But your height might be 5.9 feet, and your grade on a test might be an A. C has other types for those.

By the end of this lesson, you'll:

- store numbers with a decimal point using `double`
- store a single letter using `char`
- know which `printf` placeholder goes with which type

---

## The three types you'll use most

| Type | Holds | Example |
| --- | --- | --- |
| `int` | whole numbers | `int lives = 3;` |
| `double` | numbers with a decimal point | `double height = 5.9;` |
| `char` | one single character | `char grade = 'A';` |

Think of each type as a differently shaped box. A `double` box can hold 5.9. An `int` box can't.

---

## double: decimal numbers

```c
double height = 5.9;
double price = 4.99;
```

The name comes from "double precision," meaning it holds numbers really precisely. Use it for anything that can have a decimal: prices, temperatures, distances, times in a race.

---

## Displaying a double

Doubles use a different placeholder: **`%f`**.

```c
double price = 4.99;
printf("Price: %f\n", price);
```

Output:

```text
Price: 4.990000
```

Six decimal places is way too many! Add `.1` for one place, or `.2` for two:

```c
printf("Price: %.2f\n", price);    // Price: 4.99
printf("Price: %.1f\n", price);    // Price: 5.0  (rounded)
```

---

## char: a single character

A `char` holds exactly one character: a letter, a digit, or a symbol. Put it in **single** quotes:

```c
char grade = 'A';
printf("You got an %c\n", grade);
```

Output:

```text
You got an A
```

The placeholder for a `char` is **`%c`**.

**Watch the quotes:** single quotes `'A'` are for one character. Double quotes `"Hello"` are for text, which is a different thing you'll meet later.

---

## Quick check

```quiz
Which line correctly stores a price of 12.75?
- int price = 12.75;
* double price = 12.75;
- char price = 12.75;
- double price = "12.75";
? Correct! 12.75 has a decimal, so it needs a double. An int would chop it down to 12, and quote marks would turn it into text instead of a number.
```

---

## Try it: decimals ▶

Play with the number of decimal places: try `%.0f`, `%.3f`, and plain `%f`.

```try
#include <stdio.h>

int main(void) {
    double price = 4.99;
    char grade = 'A';
    printf("Price: %.2f\n", price);
    printf("Grade: %c\n", grade);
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

## A sneaky trap: dividing whole numbers

When you divide two `int`s, C throws away the remainder:

```c
int a = 7;
int b = 2;
printf("%d\n", a / b);    // displays 3, not 3.5!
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
double price = 4.99;
int lives = 3;
char grade = 'B';
!printf("Price: %d\n", price);
printf("Lives: %d\n", lives);
printf("Grade: %c\n", grade);
? price is a double, so it needs %f (like %.2f), not %d. With %d you'd get garbage.
```

---

## Exercise

Create three variables and display them so the output is exactly:

```expected
Lives: 3
Height: 5.9 feet
Grade: A
```

**How:**

1. Make an `int` called `lives` holding 3.
2. Make a `double` called `height` holding 5.9.
3. Make a `char` called `grade` holding `'A'`.
4. Display each one with the matching placeholder: `%d`, `%.1f`, and `%c`.

---

## Lesson 5 complete! 🎉

New words:

- **`double`:** a number with a decimal point. Placeholder `%f`, or `%.1f` for one decimal place.
- **`char`:** one character in single quotes, like `'A'`. Placeholder `%c`.
- **Whole-number division:** `int / int` drops the remainder. Use a `double` to keep it.

Match each type or placeholder to what it's for:

```match
int = Whole numbers like 3 or -40
double = Numbers with a decimal point like 5.9
char = One single character like 'A'
%f = Placeholder for a double
%c = Placeholder for a char
```

**Next up:** letting the user type numbers into your program.
