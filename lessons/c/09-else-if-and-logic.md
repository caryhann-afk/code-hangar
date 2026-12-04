# Lesson 9: More Choices

Some decisions have more than two outcomes. Wind can be calm, breezy, or too strong to fly. This lesson covers chains of choices, and how to combine several conditions into one.

By the end of this lesson, you will:

- choose between three or more paths with `else if`
- combine conditions with **and**, **or**, and **not**

---

## else if: more than two paths

```c
if (wind < 10) {
    printf("Calm\n");
} else if (wind <= 20) {
    printf("Breezy\n");
} else {
    printf("Too windy to fly\n");
}
```

C checks each condition **from the top down** and runs the **first** block whose condition is true. Then it skips the rest.

The final `else` catches everything that didn't match above it.

---

## Why the order matters

With wind = 15:

1. `wind < 10`? No. Move on.
2. `wind <= 20`? Yes. Display "Breezy" and **stop checking**.

That's why the second condition doesn't need to say "10 or more." If the wind were under 10, the first branch would already have caught it.

Like a decision tree in an emergency checklist: you take the first branch that applies.

---

## Quick check

```quiz
With temp = 5, what does this display?  if (temp < 0) { printf("Ice\n"); } else if (temp < 10) { printf("Cold\n"); } else if (temp < 20) { printf("Cool\n"); } else { printf("Warm\n"); }
- Ice
* Cold
- Cool
- Cold, then Cool
? Right. 5 < 0 is false, then 5 < 10 is true, so it displays Cold and skips the rest. Even though 5 < 20 is also true, C never gets that far.
```

---

## Combining conditions: and, or, not

Sometimes one question isn't enough. C has three **logical operators**:

| Operator | Meaning | True when… |
| --- | --- | --- |
| `&&` | and | **both** sides are true |
| `\|\|` | or | **at least one** side is true |
| `!` | not | flips true to false, and false to true |

The `||` is two "pipe" characters. On most keyboards it's Shift + the backslash key, above Enter.

---

## Examples

```c
// VFR needs BOTH good visibility AND a high enough ceiling
if (visibility >= 3 && ceiling >= 1000) {
    printf("VFR\n");
}

// Cancel if EITHER the wind is too strong OR there's a storm
if (wind > 25 || storm == 1) {
    printf("Cancel flight\n");
}

// "not" flips a condition
if (!(fuel >= 20)) {
    printf("Low fuel\n");    // same as fuel < 20
}
```

---

## Quick check

```quiz
With visibility = 5 and ceiling = 800, is (visibility >= 3 && ceiling >= 1000) true?
- True, because visibility is fine
* False, because the ceiling is too low
- True, because at least one is fine
- It causes an error
? Correct. && needs both sides to be true. Visibility passes but the ceiling (800) is below 1000, so the whole condition is false.
```

---

## Quick check

```quiz
With wind = 10 and storm = 1, is (wind > 25 || storm == 1) true?
* True
- False
? Right. || only needs one side to be true. The wind is fine, but storm == 1 is true, so the whole condition is true.
```

---

## Exercise: wind check

Write a program that reads the wind speed (whole knots) and displays one of three messages:

- under 10: `Calm`
- 10 to 20: `Breezy`
- over 20: `Too windy to fly`

The input box contains `18`. With that input, the output must be exactly:

```expected
Breezy
```

**How:**

1. Read an `int` called `wind` with `scanf`.
2. Write an `if` / `else if` / `else` chain like the one at the start of this lesson.

Then test all three paths by changing the input: try `5`, `18`, and `30`. Also try `10` and `20`, the edges, to make sure they say Breezy.

---

## Lesson 9 complete

Here are the new words:

- **`else if`:** checks another condition when the ones above were false. The first true one wins.
- **`&&` (and):** true only when both sides are true.
- **`||` (or):** true when at least one side is true.
- **`!` (not):** flips true and false.

**Next up, Module 4:** loops, which repeat code without copying it.
