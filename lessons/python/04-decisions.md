# Python Lesson 4: Decisions 🤔

Python's `if` works just like C's, but it looks cleaner: no parentheses needed, no braces, and plain English words for "and," "or," and "not."

## 🎯 What you'll learn

By the end of this lesson, you'll write the signal checker in Python. It reads the signal strength and picks one of four messages. With a signal of 84, it shows:

```text
Good signal
```

The plan:

1. Write `if` and `else` the Python way: a colon and indentation instead of braces.
2. Meet `elif`, Python's `else if`.
3. Step through a chain to see which branch wins.
4. Write a chain yourself.
5. Combine questions with `and`, `or`, and `not`, then do the signal checker.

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

## 🆕 Meet the word: `elif`

- **What it means:** "**el**se **if**": otherwise, if this is true...
- **Kind of word:** a Python keyword.
- **Why it exists:** it chains more than two choices together, just like `else if` in C, with less typing.
- **Read it out loud:** `elif battery >= 30:` → "Otherwise, if the battery is 30 or more..."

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

## 🎯 Goal: a chain of choices

With `battery` at 35, we want:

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
battery = 35
if battery >= 70:
    print("Full")
elif battery >= 30:
    print("Half")
else:
    print("Low")
===
1 | The battery is at 35. | battery = 35 |
2 | First question: is 35 >= 70? **No.** Skip the indented line under it. | battery = 35 |
4 | Next question: is 35 >= 30? **Yes!** | battery = 35 |
5 | Run the indented line under it. | battery = 35 | Half
6 | A branch already ran, so `else` and everything under it are skipped. | battery = 35 | Half
```

Python checks from the top, runs the **first** branch whose answer is yes, and skips the rest. The indented lines under each question are its block.

---

## 🎯 Your turn: a three-way chain ✍️

The input for this one is `15`.

```write input=15
Read the wind speed and show the right message. With `15`, it should show `Breezy`.

- more than 25: `Too windy`
- more than 10: `Breezy`
- otherwise: `Calm`

1. `if wind > 25:` then, indented, `print("Too windy")`
2. `elif wind > 10:` then, indented, `print("Breezy")`
3. `else:` then, indented, `print("Calm")`
=== starter
wind = int(input())
=== expected
Breezy
=== solution
wind = int(input())
if wind > 25:
    print("Too windy")
elif wind > 10:
    print("Breezy")
else:
    print("Calm")
```

The challenge is a four-way chain: one more `elif` in the middle.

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

Stuck? Press **💡 Hint** for the next line to type.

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
