# Lesson 13: Your Own Functions

You've used `printf` and `scanf` without knowing what's inside them. Someone wrote them once, gave them names, and now anyone can use them. You can do the same with your own code.

By the end of this lesson, you will:

- write your own function
- **call** it from `main`
- know why functions make programs easier to manage

---

## A function is a named procedure

Pilots have named procedures: "run the before-takeoff checklist." Nobody reads every step aloud each time they mention it. The name stands for the whole list.

A **function** is a named block of code. You write the steps once, then run them anywhere by using the name.

You've already written one: `main`. Now you'll write others.

---

## Writing a function

```c
void print_divider(void) {
    printf("----------\n");
}
```

- **`void`** at the start means this function doesn't hand back a result. (More on results in the next lesson.)
- **`print_divider`** is the name you choose.
- **`(void)`** means it needs no information to do its job.
- The braces hold the steps.

Writing the function is called **defining** it. Defining it doesn't run it.

---

## Calling a function

To run a function, write its name followed by parentheses and a semicolon:

```c
print_divider();
```

That's called **calling** the function. The program jumps into the function, runs its steps, then comes back to exactly where it left off.

---

## A complete example

```c
#include <stdio.h>

void print_divider(void) {
    printf("----------\n");
}

int main(void) {
    print_divider();
    printf("Preflight\n");
    print_divider();
    return 0;
}
```

Output:

```text
----------
Preflight
----------
```

The function is defined **above** `main`. C reads top to bottom, so it needs to see a function before anything uses it.

---

## Quick check

```quiz
What happens when the compiler reaches the definition of print_divider, before main?
- It displays the dashes right away
* Nothing runs yet. It just learns what print_divider means
- It calls main
- It reports an error
? Correct. Defining a function only teaches the compiler what the name means. Nothing runs until the function is called, from main or from another function.
```

---

## Why bother?

- **Write once, use many times.** Change the divider to `==========` in one place, and every use updates.
- **Readable names.** `run_checklist();` explains itself. Fifty lines of code don't.
- **Smaller pieces.** Big programs are built from many small functions that each do one job, like a crew where each person has a role.

---

## Quick check

```quiz
You call the same function 3 times, and it displays one line each time. How many lines appear?
- 1
* 3
- 0, functions don't display anything
- It depends on the function's name
? Right. Every call runs the function's steps again, so three calls display three lines.
```

---

## Exercise

The starter code has an empty function called `print_divider`. Finish it, then call it from `main` so the output is exactly:

```expected
----------
Preflight
----------
Taxi
----------
```

**How:**

1. Inside `print_divider`'s braces, add a `printf` that displays ten dashes and a new line.
2. In `main`, call `print_divider();` then display `Preflight`, call it again, display `Taxi`, and call it once more.

Count the dashes: exactly 10.

---

## Lesson 13 complete

Here are the new words:

- **Function:** a named block of code you can run by name.
- **Define:** write the function's steps. This doesn't run it.
- **Call:** run a function, like `print_divider();`.
- **`void`:** "nothing." No result handed back, or no information needed.

**Next up:** giving functions information to work with, and getting answers back.
