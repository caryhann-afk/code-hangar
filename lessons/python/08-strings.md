# Python Lesson 8: Strings ✂️

Lots of drone data arrives as **text**. A GPS module sends lines of text. A ground station might save a log line like `ALT:45,BAT:92,SAT:12`. Python is great at taking text like that apart.

## 🎯 What you'll learn

By the end of this lesson, you'll take the telemetry line `ALT:45,BAT:92,SAT:12` apart and show:

```text
Altitude: 45 m
Battery: 92 percent
Satellites: 12
```

The plan:

1. See how easy strings are in Python.
2. Meet string **methods**, like `.upper()` and `.split()`.
3. Split a line into pieces.
4. Step through splitting a labeled line twice.
5. Practice, then decode the telemetry.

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

## 🆕 Meet the word: method

- **What it means:** a function that belongs to a value. You call it with a **dot** after the value: `name.upper()`.
- **Kind of word:** a Python idea, not one keyword. Strings come with lots of methods built in.
- **Why it exists:** it keeps tools next to the thing they work on. `"hawk".upper()` reads as "hawk, in uppercase."
- **The one you'll use most:** `.split(",")` means "cut this text into a list of pieces at every comma."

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

## 🎯 Goal: pull one number out of a labeled line

We want the battery number out of `ALT:45,BAT:92`:

```text
Battery: 92
```

The plan in plain English:

1. Cut the line at the commas. That gives `"ALT:45"` and `"BAT:92"`.
2. Take the second piece (`[1]`), and cut **it** at the colon. That gives `"BAT"` and `"92"`.
3. Keep the second piece of that (`[1]`): `"92"`.

## Step through it 👣

Tap **Next**.

```walk
line = "ALT:45,BAT:92"
parts = line.split(",")
bat = parts[1].split(":")[1]
print(f"Battery: {bat}")
===
1 | The whole line, as text. | line = "ALT:45,BAT:92" |
2 | Cut at the comma: a list of two pieces. | parts = ["ALT:45", "BAT:92"] |
3 | `parts[1]` is `"BAT:92"`. Cut that at the colon: `["BAT", "92"]`. Then `[1]` keeps `"92"`. | parts = ["ALT:45", "BAT:92"], bat = "92" |
4 | Show it. (It's still text, but that's fine for showing. Use `int()` if you need to do math.) | bat = "92" | Battery: 92
```

---

## 🎯 Your turn, step 1: split at commas ✍️

```write
The starter has `line = "Hawk,82,53"`. Split it at the commas and show the name, so the screen shows `Name: Hawk`.

1. `parts = line.split(",")`
2. `print(f"Name: {parts[0]}")`
=== starter
line = "Hawk,82,53"
=== expected
Name: Hawk
=== solution
line = "Hawk,82,53"
parts = line.split(",")
print(f"Name: {parts[0]}")
```

---

## 🎯 Your turn, step 2: split twice ✍️

```write
The starter has `line = "SPD:14,HDG:270"`. Pull out the heading and show `Heading: 270`.

1. `parts = line.split(",")`
2. `hdg = parts[1].split(":")[1]`
3. `print(f"Heading: {hdg}")`
=== starter
line = "SPD:14,HDG:270"
=== expected
Heading: 270
=== solution
line = "SPD:14,HDG:270"
parts = line.split(",")
hdg = parts[1].split(":")[1]
print(f"Heading: {hdg}")
```

The challenge does this three times, once for each value, and reads the line from the input.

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

Stuck? Press **💡 Hint** for the next line to type.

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
