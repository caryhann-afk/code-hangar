# Lesson 6: Reading Input ⌨️

So far your programs only talk. They print things, but they never listen. This lesson teaches your program to **listen**: to take something the user types and use it.

That's what turns a program into an app. A game asking your name, a calculator taking your numbers, a quiz checking your answer: they all read input.

## 🎯 What you'll learn

By the end of this lesson, you'll write a flight time calculator. It reads how many batteries you packed and how many minutes each one lasts, and works out the total:

```text
Total flight time: 32 minutes
```

The numbers aren't written in the code. They're **typed in**, so the same program works for any numbers.

The plan:

1. Meet `scanf`, the command that listens.
2. Take it apart, piece by piece, including that weird `&`.
3. Learn where the typed numbers come from in Code Hangar.
4. Step through a program reading two numbers.
5. Read one number, then two, then do the challenge.

Take this one slowly. It's a big idea.

---

## 🆕 Meet the word: `scanf`

- **What it means:** "**scan** **f**ormatted": read what the person types, in the format you ask for (like a whole number).
- **Kind of word:** a library tool, from the same toolbox as `printf` (`stdio.h`). That's why `#include <stdio.h>` is at the top: it borrows both.
- **Why it exists:** `printf` lets a program *talk*. `scanf` lets it *listen*, so the same program can work with different numbers each time it runs.
- **Read it out loud:** `scanf("%d", &battery);` → "Read a whole number from the input and put it into the battery box."

`printf` and `scanf` are partners: the **f** in both means "formatted," which is why they both use `%d`.

---

## Talking vs listening

You already know the program's mouth. Now meet its ears.

| | What it does | Direction |
| --- | --- | --- |
| `printf` | The program **talks**. Shows something on the screen. | program → you |
| `scanf` | The program **listens**. Takes in something you typed. | you → program |

They're a pair, and they both live in the `stdio.h` toolbox. That's why it's called *standard input/output*: `scanf` is the input, `printf` is the output.

---

## The whole thing in one line

Here's the simplest possible use of `scanf`:

```c
int age;
scanf("%d", &age);
```

In plain English: **"Wait for the user to type a whole number, then put it in the box called `age`."**

That's all `scanf` ever does: **listen**, then **store**.

The next few screens break that line into its three pieces.

---

## Piece 1: an empty box first

```c
int age;
```

Before you can store something, you need a box to put it in. This makes a box called `age`, but notice there's no `= something`. It starts **empty**, because we don't know the age yet. The user is about to tell us.

This is like holding out an empty cup before someone pours a drink.

---

## Piece 2: "%d" means WHAT to listen for

```c
scanf("%d", &age);
```

The `"%d"` tells `scanf` **what kind of thing** to listen for. `%d` means *"a whole number."*

**This is the #1 confusing part, so read it twice:** in `scanf`, the quotes are **not** a message on the screen. `scanf` never displays anything. The quotes are a description of what to read.

| You write | It listens for |
| --- | --- |
| `"%d"` | one whole number, like `13` |
| `"%d %d"` | two whole numbers, like `4 8` |
| `"%lf"` | one decimal number, like `5.9` |

(Yes, decimals use `%lf` in `scanf` but `%f` in `printf`. C is weird sometimes. 🤷)

---

## Piece 3: "&age" means WHERE to put it

```c
scanf("%d", &age);
```

After `scanf` hears the number, it needs to know **where to drop it**. That's the `&age` part.

The `&` means **"the address of."** So `&age` means *"the address of the box called age."*

Think of a delivery driver 📦. To deliver a package, they need your **address**, not a description of what's in your house. `scanf` is the delivery driver. `&age` is the address.

---

## Why printf doesn't need the &

```c
// look at what's in the box
printf("%d", age);
// put something INTO the box
scanf("%d", &age);
```

- `printf` only has to **look** at the value. It just needs the box.
- `scanf` has to **put a new value inside** the box. It needs to know where the box is.

