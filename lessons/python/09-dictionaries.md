# Python Lesson 9: Dictionaries 📖

A list finds things by **position**: item 0, item 1. But telemetry is easier to work with by **name**: "what's the altitude?" A **dictionary** stores values under names you choose.

By the end of this lesson, you'll:

- make a dictionary and look values up by key
- add and change values
- loop over every key and value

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

---

## Python Lesson 9 complete! 🎉

**Next up:** classes, where data and functions team up into one object, the way drone libraries work.
