# Lesson 3: Notes and Errors

Every programmer spends a lot of time reading error messages. This lesson shows you how to read them calmly, and how to leave notes in your code.

By the end of this lesson, you will:

- write **comments**, notes the compiler ignores
- read a compiler error and find the line it points to
- fix a program that has two mistakes in it

---

## Comments: notes to yourself

Sometimes you want to write a note in your code for a person to read, not the computer. That's called a **comment**.

C has two kinds:

```c
// Two slashes: everything after them on this line is a comment.

/* Slash-star starts a comment that can run
   across several lines, until star-slash. */
```

The compiler skips comments completely. They never affect what the program does.

---

## Why comments matter

Comments are like the notes a pilot scribbles on a kneeboard. They explain the *why* that the instructions alone don't show.

```c
#include <stdio.h>

int main(void) {
    // Greet the user before anything else happens
    printf("Welcome aboard!\n");
    return 0;   // 0 means the program finished with no problems
}
```

Good habit: when something took you a while to figure out, leave a comment explaining it. Future you will thank you.

---

## Quick check

```quiz
What does the compiler do with a comment?
- Displays it in the Output panel
- Runs it as an instruction
* Skips it completely
- Reports it as an error
? Correct. Comments are only for people reading the code. The compiler ignores them entirely, so they never change what the program does.
```

---

## Anatomy of an error message

When the compiler finds a mistake, it stops and shows a message like this:

```text
<source>:5:5: error: expected ';' before 'return'
```

Read it left to right:

- **`<source>`** is your file (it's called "source" here).
- **`5:5`** is the **line number**, then the column. Line 5, 5 characters in.
- **`error:`** means it's a real problem. Nothing will run until it's fixed.
- **`expected ';' before 'return'`** is what the compiler was expecting and didn't find.

Line numbers are the key. They tell you *where to look*.

---

## The compiler is sometimes off by one line

Look at that error again: *expected ';' before 'return'*. It points at the `return` line, but the semicolon is actually missing from the line **above** it.

That happens because the compiler only notices the problem when it reaches the next thing. So the rule is:

**Look at the line the error names, and the line just above it.**

The editor shows line numbers down the left side, so you can find line 5 quickly.

---

## Errors vs warnings

Sometimes you'll see `warning:` instead of `error:`.

- **error:** the compiler refuses to translate. Must fix.
- **warning:** the program still runs, but the compiler thinks something looks suspicious. Worth reading, because a warning is often a bug waiting to happen.

Like a caution light versus a warning light in the cockpit: one is "pay attention," the other is "stop."

---

## Quick check

```quiz
An error says line 7, but line 7 looks perfect. What should you check next?
- Delete line 7 and hope
* The line just above it, line 6
- The very first line of the program
- Nothing, the compiler must be broken
? Right. The compiler often reports a problem when it reaches the *next* thing, so a missing ; or ) on line 6 gets reported on line 7.
```

---

## Exercise: fix the program

The program in the editor has **two mistakes** in it. Press **Run** now and read the error.

Fix both mistakes so the program displays exactly:

```expected
Engine start
Taxi
Takeoff
```

**How:**

1. Press **Run** and read the first error. Note the line number.
2. Look at that line and the one above it. Fix what's wrong, then press **Run** again.
3. A new error may appear for the second mistake. Repeat.

**Hints:** one line is missing its semicolon. One instruction has a typo in its name. Compare each `printf` line with the others.

---

## Lesson 3 complete

Here are the new words:

- **Comment:** a note for people, ignored by the compiler. `//` for one line, `/* ... */` for several.
- **Error:** the compiler can't translate the code. Nothing runs until it's fixed.
- **Warning:** the code runs, but something looks suspicious.
- **Line number:** where the compiler got confused. Check that line and the one above.

**Next up, Module 2:** variables, which is how a program remembers things.
