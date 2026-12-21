# Python Lesson 6: Functions 🧩

Functions work just like in C: give some steps a name, hand them inputs, get an answer back. Python just makes them shorter to write, and adds a couple of handy tricks.

## 🎯 What you'll learn

US drone rules use feet: most drones must stay at or below 400 feet. By the end of this lesson, you'll write your own meters-to-feet converter and use it twice:

```text
100 m = 328.1 ft
120 m = 393.7 ft
```

The plan:

1. Meet `def`, which makes a function.
2. Hand an answer back with `return`.
3. Step through a function call.
4. Write functions yourself.
5. Learn two Python extras (default values, returning two values), then do the converter.

---

## 🆕 Meet the word: `def`

- **What it means:** "**def**ine": make a new function.
- **Kind of word:** a Python keyword.
- **Why it exists:** to name a chunk of code so you can run it again and again, with different inputs. It's C's `int add(int a, int b)`, without the types.
- **Read it out loud:** `def add(a, b):` → "Define a function called add that's given a and b."

---

## def

C:

```c
double m_to_ft(double m) {
    return m * 3.28084;
}
```

Python:

```python
def m_to_ft(m):
    return m * 3.28084
```

- **`def`** starts a function (short for "define").
- No types: not for the parameter, not for the return value.
- Colon at the end, body indented 4 spaces. Same rules as `if`.

Call it the same way as in C: `m_to_ft(120)`.

---

## Quick check

```quiz
Which line starts a Python function named arm?
- void arm(void) {
- function arm():
* def arm():
- def arm()
? Right! def, the name, parentheses, and a colon. Forgetting the colon is the most common mistake.
```

---

## Define it first

Python runs top to bottom, so a function has to be **defined above** the line that calls it:

```python
def arm_motors():
    print("Motors armed!")

arm_motors()
arm_motors()
```

---

## Predict it 🔮

```predict
def climb(altitude, meters):
    return altitude + meters

alt = 20
alt = climb(alt, 15)
alt = climb(alt, 5)
print(alt)
===
40
```

---

## 🎯 Goal: call a function and use its answer

We want:

```text
15
```

The plan in plain English:

1. **Define** a function `triple` that's given a number `n` and hands back `n * 3`.
2. Show `triple(5)`.

## Step through it 👣

Tap **Next**.

```walk
def triple(n):
    return n * 3

print(triple(5))
===
1 | Python learns what `triple` means. Nothing runs yet. | |
4 | To show `triple(5)`, Python first has to call it. Jump into `triple`, putting **5** into `n`. | n = 5 |
2 | Work out 5 × 3 = 15, and **return** it: hand 15 back and leave the function. | n = 5 |
4 | Back here, `triple(5)` is replaced by its answer, 15. Show it. (`n` is gone now: it only exists inside `triple`.) | | 15
```

---

## 🎯 Your turn, step 1: return an answer ✍️

```write
Finish the function `twice` so it **returns** `n * 2`. The last line already shows `twice(6)`, which should be `12`.

Indented inside the function: `return n * 2`
=== starter
def twice(n):
    pass  # replace this line

print(twice(6))
=== expected
12
=== solution
def twice(n):
    return n * 2

print(twice(6))
```

(`pass` means "do nothing." It holds the spot so the function isn't empty.)

---

## 🎯 Your turn, step 2: a converter ✍️

This is the challenge's twin: kilometers to miles (1 km is about 0.62 miles).

```write
1. Write `def km_to_mi(km):` that returns `km * 0.62`.
2. Show the answer for 10 km, rounded to 1 decimal place, so the screen shows `10 km = 6.2 mi`. Use `print(f"10 km = {km_to_mi(10):.1f} mi")`.
=== starter
# Write km_to_mi here, then print the answer for 10.
=== expected
10 km = 6.2 mi
=== solution
def km_to_mi(km):
    return km * 0.62

print(f"10 km = {km_to_mi(10):.1f} mi")
```

A function call can go right inside the braces of an f-string, with the `:.1f` rounding after it.

---

## Default values

A parameter can have a **default**. If the caller leaves it out, the default is used:

```python
def takeoff(altitude=10):
    print(f"Taking off to {altitude} m")

# Taking off to 10 m
takeoff()
# Taking off to 50 m
takeoff(50)
```

Drone libraries use this everywhere. In MAVSDK-Python, for example, most settings have sensible defaults, so you only pass the ones you want to change.

---

## Returning two values

Python functions can hand back several values, separated by commas:

```python
def split_time(seconds):
    return seconds // 60, seconds % 60

minutes, secs = split_time(215)
print(f"{minutes} min {secs} s")
```

That shows `3 min 35 s`. In C, you needed pointers to do this. In Python, it's just a comma.

---

## Find the bug 🐛

This prints `None` instead of the distance. Which line?

```bug
def total_distance(leg1, leg2):
!    print(leg1 + leg2)

d = total_distance(300, 450)
print(f"Total: {d} m")
? The function prints the answer but never returns it, so d gets Python's "nothing" value, None. Use return leg1 + leg2.
```

---

## Try it: a battery estimator ▶

Change the numbers, or call it without the second argument to use the default.

```try
def flight_minutes(battery, drain_per_minute=4):
    return battery // drain_per_minute

print(f"Full battery: {flight_minutes(100)} minutes")
print(f"Half battery: {flight_minutes(50)} minutes")
print(f"Windy day: {flight_minutes(100, 6)} minutes")
```

---

## Fill in the blanks ✏️

```blanks
[[def]] m_to_ft(m)[[:]]
    [[return]] m * 3.28084
```

---

## Exercise: meters to feet 📏

US drone rules use feet: most drones must stay at or below 400 feet. Write a function that converts meters to feet, then use it so the output is exactly:

```expected
100 m = 328.1 ft
120 m = 393.7 ft
```

**How:**

1. Write `def m_to_ft(m):` that returns `m * 3.28084`.
2. Print an f-string for 100: `f"100 m = {m_to_ft(100):.1f} ft"`.
3. Do the same for 120.

Stuck? Press **💡 Hint** for the next line to type.

---

## Python Lesson 6 complete! 🎉

```match
def = Starts a function
return = Hands an answer back to the caller
altitude=10 = A parameter with a default value
None = What you get when a function returns nothing
a, b = f() = Catches two returned values
```

**Next up:** lists, Python's much friendlier arrays.
