# Python Lesson 8: Strings ✂️

Lots of drone data arrives as **text**. A GPS module sends lines of text. A ground station might save a log line like `ALT:45,BAT:92,SAT:12`. Python is great at taking text like that apart.

By the end of this lesson, you'll:

- use string **methods** like `.upper()` and `.strip()`
- split a line of text into pieces
- turn a telemetry line into real numbers

---

## Strings are easy in Python

Remember C strings? A `char` array, a hidden `\0` at the end, `strlen`, `strcpy`, `strcmp`, and worrying about overflow. In Python:

```python
name = "Falcon1"
# 7
print(len(name))
# F, the first letter
print(name[0])
mode = "RTL"
if mode == "RTL":
    print("Returning home")
```

Compare with `==`, join with `+`, and Python handles the memory.

---

## String methods

A **method** is a function that belongs to a value. You call it with a dot:

| Code | Result |
| --- | --- |
| `"land".upper()` | `"LAND"` |
| `"HOVER".lower()` | `"hover"` |
| `"  ready \n".strip()` | `"ready"` (spaces and newlines removed from both ends) |
| `"ALT:45".replace("ALT:", "")` | `"45"` |
| `"ALT:45".startswith("ALT")` | `True` |

---

## Quick check

```quiz
What does "  Falcon1  ".strip() give you?
- "Falcon1  "
* "Falcon1"
- "  Falcon1"
- "Falcon 1"
? Right! strip() removes spaces (and newlines) from both ends, but not from the middle.
```

---

## Splitting text apart

`.split()` cuts a string into a **list** of pieces. Tell it what to cut at:

```python
line = "45,92,12"
parts = line.split(",")
# ['45', '92', '12']
print(parts)
```

The pieces are still **text**. To do math, convert them: `int(parts[0])` is the number 45.

---

## Predict it 🔮

```predict
line = "Hawk,82,53"
parts = line.split(",")
print(parts[0])
print(int(parts[1]) + 10)
print(len(parts))
===
Hawk
92
3
```

---

## A labeled telemetry line

Real telemetry usually labels each value, like `ALT:45`. Split twice: first at the commas, then each piece at the colon:

```python
line = "ALT:45,BAT:92"
for part in line.split(","):
    label, value = part.split(":")
    print(label, value)
```

That shows `ALT 45`, then `BAT 92`. The second split gives two pieces, and Python drops them into `label` and `value`.

---

## Find the bug 🐛

This crashes with an error about adding text and a number. Which line?

```bug
parts = "45,92".split(",")
!altitude = parts[0]
print(altitude + 10)
? parts[0] is the text "45", not a number. Convert it: altitude = int(parts[0]).
```

---

## Checking for text with in

`in` asks "is this inside that?"

```python
message = "WARNING: low battery"
if "WARNING" in message:
    print("Pay attention!")
```

---

## Try it: shout the mode ▶

Change the input, then run it.

```try input=  hover  
mode = input().strip().upper()
print(f"Flight mode: {mode}")
if mode == "LAND":
    print("Landing now")
```

You can chain methods: `.strip()` cleans it, then `.upper()` capitalizes the result.

---

## Fill in the blanks ✏️

```blanks
line = "ALT:45,BAT:92"
parts = line.[[split]](",")
label, value = parts[0].split("[[:]]")
altitude = [[int]](value)
```

---

## Exercise: decode a telemetry line 📡

The input box has one telemetry line: `ALT:45,BAT:92,SAT:12`. Take it apart and display exactly:

```expected
Altitude: 45 m
Battery: 92 percent
Satellites: 12
```

**How:**

1. Read the line: `line = input()`.
2. Split it at the commas: `parts = line.split(",")`.
3. For each of `parts[0]`, `parts[1]`, and `parts[2]`, split at the colon and keep the second piece. For example: `alt = parts[0].split(":")[1]`.
4. Print the three lines with f-strings.

Then change the input to `ALT:110,BAT:41,SAT:9`.

---

## Python Lesson 8 complete! 🎉

```match
.strip() = Removes spaces and newlines from both ends
.split(",") = Cuts text into a list at each comma
.upper() = Capital letters
"WARN" in msg = Checks whether text is inside other text
int("45") = Turns text into a number
```

**Next up:** dictionaries, for looking values up by name.
