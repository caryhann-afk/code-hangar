# Python Lesson 2: Variables and Types 📦

In C you had to say what kind of box you wanted: `int altitude = 45;`. Python works it out for you.

By the end of this lesson, you'll:

- make variables without declaring a type
- know Python's four basic types: `int`, `float`, `str`, and `bool`
- build messages with **f-strings**, Python's much easier version of `printf`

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
