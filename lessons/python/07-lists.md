# Python Lesson 7: Lists 📋

In C, an array had a fixed size, and you had to track its length yourself. Python's **list** grows and shrinks as you need, knows its own length, and comes with built-in tools for the jobs you used to write loops for.

## 🎯 What you'll learn

By the end of this lesson, you'll take a list of five altitude readings and summarize the flight:

```text
Readings: 5
Max altitude: 117 m
Average: 56.6 m
```

In C, each of those took a loop. In Python, each is one short line.

The plan:

1. Make a list and grab items by position.
2. Add items with `.append()` and loop over a list.
3. Meet the helpers `len`, `max`, `min`, and `sum`.
4. Step through a summary.
5. Practice, then do the flight summary.

---

## Making a list

Square brackets, items separated by commas:

```python
altitudes = [12, 48, 117, 86, 20]
names = ["Hawk", "Bolt", "Kite"]
```

Indexes start at 0, just like C:

```python
# 12
print(altitudes[0])
# 117
print(altitudes[2])
```

---

## Negative indexes

Python lets you count from the **end** with negative numbers:

```python
# 20, the last item
print(altitudes[-1])
# 86, second to last
print(altitudes[-2])
```

No more `altitudes[n - 1]`. Just use `[-1]`.

---

## Quick check

```quiz
With waypoints = [5, 10, 15, 20], what is waypoints[-1]?
- 5
- 15
* 20
- An error
? Right! -1 means "the last item." It works no matter how long the list is.
```

---

## Growing a list

`.append()` adds an item to the end. `len()` tells you how many items there are:

```python
route = []
route.append(5)
route.append(12)
route.append(7)
# [5, 12, 7]
print(route)
# 3
print(len(route))
```

You'll use this pattern constantly: start with an empty list, then append readings as they come in.

---

## Looping over a list

Instead of looping over indexes, loop over the **items** directly:

```python
for alt in altitudes:
    print(f"{alt} m")
```

Read it as "for each alt in altitudes." Compare that to C's `for (int i = 0; i < 5; i++) { ... altitudes[i] ... }`.

---

## 🆕 Meet the words: `len`, `max`, `min`, `sum`

- **`len`** means "**len**gth": how many items. **`max`** and **`min`**: the biggest and smallest. **`sum`**: all of them added up.
- **Kind of word:** built-in Python functions.
- **Why they exist:** in C you wrote a loop for each of these (remember "biggest so far"?). Python has them built in.
- **Read it out loud:** `max(altitudes)` → "the biggest of the altitudes."

---

## Built-in helpers

Remember writing a loop to find the highest altitude in C Lesson 15? Python has it built in:

| Code | Result |
| --- | --- |
| `len(altitudes)` | `5` |
| `max(altitudes)` | `117` |
| `min(altitudes)` | `12` |
| `sum(altitudes)` | `283` |

---

## Predict it 🔮

```predict
legs = [300, 450, 250]
legs.append(500)
print(len(legs))
print(sum(legs))
print(legs[-1])
===
4
1500
500
```

---

## 🎯 Goal: summarize a short list

We want:

```text
Count: 3
Total: 60
Average: 20.0
```

The plan in plain English:

1. Make a list of three readings.
2. Show how many there are, and their total.
3. The average is the total divided by how many.

## Step through it 👣

Tap **Next**.

```walk
readings = [10, 20, 30]
print(f"Count: {len(readings)}")
print(f"Total: {sum(readings)}")
average = sum(readings) / len(readings)
print(f"Average: {average}")
===
1 | Make a list of 3 numbers. | readings = [10, 20, 30] |
2 | `len` counts the items: 3. | readings = [10, 20, 30] | Count: 3
3 | `sum` adds them: 10 + 20 + 30 = 60. | readings = [10, 20, 30] | Count: 3\nTotal: 60
4 | 60 ÷ 3 = 20.0. (Python's `/` always gives a decimal.) | readings = [10, 20, 30], average = 20.0 | Count: 3\nTotal: 60
5 | Show it. | readings = [10, 20, 30], average = 20.0 | Count: 3\nTotal: 60\nAverage: 20.0
```

---

## 🎯 Your turn, step 1: the helpers ✍️

```write
The starter has a list of speeds. Show how many there are and the fastest, so the screen shows `Count: 4`, then `Fastest: 14`.

1. `print(f"Count: {len(speeds)}")`
2. `print(f"Fastest: {max(speeds)}")`
=== starter
speeds = [8, 14, 11, 9]
=== expected
Count: 4
Fastest: 14
=== solution
speeds = [8, 14, 11, 9]
print(f"Count: {len(speeds)}")
print(f"Fastest: {max(speeds)}")
```

---

## 🎯 Your turn, step 2: an average ✍️

```write
Work out the average speed and show it with one decimal place: `Average: 10.5`.

1. `average = sum(speeds) / len(speeds)`
2. `print(f"Average: {average:.1f}")`
=== starter
speeds = [8, 14, 11, 9]
=== expected
Average: 10.5
=== solution
speeds = [8, 14, 11, 9]
average = sum(speeds) / len(speeds)
print(f"Average: {average:.1f}")
```

The challenge puts all three together.

---

## Find the bug 🐛

This crashes. Which line?

```bug
altitudes = [12, 48, 117]
!print(altitudes[3])
? With 3 items, the indexes are 0, 1, and 2. altitudes[3] is past the end, and Python stops with an IndexError. Use altitudes[2], or better, altitudes[-1].
```

At least Python *stops* with a clear error. In C, going past the end gave you junk with no warning.

---

## Slices

A **slice** grabs part of a list: `list[start:stop]`, stopping before `stop` (like `range`):

```python
altitudes = [12, 48, 117, 86, 20]
# [12, 48, 117], the first three
print(altitudes[0:3])
# [86, 20], the last two
print(altitudes[-2:])
```

---

## Try it: a growing flight log ▶

Add more readings with `.append()`, then run it.

```try
readings = []
readings.append(10)
readings.append(35)
readings.append(60)
for r in readings:
    print(f"Reading: {r} m")
print(f"Highest: {max(readings)} m")
```

---

## Fill in the blanks ✏️

```blanks
route = [5, 12, 7]
route.[[append]](9)
for wp [[in]] route:
    print(wp)
print([[len]](route))
```

---

## Exercise: flight summary 📊

The starter code has a list of altitude readings. Display exactly:

```expected
Readings: 5
Max altitude: 117 m
Average: 56.6 m
```

**How:**

1. Print the number of readings with `len(altitudes)`.
2. Print the highest with `max(altitudes)`.
3. The average is `sum(altitudes) / len(altitudes)`. Print it with one decimal place: `{average:.1f}`.

Stuck? Press **💡 Hint** for the next line to type.

---

## Python Lesson 7 complete! 🎉

```match
[12, 48, 117] = A list of three items
[-1] = The last item
.append(x) = Adds x to the end
len(list) = How many items
list[0:3] = A slice: the first three items
```

**Next up:** strings, and how to pull numbers out of a telemetry message.
