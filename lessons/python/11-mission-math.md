# Python Lesson 11: Mission Math 🗺️

Planning a drone mission is mostly math: how far is each leg? How long is the whole route? Which direction should the drone point? Ground station apps do this math every time you drop a waypoint on the map. Now you'll write it yourself.

## 🎯 What you'll learn

By the end of this lesson, you'll take a route of waypoints and work out each leg's length and the whole route's length, the way a ground station app does when you drop pins on a map:

```text
Leg 1: 50.0 m
Leg 2: 60.0 m
Leg 3: 30.0 m
Total route: 140.0 m
```

The plan:

1. Store waypoints as **tuples** on a grid.
2. Work out the distance between two points with `import math`.
3. Loop over **pairs** of neighboring points.
4. Step through adding up a route.
5. Practice, then do the route length.

---

## Waypoints on a grid

To keep the math simple, we'll put the takeoff spot at `(0, 0)` and measure everything in meters: **x** is how far east, **y** is how far north. PX4 uses a local grid like this inside the flight controller too.

## 🆕 Meet the words: tuple and `import`

- **Tuple** (say "TUP-ul") means a small, fixed group of values, written in parentheses: `(30, 40)`. It's a list that can't be changed, perfect for a position.
- **`import`** means "bring in a toolbox." `import math` brings in Python's math tools, like `math.sqrt` and `math.hypot`. It's a lot like `#include` in C.
- **Read it out loud:** `wp1 = (30, 40)` → "waypoint 1 is 30 meters east, 40 meters north."

Python stores a pair of numbers like that as a **tuple**, in parentheses:

```python
home = (0, 0)
wp1 = (30, 40)
x, y = wp1
# 30 40
print(x, y)
```

A tuple is like a list that can't be changed. It's perfect for a fixed position.

A whole route is just a list of tuples:

```python
route = [(0, 0), (30, 40), (30, 100)]
```

---

## Distance: the Pythagorean theorem

From `(0, 0)` to `(30, 40)`, the drone goes 30 m east and 40 m north. The straight-line distance is the long side of a right triangle:

**distance = √(east² + north²)**

```python
import math

dx = 30 - 0
dy = 40 - 0
dist = math.sqrt(dx ** 2 + dy ** 2)
# 50.0
print(dist)
```

**`import math`** gives you Python's math toolbox, a bit like `#include` in C. `math.hypot(dx, dy)` does the same square-root math in one step.

---

## Quick check

```quiz
A drone flies from (0, 0) to (6, 8). How far is that?
- 14 m
* 10 m
- 48 m
- 7 m
? Right! √(6² + 8²) = √(36 + 64) = √100 = 10. It's shorter than 6 + 8, because the drone flies straight across instead of going east, then north.
```

---

## Predict it 🔮

```predict
import math

a = (0, 0)
b = (9, 12)
dist = math.hypot(b[0] - a[0], b[1] - a[1])
print(dist)
print(f"{dist * 2:.1f} m round trip")
===
15.0
30.0 m round trip
```

---

## A distance function

You'll need this over and over, so make it a function:

```python
def distance(p, q):
    return math.hypot(q[0] - p[0], q[1] - p[1])
```

Then add up every leg of a route by looping over pairs of neighbors: point 0 to 1, 1 to 2, and so on.

```python
total = 0
for i in range(len(route) - 1):
    total += distance(route[i], route[i + 1])
```

Why `len(route) - 1`? A route with 3 points has only 2 legs.

---

## 🎯 Goal: add up a short route

A route of 3 points has 2 legs. We want:

```text
Leg 1: 50.0 m
Leg 2: 60.0 m
Total: 110.0 m
```

The plan in plain English:

1. Start a running total at 0.
2. **For** each point except the last: measure from it to the **next** point, add that to the total, and show the leg.
3. Show the total.

## Step through it 👣

Tap **Next**.

```walk
route = [(0, 0), (30, 40), (30, 100)]
total = 0
for i in range(len(route) - 1):
    d = distance(route[i], route[i + 1])
    total += d
    print(f"Leg {i + 1}: {d:.1f} m")
print(f"Total: {total:.1f} m")
===
1 | 3 points, so 2 legs. | |
2 | Start the running total. | total = 0 |
3 | `len(route) - 1` is 2, so `range(2)` gives `i` = 0, then 1. First, `i` is 0. | total = 0, i = 0 |
4 | Measure from point 0, (0, 0), to point 1, (30, 40): 50.0 m. | total = 0, i = 0, d = 50.0 |
5 | Add it to the total. | total = 50.0, i = 0, d = 50.0 |
6 | Show leg `i + 1` (people count legs from 1). | total = 50.0, i = 0 | Leg 1: 50.0 m
3 | Next, `i` is 1. | total = 50.0, i = 1 | Leg 1: 50.0 m
4 | Measure from point 1, (30, 40), to point 2, (30, 100): straight north, 60.0 m. | total = 50.0, i = 1, d = 60.0 | Leg 1: 50.0 m
5 | Add it. | total = 110.0, i = 1, d = 60.0 | Leg 1: 50.0 m
6 | Show leg 2. | total = 110.0, i = 1 | Leg 1: 50.0 m\nLeg 2: 60.0 m
7 | The loop is over. Show the total. | total = 110.0 | Leg 1: 50.0 m\nLeg 2: 60.0 m\nTotal: 110.0 m
```

