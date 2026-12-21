# Python Lesson 14: JSON and Cloud APIs ☁️

Drone companies run cloud services that store your flights, photos, and fleet info. Programs talk to those services through an **API** (application programming interface), and the answers almost always come back as **JSON**. Skydio's Cloud API, for example, sends and receives JSON, and its examples are written in Python.

## 🎯 What you'll learn

By the end of this lesson, you'll read a list of flights from a (pretend) drone cloud API and summarize it:

```text
Flights: 3
Total time: 71 minutes
Longest: flight 102 (Bolt, 31 minutes)
```

The plan:

1. See that JSON looks almost exactly like Python dictionaries and lists.
2. Meet `json.loads` and `json.load`, which turn JSON text into Python data.
3. Dig into nested data.
4. Step through summarizing a list of flights.
5. Practice, then do the flight history.

---

## JSON looks like Python

JSON is text that describes data. It looks almost exactly like Python dictionaries and lists:

```json
{
  "name": "Hawk",
  "battery": 82,
  "armed": false,
  "home": [35.0, -85.0]
}
```

Small differences: JSON uses `true`/`false`/`null` (lowercase), and strings must use double quotes.

---

## 🆕 Meet the words: JSON and `json.load`

- **JSON** (say "JAY-son") stands for JavaScript Object Notation: a way to write data as text, with `{ }` for named values and `[ ]` for lists.
- **`json.loads(text)`** means "**load** JSON from a **s**tring." **`json.load(sys.stdin)`** loads it straight from the input box.
- **Kind of word:** tools from Python's `json` toolbox, so you need `import json`.
- **Why they exist:** almost every web service, drone clouds included, answers in JSON. These turn it into dictionaries and lists you already know how to use.

---

## json.loads: text to Python

**`json.loads`** (load **s**tring) turns JSON text into Python dictionaries and lists:

```python
import json

text = '{"name": "Hawk", "battery": 82, "armed": false}'
drone = json.loads(text)
# Hawk
print(drone["name"])
# False (Python's capital F)
print(drone["armed"])
```

**`json.dumps`** goes the other way, turning Python data into JSON text to send.

---

## Quick check

```quiz
After drone = json.loads('{"alt": 45}'), what is drone["alt"]?
- "45" (text)
* 45 (a number)
- {"alt": 45}
- An error
? Right! JSON numbers become real Python numbers, so there's no int( ) needed. That's one big advantage over CSV.
```

---

## Nested data

API answers are usually layered. Here's a fleet:

```python
data = {
    "fleet": "TN-173",
    "vehicles": [
        {"name": "Hawk", "battery": 82},
        {"name": "Bolt", "battery": 25},
    ],
}
```

Dig in one layer at a time, left to right:

- `data["vehicles"]` is the list.
- `data["vehicles"][1]` is Bolt's dictionary.
- `data["vehicles"][1]["battery"]` is `25`.

---

## Predict it 🔮

```predict
import json

text = '{"vehicles": [{"name": "Kite", "alt": 30}, {"name": "Wren", "alt": 75}]}'
data = json.loads(text)
print(len(data["vehicles"]))
print(data["vehicles"][1]["name"])
for v in data["vehicles"]:
    print(v["alt"] + 10)
===
2
Wren
40
85
```

---

## Find the bug 🐛

This crashes with a `TypeError` about list indexes. Which line?

```bug
data = json.loads('{"vehicles": [{"name": "Hawk"}]}')
!print(data["vehicles"]["name"])
? data["vehicles"] is a list, so it needs a number index first: data["vehicles"][0]["name"].
```

---

## Reading JSON from input

`json.load(sys.stdin)` (no **s**) reads JSON straight from the input:

```python
import json
import sys

data = json.load(sys.stdin)
```

---

## 🎯 Goal: summarize a list of flights

With two flights, we want:

```text
Flights: 2
Total time: 30 minutes
```

The plan in plain English:

1. Turn the JSON text into Python data, and grab its list of flights.
2. Show how many there are.
3. Add up every flight's minutes with a running total, and show it.

## Step through it 👣

Tap **Next**.

