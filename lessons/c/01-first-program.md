# Lesson 1: What Is a Program?

Welcome to Code Hangar. This first lesson starts from zero. No experience needed.

By the end of it, you will:

- know what a program is
- know what happens when you press **Run**
- run a real program and change what it says

Each screen covers one idea. Press **Next** when you're ready to move on.

---

## A program is a checklist

You already know how to follow a checklist. A preflight checklist is a list of steps, done **in order**, **exactly as written**.

A **program** is the same thing: a list of steps for a computer to follow.

The big difference is that a computer follows its list *perfectly literally*. A pilot reading "Fuel — CHECK" knows what that means. A computer would only do exactly what the words say, nothing more, and it never guesses what you meant.

So writing a program means writing a checklist so clear that it can't be misunderstood.

---

## The language problem

Here's the catch. Deep down, a computer's processor only understands numbers: long strings of 1s and 0s, like this:

```text
10111000 00000001 00000000 00000000 00000000
```

Nobody wants to write instructions that way. It would be like filing a flight plan in Morse code.

So instead, we write our instructions in a **programming language**. It's a set of words and symbols that people can read and write, with very strict rules. **C** is one of those languages. It's been around since the 1970s and still runs inside airplanes, cars, phones, and operating systems.

The instructions you write in C are called **code**.

---

## The translator

So we have a problem: you write in C, and the computer only reads numbers.

The fix is a translator. Before the computer can follow your code, a special program reads it and converts it into the numbers the processor understands. That translator is called the **compiler**.

Think of it like a controller and a pilot from different countries working through an interpreter. You speak C, the processor speaks numbers, and the compiler sits in the middle.

The compiler is strict. If your code breaks C's rules, even by one missing symbol, it refuses to translate and tells you what it didn't understand. That's called an **error**, and it's completely normal. Every programmer sees errors constantly.

---

## Quick check

```quiz
What does the compiler do?
- It runs the internet so your code can be saved
* It translates your C code into numbers the computer can follow
- It checks your spelling in English
- It draws the buttons on the screen
? Right. The compiler is the translator between the code you write and the numbers the processor understands. If your code breaks C's rules, the compiler stops and shows an error instead.
```

---

## What happens when you press Run

Every time you press the orange **Run** button, three things happen in order:

1. **Your code is sent off** to a computer on the internet that has a C compiler.
2. **The compiler translates it.** If there's a mistake, you get an error message in red, and nothing runs.
3. **The translated program runs**, and anything it displays shows up in the **Output** panel.

Anything a program displays is called its **output**.

---

## Quick check

```quiz
You press Run and see a red error message. What does that mean?
- Your computer is broken
- The website is down
* The compiler found something in your code that breaks C's rules, so it didn't run it
- The program ran perfectly
? Exactly. Red means the compiler stopped before running anything. The message tells you which line confused it. You fix it and press Run again. This is a normal, everyday part of programming.
```

---

## Meet your first program

Here is a complete C program. It's already in the code editor for you.

```c
#include <stdio.h>

int main(void) {
    printf("Hello, World!\n");
    return 0;
}
```

**Don't try to understand every symbol yet.** Most of it is required setup that every C program has, a bit like the standard header on every flight plan. Lesson 2 walks through each line.

For now, focus on just one line:

```c
    printf("Hello, World!\n");
```

`printf` means **"display this."** Whatever you put between the two `"` quote marks is what shows up in the Output panel. (Ignore the `\n` at the end for now. It's covered in Lesson 2.)

---

## Run it

Time to run your first program.

**On a computer:** press the orange **▶ Run** button at the top right of the screen.

**On a phone:** tap the orange **▶ Run** button at the top of the screen.

Look at the **Output** panel. You should see:

```text
Hello, World!
```

Below it, you'll also see a line saying the program **exited with code 0**. That just means "finished with no problems."

You also see a note saying the exercise isn't passed yet. That's expected, because the exercise is on the next screen.

---

## Make it yours

Now change what the program says.

1. Go to the code editor. (On a phone, tap the **Code** tab at the bottom.)
2. Find the words `Hello, World!` inside the quote marks.
3. Change `World` to `Cary`. Leave everything else exactly as it is: the quote marks, the `\n`, the `)` and the `;`.
4. Press **Run**.

Your output must be exactly:

```expected
Hello, Cary!
```

When it matches, you'll see a green **Exercise complete** message.

**If you get a red error:** you probably deleted a quote mark, the `)`, or the `;` by accident. Press **Reset** at the top to restore the original program and try again.

---

## You did it

You just wrote, compiled, and ran a C program. Here are the words you learned:

- **Program:** a list of steps for a computer to follow, exactly as written.
- **Code:** the instructions you write, in a programming language like C.
- **Compiler:** the translator that turns your code into numbers the computer understands.
- **Error:** the compiler's message saying something broke the rules. Normal, and fixable.
- **Output:** whatever the program displays.

**Next up, Lesson 2:** what each line of that program actually does, and what that mysterious `\n` is for. Pick it from the lesson menu at the top.
