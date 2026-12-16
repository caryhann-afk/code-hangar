# Lua Lesson 8: Taking Action 🕹️

Reading the drone is half the job. Scripts can also **act**: change flight mode, read settings the pilot chose, and stop themselves when the job is done.

By the end of this lesson, you'll:

- change flight mode with `vehicle:set_mode`
- read the pilot's settings with `param:get`
- use a flag so an action happens only once
- stop a script by returning nothing

---

## Flight modes are numbers

Inside ArduPilot, every flight mode has a number. A few Copter modes:

| Number | Mode |
|---|---|
| 3 | AUTO (fly the mission) |
| 5 | LOITER (hold position) |
| 6 | RTL (return to launch) |
| 9 | LAND |

```lua
local MODE_RTL = 6
if vehicle:get_mode() ~= MODE_RTL then
    vehicle:set_mode(MODE_RTL)
end
```

Giving the numbers names in capital letters, like `MODE_RTL`, makes the script readable. `set_mode` returns `true` if the vehicle accepted the change.

Plane and Rover use **different** numbers for their modes, so always check the list for your vehicle type.

---

## Quick check

```quiz
Why does a script check get_mode() before calling set_mode(MODE_RTL)?
- set_mode crashes if the mode is already RTL
* Calling it every second would fight the pilot, who might switch to another mode on purpose
- get_mode has to be called first to unlock set_mode
- It doesn't matter at all
? Right! A script that sets a mode over and over takes control away from the pilot. Scripts act once, or only when something has changed.
```

---

## Settings the pilot can change

Scripts shouldn't have their limits stuck in the code. ArduPilot gives scripts six spare parameters, **`SCR_USER1`** to **`SCR_USER6`**, that a pilot can set in Mission Planner without editing the script:

```lua
local limit = param:get("SCR_USER1")
```

`param:get` returns `nil` for a name that doesn't exist, so check it like any other value. `param:set("SCR_USER1", 25)` changes one. In this lesson's simulator, `param:set` at the top stands in for the pilot setting it.

---

## Doing it once

Variables outside `update` keep their values between runs (Lesson 6). A **flag** remembers that something already happened:

```lua
local warned = false

local function update()
    if battery:capacity_remaining_pct(0) < 50 and not warned then
        gcs:send_text(4, "Battery under 50%")
        warned = true
    end
    return update, 1000
end
```

Without the flag, the warning would repeat every second for the rest of the flight.

---

## Predict it 🔮

```predict
sim.duration = 4
local count = 0
local function update()
    count = count + 1
    if count == 2 then
        print("mode set: " .. tostring(vehicle:set_mode(5)))
    end
    print(count, vehicle:get_mode())
    return update, 1000
end
return update, 1000
===
1	3
mode set: true
2	5
3	5
4	5
```

---

## Stopping the script

When `update` returns **nothing**, ArduPilot doesn't schedule it again and the script ends:

```lua
if job_done then
    gcs:send_text(6, "Script finished")
    return
end
return update, 1000
```

---

## Find the bug 🐛

The pilot gets a new "Too far" warning every second after the drone crosses 50 m. Which line is missing something?

```bug
local warned = false
local function update()
    local dist = ahrs:get_location():get_distance(ahrs:get_home())
!    if dist > 50 then
        gcs:send_text(4, "Too far")
        warned = true
    end
    return update, 1000
end
return update, 1000
? The flag is set but never checked. The test should be if dist > 50 and not warned then.
```

---

## Fill in the blanks ✏️

Finish the script so it switches to LOITER once the drone is 10 m from home, then stops.

```blanks
sim.duration = 20
local function update()
    local dist = ahrs:get_location():get_distance(ahrs:get_home())
    if dist >= 10 then
        vehicle:set_mode([[5]])
        gcs:send_text(6, "Holding position")
        [[return]]
    end
    return update, 1000
end
return update, 1000
```

---

## Try it ▶

This switches to LAND when the battery reaches the percent in `SCR_USER2`. Change the setting, or `sim.battery_drain`, and watch when it lands.

```try
sim.duration = 30
param:set("SCR_USER2", 70)

local MODE_LAND = 9
local landing = false

local function update()
    local pct = battery:capacity_remaining_pct(0)
    local limit = param:get("SCR_USER2")
    if pct <= limit and not landing then
        vehicle:set_mode(MODE_LAND)
        gcs:send_text(2, string.format("Battery %d%%, landing now", pct))
        landing = true
    end
    if landing and not arming:is_armed() then
        gcs:send_text(6, "Landed and disarmed")
        return
    end
    return update, 1000
end

return update, 1000
```

---

## Match them up 🧩

```match
vehicle:set_mode(6) = Asks a Copter to return to launch
vehicle:get_mode() = The number of the current flight mode
param:get("SCR_USER1") = Reads a setting the pilot can change
warned = true = Remembers that something already happened
return (with nothing) = Ends the script
```

---

## Exercise: a simple geofence 🚧

Write a geofence script. The fence distance comes from `SCR_USER1`, which the starter sets to 25 m.

- When the script loads, send `Fence script loaded, limit 25 m` (INFO), reading the number from the parameter.
- Every second while armed, check the distance from home.
- The first time it's over the limit: switch to RTL and send `Fence: 30 m from home, returning` as a WARNING (with the real distance).
- After that, when the drone is back over home (distance 0), send `Back over home, landing` (INFO) and stop the script.

It should print exactly:

```expected
0.0s [INFO] Fence script loaded, limit 25 m
17.0s [WARNING] Fence: 30 m from home, returning
23.0s [INFO] Back over home, landing
```
