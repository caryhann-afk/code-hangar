# Lesson 4: Variables 📦

## 🎯 What you'll learn

So far your programs have only shown fixed text. By the end of this lesson, you'll write a program that **remembers** a drone's altitude, shows it, changes it, and shows it again:

```text
Altitude: 100
Climbing!
Altitude: 250
```

To do it, you'll learn **variables**: named boxes that hold a value.

The plan:

1. Meet `int` and make your first variable.
2. Show a variable with `printf`.
3. Change what's in it.
4. Step through a variable changing.
5. Practice, then the challenge.

---

## The problem: programs that forget

Every program so far showed text that you typed right into the `printf`. But real programs need to **remember** things that change: a drone's altitude, its battery level, how many GPS satellites it can see.

You need a place to keep a number, look at it later, and swap it for a new one.

---

## 🆕 Meet the word: `int`

- **What it means:** short for **integer**, the math word for a whole number (no decimal point): 0, 7, 120, -3.
- **Kind of word:** a C keyword. It's built in; you don't make it or `#include` it.
- **Why it exists:** C wants to know what kind of thing goes in each box before it makes the box, so it can save the right amount of memory. `int` says "this box holds a whole number."
- **Read it out loud:** `int altitude = 100;` → "Make a box for a whole number, call it altitude, and put 100 in it."

You've actually seen `int` already, in `int main(void)`. There it means "main hands back a whole number when it finishes" (that's the `return 0`).

---

## A variable is a labeled box

Picture a box with a label on it. You can put something in it, check what's inside, or swap it for something new.

A **variable** is exactly that: a named spot in the computer's memory that holds a value.

```c
int altitude = 100;
```

This creates a box labeled `altitude` and puts `100` in it.

---

## Breaking down that line

```c
int altitude = 100;
```

- **`int`** is the **type**: what kind of thing the box holds. `int` means a whole number (an **int**eger), no decimal point. Like 100, -5, or 0.
- **`altitude`** is the **name**. You get to pick it.
- **`=`** means "put this value in." It does *not* mean "equals" like in math class. Read it as "gets": *altitude gets 100.*
- **`100`** is the starting value.
- **`;`** ends the instruction, as always.

Creating a variable is called **declaring** it.

---

## Naming rules

You can name variables almost anything, with a few rules:

- Letters, numbers, and underscores (`_`) only. No spaces.
- Can't start with a number.
- Capitals matter: `altitude` and `Altitude` are two different variables.
- Can't be a word C already uses, like `int` or `return`.

Good names tell you what's inside: `max_altitude`, `motors`, `satellites`.

Bad names make you guess: `x`, `thing`, `stuff2`.

---

## Displaying a variable

To show a variable, put a **placeholder** in your `printf` text, then add the variable after a comma:

```c
int altitude = 100;
printf("Altitude: %d\n", altitude);
```

Output:

```text
Altitude: 100
```

`%d` means "put a whole number here." When the program runs, `printf` swaps `%d` for whatever's in `altitude`.

---

## Several values at once

You can use more than one placeholder. They get filled in order, left to right:

```c
int motors = 4;
int satellites = 12;
printf("Motors: %d, Satellites: %d\n", motors, satellites);
```

Output:

```text
Motors: 4, Satellites: 12
```

The first `%d` gets `motors`, the second gets `satellites`.

---

## Quick check

```quiz
What does this display?  int likes = 7;  printf("Likes: %d\n", likes);
- Likes: %d
- Likes: likes
* Likes: 7
- 7
? You got it! %d is a placeholder, and printf swaps it for the value in likes, which is 7.
```

---

## Try it: your own variables ▶

Change the numbers, rename the variables, add a third one. Press Run to see what happens. You can't break anything.

```try
#include <stdio.h>

int main(void) {
    int motors = 4;
    int satellites = 12;
    printf("Motors: %d, Satellites: %d\n", motors, satellites);
    return 0;
}
```

---

## Changing a value

Once a variable exists, you can put something new in it. **Don't** write the type again, because the box already exists:

```c
int altitude = 100;
printf("Altitude: %d\n", altitude);

altitude = 250;     // climbed higher!
printf("Altitude: %d\n", altitude);
```

Output:

```text
Altitude: 100
Altitude: 250
```

The program runs top to bottom, so the first `printf` sees 100 and the second sees 250.

---

## Math with variables

A new value can be worked out from the old one:

