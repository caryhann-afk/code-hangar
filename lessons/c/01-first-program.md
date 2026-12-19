# Lesson 1: What Is a Program? 👋

Welcome to Code Hangar! This lesson starts from absolute zero. If you've never written a single line of code, you're in the right place.

## 🎯 What you'll learn

By the end of this lesson, you'll run a real program and change it so it says what **you** want:

```text
Hello, Coder!
```

The plan:

1. Learn what a program actually is.
2. Learn what happens when you press **Run**.
3. Meet your first program, and the one line that makes it show text.
4. Change the text yourself.
5. Make it say "Hello, Coder!"

Each screen is one small idea. Hit **Next** when you're ready.

---

## A program is a set of instructions

You already follow instructions all the time: a recipe, the steps to set up a new phone, the rules of a game.

A **program** is the same idea: a list of instructions, written for a computer.

Here's the catch: a computer is the most literal thing you'll ever meet. It does **exactly** what you say, in order, and nothing else. It never guesses what you meant.

---

## The world's most literal robot 🤖

Imagine telling a robot to make a sandwich: "Put peanut butter on the bread."

A person gets it. The robot might put the whole jar on top of the loaf, because you never said *open* the jar, *use a knife*, or *spread it*.

That's what programming feels like. You learn to give instructions so clear they can't be misunderstood. It sounds hard, but it's actually a fun puzzle once you get going.

---

## Computers only speak numbers

Deep down, a computer only understands numbers: long strings of 1s and 0s, like this:

```text
10111000 00000001 00000000 00000000 00000000
```

Nobody wants to write that. So we write in a **programming language** instead. It uses words and symbols people can read, with strict rules.

**C** is one of those languages. It's been around since the 1970s and still runs inside drones, game consoles, phones, cars, and the operating system on your computer.

The instructions you write are called **code**.

---

## The translator

So you write in C, and the computer only reads numbers. How do they understand each other?

A translator! Before your program runs, a special tool reads your C code and turns it into the numbers the computer understands. That translator is called the **compiler**.

It's like Google Translate, but for code.

The compiler is picky. If your code breaks C's rules, even by one missing symbol, it refuses to translate and tells you what confused it. That's called an **error**. Errors are totally normal. Every programmer, even the pros, gets them constantly.

---

## Quick check

```quiz
What does the compiler do?
- It saves your code to the internet
* It translates your C code into numbers the computer understands
- It checks your spelling in English
- It makes your code run faster
? Exactly. The compiler is the translator between your code and the computer. If it finds a mistake, it stops and shows an error instead.
```

---

## What happens when you press Run

Every time you press the orange **Run** button, three things happen:

1. **Your code gets sent** to a computer on the internet that has a C compiler.
2. **The compiler translates it.** If there's a mistake, you get a red error message, and nothing runs.
3. **Your program runs**, and anything it displays shows up in the **Output** panel.

Anything a program displays is called its **output**.

---

## Quick check

```quiz
You press Run and see a red error message. What does that mean?
- Your computer is broken
- The website crashed
* The compiler found something in your code that breaks C's rules
- Your program worked perfectly
? Right. Red means the compiler stopped before running anything. The message tells you where it got confused. Fix it, press Run again. That's just how coding goes.
```

---

## 🎯 Goal: meet your first program

Here's a complete C program. It's already in the code editor for you.

```c
#include <stdio.h>

int main(void) {
    printf("Hello, World!\n");
    return 0;
}
```

**Don't try to understand every symbol yet.** Most of it is setup that every C program needs. Lesson 2 explains each line.

For now, look at just this one line:

```c
    printf("Hello, World!\n");
```

`printf` means **"display this."** Whatever is between the two `"` quote marks shows up in the Output panel. (Ignore the `\n` for now. You'll learn it next lesson.)

---

## Predict it 🔮

Here's a challenge before you run anything: look at a program and guess what it'll display. Predicting is the best way to check you really understand it.

```predict
#include <stdio.h>

int main(void) {
    printf("Props spinning!\n");
    return 0;
}
===
Props spinning!
```

---

## Spot the mistake

Every program needs its symbols in exactly the right place. One line below is broken. Can you find it?

```bug
#include <stdio.h>
int main(void) {
!    printf("Hello, World!\n);
    return 0;
}
? The text is missing its closing quote mark. It should be "Hello, World!\n" with a quote at both ends.
```

---

## Build the program 🧩

The lines of the Hello program got scrambled. Put them back in order, top to bottom.

```order
#include <stdio.h>
int main(void) {
    printf("Hello, World!\n");
    return 0;
}
```

**Hint:** the toolbox comes first, then `main` opens, then the instructions, then it closes.

---

## 🎯 Your turn: change the message ✍️

Before the challenge, practice on this little box. It has its own **Run & check** button.

```write
Change the text inside the quote marks so the program shows `Ready for takeoff!`

Change only the words between the `"` marks. Keep the `\n`, the `"`, the `)`, and the `;` exactly where they are.
=== starter
#include <stdio.h>

int main(void) {
    printf("Props spinning!\n");
    return 0;
}
=== expected
Ready for takeoff!
=== solution
#include <stdio.h>

int main(void) {
    printf("Ready for takeoff!\n");
    return 0;
}
```

Stuck? **💡 Hint** shows what to change. **Reset** puts the box back the way it started.

---

## Exercise: make it yours 👋

Now the real program. The Hello program is already in the code box (below on a phone, on the right on a computer).

1. Press the orange **▶ Run** button. The **Output** box shows `Hello, World!` and a line saying the program **exited with code 0**, which just means "finished with no problems." It also says the challenge isn't passed yet. That's expected.
2. In the code, find the word `World` inside the quote marks.
3. Change `World` to `Coder`. Leave everything else exactly as it is: the quote marks, the `\n`, the `)` and the `;`.
4. Press **Run** again.

Your output needs to be exactly:

```expected
Hello, Coder!
```

When it matches, you'll get a celebration. 🎉

**Got a red error?** You probably deleted a quote mark, the `)`, or the `;` by accident. Press **Reset** to get the original program back and try again.

---

## You did it! 🎉

You just wrote, compiled, and ran a real C program. Here are the words you learned:

- **Program:** a list of instructions for a computer, followed exactly.
- **Code:** the instructions you write, in a language like C.
- **Compiler:** the translator that turns your code into numbers the computer understands.
- **Error:** the compiler saying "I don't get this." Normal, and fixable.
- **Output:** whatever the program displays.

Lock those words in:

```match
Program = A list of instructions a computer follows exactly
Code = The instructions you write in a language like C
Compiler = Translates your code into numbers the computer understands
Error = The compiler saying "I don't get this"
Output = Whatever the program displays
```

**Next up:** the **Keyboard Guide**, which shows where to find every coding symbol (like `{ } ; &`) on a computer and on a phone. Then Lesson 2: what every line of that program does.