---

## 🎯 Your turn, step 1: one distance ✍️

```write
Show the distance from `(0, 0)` to `(6, 8)` with one decimal place, so the screen shows `Distance: 10.0 m`.

Use `print(f"Distance: {distance((0, 0), (6, 8)):.1f} m")`
=== starter
import math

def distance(p, q):
    return math.hypot(q[0] - p[0], q[1] - p[1])

=== expected
Distance: 10.0 m
=== solution
import math

def distance(p, q):
    return math.hypot(q[0] - p[0], q[1] - p[1])

print(f"Distance: {distance((0, 0), (6, 8)):.1f} m")
```

---

## 🎯 Your turn, step 2: loop over neighbors ✍️

```write
The route has 3 points. Show the total length only: `Total: 20.0 m`.

1. `total = 0`
2. `for i in range(len(route) - 1):`
3. Indented: `total += distance(route[i], route[i + 1])`
4. After the loop: `print(f"Total: {total:.1f} m")`
=== starter
import math

def distance(p, q):
    return math.hypot(q[0] - p[0], q[1] - p[1])

route = [(0, 0), (6, 8), (6, 18)]
=== expected
Total: 20.0 m
=== solution
import math

def distance(p, q):
    return math.hypot(q[0] - p[0], q[1] - p[1])

route = [(0, 0), (6, 8), (6, 18)]
total = 0
for i in range(len(route) - 1):
    total += distance(route[i], route[i + 1])
print(f"Total: {total:.1f} m")
```

The challenge adds a line for each leg inside the loop, like the step-through.

---

## Find the bug 🐛

This crashes with an `IndexError` on the last trip around. Which line?

```bug
route = [(0, 0), (30, 40), (30, 100)]
total = 0
!for i in range(len(route)):
    total += distance(route[i], route[i + 1])
? On the last trip, i is 2, so route[i + 1] is route[3], which doesn't exist. Loop over range(len(route) - 1) so it stops at the last leg.
```

---

## Which way to point? Heading

A compass **heading** is measured in degrees clockwise from north: 0 is north, 90 is east, 180 is south, 270 is west.

```python
def heading(p, q):
    dx = q[0] - p[0]
    dy = q[1] - p[1]
    return math.degrees(math.atan2(dx, dy)) % 360
```

`math.atan2` works out the angle, `math.degrees` turns it into degrees, and `% 360` keeps it between 0 and 360. You don't need to memorize this one. Pilots and ground stations use it constantly, though.

---

## Try it: plan a route ▶

Add waypoints to the route and watch the legs and headings change.

```try
import math

def distance(p, q):
    return math.hypot(q[0] - p[0], q[1] - p[1])

def heading(p, q):
    return math.degrees(math.atan2(q[0] - p[0], q[1] - p[1])) % 360

route = [(0, 0), (0, 100), (100, 100), (100, 0)]
for i in range(len(route) - 1):
    a, b = route[i], route[i + 1]
    print(f"Leg {i + 1}: {distance(a, b):.0f} m, heading {heading(a, b):.0f}")
```

---

## Real GPS: latitude and longitude

Real drones use GPS coordinates in degrees, and the Earth is round, so grid math isn't quite right over long distances. Drone software uses the **haversine formula** instead. Here it is, so you've seen it:

```python
def gps_distance(lat1, lon1, lat2, lon2):
    r = 6371000  # Earth's radius in meters
    p1, p2 = math.radians(lat1), math.radians(lat2)
    dp = p2 - p1
    dl = math.radians(lon2 - lon1)
    a = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * r * math.asin(math.sqrt(a))
```

For drone-sized distances (a few hundred meters), the grid math and the haversine math come out almost the same.

---

## Fill in the blanks ✏️

```blanks
[[import]] math
def distance(p, q):
    return math.[[hypot]](q[0] - p[0], q[1] - p[1])
```

---

## Exercise: route length 📏

The starter code has a route and the `distance` function. Display each leg, then the total. The output must be exactly:

```expected
Leg 1: 50.0 m
Leg 2: 60.0 m
Leg 3: 30.0 m
Total route: 140.0 m
```

**How:**

1. Start `total = 0`.
2. Loop with `for i in range(len(route) - 1):`.
3. Inside: work out `d = distance(route[i], route[i + 1])`, add it to `total`, and print `f"Leg {i + 1}: {d:.1f} m"`.
4. After the loop, print the total with one decimal place.

Stuck? Press **💡 Hint** for the next line to type.

---

## Python Lesson 11 complete! 🎉

```match
import math = Loads Python's math toolbox
(30, 40) = A tuple holding a waypoint
math.hypot = Straight-line distance from east and north
heading = Degrees clockwise from north
haversine = Distance between two GPS points
```

**Next up:** reading real flight logs.
