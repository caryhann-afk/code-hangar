# Lesson 13: Your Own Functions 🛠️

You've been using `printf` and `scanf` without knowing what's inside them. Someone wrote them once, gave them names, and now anyone can use them. You can do the same with your own code.

By the end of this lesson, you'll:

- write your own function
- **call** it from `main`
- know why functions make programs way easier to manage

---

## A function is a shortcut you create

On your phone you can set up a shortcut: tap one button, and it does a bunch of steps for you (turn on Do Not Disturb, start a playlist, set an alarm). You set it up once, then just tap the name.

A **function** is exactly that: a named chunk of code. You write the steps once, then run them anytime just by using the name.

You've already written one: `main`. Now you'll write others.

---

## Writing a function

```c
void print_divider(void) {
    printf("----------\n");
}
```

- **`void`** at the start means this function doesn't hand back an answer. (More on answers next lesson.)
- **`print_divider`** is the name you pick.
- **`(void)`** means it doesn't need any information to do its job.
- The braces hold the steps.

Writing a function is called **defining** it. Defining it doesn't run it.

---

## Calling a function

To run a function, write its name with parentheses and a semicolon:

```c
print_divider();
```

That's called **calling** the function. The program jumps into the function, runs its steps, then comes right back to where it left off.

---

## A complete example

```c
#include <stdio.h>

void print_divider(void) {
    printf("----------\n");
}

int main(void) {
    print_divider();
    printf("Main Menu\n");
    print_divider();
    return 0;
}
```

Output:

```text
----------
Main Menu
----------
```

The function is defined **above** `main`. C reads top to bottom, so it has to see a function before anything uses it.

---

## Quick check

```quiz
What happens when the compiler reaches the definition of print_divider, above main?
- It displays the dashes right away
* Nothing runs yet. It just learns what print_divider means
- It calls main
- It shows an error
? Correct! Defining a function just teaches the compiler what the name means. Nothing runs until something calls it.
```

---

## Try it: your own function ▶

Change what `cheer` displays, then call it a few more times from `main`.

```try
#include <stdio.h>

void cheer(void) {
    printf("Let's go!\n");
}

int main(void) {
    cheer();
    cheer();
    return 0;
}
```

---

## Why bother?

- **Write once, use everywhere.** Want the divider to be `==========` instead? Change it in one spot, and every use updates.
- **Readable names.** `show_menu();` explains itself. Fifty lines of code don't.
- **Smaller pieces.** Big programs (games, apps) are built from tons of small functions that each do one job, like a team where everyone has a role.

---

## Quick check

```quiz
You call the same function 3 times, and it displays one line each time. How many lines show up?
- 1
* 3
- 0, functions can't display anything
- It depends on the function's name
? Right! Every call runs the function's steps again, so three calls give you three lines.
```

---

## Predict it 🔮

Follow the program as it jumps in and out of the function.

```predict
#include <stdio.h>

void say_hi(void) {
    printf("Hi!\n");
}

int main(void) {
    say_hi();
    printf("Middle\n");
    say_hi();
    return 0;
}
===
Hi!
Middle
Hi!
```

---

## Find the bug 🐛

This compiles, but the function never actually runs. Why?

```bug
void say_hi(void) {
    printf("Hi!\n");
}
int main(void) {
!    say_hi;
    return 0;
}
? To call a function you need the parentheses: say_hi(); Without them, the name just sits there and nothing runs.
```

---

## Put it in order 🧩

The function has to be defined before `main` uses it.

```order
#include <stdio.h>
void beep(void) {
    printf("Beep!\n");
}
int main(void) {
    beep();
    return 0;
}
```

---

## Exercise

The starter code has an empty function called `print_divider`. Finish it, then call it from `main` so the output is exactly:

```expected
----------
Level 1
----------
Level 2
----------
```

**How:**

1. Inside `print_divider`'s braces, add a `printf` that displays ten dashes and a new line.
2. In `main`: call `print_divider();`, display `Level 1`, call it again, display `Level 2`, and call it once more.

Count the dashes: exactly 10.

---

## Lesson 13 complete! 🎉

New words:

- **Function:** a named chunk of code you can run by name.
- **Define:** write the function's steps. This doesn't run it.
- **Call:** run a function, like `print_divider();`.
- **`void`:** "nothing." No answer handed back, or no information needed.

Match them up:

```match
function = A named chunk of code you can run by name
define = Write a function's steps
call = Run a function, like beep();
void = Nothing: no answer handed back
```

**Next up:** giving functions information, and getting answers back.
