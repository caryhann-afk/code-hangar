# Lua Lesson 7: Reading the Vehicle 📡

A script is only useful if it knows what the drone is doing. ArduPilot gives scripts objects for each part of the vehicle, and you call their methods with the colon from Lesson 5.

## 🎯 What you'll learn

By the end of this lesson, your script will report the drone's altitude, distance from home, and battery every 2 seconds, and wait politely until it's armed:

```text
0.0s [INFO] Waiting to arm
2.0s [INFO] Alt 3 m, 0 m from home, battery 98%
...
14.0s [INFO] Alt 30 m, 15 m from home, battery 74%
```

The plan:

1. Read the battery with `battery`.
2. Check whether the drone is armed with `arming`.
3. Get position and altitude with `ahrs`.
4. Step through one run of `update`, guarding against `nil`.
5. Practice, then write the telemetry report.

---

## 🆕 Meet the words: `battery`, `arming`, `ahrs`

- These are **objects** ArduPilot hands every script, one for each part of the drone. You call their methods with the colon from Lesson 5.
- **`battery`** knows the battery's charge. **`arming`** knows whether the motors are live. **`ahrs`** (Attitude and Heading Reference System) knows where the drone is.
- **`nil`** means "no value." Some methods give `nil` when ArduPilot doesn't know yet (like before GPS has a fix), so careful scripts check first.

---

## The battery

```lua
local pct = battery:capacity_remaining_pct(0)
local volts = battery:voltage(0)
```

The `0` is the battery **instance**. A drone can have several batteries, numbered from 0. Most have one.

`capacity_remaining_pct` gives a whole-number percent. It can return `nil` if ArduPilot doesn't know the battery's capacity, so careful scripts check first.

---

## Armed or not

```lua
if arming:is_armed() then
    gcs:send_text(6, "Motors are live")
end
```

`arming:is_armed()` returns `true` or `false`. Many scripts do nothing at all until the drone is armed.

---

## Quick check

```quiz
Why does the script check  if loc then  before using the location?
- Lua requires an if before every method call
* ahrs:get_location() returns nil until there's a position estimate, and using nil crashes the script
- It makes the script run faster
- The location is only available on odd seconds
? Right! Before the GPS and position estimate are ready, get_location gives nil. Calling a method on nil stops the script with an error, so ArduPilot's own examples always check.
```

---

## Position and altitude

`ahrs` is the part of ArduPilot that works out where the drone is (it stands for Attitude and Heading Reference System).

```lua
local loc = ahrs:get_location()
local home = ahrs:get_home()
```

Both give **Location** objects with methods of their own:

| Method | Gives |
|---|---|
| `loc:lat()`, `loc:lng()` | latitude and longitude, in degrees times 10,000,000 |
| `loc:alt()` | altitude above sea level, in **centimetres** |
| `loc:get_distance(other)` | metres between two locations, along the ground |

So the height above home in metres is `(loc:alt() - home:alt()) / 100`.

---

## Predict it 🔮

The simulator arms at 1 s and climbs 3 m every second.

```predict
sim.duration = 3
local function update()
    local loc = ahrs:get_location()
    local home = ahrs:get_home()
    print(tostring(arming:is_armed()), (loc:alt() - home:alt()) // 100)
    return update, 1000
end
return update, 1000
===
true	0
true	3
true	6
```

---

## Fill in the blanks ✏️

Finish the line that works out the distance from home.

```blanks
local loc = ahrs:get_location()
local home = ahrs:get_home()
local dist = loc[[:]]get_distance([[home]])
print(dist)
```

---

## 🎯 Goal: one run of update

At 2 seconds into the flight, we want:

```text
2.0s [INFO] Battery 98%
```

The plan in plain English: **if** the drone isn't armed, check back later. Otherwise, read the battery, and **if** it isn't `nil`, report it.

## Step through it 👣

Tap **Next**.

```walk
local function update()
    if not arming:is_armed() then
        return update, 2000
    end
    local pct = battery:capacity_remaining_pct(0)
    if pct ~= nil then
        gcs:send_text(6, string.format("Battery %d%%", pct))
    end
    return update, 2000
end
===
1 | 2 seconds into the flight, ArduPilot calls `update`. | time = 2.0 s |
2 | Ask the `arming` object. The drone armed at 1 second, so `not` armed is false. Skip this block. | time = 2.0 s |
5 | Ask battery number 0 how full it is. | time = 2.0 s, pct = 98 |
6 | `~=` means "not equal." It isn't `nil`, so it's safe to use. | time = 2.0 s, pct = 98 |
7 | Send it. `%d` is the number; `%%` is a real percent sign. | time = 2.0 s, pct = 98 | 2.0s [INFO] Battery 98%
9 | Check back in 2 seconds. | time = 2.0 s | 2.0s [INFO] Battery 98%
```

