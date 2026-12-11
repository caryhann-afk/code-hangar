# Python Lesson 7: Lists 📋

In C, an array had a fixed size, and you had to track its length yourself. Python's **list** grows and shrinks as you need, knows its own length, and comes with built-in tools for the jobs you used to write loops for.

By the end of this lesson, you'll:

- make lists and grab items by index
- add items with `.append()`
- loop over a list directly
- use `len`, `max`, `min`, and `sum`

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
