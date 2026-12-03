# Lesson 1: Your First C Program

**Goal:** understand every line of a basic C program, run it, and change what it prints.

## What C is

A computer's processor only understands **machine code**: long strings of numbers. Nobody writes that by hand. You write **source code** in a language like C, and a program called a **compiler** translates it into machine code the processor can run.

Think of it like a checklist. You write it in plain words, and the compiler converts it into something the airplane (the processor) can actually execute, step by step.

Every time you press **Run** here, two things happen:

1. **Compile:** the compiler (GCC) checks your code and translates it. If there's a mistake, it stops and shows an error instead.
2. **Run:** the finished program runs, and whatever it prints appears in the **Output** panel.

## The program

The editor already holds this program. Press **Run** now and look at the Output panel.

```c
#include <stdio.h>

int main(void) {
    printf("Hello, World!\n");
    return 0;
}
```

## Line by line

**`#include <stdio.h>`**
Brings in the "standard input/output" library, a toolbox of ready-made functions for reading and printing text. You need it to use `printf`. Lines starting with `#` are instructions to the compiler, not commands that run.

**`int main(void) {`**
Every C program starts running at a function named `main`. Think of it as the program's starting point.
- `int` means `main` hands back a whole number when it finishes.
- `(void)` means `main` takes no inputs.
- `{` opens the block of instructions that belong to `main`.

**`printf("Hello, World!\n");`**
`printf` prints text. The text goes inside double quotes.
- `\n` is a **newline**. It moves to the next line, like pressing Enter. Without it, the next thing printed would land on the same line.
- The `;` (semicolon) ends the instruction. Almost every instruction in C ends with one. Forgetting it is the most common beginner error.

**`return 0;`**
Ends `main` and reports back `0`, which means "finished with no problems." That's the **exit code** you see at the bottom of the Output panel.

**`}`**
Closes the block that `{` opened. Braces always come in pairs.

## Try breaking it

Seeing errors on purpose makes them less scary later. Try each of these, press **Run**, read the red message, then fix it:

1. Delete the `;` after the `printf(...)` line. The compiler reports something like *expected ';' before 'return'*.
2. Change `printf` to `print`. The compiler reports that `print` is not something it knows.
3. Delete the `\n`. The program still works, but the exit-code line now runs straight after your text.

## Exercise

Change the program so it prints **exactly** these two lines:

```expected
Hello, World!
I am learning C.
```

**Hint:** you can call `printf` more than once. Each line needs its own `\n` at the end.

When your output matches, the exercise is marked complete.
