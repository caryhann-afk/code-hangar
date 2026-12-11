# Python Lesson 5: Loops 🔁

Python has `while` and `for`, like C, but its `for` loop is simpler and more powerful.

By the end of this lesson, you'll:

- write `while` loops
- count with `for` and `range()`
- steer loops with `break` and `continue`

---

## while

Same idea as C, without the parentheses and braces:

```python
count = 5
while count > 0:
    print(count)
    count -= 1
print("Liftoff!")
```

Remember, there's no `count--` in Python. Use `count -= 1`.

---

## for with range()

C's counting loop:

```c
for (int i = 1; i <= 4; i++) {
    printf("Motor %d: OK\n", i);
}
```

Python's:

```python
for motor in range(1, 5):
    print(f"Motor {motor}: OK")
```

**`range(1, 5)`** counts 1, 2, 3, 4. It **stops before** the second number. That trips everyone up at first, so here's the rule again: the end number is never included.

- `range(5)` counts 0, 1, 2, 3, 4.
- `range(1, 5)` counts 1, 2, 3, 4.
- `range(10, 51, 10)` counts 10, 20, 30, 40, 50. The third number is the step.

---

## Quick check

```quiz
What does range(1, 4) count?
- 1, 2, 3, 4
* 1, 2, 3
- 0, 1, 2, 3
- 1, 4
? Right! range stops BEFORE the end number. To include 4, you'd write range(1, 5).
```

---

## Predict it 🔮

```predict
for alt in range(10, 41, 10):
    print(f"Passing {alt} m")
print("Level")
===
Passing 10 m
Passing 20 m
Passing 30 m
Passing 40 m
Level
```

---

## Counting down

Give `range` a negative step:

```python
for n in range(5, 0, -1):
    print(n)
```

That counts 5, 4, 3, 2, 1. It stops before 0.

---

## break and continue

These work exactly like C:

- **`break`** ends the loop right now.
- **`continue`** skips the rest of this trip and goes to the next one.

`while True:` is Python's version of C's `while (1)`: a loop that runs until a `break`.

```python
battery = 100
while True:
    battery -= 15
    if battery <= 30:
        print("Low battery! Returning home.")
        break
    print(f"Battery: {battery}")
```

---

## Find the bug 🐛

This loop should check motors 1 to 4, but it only checks 1 to 3. Which line?

```bug
!for motor in range(1, 4):
    print(f"Motor {motor}: OK")
? range stops before its end number, so range(1, 4) is 1, 2, 3. It needs to be range(1, 5).
```

---

## Try it: skip a waypoint ▶

Waypoint 3 is blocked, so the drone skips it. Try skipping a different one, or change `continue` to `break` and see what happens.

```try
for waypoint in range(1, 6):
    if waypoint == 3:
        print("Skipping waypoint 3")
        continue
    print(f"Flying to waypoint {waypoint}")
```

---

## Adding things up

A running total works just like C:

```python
total = 0
for leg in range(1, 4):
    total += leg * 100
print(f"Total: {total} m")
```

---

## Fill in the blanks ✏️

A takeoff countdown from 5.

```blanks
for n in [[range]](5, 0, [[-1]]):
    print(n)
print("Liftoff!")
```

---

## Exercise: climb table 📈

The drone climbs 3 meters every second. Use a `for` loop to show its altitude for the first 5 seconds. The output must be exactly:

```expected
Second 1: 3 m
Second 2: 6 m
Second 3: 9 m
Second 4: 12 m
Second 5: 15 m
```

**How:**

1. Write `for second in range(1, 6):` (remember, range stops before 6).
2. Inside, print an f-string using `second` and `3 * second`.

---

## Python Lesson 5 complete! 🎉

Module 1 done! You can now write everything from the first half of the C track in Python.

```match
range(1, 5) = Counts 1, 2, 3, 4
range(5, 0, -1) = Counts down 5, 4, 3, 2, 1
while True = Loops until a break
break = Ends the loop right now
continue = Skips to the next trip around
```

**Next up:** functions.
