# Lesson 6: Reading Input ⌨️

Until now, every value was typed right into the code. Now your program will **ask** for values and work with whatever it gets. This is where programs start to feel like real apps.

By the end of this lesson, you'll:

- read a number with `scanf`
- use the **Program input** box to feed your program
- build a pizza calculator 🍕

---

## Output and input

You've been doing **output**: the program shows things with `printf`.

**Input** is the other direction: the program takes something in. The partner of `printf` is **`scanf`** ("scan formatted"). It reads what the user typed and puts it in a variable.

Both live in the same `stdio.h` toolbox, *standard input/output*. Now the name makes sense!

---

## Your first scanf

```c
int age;
scanf("%d", &age);
printf("You are %d years old\n", age);
```

1. `int age;` makes a box with nothing in it yet.
2. `scanf("%d", &age);` reads a whole number and puts it in `age`.
3. `printf` displays it.

It uses the same placeholders as `printf`: `%d` for whole numbers.

---

## The & in front of the variable

Notice it's `&age`, not `age`. The `&` means **"the location of."**

`scanf` doesn't care what's *in* the box. It needs to know *where the box is*, so it can drop the new value inside. `&age` hands it the box's address.

For now, just remember: **`scanf` needs `&` in front of each variable.** You'll find out exactly why in the pointers lesson.

Forgetting the `&` is a classic mistake. The compiler will usually warn you.

---

## Where the input comes from

On a normal computer, the program would pause and wait for you to type.

Code Hangar runs your program on a computer somewhere else, so you type the input **ahead of time** in the **Program input** box. (On a phone, it's at the top of the **Run** tab.)

When the program hits a `scanf`, it grabs the next value from that box.

What you put in the input box doesn't show up in the output. Only what `printf` displays does.

---

## Reading several values

One `scanf` can read several values. Separate them with spaces in the input box:

```c
int pizzas;
int slices;
scanf("%d %d", &pizzas, &slices);
printf("%d pizzas, %d slices each\n", pizzas, slices);
```

With `4 8` in the input box, it displays:

```text
4 pizzas, 8 slices each
```

For a `double`, use **`%lf`** in `scanf` (lowercase L, then f). Yes, it's `%f` in `printf` but `%lf` in `scanf`. C is weird sometimes. 🤷

---

## Quick check

```quiz
Which line correctly reads a whole number into a variable called age?
- scanf("%d", age);
* scanf("%d", &age);
- scanf(age);
- printf("%d", &age);
? Correct! scanf needs the placeholder (%d) and the location of the variable (&age) so it knows where to put the value.
```

---

## Quick check

```quiz
The input box has: 7 12. The program runs scanf("%d %d", &a, &b);  What's in b?
- 7
* 12
- 19
- Nothing, it's an error
? Right! Values get read in order: the first number goes into a, the second into b.
```

---

## Try it: input ▶

This program reads two numbers and adds them. The input `4 8` is already set. Try changing the `+` to `-` or `*` and run it again.

```try input=4 8
#include <stdio.h>

int main(void) {
    int a;
    int b;
    scanf("%d %d", &a, &b);
    printf("%d + %d = %d\n", a, b, a + b);
    return 0;
}
```

---

## Fill in the blanks ✏️

Read a number into `age`, then display it.

```blanks
int age;
[[scanf]]("%d", [[&age]]);
printf("You are %d\n", [[age]]);
```

---

## Find the bug 🐛

This compiles, but the program can't store what the user types. Which line is wrong?

```bug
int score;
!scanf("%d", score);
printf("Score: %d\n", score);
? scanf needs the location of the variable: &score. Without the &, it has no idea where to put the number.
```

---

## Put it in order 🧩

Arrange the lines so the program reads a number and then displays it.

```order
#include <stdio.h>
int main(void) {
    int number;
    scanf("%d", &number);
    printf("You typed %d\n", number);
    return 0;
}
```

---

## Exercise: pizza calculator 🍕

Write a program that reads how many pizzas you ordered and how many slices each one has, then displays the total slices.

The input box already has `4 8`. With that input, the output must be exactly:

```expected
Total slices: 32
```

**How:**

1. Create two `int` variables: `pizzas` and `slices`.
2. Read both with one `scanf`. Don't forget the `&`!
3. Display `pizzas * slices` with `%d`. (`*` means multiply.)

**Don't display a question like "How many pizzas?".** The input is already in the box, and the extra text would make the output not match.

Then try changing the input box to other numbers and run it again.

---

## Lesson 6 complete! 🎉

New words:

- **Input:** values the program reads in. **Output:** what it displays.
- **`scanf`:** reads typed values into variables, like `scanf("%d", &age);`.
- **`&`:** "the location of." `scanf` needs it before each variable.
- **`%lf`:** reads a `double` with `scanf`.

Match them up:

```match
scanf = Reads values the user typed
printf = Displays output
& = "The location of" a variable
%lf = Reads a double with scanf
input = Values going into the program
```

**Next up, Module 3:** math, and making decisions with `if`.
