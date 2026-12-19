# Lesson 2: Reading Your First Program 🔍

## 🎯 What you'll learn

In Lesson 1 you ran a program and changed what it said. By the end of this lesson, you'll make it show **two** lines:

```text
Hello, World!
I am learning C.
```

To do that, you need to know what every line of the program does, so you know which line to copy and where to put it.

The plan:

1. Learn where the words in code come from.
2. Read the program one line at a time.
3. Learn why `\n` matters.
4. Step through the program as it runs.
5. Add a line yourself, then do the challenge.

---

## The whole program

Here it is again. It's in the code editor too.

```c
#include <stdio.h>

int main(void) {
    printf("Hello, World!\n");
    return 0;
}
```

We'll go top to bottom, one piece per screen.

---

## Where do the words in code come from? 🗂️

Before we read the program line by line: you might wonder where words like `printf` or `return` come from, and how you'd ever know to type them. Every word in code is one of three kinds:

| Kind | What it is | Examples |
| --- | --- | --- |
| **Keyword** | A word built into C itself. C already knows what it means. There are only about 40 of them. | `int`, `return`, `if`, `while`, `for` |
| **Library tool** | A ready-made tool someone else wrote. You borrow it with `#include`. | `printf`, `scanf` |
| **Your own names** | Names you make up for your own things. | `battery`, `altitude` |

So you never have to invent `while` or `printf`. They're C's vocabulary, the same way "if" and "while" are English words you didn't invent. You learn them a few at a time, like new words in any language.

Every time a lesson brings in a new word, you'll get a **🆕 Meet the word** card that says what it means in plain English, why it exists, and how to read it out loud.

Tip: the code editor colors keywords differently from your own names, so you can spot them.

```match
int = A keyword built into C
printf = A tool borrowed from a library
battery = A name you made up
#include = Borrows a library's tools
```

---

## Line 1: grabbing a toolbox 🧰

```c
#include <stdio.h>
```

C on its own is tiny. It doesn't even know how to display text! That ability comes from a **library**: a toolbox of ready-made code someone already wrote.

This line says: **"grab the toolbox called `stdio.h`."** The name is short for *standard input/output*: showing text (output) and reading what someone types (input).

`printf` lives in that toolbox. Without this line, the compiler would have no idea what `printf` means.

---

## Line 3: where the program starts

```c
int main(void) {
```

Every program needs a starting point, like the "Start" button on a game. In C, the program always starts at a section called **`main`**.

A named chunk of instructions like this is called a **function**. `main` is the one function every C program must have.

The rest of the line:

