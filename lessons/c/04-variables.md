# Lesson 4: Variables

So far your programs have only displayed fixed text. Real programs need to **remember** things, like an altitude, a fuel amount, or a score. That's what variables are for.

By the end of this lesson, you will:

- create a variable and put a number in it
- display a variable's value with `printf`
- change a variable's value

---

## A variable is a labeled box

Picture a box with a label on it. You can put a value in the box, look at what's inside, or swap it for something new.

A **variable** is exactly that: a named spot in the computer's memory that holds a value.

```c
int altitude = 3500;
```

This line creates a box labeled `altitude` and puts `3500` in it.

---

## Reading that line

```c
int altitude = 3500;
```

- **`int`** is the **type**: what kind of thing the box holds. `int` means a whole number (an **int**eger), with no decimal point. Think 3500, -40, 0.
- **`altitude`** is the **name**. You choose it.
- **`=`** means "put this value in." It does *not* mean "equals" like in math. Read it as "gets": *altitude gets 3500.*
- **`3500`** is the starting value.
- **`;`** ends the instruction, as always.

Creating a variable is called **declaring** it.

---

## Naming rules

You can name variables almost anything, with a few rules:

- Letters, digits, and underscores (`_`) only. No spaces.
- Can't start with a digit.
- Capitals matter: `altitude` and `Altitude` are different variables.
- Can't be a word C already uses, like `int` or `return`.

Good names say what the value is: `fuel_gallons`, `airspeed`, `passengers`.

Bad names make you guess: `x`, `thing`, `a2`.

---

## Displaying a variable

To show a variable's value, put a **placeholder** in the `printf` text, then list the variable after a comma:

```c
int altitude = 3500;
printf("Altitude: %d feet\n", altitude);
```

Output:

```text
Altitude: 3500 feet
```

`%d` means "put a whole number here." When the program runs, `printf` swaps the `%d` for the value of `altitude`.

---

## Several values at once

You can use more than one placeholder. They're filled in order, left to right:

```c
int heading = 270;
int speed = 110;
printf("Heading %d at %d knots\n", heading, speed);
```

Output:

```text
Heading 270 at 110 knots
```

The first `%d` gets `heading`, the second gets `speed`.

---

## Quick check

```quiz
What does this display?  int seats = 4;  printf("Seats: %d\n", seats);
- Seats: %d
- Seats: seats
* Seats: 4
- 4
? Right. %d is a placeholder, and printf replaces it with the value stored in seats, which is 4.
```

---

## Changing a value

Once a variable exists, you can put a new value in it. **Don't** repeat the type this time, because the box already exists:

```c
int altitude = 3500;
printf("Altitude: %d feet\n", altitude);

altitude = 5500;     // climb
printf("Altitude: %d feet\n", altitude);
```

Output:

```text
Altitude: 3500 feet
Altitude: 5500 feet
```

The program runs top to bottom, so the first `printf` sees 3500 and the second sees 5500.

---

## Math with variables

A variable's new value can be worked out from its old one:

```c
int fuel = 40;
fuel = fuel - 12;    // burned 12 gallons
printf("Fuel: %d\n", fuel);
```

This displays `Fuel: 28`. The right side is worked out first (40 − 12 = 28), then the result goes into `fuel`.

---

## Quick check

```quiz
What is in count after these lines?  int count = 10;  count = count + 5;
- 10
- 5
* 15
- count + 5
? Correct. The right side is worked out first using the old value (10 + 5), and the result, 15, goes into count.
```

---

## Exercise

The starter code creates an `altitude` variable. Finish the program so it displays exactly:

```expected
Altitude: 3500 feet
Climbing...
Altitude: 5500 feet
```

**How:**

1. Display the altitude using `%d` (the first line).
2. Display `Climbing...`.
3. Change `altitude` to 5500. (No `int` this time.)
4. Display the altitude again with the same `printf` as step 1.

---

## Lesson 4 complete

Here are the new words:

- **Variable:** a named box in memory that holds a value.
- **Type:** what kind of value it holds. `int` is a whole number.
- **Declare:** create a variable, like `int altitude = 3500;`.
- **`=`:** "gets." It puts the value on the right into the variable on the left.
- **`%d`:** a `printf` placeholder for a whole number.

**Next up:** numbers with decimal points, and single letters.