```c
int battery = 40;
// that flight used 12 percent
battery = battery - 12;
printf("Battery: %d\n", battery);
```

This displays `Battery: 28`. The right side is worked out first (40 − 12 = 28), then the answer goes into `battery`.

---

## Quick check

```quiz
What's in count after this?  int count = 10;  count = count + 5;
- 10
- 5
* 15
- count + 5
? Correct! The right side uses the old value first (10 + 5), and the answer, 15, goes back into count.
```

---

## 🎯 Goal: show, change, show again

The challenge in a smaller version. We want:

```text
Battery: 90
Battery: 75
```

The plan in plain English:

1. Make a box called `battery` holding 90.
2. Show it.
3. Put 75 in the box (no `int` this time; the box already exists).
4. Show it again, with the **exact same** `printf`.

## Step through it 👣

Watch the box. Tap **Next**.

```walk
int battery = 90;
printf("Battery: %d\n", battery);
battery = 75;
printf("Battery: %d\n", battery);
===
1 | Make a box named `battery` and put 90 in it. | battery = 90 |
2 | `%d` is swapped for what's in the box right now: 90. | battery = 90 | Battery: 90
3 | Put 75 in the box. The 90 is gone, replaced. | battery = 75 | Battery: 90
4 | The same `printf` again, but the box now holds 75, so it shows 75. | battery = 75 | Battery: 90\nBattery: 75
```

The two `printf` lines are identical, but they show different numbers, because the box changed in between.

---

## 🎯 Your turn, step 1: show a variable ✍️

```write
The starter makes a box `motors` holding 4. Show it, so the screen shows `Motors: 4`.

Use `printf("Motors: %d\n", motors);`
=== starter
#include <stdio.h>

int main(void) {
    int motors = 4;

    return 0;
}
=== expected
Motors: 4
=== solution
#include <stdio.h>

int main(void) {
    int motors = 4;
    printf("Motors: %d\n", motors);

    return 0;
}
```

---

## 🎯 Your turn, step 2: change it ✍️

```write
The program shows `Speed: 10`. Underneath, change `speed` to 15, then show it again with the same `printf`. The screen should show `Speed: 10`, then `Speed: 15`.

1. `speed = 15;` (no `int`!)
2. `printf("Speed: %d\n", speed);`
=== starter
#include <stdio.h>

int main(void) {
    int speed = 10;
    printf("Speed: %d\n", speed);

    return 0;
}
=== expected
Speed: 10
Speed: 15
=== solution
#include <stdio.h>

int main(void) {
    int speed = 10;
    printf("Speed: %d\n", speed);
    speed = 15;
    printf("Speed: %d\n", speed);

    return 0;
}
```

The challenge is this with one more line (`Climbing!`) in the middle.

---

## Predict it 🔮

Follow the box as its value changes.

```predict
#include <stdio.h>

int main(void) {
    int x = 5;
    x = x + 3;
    x = x * 2;
    printf("%d\n", x);
    return 0;
}
===
16
```

---

## Fill in the blanks ✏️

Create a variable called `motors` and display it.

```blanks
[[int]] motors = 3;
printf("Motors: [[%d]]\n", [[motors]]);
```

---

## Find the bug 🐛

One of these variable names breaks C's naming rules.

```bug
int altitude = 100;
!int max altitude = 500;
int motors = 4;
int satellites_left = 12;
? Variable names can't have spaces. Use an underscore instead: max_altitude.
```

---

## Exercise: climbing 📈

The starter code creates an `altitude` variable. Finish the program so it displays exactly:

```expected
Altitude: 100
Climbing!
Altitude: 250
```

**How:**

1. Display the altitude using `%d` (first line).
2. Display `Climbing!`.
3. Change `altitude` to 250. (No `int` this time!)
4. Display the altitude again with the same `printf` as step 1.

Stuck? Press **💡 Hint** for the next line to type.

---

## Lesson 4 complete! 🎉

New words:

- **Variable:** a named box in memory that holds a value.
- **Type:** what kind of value it holds. `int` is a whole number.
- **Declare:** create a variable, like `int altitude = 100;`.
- **`=`:** "gets." Puts the value on the right into the variable on the left.
- **`%d`:** a `printf` placeholder for a whole number.

Match them up:

```match
variable = A named box that holds a value
int = The type for whole numbers
= = Puts the value on the right into the variable
%d = printf placeholder for a whole number
declare = Create a variable for the first time
```

**Next up:** numbers with decimal points, and single letters.
