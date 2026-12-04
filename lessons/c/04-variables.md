# Lesson 4: Variables 📦

So far your programs have only shown fixed text. But real programs need to **remember** stuff: your score in a game, your phone's battery level, how many likes a post has. That's what variables are for.

By the end of this lesson, you'll:

- create a variable and put a number in it
- display a variable with `printf`
- change a variable's value

---

## A variable is a labeled box

Picture a box with a label on it. You can put something in it, check what's inside, or swap it for something new.

A **variable** is exactly that: a named spot in the computer's memory that holds a value.

```c
int score = 100;
```

This creates a box labeled `score` and puts `100` in it.

---

## Breaking down that line

```c
int score = 100;
```

- **`int`** is the **type**: what kind of thing the box holds. `int` means a whole number (an **int**eger), no decimal point. Like 100, -5, or 0.
- **`score`** is the **name**. You get to pick it.
- **`=`** means "put this value in." It does *not* mean "equals" like in math class. Read it as "gets": *score gets 100.*
- **`100`** is the starting value.
- **`;`** ends the instruction, as always.

Creating a variable is called **declaring** it.

---

## Naming rules

You can name variables almost anything, with a few rules:

- Letters, numbers, and underscores (`_`) only. No spaces.
- Can't start with a number.
- Capitals matter: `score` and `Score` are two different variables.
- Can't be a word C already uses, like `int` or `return`.

Good names tell you what's inside: `high_score`, `lives`, `coins`.

Bad names make you guess: `x`, `thing`, `stuff2`.

---

## Displaying a variable

To show a variable, put a **placeholder** in your `printf` text, then add the variable after a comma:

```c
int score = 100;
printf("Score: %d\n", score);
```

Output:

```text
Score: 100
```

`%d` means "put a whole number here." When the program runs, `printf` swaps `%d` for whatever's in `score`.

---

## Several values at once

You can use more than one placeholder. They get filled in order, left to right:

```c
int lives = 3;
int coins = 42;
printf("Lives: %d, Coins: %d\n", lives, coins);
```

Output:

```text
Lives: 3, Coins: 42
```

The first `%d` gets `lives`, the second gets `coins`.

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
    int lives = 3;
    int coins = 42;
    printf("Lives: %d, Coins: %d\n", lives, coins);
    return 0;
}
```

---

## Changing a value

Once a variable exists, you can put something new in it. **Don't** write the type again, because the box already exists:

```c
int score = 100;
printf("Score: %d\n", score);

score = 250;     // just beat a level!
printf("Score: %d\n", score);
```

Output:

```text
Score: 100
Score: 250
```

The program runs top to bottom, so the first `printf` sees 100 and the second sees 250.

---

## Math with variables

A new value can be worked out from the old one:

```c
int coins = 40;
coins = coins - 12;    // bought something for 12 coins
printf("Coins: %d\n", coins);
```

This displays `Coins: 28`. The right side is worked out first (40 − 12 = 28), then the answer goes into `coins`.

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

Create a variable called `lives` and display it.

```blanks
[[int]] lives = 3;
printf("Lives: [[%d]]\n", [[lives]]);
```

---

## Find the bug 🐛

One of these variable names breaks C's naming rules.

```bug
int score = 100;
!int high score = 500;
int lives = 3;
int coins_left = 12;
? Variable names can't have spaces. Use an underscore instead: high_score.
```

---

## Exercise

The starter code creates a `score` variable. Finish the program so it displays exactly:

```expected
Score: 100
Level up!
Score: 250
```

**How:**

1. Display the score using `%d` (first line).
2. Display `Level up!`.
3. Change `score` to 250. (No `int` this time!)
4. Display the score again with the same `printf` as step 1.

---

## Lesson 4 complete! 🎉

New words:

- **Variable:** a named box in memory that holds a value.
- **Type:** what kind of value it holds. `int` is a whole number.
- **Declare:** create a variable, like `int score = 100;`.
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
