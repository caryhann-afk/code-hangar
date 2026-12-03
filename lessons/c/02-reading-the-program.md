# Lesson 2: Reading Your First Program

In Lesson 1 you ran a program and changed what it said. Now you'll find out what every line of it does.

By the end of this lesson, you will:

- know what each of the six lines does
- know why `\n` matters
- make a program display two lines

---

## The whole program

Here's the program again. It's in the code editor too.

```c
#include <stdio.h>

int main(void) {
    printf("Hello, World!\n");
    return 0;
}
```

We'll go through it top to bottom, one piece per screen.

---

## Line 1: borrowing a toolbox

```c
#include <stdio.h>
```

C on its own is small. It doesn't even know how to display text. That ability comes from a **library**: a toolbox of ready-made instructions that someone else already wrote.

This line says: **"bring in the toolbox called `stdio.h`."** The name is short for *standard input/output*, which means displaying text (output) and reading what the user types (input).

`printf`, the "display this" instruction from Lesson 1, lives in that toolbox. Without this line, the compiler wouldn't know what `printf` means.

---

## Line 3: where the program starts

```c
int main(void) {
```

A program needs a clear starting point, like the first item on a checklist. In C, the program always starts at a section called **`main`**.

A named section of instructions like this is called a **function**. `main` is the one function every C program must have.

The other parts of the line:

- **`int`** says that when `main` finishes, it reports back a whole number. (You'll see that number in a moment.)
- **`(void)`** says `main` doesn't need any information handed to it to get started.
- **`{`** is an opening brace. It marks where `main`'s list of instructions begins.

---

## Braces come in pairs

Every opening brace `{` needs a matching closing brace `}`. Everything between them belongs to `main`.

```c
int main(void) {        ← main starts here
    printf("Hello, World!\n");
    return 0;
}                       ← main ends here
```

The lines inside are indented (pushed in with spaces). The compiler doesn't care about the indenting, but it makes the code much easier for people to read, the same way indented sub-items make a checklist easier to follow.

---

## Quick check

```quiz
Where does every C program start running?
- At the first line of the file
* At the function called main
- At the #include line
- At the last line of the file
? Correct. No matter how long a C program is, it always starts at main. The #include line runs before anything else, but only to bring in the toolbox. It isn't part of your program's steps.
```

---

## Line 4: displaying text

```c
    printf("Hello, World!\n");
```

You met `printf` in Lesson 1: it displays whatever is inside the quote marks.

Two new details:

**The semicolon `;`** at the end marks the end of an instruction, like a period at the end of a sentence. Almost every instruction in C ends with one. Forgetting it is the single most common beginner error.

**The `\n`** means **"start a new line."** It works like pressing Enter. It's written as a backslash followed by the letter n, but it counts as one special character, and it doesn't show up in the output.

---

## Why \n matters

Without `\n`, the next thing displayed continues on the **same line**.

This code:

```c
printf("Hello");
printf("World");
```

displays:

```text
HelloWorld
```

But this code:

```c
printf("Hello\n");
printf("World\n");
```

displays:

```text
Hello
World
```

---

## Line 5: reporting back

```c
    return 0;
```

This ends `main` and reports back the number **0**, which means "finished with no problems."

Remember the `int` before `main`? This is the whole number it promised to report. It's the **exit code** you see at the bottom of the Output panel.

The last line, `}`, closes `main`.

---

## Quick check

```quiz
What would this display?  printf("Cleared\n"); printf("for takeoff\n");
- Cleared for takeoff (on one line)
* Cleared, then for takeoff on the next line
- Nothing, because there is an error
- \nCleared\nfor takeoff
? Right. Each printf ends with \n, so each piece of text gets its own line. The \n itself never shows up in the output.
```

---

## Exercise

Make the program display **exactly** these two lines:

```expected
Hello, World!
I am learning C.
```

**How:**

1. Click at the end of the `printf("Hello, World!\n");` line and press **Enter** to make a new line.
2. On that new line, type a second `printf` that displays `I am learning C.` Copy the pattern of the first line: quote marks, `\n`, closing `)`, and `;`.
3. Press **Run**.

Need a hint? Your new line should look almost the same as the line above it, just with different words inside the quotes.

---

## Try breaking it

The best way to get comfortable with errors is to cause them on purpose. Try each of these, press **Run**, read the red message, then press **Reset** (or undo your change) to fix it:

1. **Delete a semicolon.** The compiler says something like *expected ';' before 'return'*.
2. **Change `printf` to `print`.** The compiler says it doesn't know what `print` is.
3. **Delete the `\n`** from the first line. No error this time, but the two lines run together.

Notice that the error messages include a **line number**. That's the compiler pointing you to where it got confused.

---

## Lesson 2 complete

Here are the new words:

- **Library:** a toolbox of ready-made instructions (`stdio.h` has `printf`).
- **Function:** a named section of instructions. Every program starts at `main`.
- **Braces `{ }`:** mark where a function's instructions start and end.
- **Semicolon `;`:** ends an instruction.
- **`\n`:** starts a new line in the output.
- **Exit code:** the number `main` reports back. 0 means no problems.

**Next up:** variables, which is how a program remembers things.