```walk
data = json.loads('{"flights": [{"id": 1, "minutes": 12}, {"id": 2, "minutes": 18}]}')
flights = data["flights"]
print(f"Flights: {len(flights)}")
total = 0
for f in flights:
    total += f["minutes"]
print(f"Total time: {total} minutes")
===
1 | The JSON text becomes a dictionary. Its `"flights"` value is a list of two dictionaries. | |
2 | Grab that list. | flights = [{id 1, 12 min}, {id 2, 18 min}] |
3 | `len` counts the flights. | flights = 2 flights | Flights: 2
4 | Start a running total. | total = 0 | Flights: 2
5 | First flight: a dictionary. | total = 0, f = {id 1, 12 min} | Flights: 2
6 | Add its minutes. Unlike `input()`, JSON numbers are already numbers: no `int()` needed. | total = 12 | Flights: 2
6 | Second flight: add 18. | total = 30 | Flights: 2
7 | Show the total. | total = 30 | Flights: 2\nTotal time: 30 minutes
```

---

## 🎯 Your turn, step 1: read and count ✍️

The input box has a small JSON list.

```write input={"flights": [{"id": 1, "drone": "Hawk", "minutes": 12}, {"id": 2, "drone": "Kite", "minutes": 18}]}
Read the JSON and show how many flights there are: `Flights: 2`.

1. `data = json.load(sys.stdin)`
2. `flights = data["flights"]`
3. `print(f"Flights: {len(flights)}")`
=== starter
import json
import sys

=== expected
Flights: 2
=== solution
import json
import sys

data = json.load(sys.stdin)
flights = data["flights"]
print(f"Flights: {len(flights)}")
```

---

## 🎯 Your turn, step 2: the longest one ✍️

```write input={"flights": [{"id": 1, "drone": "Hawk", "minutes": 12}, {"id": 2, "drone": "Kite", "minutes": 18}]}
Find the longest flight and show `Longest: Kite`. This is "biggest so far" with dictionaries.

1. `longest = flights[0]`
2. `for f in flights:` then, indented, `if f["minutes"] > longest["minutes"]:` then, indented again, `longest = f`
3. After the loop: `print(f"Longest: {longest['drone']}")`
=== starter
import json
import sys

data = json.load(sys.stdin)
flights = data["flights"]
=== expected
Longest: Kite
=== solution
import json
import sys

data = json.load(sys.stdin)
flights = data["flights"]
longest = flights[0]
for f in flights:
    if f["minutes"] > longest["minutes"]:
        longest = f
print(f"Longest: {longest['drone']}")
```

The challenge does both of these, plus the total from the step-through.

---

## Try it: fleet report ▶

Edit the JSON in the input box: add a drone, or change a battery level.

```try input={"vehicles": [{"name": "Hawk", "battery": 82}, {"name": "Bolt", "battery": 25}]}
import json
import sys

data = json.load(sys.stdin)
for v in data["vehicles"]:
    flag = "  <- charge me" if v["battery"] < 30 else ""
    print(f"{v['name']}: {v['battery']} percent{flag}")
```

That `"..." if ... else ""` line is a one-line `if`, handy for choosing between two values.

---

## What an API request looks like

To get real data, a program sends a **request** to a web address, usually with a secret **API token** that proves who you are. Python's popular `requests` library makes it short:

```python
import requests

resp = requests.get(
    "https://api.example.com/v1/flights",
    headers={"Authorization": "Bearer YOUR_TOKEN"},
)
data = resp.json()
```

`resp.json()` does the `json.loads` for you. This won't run here, since Code Hangar can't reach the internet. But the part after you have `data` is exactly what you're practicing.

Never put a real token in code you share. Treat it like a password.

---

## Fill in the blanks ✏️

```blanks
import [[json]]
drone = json.[[loads]]('{"name": "Hawk", "battery": 82}')
print(drone["[[name]]"])
```

---

## Match them up 🧩

```match
JSON = Text format for data, used by web APIs
json.loads = Turns JSON text into Python data
json.dumps = Turns Python data into JSON text
API = The way programs ask a service for data
API token = A secret key that proves who you are
```

---

## Exercise: flight history 🗂️

The input box has JSON from a (pretend) cloud API listing recent flights. Read it and display exactly:

```expected
Flights: 3
Total time: 71 minutes
Longest: flight 102 (Bolt, 31 minutes)
```

**How:**

1. Read it: `data = json.load(sys.stdin)`, then `flights = data["flights"]`.
2. Print how many flights there are with `len(flights)`.
3. Add up every flight's `"minutes"` and print the total.
4. Find the longest flight: start with `longest = flights[0]`, loop over the rest, and keep whichever has more minutes. Print its `"id"`, `"drone"`, and `"minutes"`.

Stuck? Press **💡 Hint** for the next line to type.

---

## Python Lesson 14 complete! 🎉

**Next up:** the final Python lesson, where you fly a full mission on a simulated drone.
