# Lua Lesson 2: Decisions and Loops 🔁

Flight scripts make decisions all the time: is the battery low? Is the drone too far away? In this lesson you'll learn how Lua decides and repeats.

## 🎯 What you'll learn

By the end of this lesson, you'll read a list of battery readings, label each one, and find the lowest:

```text
Minute 1: 92 percent OK
...
Minute 5: 19 percent RTL
Lowest: 19
```

The plan:

1. Write `if`, `elseif`, and `else` with Lua's `then` and `end`.
2. Learn Lua's comparisons, including `~=`.
3. Repeat with `for` and `while`.
4. Read numbers until the input runs out, and step through it.
5. Practice, then do the battery log.

---

## 🆕 Meet the words: `then`, `elseif`, `end`

- **`then`** starts the block after a question, and **`end`** closes it. Lua uses words where C uses braces.
- **`elseif`** (one word) means "otherwise, if."
- **Kind of word:** Lua keywords.
- **Read it out loud:** `if battery < 20 then ... end` → "If the battery is under 20, then do this. End."

---

## if, elseif, else

```lua
local battery = 18

if battery < 20 then
    print("Return to launch")
elseif battery < 40 then
    print("Battery low")
else
    print("Battery OK")
end
```

Lua uses words where C uses braces:

- `then` starts the block, `end` finishes the whole `if`
- `elseif` is one word
- indenting is for people. Lua only cares about `then` and `end`.

---

## Comparing

| Sign | Means |
|---|---|
| `==` | equal |
| `~=` | **not equal** (C and Python use `!=`) |
| `<` `>` `<=` `>=` | less, greater, and so on |

Combine tests with the words **`and`**, **`or`**, and **`not`**:

```lua
if armed and altitude > 120 then
    print("Too high!")
end
```

---

## Quick check

```quiz
In Lua, which values count as false in an if?
- 0, the empty string "", and nil
- Only 0
* Only false and nil
- Anything that isn't a number
? Right! In Lua, only false and nil are false. 0 and "" count as true, which is different from C and Python. It matters when ArduPilot gives you a number or nil: check for nil, not for 0.
```

---

## Predict it 🔮

```predict
local satellites = 0
if satellites then
    print("satellites has a value")
end
if satellites ~= 0 then
    print("GPS ready")
else
    print("No GPS yet")
end
===
satellites has a value
No GPS yet
```

---

## for loops

```lua
for i = 1, 5 do
    print("Waypoint " .. i)
end
```

`for i = 1, 5` counts 1, 2, 3, 4, 5. Both ends are included. A third number sets the step:

```lua
for t = 10, 0, -2 do      -- 10, 8, 6, 4, 2, 0
    print(t)
end
```

---

## while loops

`while` repeats as long as its test is true:

```lua
local altitude = 0
while altitude < 30 do
    altitude = altitude + 10
    print("Climbing: " .. altitude)
end
```

Lua has no `++` or `+=`. Write `altitude = altitude + 10`.

---

## Find the bug 🐛

This countdown should print 3, 2, 1, then `Liftoff`. Which line is wrong?

```bug
local count = 3
while count > 0 do
    print(count)
!    count = count + 1
end
print("Liftoff")
? count goes up instead of down, so count > 0 is always true and the loop never ends. It should be count = count - 1.
```

---

## Reading input

`io.read("n")` reads the next **number** from the Program input box. `io.read("l")` reads the next **line** as text. Both give `nil` when there's nothing left to read, which makes this a neat loop:

```lua
local reading = io.read("n")
while reading do
    print("Got " .. reading)
    reading = io.read("n")
end
```

---

## 🎯 Goal: read until the input runs out

The input box has `40 130`. We want:

```text
40 m: OK
130 m: too high
```

## Step through it 👣

Tap **Next**.

```walk
local alt = io.read("n")
while alt do
    if alt > 121 then
        print(alt .. " m: too high")
    else
        print(alt .. " m: OK")
    end
    alt = io.read("n")
end
===
1 | Read the first number: 40. | alt = 40 |
2 | `while alt do`: a number counts as true, so the loop runs. | alt = 40 |
3 | Is 40 > 121? No. | alt = 40 |
6 | Take the `else` branch. | alt = 40 | 40 m: OK
8 | Read the next number: 130. | alt = 130 | 40 m: OK
3 | Is 130 > 121? **Yes.** | alt = 130 | 40 m: OK
4 | Show it. | alt = 130 | 40 m: OK\n130 m: too high
8 | Nothing left, so `io.read` gives `nil`. | alt = nil | 40 m: OK\n130 m: too high
2 | `nil` counts as false, so the loop stops. | alt = nil | 40 m: OK\n130 m: too high
```

---

## 🎯 Your turn, step 1: a three-way choice ✍️

The input for this one is `15`.

```write input=15
Read the wind speed and show the right message. With `15`, it should show `Breezy`.

1. `local wind = io.read("n")`
2. `if wind > 25 then print("Too windy")`
3. `elseif wind > 10 then print("Breezy")`
4. `else print("Calm") end`
=== starter
-- Read the wind speed, then decide.
=== expected
Breezy
=== solution
local wind = io.read("n")
if wind > 25 then
    print("Too windy")
elseif wind > 10 then
    print("Breezy")
else
    print("Calm")
end
```

---

## 🎯 Your turn, step 2: count the readings ✍️

The input for this one is `5 8 2`.

```write input=5 8 2
Read every number and count them, then show `Count: 3`.

1. Inside the loop, before reading the next number: `count = count + 1`
2. After the loop's `end`: `print("Count: " .. count)`
=== starter
local count = 0
local n = io.read("n")
while n do
    n = io.read("n")
end
=== expected
Count: 3
=== solution
local count = 0
local n = io.read("n")
while n do
    count = count + 1
    n = io.read("n")
end
print("Count: " .. count)
```

The challenge reads the same way, labels each reading with an `if`/`elseif`/`else`, and keeps the lowest.

---

## Try it ▶

This reads altitudes until the input runs out. Edit the numbers in the box, or the 121 m limit, and run it again.

```try input=40\n95\n130\n60
local count = 0
local alt = io.read("n")
while alt do
    count = count + 1
    if alt > 121 then
        print(alt .. " m: too high")
    else
        print(alt .. " m: OK")
    end
    alt = io.read("n")
end
print("Readings: " .. count)
```

---

## Put it in order 🧩

Arrange the lines to print the odd waypoints 1, 3, 5.

```order
for i = 1, 5, 2 do
    print("Waypoint " .. i)
end
```

---

## Exercise: battery log 🔋

The Program input box holds battery readings taken once a minute: `92 71 48 33 19`. Write a program that reads them all and prints exactly:

```expected
Minute 1: 92 percent OK
Minute 2: 71 percent OK
Minute 3: 48 percent LOW
Minute 4: 33 percent LOW
Minute 5: 19 percent RTL
Lowest: 19
```

**How:**

1. Keep a `minute` counter and a `lowest` value (start it at `100`).
2. Loop with `io.read("n")` like the Try it example.
3. Label each reading: under 20 is `RTL`, under 50 is `LOW`, anything else is `OK`.
4. Update `lowest` when a reading is smaller, and print it after the loop.

Stuck? Press **💡 Hint** for the next line to type.
