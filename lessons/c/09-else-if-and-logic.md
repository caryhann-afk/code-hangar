# Lesson 9: More Choices 🔀

## 🎯 What you'll learn

A drone's radio signal could be excellent, good, weak, or so bad the drone should come home. By the end of this lesson, you'll write a signal checker that reads the signal strength and picks the right one of **four** messages. With a signal of 84, it shows:

```text
Good signal
```

The plan:

1. See why `if`/`else` alone isn't enough for four choices.
2. Meet `else if`, which chains choices together.
3. Step through a chain to see which branch wins.
4. Write a chain yourself.
5. Learn to combine questions with **and**/**or**, then do the signal checker.

---

## The problem: more than two paths

`if`/`else` from Lesson 8 picks between **two** paths: yes or no. But the signal checker has **four** possible answers.

You need a way to say: "If this... **otherwise, if** that... **otherwise, if** something else... otherwise, the last option."

---

## 🆕 Meet the words: `else if`, `&&`, `||`

- **`else if`** means "otherwise, if…". It's just `else` and `if` from Lesson 8 used together, so you can check a second question when the first one is no.
- **`&&`** means **and**: both questions must be yes.
- **`||`** means **or**: at least one must be yes.

These come straight from English decisions you already make:

- "**If** the signal is excellent, fly far. **Otherwise, if** it's good, stay closer." → `if` … `else if`
- "Take off only if the battery is charged **and** GPS is locked." → `&&`
- "Stay grounded if it's windy **or** raining." → `||`

The symbols look strange because C was invented in the 1970s, when keyboards and computers were tiny and short symbols saved space.

---

## else if: more than two paths

```c
if (signal >= 90) {
    printf("Excellent signal\n");
} else if (signal >= 80) {
    printf("Good signal\n");
} else if (signal >= 70) {
    printf("Weak signal\n");
} else {
    printf("Return home\n");
}
```

C checks each condition **from the top down**, runs the **first** block that's true, and then skips the rest.

The final `else` catches everything that didn't match above it.

---

## Why the order matters

With signal = 84:

1. `signal >= 90`? No. Move on.
2. `signal >= 80`? Yes! Display "Good signal" and **stop checking**.

That's why the Good signal line doesn't need to say "and less than 90." If the signal were 90 or higher, the first branch would already have grabbed it.

---

## Quick check

```quiz
With temp = 5, what does this display?  if (temp < 0) { printf("Freezing\n"); } else if (temp < 10) { printf("Cold\n"); } else if (temp < 20) { printf("Cool\n"); } else { printf("Warm\n"); }
- Freezing
* Cold
- Cool
- Cold, then Cool
? Right! 5 < 0 is false, then 5 < 10 is true, so it shows Cold and skips the rest. Even though 5 < 20 is also true, C never gets that far.
```

---

## Predict it 🔮

Which branch wins?

```predict
#include <stdio.h>

int main(void) {
    int signal = 72;
    if (signal >= 90) {
        printf("Excellent signal\n");
    } else if (signal >= 80) {
        printf("Good signal\n");
    } else if (signal >= 70) {
        printf("Weak signal\n");
    } else {
        printf("Return home\n");
    }
    return 0;
}
===
Weak signal
```

---

## 🎯 Goal: a chain of choices

Let's watch a chain decide. With `battery` at 35, we want:

```text
Half
```

The plan in plain English:

1. **If** the battery is 70 or more, say "Full."
2. **Otherwise, if** it's 30 or more, say "Half."
3. **Otherwise,** say "Low."

## Step through it 👣

Tap **Next**.

```walk
int battery = 35;
if (battery >= 70) {
    printf("Full\n");
} else if (battery >= 30) {
    printf("Half\n");
} else {
    printf("Low\n");
}
===
1 | The battery is at 35. | battery = 35 |
2 | First question: is 35 >= 70? **No.** Skip this block and move to the next question. | battery = 35 |
4 | Next question: is 35 >= 30? **Yes!** | battery = 35 |
5 | Run this block. | battery = 35 | Half
6 | A block already ran, so the rest of the chain (including `else`) is **skipped**. | battery = 35 | Half
```

C checks from the top down, runs the **first** block whose answer is yes, and skips the rest.

---

## 🎯 Your turn: a three-way chain ✍️

The input for this one is `15`.

```write input=15
Read the wind speed and show the right message. With `15`, it should show `Breezy`.

- more than 25: `Too windy`
- more than 10: `Breezy`
- otherwise: `Calm`

1. `if (wind > 25) {` then `printf("Too windy\n");`
2. `} else if (wind > 10) {` then `printf("Breezy\n");`
3. `} else {` then `printf("Calm\n");` then `}`
=== starter
#include <stdio.h>

int main(void) {
    int wind;
    scanf("%d", &wind);

    return 0;
}
=== expected
Breezy
=== solution
#include <stdio.h>

int main(void) {
    int wind;
    scanf("%d", &wind);
    if (wind > 25) {
        printf("Too windy\n");
    } else if (wind > 10) {
        printf("Breezy\n");
    } else {
        printf("Calm\n");
    }

    return 0;
}
```

The challenge is a four-way chain: one more `else if` in the middle.

---

## Combining conditions: and, or, not

Sometimes one question isn't enough. C has three **logical operators**:

| Operator | Meaning | True when… |
| --- | --- | --- |
| `&&` | and | **both** sides are true |
| `\|\|` | or | **at least one** side is true |
| `!` | not | flips true to false, and false to true |

The `||` is two "pipe" characters. On most keyboards it's Shift + the backslash key, right above Enter.

---

## Examples

```c
// Cleared to take off if the battery is high enough AND the GPS is locked
if (battery >= 30 && gps_lock == 1) {
    printf("Cleared for takeoff!\n");
}

// Stay on the ground if it's too windy OR raining
if (wind > 25 || raining == 1) {
    printf("Stay grounded!\n");
}

// "not" flips a condition
if (!(battery >= 20)) {
    // same as battery < 20
    printf("Low battery\n");
}
```

---

## Quick check

```quiz
With battery = 50 and gps_lock = 0, is (battery >= 30 && gps_lock == 1) true?
- True, because the battery is high enough
* False, because there's no GPS lock
- True, because at least one is fine
- It's an error
? Correct! && needs both sides to be true. The battery passes, but there's no GPS lock, so the whole thing is false. No takeoff. 😢
```

---

## Quick check

```quiz
With wind = 30 and raining = 0, is (wind > 25 || raining == 1) true?
* True
- False
? Right! || only needs one side to be true. It isn't raining, but the wind is over 25, so the whole condition is true. Stay grounded.
```

---

## Try it: and & or ▶

Change `battery` and `gps_lock` and see when the drone is cleared to fly.

```try
#include <stdio.h>

int main(void) {
    int battery = 50;
    int gps_lock = 1;
    if (battery >= 30 && gps_lock == 1) {
        printf("Cleared for takeoff!\n");
    } else {
        printf("Not today\n");
    }
    return 0;
}
```

---

## Fill in the blanks ✏️

Stay grounded if the wind is over 25 **or** it's raining. Ready to fly if the battery is 30 or more **and** the GPS is locked.

```blanks
if (wind > 25 [[||]] raining == 1) {
    printf("Stay grounded!\n");
}
if (battery >= 30 [[&&]] gps_lock == 1) {
    printf("Ready to fly\n");
}
```

---

## Find the bug 🐛

Someone who knows another language wrote this. One line isn't C.

```bug
if (signal >= 90) {
    printf("Excellent signal\n");
!} elif (signal >= 80) {
    printf("Good signal\n");
} else {
    printf("Return home\n");
}
? C spells it else if (two words). elif is how Python says it.
```

---

## Exercise: signal checker 📶

Write a program that reads the drone's radio signal strength (0 to 100) and displays how good it is:

- 90 or more: `Excellent signal`
- 80 to 89: `Good signal`
- 70 to 79: `Weak signal`
- below 70: `Return home`

The input box has `84`. With that input, the output must be exactly:

```expected
Good signal
```

**How:**

1. The starter code already reads the signal for you with `scanf("%d", &signal);`. Leave those lines alone.
2. Below them, write an `if` / `else if` / `else if` / `else` chain like the one at the start of this lesson.

Then test every path by changing the input: try `95`, `84`, `72`, and `50`. Also try the edges, `90` and `80`, to make sure they land in the right place.

Stuck? Press **💡 Hint** for the next line to type.

---

## Lesson 9 complete! 🎉

New words:

- **`else if`:** checks another condition when the ones above were false. The first true one wins.
- **`&&` (and):** true only when both sides are true.
- **`||` (or):** true when at least one side is true.
- **`!` (not):** flips true and false.

Match them up:

```match
else if = Checks another condition when the ones above were false
&& = True only when both sides are true
|| = True when at least one side is true
! = Flips true and false
```

**Next up, Module 4:** loops, which repeat code so you don't have to copy and paste.
