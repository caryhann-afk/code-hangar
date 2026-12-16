# Lua Lesson 2: Decisions and Loops 🔁

Flight scripts make decisions all the time: is the battery low? Is the drone too far away? In this lesson you'll learn how Lua decides and repeats.

By the end of this lesson, you'll:

- write `if`, `elseif`, and `else`
- compare values, including Lua's "not equal" sign `~=`
- repeat code with `for` and `while`
- read numbers from the Program input box with `io.read`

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
