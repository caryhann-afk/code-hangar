# Python Lesson 4: Decisions 🤔

Python's `if` works just like C's, but it looks cleaner: no parentheses needed, no braces, and plain English words for "and," "or," and "not."

By the end of this lesson, you'll:

- write `if`, `elif`, and `else`
- use a colon and indentation to mark a block
- combine conditions with `and`, `or`, and `not`

---

## if and else

C:

```c
if (battery < 20) {
    printf("Low battery! Land now.\n");
} else {
    printf("Battery OK\n");
}
```

Python:

```python
if battery < 20:
    print("Low battery! Land now.")
else:
    print("Battery OK")
```

The rules:

1. The line ends with a **colon** `:`.
2. Everything inside the block is **indented 4 spaces**.
3. The block ends when the indentation goes back out.

The comparisons are the same as C: `<`, `>`, `<=`, `>=`, `==`, `!=`.

---

## Quick check

```quiz
What's missing?   if altitude > 121
- A semicolon at the end
- Braces around altitude
* A colon at the end
- Parentheses around 121
? Right! Every if, elif, else, for, while, and def line in Python ends with a colon.
```

---

## elif: Python's else if

C writes `else if`. Python squeezes it into one word: **`elif`**.

```python
signal = 84
if signal >= 90:
    print("Excellent signal")
elif signal >= 80:
    print("Good signal")
elif signal >= 70:
    print("Weak signal")
else:
    print("Return home")
```

Just like C, Python checks from the top and stops at the first one that's true.

---

## Predict it 🔮

```predict
altitude = 130
if altitude > 121:
    print("Too high!")
    print("Descending")
print("Check complete")
===
Too high!
Descending
Check complete
```

Both indented lines are inside the `if`. The last line isn't indented, so it always runs.

---

## and, or, not

C uses symbols. Python uses words:

| C | Python |
| --- | --- |
| `&&` | `and` |
| `\|\|` | `or` |
| `!` | `not` |

```python
if battery >= 30 and gps_lock:
    print("Cleared for takeoff!")

if wind > 25 or raining:
    print("Stay grounded!")
```

Since `gps_lock` and `raining` are `True`/`False` values, you don't need `== True`. Just use them.

---

## Find the bug 🐛

This won't run. Which line?

```bug
battery = 15
if battery < 20:
!print("Low battery!")
else:
    print("Battery OK")
? The line inside the if must be indented 4 spaces. Without the indent, Python doesn't know it belongs to the if, and stops with an IndentationError.
```

---

## Try it: preflight go/no-go ▶

Change the values, then run it. Try making `raining` be `True`.

```try
battery = 75
gps_lock = True
wind = 12
raining = False

if wind > 25 or raining:
    print("Stay grounded")
elif battery >= 30 and gps_lock:
    print("Cleared for takeoff!")
else:
    print("Not ready yet")
```

---

## Fill in the blanks ✏️

```blanks
if signal >= 90[[:]]
    print("Excellent")
[[elif]] signal >= 70:
    print("OK")
else:
    print("Return home")
if battery >= 30 [[and]] gps_lock:
    print("Go")
```

---

## Put it in order 🧩

```order
if battery < 20:
    print("Land now")
elif battery < 40:
    print("Head home soon")
else:
    print("Battery OK")
```

---

## Exercise: signal checker 📶

The input box has the drone's signal strength. Read it as a number and display how good it is:

- 90 or more: `Excellent signal`
- 80 to 89: `Good signal`
- 70 to 79: `Weak signal`
- below 70: `Return home`

With the input `84`, the output must be exactly:

```expected
Good signal
```

**How:**

1. The starter already has `signal = int(input())`.
2. Below it, write an `if` / `elif` / `elif` / `else` chain.

It's the same exercise as C Lesson 9. Notice how much shorter it is. Then try the inputs `95`, `72`, and `50`.

---

## Python Lesson 4 complete! 🎉

Match them up:

```match
elif = Python's else if
: = Ends every if, elif, and else line
and = Python's &&
or = Python's ||
not = Python's !
```

**Next up:** loops.
