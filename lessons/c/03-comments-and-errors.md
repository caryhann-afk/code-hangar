# Lesson 3: Notes and Errors 🐛

Here's a secret: programmers spend a LOT of time reading error messages. It's part of the job, not a sign you're bad at it.

## 🎯 What you'll learn

This lesson's challenge hands you a program with **two bugs** in it. When you press Run, you'll get a red error instead of output. By the end, you'll be able to read those errors, find the broken lines, and fix them so it shows:

```text
Ready
Set
Go!
```

You'll also learn to leave **comments**: notes in your code that the computer skips.

The plan:

1. Write comments, and see that the computer skips them.
2. Learn to read an error message: what it says and which line it means.
3. Learn the "one line late" trick.
4. Practice finding bugs.
5. Squash both bugs in the challenge.

---

## Comments: notes to yourself

Sometimes you want to write a note in your code for a *person* to read, not the computer. That's a **comment**.

C has two kinds:

```c
// Two slashes: everything after them on this line is a comment.

/* Slash-star starts a comment that can go
   across several lines, until star-slash. */
```

The compiler skips comments completely. They never change what your program does.

---

## Why comments matter

Comments are like sticky notes in your textbook. They explain the *why* that the code alone doesn't show.

```c
#include <stdio.h>

int main(void) {
    // Say hi before anything else happens
    printf("Welcome!\n");
    // 0 means everything went fine
    return 0;
}
```

Pro tip: when something took you a while to figure out, leave yourself a comment about it. Future you will be grateful.

---

## Quick check

```quiz
What does the compiler do with a comment?
- Shows it in the Output panel
- Runs it like an instruction
* Skips it completely
- Reports it as an error
? Correct! Comments are only for humans. The compiler ignores them, so they never change what the program does.
```

---

## Try it: comments ▶

Run this program. One line doesn't show up. Then delete the `//` in front of it and run it again.

```try
#include <stdio.h>

int main(void) {
    printf("You can see me\n");
    // printf("I'm hiding in a comment\n");
    printf("Me too\n");
    return 0;
}
```

---

## Step through it 👣

Watch the computer run a program with comments in it. Tap **Next**.

```walk
#include <stdio.h>

int main(void) {
    // Say hi first
    printf("Hi\n");
    // printf("Hidden\n");
    printf("Bye\n");
    return 0;
}
===
3 | The program starts at `main`. | |
4 | This line starts with `//`, so it's a comment. The computer **skips** it. | |
5 | Show Hi. | | Hi
6 | Another comment. Even though it looks like a `printf`, the `//` in front means it's skipped. | | Hi
7 | Show Bye. | | Hi\nBye
8 | Done. | | Hi\nBye
```

Putting `//` in front of a line to switch it off is called **commenting it out**. Programmers do it all the time to test things.

---

## 🎯 Your turn: comment it out ✍️

```write
This program shows three lines, but the middle one shouldn't be there. **Don't delete it.** Instead, put `//` at the start of the `printf("Motors off\n");` line, so the screen shows only `Takeoff` and `Landing`.
=== starter
#include <stdio.h>

int main(void) {
    printf("Takeoff\n");
    printf("Motors off\n");
    printf("Landing\n");
    return 0;
}
=== expected
Takeoff
Landing
=== solution
#include <stdio.h>

int main(void) {
    printf("Takeoff\n");
    // printf("Motors off\n");
    printf("Landing\n");
    return 0;
}
```

---

## Reading an error message

When the compiler finds a mistake, it stops and shows something like this:

```text
<source>:5:5: error: expected ';' before 'return'
```

Read it left to right:

- **`<source>`** is your code file.
- **`5:5`** is the **line number**, then the column. Line 5, 5 characters in.
- **`error:`** means it's a real problem. Nothing runs until you fix it.
- **`expected ';' before 'return'`** is what the compiler wanted but didn't find.

The line number is the most useful part. It tells you *where to look*.

---

## The compiler is sometimes one line late

Check that error again: *expected ';' before 'return'*. It points at the `return` line, but the semicolon is actually missing from the line **above** it.

That's because the compiler only notices the problem when it reaches the next thing. So remember:

**Look at the line the error names, AND the line right above it.**

The editor shows line numbers down the left side, so you can find line 5 fast.

---

## Predict it 🔮

Comments are invisible to the compiler. So what does this display?

```predict
#include <stdio.h>

int main(void) {
    // printf("one\n");
    printf("two\n");
    /* printf("three\n"); */
    printf("four\n");
    return 0;
}
===
two
four
```

---

## Errors vs warnings

Sometimes you'll see `warning:` instead of `error:`.

- **error:** the compiler refuses to translate. You have to fix it.
- **warning:** the program still runs, but the compiler thinks something looks sketchy. Worth reading, because a warning is often a bug in disguise.

Think of it like a low-battery notification versus your phone actually shutting off.

---

## Quick check

```quiz
An error says line 7, but line 7 looks perfect. What should you check?
- Delete line 7 and hope for the best
* The line right above it, line 6
- The very first line of the program
- Nothing, the compiler must be glitching
? Exactly. The compiler often notices a problem only when it reaches the next line, so a missing ; or ) on line 6 gets reported on line 7.
```

---

## Find the bug 🐛

The compiler says: **expected ';' before 'return'** on line 6. Which line actually has the problem?

```bug
#include <stdio.h>

int main(void) {
    printf("Ready\n");
!    printf("Go!\n")
    return 0;
}
? Line 5 is missing its semicolon. The compiler only noticed when it reached return on line 6, which is why it pointed one line late.
```

---

## Exercise: squash the bugs 🐛

The program in the editor has **two bugs**. Press **Run** and read the error.

Fix both so the program displays exactly:

```expected
Ready
Set
Go!
```

**How:**

1. Press **Run** and read the first error. Note the line number.
2. Look at that line and the one above it. Fix it, then press **Run** again.
3. A new error might pop up for the second bug. Same thing again.

**Hints:** one line is missing its semicolon. One word is misspelled. Compare each `printf` line with the others.

Still stuck? **💡 Hint** points at the line to change.

---

## Lesson 3 complete! 🎉

New words:

- **Comment:** a note for humans, ignored by the compiler. `//` for one line, `/* ... */` for several.
- **Error:** the compiler can't translate your code. Nothing runs until it's fixed.
- **Warning:** the code runs, but something looks sketchy.
- **Line number:** where the compiler got confused. Check that line and the one above it.

Match them up:

```match
// = A comment that lasts until the end of the line
/* */ = A comment that can cover several lines
error = The compiler refuses to translate. Must fix
warning = The code runs, but something looks sketchy
line number = Where the compiler got confused
```

**Next up, Module 2:** variables, which let your program remember stuff.
