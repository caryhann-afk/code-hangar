# Python Lesson 2: Variables and Types 📦

In C you had to say what kind of box you wanted: `int altitude = 45;`. Python works it out for you.

## 🎯 What you'll learn

By the end of this lesson, you'll show a drone's status report from three variables:

```text
Drone: Falcon1
Altitude: 45 m
Battery: 16.48 V
```

The plan:

1. Make variables without saying their type.
2. Meet Python's four basic types.
3. Meet **f-strings**, the easy way to put variables into text.
4. Step through a program that builds a message.
5. Write f-strings yourself, then the status report.

---

## No type needed

```python
altitude = 45
battery = 92.5
name = "Falcon1"
armed = True
```

No `int`, no `double`, no semicolons. Python looks at the value and picks the type:

| Value | Type | C version |
| --- | --- | --- |
| `45` | `int` (whole number) | `int` |
| `92.5` | `float` (decimal) | `double` |
| `"Falcon1"` | `str` (text, called a string) | `char name[]` |
| `True` | `bool` (True or False) | 1 or 0 |

`True` and `False` need capital letters.

---

## Quick check

```quiz
What type is speed after this line?  speed = 12.0
- int
* float
- str
- bool
? Right! It has a decimal point, so it's a float, even though the decimal part is 0.
```

---

## Changing a variable

Same as C: assign a new value, and the old one is gone.

```python
altitude = 45
# climbed higher
altitude = 60
altitude = altitude + 5
# altitude is 65 now
```

Python also has `+=` and `-=`. But there's **no** `++` in Python. Use `altitude += 1` instead.

---

## 🆕 Meet the word: f-string

- **What it means:** a "**f**ormatted **string**": text with variables dropped right into it.
- **Kind of word:** a Python feature. You turn it on by putting the letter `f` right before the opening quote.
- **Why it exists:** C's `printf("%d", x)` makes you match placeholders to a list at the end. An f-string puts each variable exactly where it shows up, so there's nothing to match up.
- **Read it out loud:** `f"{name} is at {altitude} m"` → "the name, then *is at*, then the altitude, then *m*."

---

## f-strings: the easy printf

Put an **`f`** right before the opening quote, then put any variable inside **curly braces** `{ }`:

```python
altitude = 45
name = "Falcon1"
print(f"{name} is at {altitude} m")
```

That shows `Falcon1 is at 45 m`. No `%d`, no list of variables at the end. The variable goes right where it shows up.

You can even do math inside the braces: `print(f"Next: {altitude + 10} m")`.

---

## Rounding in an f-string

Remember `%.1f` in C? Python uses the same idea after a colon:

```python
voltage = 16.4821
# shows 16.48
print(f"Battery: {voltage:.2f} V")
# shows 16.5
print(f"Battery: {voltage:.1f} V")
```

---

## Predict it 🔮

```predict
name = "Hawk"
altitude = 30
altitude = altitude * 2
print(f"{name}: {altitude} m")
print(f"Half: {altitude / 2}")
===
Hawk: 60 m
Half: 30.0
```

(In Python, `/` always gives a float, even when it divides evenly. More on that next lesson.)

---

## 🎯 Goal: build a message from variables

We want:

```text
Hawk at 30 m
Next: 40 m
```

The plan in plain English:

1. Make a box `name` holding Hawk, and a box `altitude` holding 30.
2. Show the name and altitude in one sentence.
3. Show the altitude plus 10, worked out right inside the braces.

## Step through it 👣

Tap **Next**.

```walk
name = "Hawk"
altitude = 30
print(f"{name} at {altitude} m")
print(f"Next: {altitude + 10} m")
===
1 | Make a box `name`. It holds text, so Python makes it a `str`. | name = "Hawk" |
2 | Make a box `altitude`. A whole number, so it's an `int`. | name = "Hawk", altitude = 30 |
3 | The `f` turns on f-string mode. Each `{ }` is swapped for what's in that box. | name = "Hawk", altitude = 30 | Hawk at 30 m
4 | Braces can hold math too: 30 + 10 is worked out first, then shown. `altitude` itself is still 30. | name = "Hawk", altitude = 30 | Hawk at 30 m\nNext: 40 m
```

---

## 🎯 Your turn, step 1: an f-string ✍️

```write
The starter has a box `motors` holding 4. Show `Motors: 4` using an f-string.

Use `print(f"Motors: {motors}")`
=== starter
motors = 4
=== expected
Motors: 4
=== solution
motors = 4
print(f"Motors: {motors}")
```

---

## 🎯 Your turn, step 2: round a decimal ✍️

```write
The starter has `speed` holding `12.3456`. Show it rounded to 1 decimal place, so the screen shows `Speed: 12.3 m/s`.

1. Inside the braces, put the name, then a colon, then `.1f`.
2. The whole line is `print(f"Speed: {speed:.1f} m/s")`
=== starter
speed = 12.3456
=== expected
Speed: 12.3 m/s
=== solution
speed = 12.3456
print(f"Speed: {speed:.1f} m/s")
```

The challenge uses both: plain f-strings for the name and altitude, and `:.2f` for the battery.

---

## Find the bug 🐛

This prints `{altitude} m` instead of the number. Which line?

```bug
altitude = 45
!print("{altitude} m")
? The f is missing before the quote. Without it, the braces are just ordinary text. It should be print(f"{altitude} m").
```

---

## Try it: your own drone ▶

Change the values and the message.

```try
name = "Falcon1"
battery = 87
armed = False
print(f"{name} battery: {battery} percent")
print(f"Armed: {armed}")
```

---

## Checking a type

`type()` tells you what Python decided:

```python
print(type(45))
print(type("45"))
```

That shows `<class 'int'>`, then `<class 'str'>`. Watch out: `"45"` in quotes is **text**, not a number. That matters a lot in the next lesson.

---

## Fill in the blanks ✏️

```blanks
battery = 92
armed = [[True]]
print([[f]]"Battery: {[[battery]]} percent")
```

---

## Exercise: status report 📋

The starter code has three variables. Use **f-strings** so the output is exactly:

```expected
Drone: Falcon1
Altitude: 45 m
Battery: 16.48 V
```

**How:**

1. Print the name with `print(f"Drone: {name}")`.
2. Print the altitude the same way, with ` m` after it.
3. Print the voltage rounded to 2 decimal places, using `{voltage:.2f}`.

Stuck? Press **💡 Hint** for the next line to type.

---

## Python Lesson 2 complete! 🎉

Match them up:

```match
int = A whole number like 45
float = A decimal number like 92.5
str = Text in quotes, like "Falcon1"
bool = True or False
f"{x}" = An f-string that drops x into the text
```

**Next up:** reading input and doing math.
