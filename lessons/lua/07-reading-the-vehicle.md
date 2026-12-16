# Lua Lesson 7: Reading the Vehicle 📡

A script is only useful if it knows what the drone is doing. ArduPilot gives scripts objects for each part of the vehicle, and you call their methods with the colon from Lesson 5.

By the end of this lesson, you'll:

- read the battery with `battery`
- check whether the drone is armed with `arming`
- get the position, altitude, and distance from home with `ahrs`
- guard against `nil` before using a value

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
