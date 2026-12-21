# Lua Lesson 9: A Battery Watchdog 🏁

Final project! You'll write a complete ArduPilot script that watches the battery for the whole flight and steps in, one stage at a time, as it runs down. Scripts like this are some of the most common ones pilots put on their drones.

By the end of this lesson, you'll:

- combine everything from this track into one script
- track a script's progress through **stages**
- notice when the drone arms and when it lands

---

## 🎯 What you'll learn

By the end of this lesson, you'll write a battery watchdog that steps in one stage at a time as the battery runs down:

```text
1.0s [INFO] Watchdog: armed, watching the battery
11.0s [WARNING] Battery 60%: plan to head back
19.0s [WARNING] Battery 44%: returning home
26.0s [CRITICAL] Battery 30%: landing now
36.0s [INFO] Watchdog: landed, script finished
```

The plan:

1. See the watchdog's plan.
2. Use one **stage** number instead of several flags.
3. Step through the stage checks.
4. Practice stages on plain numbers.
5. Write the full watchdog.

---

## The plan

The watchdog has three limits, each a parameter the pilot can change:

| Parameter | Percent | Action |
|---|---|---|
| `SCR_USER1` | 60 | WARNING: plan to head back |
| `SCR_USER2` | 45 | WARNING, and switch to RTL |
| `SCR_USER3` | 30 | CRITICAL, and switch to LAND right where it is |

It also announces when the drone arms, and stops itself after the drone lands and disarms.

---

## Stages instead of flags

With three actions, three separate flags get messy. One number does the job:

```lua
local stage = 0    -- 0 normal, 1 warned, 2 returning, 3 landing
```

Each action only happens if the stage is **lower** than that action's stage, then raises it. So every action happens once, and always in order. If the battery somehow dropped straight from 70 to 25, the script would skip ahead to landing.

That's why the checks go from **most serious to least**: the landing check comes first.

---

## Quick check

```quiz
Why does the landing check (30%) come before the RTL check (45%)?
- Lua checks elseif branches from the bottom up
* At 25%, both tests are true, and the more serious action has to win
- The RTL check would crash at 25%
- Order doesn't matter in an if/elseif chain
? Right! An if/elseif chain runs only the first branch that's true. Putting the most serious check first means a very low battery goes straight to landing.
```

---

## Noticing a change

To announce arming and landing once, compare this run with the last one:

```lua
local was_armed = false

local function update()
    local armed = arming:is_armed()
    if armed and not was_armed then
        gcs:send_text(6, "Armed")
    end
    was_armed = armed
    ...
```

`armed and not was_armed` is only true on the one run where the drone has just armed. Swap them round to catch the moment it disarms.

---

## Predict it 🔮

Each run, the battery is checked against two limits.

```predict
local stage = 0
for _, pct in ipairs({ 70, 50, 40, 20, 10 }) do
    if stage < 2 and pct <= 30 then
        print(pct .. ": land")
        stage = 2
    elseif stage < 1 and pct <= 50 then
        print(pct .. ": RTL")
        stage = 1
    end
end
===
50: RTL
20: land
```

---

## Put it in order 🧩

Arrange the lines so `update` announces arming once, then remembers the state for next time.

```order
local was_armed = false
local function update()
    local armed = arming:is_armed()
    if armed and not was_armed then
        gcs:send_text(6, "Armed")
    end
    was_armed = armed
    return update, 1000
end
return update, 1000
```

---

## 🎯 Goal: stages, most serious first

The same idea, on a list of readings instead of a live drone. We want each stage to trigger once:

```text
58%: plan to head back
44%: return home
```

## Step through it 👣

Tap **Next**.

```walk
local stage = 0
for _, pct in ipairs({ 70, 58, 50, 44, 40 }) do
    if stage < 2 and pct <= 45 then
        print(pct .. "%: return home")
        stage = 2
    elseif stage < 1 and pct <= 60 then
        print(pct .. "%: plan to head back")
        stage = 1
    end
end
===
1 | Stage 0: nothing has happened yet. | stage = 0 |
2 | First reading: 70. | stage = 0, pct = 70 |
3 | Most serious check first: is 70 <= 45? No. | stage = 0, pct = 70 |
6 | Is 70 <= 60? No. Nothing to do. | stage = 0, pct = 70 |
6 | Next reading: 58. Not <= 45, but stage 0 < 1 and 58 <= 60: yes. | stage = 0, pct = 58 |
7 | Warn, and move to stage 1. | stage = 1, pct = 58 | 58%: plan to head back
6 | 50: stage is already 1, so `stage < 1` is false. No repeat warning. | stage = 1, pct = 50 | 58%: plan to head back
3 | 44: stage 1 < 2 and 44 <= 45. | stage = 1, pct = 44 | 58%: plan to head back
4 | Act, and move to stage 2. | stage = 2, pct = 44 | 58%: plan to head back\n44%: return home
3 | 40: stage is 2, so neither check fires. Each stage happened exactly once. | stage = 2, pct = 40 | 58%: plan to head back\n44%: return home
```

