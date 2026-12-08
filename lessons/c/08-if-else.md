# Lesson 8: Making Decisions 🤔

So far, every program ran every line, top to bottom, every single time. But real programs make choices: *if* your phone's battery is low, *then* show a warning. That's what `if` does.

By the end of this lesson, you'll:

- compare two values
- run code only when something is true, using `if`
- pick between two paths with `if` / `else`

---

## You make decisions like this all day

**If** it's raining, grab an umbrella. **Otherwise**, don't.

That's a **condition** (is it raining?) and two possible actions. C writes it almost the same way:

```c
if (battery < 20) {
    printf("Low battery! Plug in.\n");
} else {
    printf("Battery OK\n");
}
```

---

## Comparisons

A condition is usually a comparison. It's always either **true** or **false**.

| Operator | Meaning | Example |
| --- | --- | --- |
| `<` | less than | `battery < 20` |
| `>` | greater than | `score > 100` |
| `<=` | less than or equal to | `age <= 12` |
| `>=` | greater than or equal to | `age >= 13` |
| `==` | equal to | `lives == 0` |
| `!=` | not equal to | `level != 1` |

**Typing tip ⌨️:** each two-symbol operator is just two normal keys typed together, with no space. `<=` is `<` then `=`. There's no ≤ key in code. Forgot where a symbol is? Open **⌨ Keyboard guide** from the Home screen.

---

## The == trap ⚠️

**Equal to** uses **two** equals signs: `==`.

A single `=` means "put this value in" (from Lesson 4). So:

```c
// asks: are lives equal to 0?
if (lives == 0)
if (lives = 0)    // WRONG: sets lives to 0!
```

This is one of the most common bugs in all of C. Luckily, the compiler usually warns you if you write `=` inside an `if`.

---

## Quick check

```quiz
Which condition asks "is score exactly 100?"
- if (score = 100)
* if (score == 100)
- if (score => 100)
- if (score is 100)
? Correct! Two equals signs asks a question. One would put 100 into score instead.
```

---

## if on its own

The simplest version runs some code only when the condition is true:

```c
if (battery < 20) {
    printf("Warning: low battery\n");
}
printf("Done checking\n");
```

- If battery is 12: both lines display.
- If battery is 80: only "Done checking" displays. The warning gets skipped.

The code inside the braces `{ }` belongs to the `if`. The last `printf` is outside the braces, so it always runs.

---

## if / else

Add `else` when there should be exactly one of two outcomes:

```c
if (battery < 20) {
    printf("Low battery! Plug in.\n");
} else {
    printf("Battery OK\n");
}
```

Exactly one block runs. Never both, never neither. Like a fork in the road: you go one way or the other.

---

## Quick check

```quiz
With score = 85, what does this display?  if (score > 100) { printf("Winner\n"); } else { printf("Try again\n"); }
- Winner
* Try again
- Winner, then Try again
- Nothing
? Right! 85 > 100 is false, so the if block is skipped and the else block runs.
```

---

## Try it: change the condition ▶

Change `age` to different numbers, or change `>=` to `>`, and see which message shows up.

```try
#include <stdio.h>

int main(void) {
    int age = 13;
    if (age >= 13) {
        printf("You're a teen!\n");
    } else {
        printf("Not a teen yet\n");
    }
    return 0;
}
```

---

## Predict it 🔮

Trace which branch runs.

```predict
#include <stdio.h>

int main(void) {
    int lives = 0;
    if (lives == 0) {
        printf("Game over\n");
    } else {
        printf("Keep going\n");
    }
    printf("Thanks for playing\n");
    return 0;
}
===
Game over
Thanks for playing
```

---

## Find the bug 🐛

This compiles, but it always says "Game over," even with 3 lives. Why?

```bug
int lives = 3;
!if (lives = 0) {
    printf("Game over\n");
}
? One = puts 0 into lives instead of comparing. Use == to ask "is lives equal to 0?"
```

---

## Put it in order 🧩

Build an if / else that checks the battery.

```order
if (battery < 20) {
    printf("Low battery!\n");
} else {
    printf("Battery OK\n");
}
```

---

## Exercise: battery check 🔋

Write a program that reads your phone's battery percentage and decides what to say:

- 20 or more: display `Battery OK`
- less than 20: display `Low battery! Plug in.`

The input box has `15`. With that input, the output must be exactly:

```expected
Low battery! Plug in.
```

**How:**

1. The starter code already reads the battery level for you with `scanf("%d", &battery);`. Leave those lines alone.
2. Below them, write an `if` that checks `battery < 20`, with an `else`.
3. Put the matching `printf` in each block.

Then change the input to `80` and run it again. You should see `Battery OK`.

---

## Lesson 8 complete! 🎉

New words:

- **Condition:** a question that's either true or false, like `battery < 20`.
- **Comparison operators:** `<` `>` `<=` `>=` `==` `!=`.
- **`if`:** runs a block only when its condition is true.
- **`else`:** runs when the condition is false.
- **`==` vs `=`:** two equals signs compare, one assigns.

Match them up:

```match
if = Runs code only when a condition is true
else = Runs when the condition is false
== = Asks "are these equal?"
!= = Asks "are these different?"
>= = Greater than or equal to
```

**Next up:** more than two choices, and combining conditions.
