# Lesson 5: Decimals and Letters

`int` only holds whole numbers. But fuel is 38.5 gallons, and a runway is 27L. C has other types for those.

By the end of this lesson, you will:

- store numbers with a decimal point using `double`
- store a single character using `char`
- know which `printf` placeholder goes with which type

---

## The three types you'll use most

| Type | Holds | Example |
| --- | --- | --- |
| `int` | whole numbers | `int seats = 4;` |
| `double` | numbers with a decimal point | `double fuel = 38.5;` |
| `char` | one single character | `char side = 'L';` |

Each type is a differently shaped box. A `double` box can hold 38.5; an `int` box can't.

---

## double: decimal numbers

```c
double fuel = 38.5;
double burn_rate = 8.25;
```

The name comes from "double precision," meaning it holds numbers very precisely. Use it for anything that can have a fraction: fuel, weight, temperature, money.

---

## Displaying a double

Doubles use a different placeholder: **`%f`**.

```c
double fuel = 38.5;
printf("Fuel: %f\n", fuel);
```

Output:

```text
Fuel: 38.500000
```

Six decimal places is usually too many. Add `.1` to show just one, or `.2` for two:

```c
printf("Fuel: %.1f\n", fuel);    // Fuel: 38.5
printf("Fuel: %.2f\n", fuel);    // Fuel: 38.50
```

---

## char: a single character

A `char` holds exactly one character: a letter, digit, or symbol. Put it in **single** quotes:

```c
char side = 'L';
printf("Runway 27%c\n", side);
```

Output:

```text
Runway 27L
```

The placeholder for a `char` is **`%c`**.

**Watch the quotes:** single quotes `'L'` are for one character. Double quotes `"Hello"` are for text, which is a different thing you'll meet later.

---

## Quick check

```quiz
Which line correctly stores 12.75 gallons?
- int fuel = 12.75;
* double fuel = 12.75;
- char fuel = 12.75;
- double fuel = "12.75";
? Correct. 12.75 has a decimal point, so it needs a double. An int would chop it to 12, and quote marks would make it text, not a number.
```

---

## Matching placeholders to types

The placeholder has to match the variable's type:

| Type | Placeholder |
| --- | --- |
| `int` | `%d` |
| `double` | `%f` (or `%.1f`, `%.2f`…) |
| `char` | `%c` |

Mix them up and you'll get garbage output, and usually a compiler **warning** telling you the format doesn't match. That's a warning worth reading.

---

## A trap: whole number division

When you divide two `int`s, C throws away the remainder:

```c
int a = 7;
int b = 2;
printf("%d\n", a / b);    // displays 3, not 3.5
```

If you want 3.5, at least one number must be a `double`:

```c
double a = 7;
printf("%.1f\n", a / 2);  // displays 3.5
```

This catches everyone at least once. Remember it.

---

## Quick check

```quiz
What does this display?  printf("%d\n", 9 / 2);
- 4.5
* 4
- 5
- An error
? Right. 9 and 2 are both whole numbers, so C does whole-number division and drops the remainder. The answer is 4.
```

---

## Exercise

Create three variables and display them so the output is exactly:

```expected
Seats: 4
Fuel: 38.5 gallons
Runway side: L
```

**How:**

1. Make an `int` called `seats` holding 4.
2. Make a `double` called `fuel` holding 38.5.
3. Make a `char` called `side` holding `'L'`.
4. Display each one with the matching placeholder: `%d`, `%.1f`, and `%c`.

---

## Lesson 5 complete

Here are the new words:

- **`double`:** a number with a decimal point. Placeholder `%f`, or `%.1f` for one decimal place.
- **`char`:** one character in single quotes, like `'L'`. Placeholder `%c`.
- **Whole-number division:** `int / int` drops the remainder. Use a `double` to keep it.

**Next up:** reading numbers the user types in.