- **`int`** says `main` reports back a whole number when it finishes. (You'll see that number in a sec.)
- **`(void)`** says `main` doesn't need anything handed to it to get started.
- **`{`** is an opening brace. It marks where `main`'s instructions begin.

---

## Braces come in pairs

Every opening brace `{` needs a matching closing brace `}`. Everything between them belongs to `main`.

```c
int main(void) {        ← main starts here
    printf("Hello, World!\n");
    return 0;
}                       ← main ends here
```

The lines inside are indented (pushed in with spaces). The compiler doesn't care about indenting, but it makes code way easier for humans to read. Think of it like paragraphs in an essay.

---

## Quick check

```quiz
Where does every C program start running?
- At the first line of the file
* At the function called main
- At the #include line
- At the last line of the file
? Correct! No matter how long a C program is, it always starts at main. The #include line just grabs the toolbox. It isn't one of your program's steps.
```

---

## Line 4: displaying text

```c
    printf("Hello, World!\n");
```

You met `printf` in Lesson 1: it displays whatever's inside the quotes.

Two new details:

**The semicolon `;`** ends the instruction, like a period ends a sentence. Almost every instruction in C ends with one. Forgetting it is the #1 beginner mistake, so watch for it.

**The `\n`** means **"start a new line."** It's like pressing Enter. It's written as a backslash and the letter n, but it counts as one special character, and you never see it in the output.

---

## Why \n matters

Without `\n`, the next thing displayed keeps going on the **same line**.

This code:

```c
printf("Hello");
printf("World");
```

displays:

```text
HelloWorld
```

But this:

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

## Try it: the newline ▶

Here's code with no `\n` at all. Run it and see what happens. Then add `\n` inside the quotes (right before the closing `"`) and run it again.

```try
#include <stdio.h>

int main(void) {
    printf("Hello");
    printf("World");
    return 0;
}
```

---

## Line 5: reporting back

```c
    return 0;
```

This ends `main` and reports back **0**, which means "everything went fine."

Remember the `int` before `main`? This is the whole number it promised. It's the **exit code** you see at the bottom of the Output panel.

The last line, `}`, closes `main`.

---

## Quick check

```quiz
What would this display?  printf("Ready\n"); printf("Set\n");
- Ready Set (on one line)
* Ready, then Set on the next line
- Nothing, because there's an error
- \nReady\nSet
? Nice! Each printf ends with \n, so each word gets its own line. The \n itself never shows up.
```

---

## Step through it 👣

Here's how the computer runs a program with two `printf` lines. Tap **Next**.

```walk
#include <stdio.h>

int main(void) {
    printf("Hello, World!\n");
    printf("Bye!\n");
    return 0;
}
===
1 | Before running, the compiler grabs the `stdio.h` toolbox, so it knows what `printf` means. | |
3 | The program starts at `main`. Its instructions are between `{` and `}`. | |
4 | Show Hello, World! Then `\n` moves to a new line. | | Hello, World!
5 | Instructions run **in order**, top to bottom, so this one comes next. Show Bye! on the new line. | | Hello, World!\nBye!
6 | `return 0;` ends `main` and reports "everything went fine." | | Hello, World!\nBye!
```

Each `printf` is one instruction, and they run in the order they're written. To show another line, add another `printf`.

---

## 🎯 Your turn: add a line ✍️

```write
The program shows `Battery OK`. Add a second `printf` right under the first one, so it also shows `GPS OK` on the next line.

Copy the pattern of the first line exactly: `printf("GPS OK\n");`
=== starter
#include <stdio.h>

int main(void) {
    printf("Battery OK\n");
    return 0;
}
=== expected
Battery OK
GPS OK
=== solution
#include <stdio.h>

int main(void) {
    printf("Battery OK\n");
    printf("GPS OK\n");
    return 0;
}
```

---

## Try breaking it 💥

The fastest way to stop being scared of errors is to cause some on purpose. In the box below, try each one, press **Run**, read the message, then put it back:

1. **Delete a semicolon.** The compiler says something like *expected ';' before 'return'*.
2. **Change `printf` to `print`.** The compiler says it has no idea what `print` is.
3. **Delete the `\n`** from the first line. No error this time, but the two lines get smooshed together.

Notice the error messages include a **line number**. That's the compiler pointing at where it got confused.

```try
#include <stdio.h>

int main(void) {
    printf("Battery OK\n");
    printf("GPS OK\n");
    return 0;
}
```

---

## Predict it 🔮

Watch where the `\n`s are... and where they aren't.

```predict
#include <stdio.h>

int main(void) {
    printf("A\n");
    printf("B");
    printf("C\n");
    return 0;
}
===
A
BC
```

---

## Fill in the blanks ✏️

Type the missing pieces to finish the program.

```blanks
#[[include]] <stdio.h>

int [[main]](void) {
    printf("I can code!\n")[[;]]
    return [[0]];
}
```

---

## Exercise: two lines ✌️

Make the program display **exactly** these two lines:

```expected
Hello, World!
I am learning C.
```

**How:**

1. Click at the end of the `printf("Hello, World!\n");` line and press **Enter** to make a new line.
2. On that line, type a second `printf` that displays `I am learning C.` Copy the pattern of the first line: quotes, `\n`, `)`, and `;`.
3. Press **Run**.

**Hint:** your new line should look almost identical to the one above it, just with different words in the quotes.

Stuck? Press **💡 Hint** for the next line to type.

---

## Lesson 2 complete! 🎉

New words:

- **Library:** a toolbox of ready-made code (`stdio.h` has `printf`).
- **Function:** a named chunk of instructions. Every program starts at `main`.
- **Braces `{ }`:** mark where a function starts and ends.
- **Semicolon `;`:** ends an instruction.
- **`\n`:** starts a new line in the output.
- **Exit code:** the number `main` reports back. 0 means all good.

Match each piece to its job:

```match
#include = Grabs a toolbox of ready-made code
main = Where every C program starts
{ } = Mark where a function starts and ends
; = Ends an instruction
\n = Starts a new line in the output
return 0 = Reports back "everything went fine"
```

**Next up:** reading error messages like a pro.