---

## 🎯 Your turn, step 1: armed or not ✍️

```write
Every second, starting right away, send `Not armed` or `Armed` (INFO). In this 2-second run it should show `0.0s [INFO] Not armed`, then `Armed` at 1.0s and 2.0s.

1. `if not arming:is_armed() then`
2. `gcs:send_text(6, "Not armed")`
3. `else` then `gcs:send_text(6, "Armed")` then `end`
=== starter
sim.duration = 2

local function update()
    return update, 1000
end

return update()
=== expected
0.0s [INFO] Not armed
1.0s [INFO] Armed
2.0s [INFO] Armed
=== solution
sim.duration = 2

local function update()
    if not arming:is_armed() then
        gcs:send_text(6, "Not armed")
    else
        gcs:send_text(6, "Armed")
    end
    return update, 1000
end

return update()
```

---

## 🎯 Your turn, step 2: report the battery ✍️

```write
Read the battery and send it: `2.0s [INFO] Battery 98%`.

1. `local pct = battery:capacity_remaining_pct(0)`
2. `gcs:send_text(6, string.format("Battery %d%%", pct))`
=== starter
sim.duration = 2

local function update()
    return update, 2000
end

return update, 2000
=== expected
2.0s [INFO] Battery 98%
=== solution
sim.duration = 2

local function update()
    local pct = battery:capacity_remaining_pct(0)
    gcs:send_text(6, string.format("Battery %d%%", pct))
    return update, 2000
end

return update, 2000
```

The challenge combines these, and adds the altitude and distance from home, read from `ahrs`.

---

## Find the bug 🐛

The ground station shows altitudes like `3000 m` when the drone is at 30 m. Which line?

```bug
local function update()
    local loc = ahrs:get_location()
    local home = ahrs:get_home()
!    local alt = loc:alt() - home:alt()
    gcs:send_text(6, string.format("Alt %.0f m", alt))
    return update, 1000
end
return update, 1000
? loc:alt() is in centimetres, so the difference is centimetres too. Divide by 100 to get metres.
```

---

## Try it ▶

This reports the voltage and height while armed. Try `sim.battery_start = 40`, or `sim.climb_rate = 5`.

```try
sim.duration = 8

local function update()
    if not arming:is_armed() then
        return update, 1000
    end
    local loc = ahrs:get_location()
    local home = ahrs:get_home()
    local alt = (loc:alt() - home:alt()) / 100
    gcs:send_text(6, string.format("%.2f V, %.0f m up", battery:voltage(0), alt))
    return update, 1000
end

return update, 1000
```

---

## Match them up 🧩

```match
battery:capacity_remaining_pct(0) = Percent left in the first battery
arming:is_armed() = True when the motors are live
ahrs:get_home() = Where the drone took off from
loc:alt() = Height above sea level in centimetres
loc:get_distance(home) = Metres along the ground from home
```

---

## Exercise: telemetry report 📊

Write a script that runs for 14 seconds and, every 2 seconds starting straight away:

- sends `Waiting to arm` (INFO) when the drone isn't armed
- otherwise sends the altitude, distance from home, and battery

Check that `loc` and `home` aren't `nil` before using them. It should print exactly:

```expected
0.0s [INFO] Waiting to arm
2.0s [INFO] Alt 3 m, 0 m from home, battery 98%
4.0s [INFO] Alt 9 m, 0 m from home, battery 94%
6.0s [INFO] Alt 15 m, 0 m from home, battery 90%
8.0s [INFO] Alt 21 m, 0 m from home, battery 86%
10.0s [INFO] Alt 27 m, 0 m from home, battery 82%
12.0s [INFO] Alt 30 m, 5 m from home, battery 78%
14.0s [INFO] Alt 30 m, 15 m from home, battery 74%
```

**Hint:** format it with `string.format("Alt %.0f m, %.0f m from home, battery %d%%", alt, dist, pct)`.

Stuck? Press **💡 Hint** for the next line to type.
