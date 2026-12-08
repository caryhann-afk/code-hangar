# Lesson 9: More Choices 🔀

Some decisions have more than two outcomes. A test score could be an A, a B, a C, or "keep practicing." This lesson covers chains of choices, and how to combine conditions.

By the end of this lesson, you'll:

- pick between three or more paths with `else if`
- combine conditions with **and**, **or**, and **not**

---

## else if: more than two paths

```c
if (score >= 90) {
    printf("A\n");
} else if (score >= 80) {
    printf("B\n");
} else if (score >= 70) {
    printf("C\n");
} else {
    printf("Keep practicing\n");
}
```

C checks each condition **from the top down**, runs the **first** block that's true, and then skips the rest.

The final `else` catches everything that didn't match above it.

---

## Why the order matters

With score = 84:

1. `score >= 90`? No. Move on.
2. `score >= 80`? Yes! Display "B" and **stop checking**.

That's why the B line doesn't need to say "and less than 90." If the score were 90 or higher, the first branch would already have grabbed it.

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
    int score = 72;
    if (score >= 90) {
        printf("A\n");
    } else if (score >= 80) {
        printf("B\n");
    } else if (score >= 70) {
        printf("C\n");
    } else {
        printf("Keep practicing\n");
    }
    return 0;
}
===
C
```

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
// You can ride the roller coaster if you're tall enough AND have a ticket
if (height >= 48 && has_ticket == 1) {
    printf("Enjoy the ride!\n");
}

// It's the weekend if it's Saturday OR Sunday
if (day == 6 || day == 7) {
    printf("Weekend!\n");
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
With height = 50 and has_ticket = 0, is (height >= 48 && has_ticket == 1) true?
- True, because they're tall enough
* False, because they don't have a ticket
- True, because at least one is fine
- It's an error
? Correct! && needs both sides to be true. Height passes, but there's no ticket, so the whole thing is false. No ride. 😢
```

---

## Quick check

```quiz
With day = 7, is (day == 6 || day == 7) true?
* True
- False
? Right! || only needs one side to be true. day isn't 6, but it is 7, so the whole condition is true.
```

---

## Try it: and & or ▶

Change `height` and `has_ticket` and see when you're allowed on the ride.

```try
#include <stdio.h>

int main(void) {
    int height = 50;
    int has_ticket = 1;
    if (height >= 48 && has_ticket == 1) {
        printf("Enjoy the ride!\n");
    } else {
        printf("Sorry, not today\n");
    }
    return 0;
}
```

---

## Fill in the blanks ✏️

It's the weekend if the day is 6 **or** 7. You're allowed in if you're 13 or older **and** have permission.

```blanks
if (day == 6 [[||]] day == 7) {
    printf("Weekend!\n");
}
if (age >= 13 [[&&]] permission == 1) {
    printf("Come on in\n");
}
```

---

## Find the bug 🐛

Someone who knows another language wrote this. One line isn't C.

```bug
if (score >= 90) {
    printf("A\n");
!} elif (score >= 80) {
    printf("B\n");
} else {
    printf("Keep practicing\n");
}
? C spells it else if (two words). elif is how Python says it.
```

---

## Exercise: grade calculator 📝

Write a program that reads a test score and displays the letter grade:

- 90 or more: `A`
- 80 to 89: `B`
- 70 to 79: `C`
- below 70: `Keep practicing`

The input box has `84`. With that input, the output must be exactly:

```expected
B
```

**How:**

1. The starter code already reads the score for you with `scanf("%d", &score);`. Leave those lines alone.
2. Below them, write an `if` / `else if` / `else if` / `else` chain like the one at the start of this lesson.

Then test every path by changing the input: try `95`, `84`, `72`, and `50`. Also try the edges, `90` and `80`, to make sure they land in the right place.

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
