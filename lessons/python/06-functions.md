# Python Lesson 6: Functions 🧩

Functions work just like in C: give some steps a name, hand them inputs, get an answer back. Python just makes them shorter to write, and adds a couple of handy tricks.

By the end of this lesson, you'll:

- write functions with `def`
- return answers with `return`
- give parameters **default values**
- return more than one value at once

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
