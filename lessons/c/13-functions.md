# Lesson 13: Your Own Functions 🛠️

## 🎯 What you'll learn

Before every flight, a pilot runs a checklist. By the end of this lesson, you'll write a program that shows one, with a divider line between each item:

```text
----------
Motors: OK
----------
GPS: OK
----------
```

You *could* type the divider `printf` three times. Instead, you'll make your **own command** called `print_divider`, and use it three times.

The plan:

1. See why repeating the same code is a problem.
2. Learn what a **function** is: your own named command.
3. Meet `void`, the first word of most simple functions.
4. Step through a program as it jumps into a function and back.
5. Write functions yourself, then the checklist.

---

## The problem: the same lines over and over

Imagine a flight log that needs a divider line in 10 places. You'd type `printf("----------\n");` 10 times.

Then your boss says: "Make the dividers `==========` instead." Now you have to find and fix all 10, and if you miss one, the log looks wrong.

Wouldn't it be nicer to write the divider **once**, give it a name, and just use the name everywhere?

---

## A function is a command you create

Most drone apps have a **Return to Home** button. One tap, and the drone does a bunch of steps for you: climb to a safe height, turn toward home, fly back, and land. Someone wrote those steps once, gave them a name, and now one tap runs them all.

A **function** is exactly that: a named chunk of code. You write the steps once, then run them anytime just by using the name.

You already use functions other people wrote: `printf` and `scanf`. And you've written one yourself every time: `main`. Now you'll make others.

There are two parts to using a function:

| Step | What it's called | What it looks like |
| --- | --- | --- |
| Write the steps, once | **Defining** the function | `void print_divider(void) { ... }` |
| Run the steps, anytime | **Calling** the function | `print_divider();` |

```quiz
Which line **calls** (runs) a function?
- `void beep(void) {`
* `beep();`
- `#include <stdio.h>`
- `}`
? Right! The name, then parentheses, then a semicolon: that runs the function. The line with void at the start is the definition, which only describes it.
```

---

## 🆕 Meet the word: `void`

The first word you'll see when defining a simple function is `void`.

- **What it means:** "**nothing**." A *void* is an empty space.
- **Kind of word:** a C keyword.
- **Why it exists:** every function in C has to say what it hands back when it finishes. Some functions just *do* something (like show a line) and hand back nothing. `void` says so.
- **Read it out loud:** `void print_divider(void)` → "A function called print_divider that hands back **nothing** and needs **nothing** given to it."

Here's the whole definition, piece by piece:

```c
void print_divider(void) {
    printf("----------\n");
}
```

- **`void`** at the start: it hands back nothing. (Next lesson, you'll make functions that hand back answers.)
- **`print_divider`**: the name. **You make it up**, just like a variable name.
- **`(void)`**: it doesn't need any information to do its job.
- **The braces** hold the steps.

---

## 🎯 Goal: use a function twice

Let's watch a program that uses a function. We want the screen to show:

```text
----------
Flight Log
----------
```

The plan in plain English:

1. **Define** a function named `print_divider` that shows ten dashes. (Above `main`, because C reads top to bottom and has to learn the name before anything uses it.)
2. In `main`:
    - call `print_divider`
    - show **Flight Log**
    - call `print_divider` again

---

## Step through it 👣

Watch how the program **jumps into** the function and **comes back**. Tap **Next**.

```walk
#include <stdio.h>

void print_divider(void) {
    printf("----------\n");
}

int main(void) {
    print_divider();
    printf("Flight Log\n");
    print_divider();
    return 0;
}
===
3 | C reads the definition of `print_divider` and **learns** what it means. Nothing runs yet. | |
7 | Every program starts running at `main`. | |
8 | Call `print_divider`: jump up into the function. | |
4 | Run its step: show ten dashes. | | ----------
5 | End of the function's braces. Jump **back** to the line right after the call. | | ----------
9 | Show Flight Log. | | ----------\nFlight Log
10 | Call `print_divider` again: jump back up into the function. | | ----------\nFlight Log
4 | Run its step again: show ten more dashes. | | ----------\nFlight Log\n----------
11 | Back in `main`. `return 0;` ends the program. | | ----------\nFlight Log\n----------
```

The definition ran **zero** times on its own. Each **call** ran it once.

---

## Quick check

```quiz
How many lines does this show?
> void beep(void) {
>     printf("Beep!\n");
> }
>
> int main(void) {
>     beep();
>     beep();
>     beep();
>     return 0;
> }
- 1
* 3
- 4
- 0
? Right! Defining beep doesn't run it. Each of the three calls runs it once, so you see Beep! three times.
```

---

## 🎯 Your turn, step 1: call a function ✍️

The function is already written for you. Your job is to **call** it.

```write
The starter has a function named `arm_motors`. In `main`, call it **two times**, so the screen shows `Motors armed!` on two lines.

To call it, type its name, then `();`
=== starter
#include <stdio.h>

void arm_motors(void) {
    printf("Motors armed!\n");
}

int main(void) {
    // Call arm_motors two times here.

    return 0;
}
=== expected
Motors armed!
Motors armed!
=== solution
#include <stdio.h>

void arm_motors(void) {
    printf("Motors armed!\n");
}

int main(void) {
    arm_motors();
    arm_motors();

    return 0;
}
```

---

## 🎯 Your turn, step 2: write a function ✍️

Now write the inside of a function yourself.

```write
The function `beep` is empty. Put a `printf` inside its braces that shows `Beep!` and a new line. `main` already calls it once.
=== starter
#include <stdio.h>

void beep(void) {
    // Put a printf here.
}

int main(void) {
    beep();
    return 0;
}
=== expected
Beep!
=== solution
#include <stdio.h>

void beep(void) {
    printf("Beep!\n");
}

int main(void) {
    beep();
    return 0;
}
```

You've now done both halves of the challenge: filling in a function, and calling it.

---

## Find the bug 🐛

This builds, but the function never actually runs. Which line?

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

## Exercise: preflight checklist ✅

The starter code has an empty function called `print_divider`. Finish it, then call it from `main` so the output is exactly:

```expected
----------
Motors: OK
----------
GPS: OK
----------
```

**How:**

1. Inside `print_divider`'s braces, add a `printf` that displays ten dashes and a new line.
2. In `main`: call `print_divider();`, display `Motors: OK`, call it again, display `GPS: OK`, and call it once more.

Count the dashes: exactly 10.

Stuck? Press **💡 Hint** for the next line to type.

---

## Lesson 13 complete! 🎉

What you learned:

- A **function** is your own named command: write the steps once, use them anywhere.
- **Defining** writes the steps; it doesn't run them. **Calling** (`name();`) runs them.
- When a function is called, the program jumps in, runs its steps, then comes back.
- **`void`** means "nothing": nothing handed back, or nothing needed.

Why this matters: big programs (like PX4, which flies real drones) are built from thousands of small functions that each do one job.

Match them up:

```match
function = A named chunk of code you can run by name
define = Write a function's steps
call = Run a function, like beep();
void = Nothing: no answer handed back
```

**Next up:** giving functions information, and getting answers back.
