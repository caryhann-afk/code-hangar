# Lesson 6: Reading Input

Up to now, every value was written into the code. Now your program will **ask** for values and work with whatever it's given.

By the end of this lesson, you will:

- read a number with `scanf`
- use the **Program input** box to feed your program
- build a small calculator

---

## Output and input

You've been doing **output**: the program displays things with `printf`.

**Input** is the other direction: the program reads something in. The partner of `printf` is **`scanf`** ("scan formatted"). It reads what the user typed and puts it into a variable.

Both live in the same `stdio.h` toolbox, *standard input/output*, which now makes more sense.

---

## Your first scanf

```c
int speed;
scanf("%d", &speed);
printf("Speed is %d knots\n", speed);
```

1. `int speed;` creates a box with no value yet.
2. `scanf("%d", &speed);` reads a whole number and puts it in `speed`.
3. `printf` displays it.

It uses the same placeholders as `printf`: `%d` for whole numbers.

---

## The & in front of the variable

Notice `&speed`, not `speed`. The `&` means **"the location of."**

`scanf` doesn't need to know what's *in* the box. It needs to know *where the box is*, so it can put the new value inside. `&speed` hands it the address of the box.

For now, the rule is simple: **`scanf` needs `&` in front of each variable.** You'll learn exactly why in the pointers lesson.

Forgetting the `&` is a classic mistake. The compiler will usually warn you about it.

---

## Where the input comes from

On a normal computer, the program would pause and wait for you to type.

Code Hangar runs your program on a remote computer, so you type the input **ahead of time** in the **Program input** box. (On a phone, it's at the top of the **Run** tab.)

When the program reaches a `scanf`, it reads the next value from that box.

The input box doesn't appear in the output. Only what `printf` displays does.

---

## Reading several values

One `scanf` can read several values. Separate them with spaces or new lines in the input box:

```c
int speed;
int hours;
scanf("%d %d", &speed, &hours);
printf("%d knots for %d hours\n", speed, hours);
```

With `120 3` in the input box, this displays:

```text
120 knots for 3 hours
```

For a `double`, use **`%lf`** in `scanf` (a lowercase L, then f). Yes, it's `%f` in `printf` but `%lf` in `scanf`. That's just one of C's quirks.

---

## Quick check

```quiz
Which line correctly reads a whole number into a variable called fuel?
- scanf("%d", fuel);
* scanf("%d", &fuel);
- scanf(fuel);
- printf("%d", &fuel);
? Correct. scanf needs the placeholder (%d) and the location of the variable (&fuel) so it knows where to put the value.
```

---

## Quick check

```quiz
The input box contains: 7 12. The program runs scanf("%d %d", &a, &b);  What's in b?
- 7
* 12
- 19
- Nothing, it causes an error
? Right. Values are read in order: the first number goes into a, the second into b.
```

---

## Exercise: distance calculator

Distance = speed × time. Write a program that reads a speed (in knots) and a time (in hours), then displays the distance.

The input box already contains `120 3`. With that input, the output must be exactly:

```expected
Distance: 360 nautical miles
```

**How:**

1. Create two `int` variables, `speed` and `hours`.
2. Read both with one `scanf`. Don't forget the `&`.
3. Display `speed * hours` with `%d`. (`*` means multiply.)

**Don't display a question like "Enter speed:".** The input is already in the box, and extra text would make the output not match.

Then try changing the input box to other numbers and running it again.

---

## Lesson 6 complete

Here are the new words:

- **Input:** values the program reads in. **Output:** what it displays.
- **`scanf`:** reads typed values into variables, like `scanf("%d", &speed);`.
- **`&`:** "the location of." `scanf` needs it before each variable.
- **`%lf`:** reads a `double` with `scanf`.

**Next up, Module 3:** doing math, and making decisions with `if`.