**The rule:** `scanf` needs `&` in front of every variable. Forget it, and the number has nowhere to go. (You'll learn exactly how addresses work in the pointers lesson. For now, the rule is enough.)

---

## Typing it, one character at a time ⌨️

Every `scanf` line follows the same pattern. Only the box name changes:

```c
scanf("%d", &age);
```

Here's every character, in order:

| Type | What it is |
| --- | --- |
| `scanf` | the name |
| `(` | open parenthesis |
| `"` | double quote: starts the "what to read" part |
| `%d` | percent sign, then the letter d: "a whole number" |
| `"` | double quote: ends the "what to read" part |
| `,` | comma, then a space |
| `&` | ampersand: "the address of" |
| `age` | the name of your box |
| `)` | close parenthesis |
| `;` | semicolon: end of the instruction |

**On a phone:** the symbol bar above the keyboard has `(`, `"`, `&`, `%`, `)`, and `;`. Tap them instead of hunting through the 123 keyboard.

**Two things to double-check every time:**

- `%d` is **inside** the quotes: `"%d"`, not `%d`.
- Before the box name is `&` (ampersand), **not** `%` (percent).

---

## Type it yourself ✏️

Type the whole `scanf` line that reads a whole number into a box called `age`. Then do the same for a box called `battery`.

```blanks
int age;
[[scanf("%d", &age); ¦ scanf("%d",&age);]]

int battery;
[[scanf("%d", &battery); ¦ scanf("%d",&battery);]]
```

Got a red box? Compare yours with the table on the last screen, one character at a time.

---

## Quick check

```quiz
In scanf("%d", &age); what does "%d" do?
- Shows %d on the screen
- Shows the user a message
* Tells scanf to listen for a whole number
- Adds the numbers together
? Exactly. In scanf, the quotes describe what to read. %d means "a whole number." scanf never displays anything.
```

---

## Where does the typing come from?

On a normal computer, the program would pause, you'd type a number, and press Enter.

Code Hangar runs your program on a computer somewhere else, so you can't type while it runs. Instead, you type your answers **ahead of time** in the **Program input** box:

- **On a computer:** the box on the right, above Output.
- **On a phone:** right under your code on the challenge screen.

When the program reaches a `scanf`, it takes the **next value** from that box. Think of the box as a stack of answers waiting to be picked up, in order.

What you type in the input box does **not** show up in the output. Only `printf` puts things in the output.

---

## Try it: change the input ▶

This program reads your age and does something with it. Change the number in the **Program input** box, then press Run. Try a few different numbers.

```try input=13
#include <stdio.h>

int main(void) {
    int age;
    scanf("%d", &age);
    printf("You are %d years old.\n", age);
    printf("In 5 years you'll be %d!\n", age + 5);
    return 0;
}
```

Notice: the code didn't change, but the output did. That's the whole point of input.

---

## Reading two values

One `scanf` can read several values. They fill in **in order**, left to right:

```text
Program input:   4 8

scanf("%d %d", &batteries, &minutes);
        ↓  ↓
   1st number (4) → goes into batteries
   2nd number (8) → goes into minutes
```

In the input box, separate values with a **space** or put each on a **new line**. Both work.

---

## Try it: two numbers ▶

Change the two numbers in the input box. Then try changing `+` to `*` in the code.

```try input=4 8
#include <stdio.h>

int main(void) {
    int a;
    int b;
    scanf("%d %d", &a, &b);
    printf("%d + %d = %d\n", a, b, a + b);
    return 0;
}
```

---

## 🎯 Goal: read two numbers and add them

Here's the challenge's pattern, with adding instead of multiplying. The input box has `4 8`, and we want:

```text
4 + 8 = 12
```

The plan in plain English:

1. Make two empty boxes, `a` and `b`.
2. Read two whole numbers from the input, the first into `a` and the second into `b`.
3. Show them, and their sum.

## Step through it 👣

The input is `4 8`. Tap **Next**.

```walk
int a;
int b;
scanf("%d %d", &a, &b);
printf("%d + %d = %d\n", a, b, a + b);
===
1 | Make an empty box `a`. Nothing in it yet. | a = ? |
2 | Make an empty box `b`. | a = ?, b = ? |
3 | `scanf` listens for two whole numbers (`%d %d`). It takes the first value waiting in the input, **4**, and delivers it to the address of `a`. | a = 4, b = ? |
3 | Then it takes the next value, **8**, and delivers it to the address of `b`. | a = 4, b = 8 |
4 | Fill the three placeholders in order: `a`, `b`, and `a + b` (12). | a = 4, b = 8 | 4 + 8 = 12
```

Notice the input numbers **don't** show up on screen by themselves. Only `printf` puts things on the screen.

---

## 🎯 Your turn, step 1: read one number ✍️

The input for this one is `25`.

```write input=25
Read one number into `speed`, then show it, so the screen shows `Speed: 25`.

1. `int speed;`
2. `scanf("%d", &speed);` (don't forget the `&`)
3. `printf("Speed: %d\n", speed);`
=== starter
#include <stdio.h>

int main(void) {

    return 0;
}
=== expected
Speed: 25
=== solution
#include <stdio.h>

int main(void) {
    int speed;
    scanf("%d", &speed);
    printf("Speed: %d\n", speed);

    return 0;
}
```

---

## 🎯 Your turn, step 2: read two numbers ✍️

The input for this one is `3 5`.

```write input=3 5
Read two numbers and show their sum, so the screen shows `Total: 8`.

1. `int a;` and `int b;`
2. `scanf("%d %d", &a, &b);`
3. `printf("Total: %d\n", a + b);`
=== starter
#include <stdio.h>

int main(void) {

    return 0;
}
=== expected
Total: 8
=== solution
#include <stdio.h>

int main(void) {
    int a;
    int b;
    scanf("%d %d", &a, &b);
    printf("Total: %d\n", a + b);

    return 0;
}
```

The challenge is this with different names and `*` (multiply) instead of `+`.

---

## Predict it 🔮

Here's the input, and here's the program. Which number goes where?

```predict input=7 12
#include <stdio.h>

int main(void) {
    int first;
    int second;
    scanf("%d %d", &first, &second);
    printf("%d\n", second);
    printf("%d\n", second - first);
    return 0;
}
===
12
5
```

---

## Quick check

```quiz
The input box has: 7 12. The program runs scanf("%d %d", &a, &b);  What's in b?
- 7
* 12
- 19
- Nothing, it's an error
? Right! Values get read in order: the first number goes into a, the second into b.
```

---

## Asking a question first

In a real app, you'd usually show a question before listening, using `printf`:

```c
int age;
printf("How old are you? ");
scanf("%d", &age);
```

`printf` asks, `scanf` listens. Two different jobs, two different functions.

**In Code Hangar's exercises, skip the question.** The answers are already in the input box, and the checker compares your output exactly, so an extra "How old are you?" would make it not match.

---

## Find the bug 🐛

This is the most common `scanf` mistake: trying to make it display a question.

```bug
int age;
!scanf("How old are you? %d", &age);
printf("You are %d\n", age);
? scanf can't display anything. Its quotes only describe what to read, so it gets confused looking for the words "How old are you?" in the input. Put the question in a printf, and keep scanf's quotes to just "%d".
```

---

## Find the bug 🐛

This compiles, but the number never gets stored. Which line is wrong?

```bug
int altitude;
!scanf("%d", altitude);
printf("Altitude: %d\n", altitude);
? scanf needs the address of the box: &altitude. Without the &, the delivery driver has no address, and the number has nowhere to go.
```

---

## Fill in the blanks ✏️

Read a number into `age`, then display it.

```blanks
int age;
[[scanf]]("[[%d]]", [[&age]]);
printf("You are %d\n", [[age]]);
```

**Hint:** `&` goes in `scanf` (storing), but not in `printf` (just looking).

---

## Put it in order 🧩

Arrange the lines so the program makes a box, reads a number into it, and then displays it.

```order
#include <stdio.h>
int main(void) {
    int number;
    scanf("%d", &number);
    printf("You typed %d\n", number);
    return 0;
}
```

---

## Exercise: flight time calculator ⏱️

Write a program that reads how many batteries you packed and how many minutes of flight each one gives, then displays the total flight time.

The input box already has `4 8`. With that input, the output must be exactly:

```expected
Total flight time: 32 minutes
```

**How:**

1. Make two empty `int` boxes: `batteries` and `minutes`.
2. Read both with **one** `scanf`: `"%d %d"`, then `&batteries, &minutes`.
3. Print the total with `printf`, using `batteries * minutes` to fill the `%d`. (`*` means multiply.)

**Don't print a question first.** The answers are already in the input box.

When it passes, change the input to `3 10` and run it again. You should get 30.

Stuck? Press **💡 Hint** for the next line to type.

---

## Lesson 6 complete! 🎉

The big idea:

- **`printf` talks. `scanf` listens.**
- **`scanf("%d", &age);`** = listen for a whole number, store it in `age`.
- **The quotes** in `scanf` say *what* to read. They never display anything.
- **The `&`** is the address, so `scanf` knows *where* to put it.
- **The input box** holds your answers ahead of time. Each `scanf` takes the next one.

Match them up:

```match
scanf = Listens for typed input and stores it
printf = Displays output on the screen
%d = Read (or show) a whole number
&age = The address of the box called age
%lf = Read a decimal number with scanf
```

**Next up, Module 3:** math, and making decisions with `if`.
