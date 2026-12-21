# Python Lesson 9: Dictionaries 📖

A list finds things by **position**: item 0, item 1. But telemetry is easier to work with by **name**: "what's the altitude?" A **dictionary** stores values under names you choose.

## 🎯 What you'll learn

By the end of this lesson, you'll check a whole fleet's batteries and flag the ones that need charging:

```text
Bolt needs charging (25 percent)
Wren needs charging (18 percent)
Fleet size: 4
```

The plan:

1. Meet the **dictionary**: values stored under names.
2. Look values up, add them, and change them.
3. Loop over every name and value with `.items()`.
4. Step through that loop.
5. Practice, then do the fleet check.

---

## 🆕 Meet the word: dictionary

- **What it means:** like a real dictionary, you look something up by a word (the **key**) and get its meaning (the **value**).
- **Kind of word:** a built-in Python type, written with curly braces: `{"Hawk": 82, "Bolt": 25}`.
- **Why it exists:** a list finds things by position (item 0, item 1). A dictionary finds them by **name**: "what's Hawk's battery?"
- **Read it out loud:** `fleet["Hawk"]` → "the fleet's value for Hawk."

---

## Keys and values

A dictionary uses curly braces, with `key: value` pairs:

```python
telemetry = {"alt": 45, "battery": 92, "mode": "HOVER"}
```

Look up a value by its key, in square brackets:

```python
# 45
print(telemetry["alt"])
# HOVER
print(telemetry["mode"])
```

It's like a real dictionary: look up the word (the key), get the definition (the value).

---

## Quick check

```quiz
With drone = {"name": "Hawk", "battery": 82}, what does drone["battery"] give?
- "battery"
- "Hawk"
* 82
- 1
? Right! The key "battery" looks up its value, 82.
```

---

## Adding and changing

Assign to a key. If it's new, it gets added. If it already exists, the value is replaced:

```python
telemetry["satellites"] = 12
telemetry["alt"] = 60
```

Check whether a key exists with `in`:

```python
if "satellites" in telemetry:
    print("GPS data received")
```

---

## Predict it 🔮

```predict
drone = {"name": "Kite", "battery": 90}
drone["battery"] -= 15
drone["alt"] = 30
print(drone["battery"])
print(len(drone))
print("alt" in drone)
===
75
3
True
```

---

## Find the bug 🐛

This crashes with a `KeyError`. Which line?

```bug
telemetry = {"alt": 45, "battery": 92}
!print(telemetry["altitude"])
? There's no key called "altitude". The key is "alt". Keys have to match exactly.
```

Use **`.get()`** when a key might be missing. It gives back a fallback instead of crashing:

```python
# 0, because there's no "speed" key
print(telemetry.get("speed", 0))
```

---

## Looping over a dictionary

`.items()` gives you each key and value together:

```python
fleet = {"Hawk": 82, "Bolt": 25, "Kite": 47}
for name, battery in fleet.items():
    print(f"{name}: {battery} percent")
```

The items come out in the order they were added.

---

## 🎯 Goal: loop over names and values

With two drones, we want only the low one flagged:

```text
Bolt is low
```

The plan in plain English:

1. **For** each name and battery in the fleet:
    - **if** the battery is under 30, say that drone is low.

## Step through it 👣

Tap **Next**.

```walk
fleet = {"Hawk": 82, "Bolt": 25}
for name, battery in fleet.items():
    if battery < 30:
        print(f"{name} is low")
===
1 | A dictionary with two entries. | fleet = {"Hawk": 82, "Bolt": 25} |
2 | `.items()` hands over each key **and** value together. First: Hawk and 82. | name = "Hawk", battery = 82 |
3 | Is 82 < 30? No. Skip the print. | name = "Hawk", battery = 82 |
2 | Next entry: Bolt and 25. | name = "Bolt", battery = 25 |
3 | Is 25 < 30? **Yes.** | name = "Bolt", battery = 25 |
4 | Show it. | name = "Bolt", battery = 25 | Bolt is low
2 | No entries left, so the loop is over. | | Bolt is low
```

---

## 🎯 Your turn, step 1: look one up ✍️

```write
The starter has a dictionary of speeds. Show Kite's speed, so the screen shows `Kite: 11 m/s`.

Use `print(f"Kite: {speeds['Kite']} m/s")` (single quotes inside, because the f-string uses double quotes).
=== starter
speeds = {"Hawk": 14, "Kite": 11}
=== expected
Kite: 11 m/s
=== solution
speeds = {"Hawk": 14, "Kite": 11}
print(f"Kite: {speeds['Kite']} m/s")
```

---

## 🎯 Your turn, step 2: loop and check ✍️

```write
Show every drone faster than 12, as `Hawk is fast`. Only Hawk should show.

1. `for name, speed in speeds.items():`
2. Indented: `if speed > 12:`
3. Indented again: `print(f"{name} is fast")`
=== starter
speeds = {"Hawk": 14, "Kite": 11}
=== expected
Hawk is fast
=== solution
speeds = {"Hawk": 14, "Kite": 11}
for name, speed in speeds.items():
    if speed > 12:
        print(f"{name} is fast")
```

The challenge is this with batteries, plus the fleet size after the loop (`len` works on dictionaries too).

---

## Try it: build telemetry from a line ▶

This combines Lessons 8 and 9: it turns a telemetry line into a dictionary. Change the input and run it.

```try input=ALT:45,BAT:92,SAT:12
line = input()
telemetry = {}
for part in line.split(","):
    label, value = part.split(":")
    telemetry[label] = int(value)
print(telemetry)
print(f"Altitude is {telemetry['ALT']} m")
```

Notice the single quotes in `telemetry['ALT']`. Inside a double-quoted f-string, use single quotes for the key.

---

## Fill in the blanks ✏️

```blanks
fleet = [[{]]"Hawk": 82, "Bolt": 25}
fleet["Kite"] = 47
for name, battery in fleet.[[items]]():
    print(name, battery)
```

---

## Match them up 🧩

```match
{"alt": 45} = A dictionary with one key
d["alt"] = Looks up the value for "alt"
d.get("x", 0) = Looks up x, or gives 0 if it's missing
KeyError = Crash from a key that doesn't exist
.items() = Each key and value together
```

---

## Exercise: fleet check 🔋

The starter code has a dictionary of drones and their battery levels. Display every drone with less than 30 percent, then the fleet size. The output must be exactly:

```expected
Bolt needs charging (25 percent)
Wren needs charging (18 percent)
Fleet size: 4
```

**How:**

1. Loop with `for name, battery in fleet.items():`.
2. Inside, if `battery < 30`, print `f"{name} needs charging ({battery} percent)"`.
3. After the loop, print the fleet size using `len(fleet)`.

Stuck? Press **💡 Hint** for the next line to type.

---

## Python Lesson 9 complete! 🎉

**Next up:** classes, where data and functions team up into one object, the way drone libraries work.