---

## 🎯 Your turn: add a stage ✍️

```write
Add a third, most serious stage: at 30 or below, print `30%: land now` and set `stage = 3`. Put it **first**, before the `stage < 2` check.

1. Change the first `if` to `if stage < 3 and pct <= 30 then`, with `print(pct .. "%: land now")` and `stage = 3`
2. Make the old first check an `elseif stage < 2 and pct <= 45 then`
=== starter
local stage = 0
for _, pct in ipairs({ 70, 58, 44, 30 }) do
    if stage < 2 and pct <= 45 then
        print(pct .. "%: return home")
        stage = 2
    elseif stage < 1 and pct <= 60 then
        print(pct .. "%: plan to head back")
        stage = 1
    end
end
=== expected
58%: plan to head back
44%: return home
30%: land now
=== solution
local stage = 0
for _, pct in ipairs({ 70, 58, 44, 30 }) do
    if stage < 3 and pct <= 30 then
        print(pct .. "%: land now")
        stage = 3
    elseif stage < 2 and pct <= 45 then
        print(pct .. "%: return home")
        stage = 2
    elseif stage < 1 and pct <= 60 then
        print(pct .. "%: plan to head back")
        stage = 1
    end
end
```

In the challenge, each stage also switches mode or sends a message, and the limits come from `SCR_USER1` to `SCR_USER3`.

---

## Find the bug 🐛

On a real drone, this script sometimes stops with "attempt to compare nil with number". Which line needs a guard in front of it?

```bug
local function update()
    local pct = battery:capacity_remaining_pct(0)
!    if pct <= 30 then
        vehicle:set_mode(9)
    end
    return update, 1000
end
return update, 1000
? capacity_remaining_pct returns nil when ArduPilot doesn't know the battery's capacity. Check if pct == nil then return update, 1000 end before comparing it.
```

---

## Try it ▶

Here's a stripped-down watchdog with one stage. Lower `sim.battery_start` or raise `sim.battery_drain` and watch how early it acts.

```try
sim.duration = 40
sim.battery_start = 60

local acted = false
local function update()
    if not arming:is_armed() then
        if acted then
            gcs:send_text(6, "Down safely")
            return
        end
        return update, 1000
    end
    local pct = battery:capacity_remaining_pct(0)
    if pct and pct <= 40 and not acted then
        vehicle:set_mode(6)
        gcs:send_text(4, string.format("Battery %d%%, coming home", pct))
        acted = true
    end
    return update, 1000
end
return update, 1000
```

---

## Match them up 🧩

```match
stage = One number that tracks how far the script has got
armed and not was_armed = True only on the run where the drone just armed
SCR_USER3 = A spare parameter the pilot can set
severity 2 = CRITICAL
return with nothing = The script is finished
```

---

## Exercise: the full watchdog 🔋

The starter has the arming and landing part done, and the three limits set. Add the three stage checks so the 60-second flight prints exactly:

```expected
1.0s [INFO] Watchdog: armed, watching the battery
11.0s [WARNING] Battery 60%: plan to head back
19.0s [WARNING] Battery 44%: returning home
26.0s [CRITICAL] Battery 30%: landing now
36.0s [INFO] Watchdog: landed, script finished
```

**How:**

1. Most serious first: `stage < 3` and the battery at or below `SCR_USER3`: LAND (9), CRITICAL message, `stage = 3`.
2. `elseif stage < 2` and at or below `SCR_USER2`: RTL (6), WARNING, `stage = 2`.
3. `elseif stage < 1` and at or below `SCR_USER1`: WARNING only, `stage = 1`.

The RTL message says 44%, not 45%: the script checks once a second, and the battery went from 46% straight to 44%. That's why the tests use `<=` and not `==`.

Stuck? Press **💡 Hint** for the next line to type.

---

## Lua track complete! 🏆

You can now read and write real ArduPilot scripts:

- Lua's variables, `if`, loops, functions, and tables
- methods and the colon that every ArduPilot object uses
- the `update` loop, ground station messages, and the clock
- reading the battery, arming state, and position
- changing modes, using parameters, and stopping cleanly

**What's next?** ArduPilot keeps dozens of example scripts in its GitHub repository, in `libraries/AP_Scripting/examples`, plus a full list of every method in `docs.lua`. Try one in ArduPilot's free SITL simulator before you ever put it on a real drone. 🎉
