# Lua Lesson 6: How ArduPilot Runs a Script ⏱️

Now for the real thing. In this module you'll write scripts the way ArduPilot runs them on a flight controller.

## 🎯 What you'll learn

By the end of this lesson, you'll write a real-style ArduPilot script that reports the flight time to the ground station every 2 seconds:

```text
0.0s [INFO] Flight timer started
2.0s [INFO] Flight time: 2 s
...
8.0s [INFO] Flight time: 8 s
```

The plan:

1. Learn how ArduPilot runs a script: the **update loop**.
2. Meet Code Hangar's flight simulator.
3. Send messages with `gcs:send_text`, and read the clock with `millis()`.
4. Step through an update loop.
5. Practice, then write the flight timer.

---

## 🆕 Meet the idea: the update loop

- **What it means:** a script can't loop forever, because the flight controller has to keep flying. Instead, your `update` function does a little work, then **returns itself and a delay**: "call me again in this many milliseconds."
- **Kind of word:** an ArduPilot pattern, built from a normal Lua function and `return`.
- **Read it out loud:** `return update, 1000` → "run update again in 1000 milliseconds (1 second)."

---

## Scripts on a flight controller

On a real drone, you copy a `.lua` file into the **`APM/scripts`** folder on the flight controller's SD card, set the parameter **`SCR_ENABLE`** to 1, and reboot. ArduPilot starts every script in that folder.

A script can't just loop forever, because the flight controller has to keep flying the drone. Instead, the script hands ArduPilot a function and says how long to wait before calling it:

```lua
local function update()
    gcs:send_text(6, "Hello from Lua")
    return update, 1000
end

return update, 1000
```

- The last line runs once, when the script loads. It says: call `update` in 1000 milliseconds.
- `update` does its work, then returns **itself** and another delay. So ArduPilot calls it again a second later, and again, for the whole flight.

---

## Quick check

```quiz
What does return update, 500 at the end of update() mean?
- Stop the script after 500 runs
- Run update 500 times right now
* Call update again in 500 milliseconds
- Wait 500 seconds, then stop
? Right! The second value is a delay in milliseconds, so the function runs twice a second. Return nothing and the script stops.
```

---

## Code Hangar's flight simulator

There's no drone attached to your browser, so Code Hangar runs your script against a small **simulated Copter**. It arms one second in, climbs to 30 m in AUTO mode, then flies away from home, draining the battery as it goes.

It runs for 20 simulated seconds by default, so it finishes in a blink. You can change the simulation at the top of a script, for example `sim.duration = 8`. The `sim` table only exists in Code Hangar. Leave it out of scripts you put on a real drone.

---

## Talking to the ground station

```lua
gcs:send_text(6, "Battery OK")
```

`gcs` stands for Ground Control Station. Messages show up in Mission Planner's Messages tab or QGroundControl. The first number is the **severity**:

| Number | Severity |
|---|---|
| 0 | EMERGENCY |
| 2 | CRITICAL |
| 4 | WARNING |
| 6 | INFO |

The simulator prints each message with the flight time in front, like a ground station's message log: `3.0s [INFO] Battery OK`.

---

## Predict it 🔮

```predict
sim.duration = 3

local function update()
    gcs:send_text(6, "tick")
    return update, 1000
end

return update, 1000
===
1.0s [INFO] tick
2.0s [INFO] tick
3.0s [INFO] tick
```

---

## Reading the clock

`millis()` gives the time since the flight controller started, in milliseconds. On a real flight controller it returns a special number type, so scripts write **`millis():tofloat()`** to get a plain number. The simulator accepts that too:

```lua
local seconds = millis():tofloat() / 1000
gcs:send_text(6, string.format("Up for %.1f s", seconds))
```

---

## 🎯 Goal: watch the update loop run

With a 3-second simulation, we want:

```text
1.0s [INFO] tick
2.0s [INFO] tick
3.0s [INFO] tick
```

## Step through it 👣

Tap **Next**.

```walk
sim.duration = 3

local function update()
    gcs:send_text(6, "tick")
    return update, 1000
end

return update, 1000
===
1 | Code Hangar only: run the simulated flight for 3 seconds. | time = 0.0 s |
3 | Lua learns `update`. Nothing runs yet. | time = 0.0 s |
8 | The last line runs once, when the script loads: "call update in 1000 ms." | time = 0.0 s |
4 | 1 second later, ArduPilot calls `update`. Send an INFO message (severity 6). | time = 1.0 s | 1.0s [INFO] tick
5 | Return itself and a delay: "call me again in 1 second." | time = 1.0 s | 1.0s [INFO] tick
4 | At 2 seconds, it runs again. | time = 2.0 s | 1.0s [INFO] tick\n2.0s [INFO] tick
4 | And at 3 seconds. Then the 3-second simulation ends. | time = 3.0 s | 1.0s [INFO] tick\n2.0s [INFO] tick\n3.0s [INFO] tick
```

---

## 🎯 Your turn: a message every 2 seconds ✍️

```write
In a 4-second simulation, send `Still flying` as INFO every 2 seconds. It should show `2.0s [INFO] Still flying`, then the same at `4.0s`.

1. Inside `update`: `gcs:send_text(6, "Still flying")`
2. Change both `1000`s to `2000`.
=== starter
sim.duration = 4

local function update()
    return update, 1000
end

return update, 1000
=== expected
2.0s [INFO] Still flying
4.0s [INFO] Still flying
=== solution
sim.duration = 4

local function update()
    gcs:send_text(6, "Still flying")
    return update, 2000
end

return update, 2000
```

The challenge also sends one message right away (before the last line), and puts the time in each message with `string.format`.

---

## Running right away

`return update, 1000` waits a second before the first run. To run straight away, call the function on the last line:

```lua
return update()
```

`update()` runs immediately, and whatever it returns (`update, 1000`) becomes the schedule. You'll see both styles in ArduPilot's own example scripts.

---

## Find the bug 🐛

This script sends one message, then never runs again. Which line?

```bug
local function update()
    gcs:send_text(6, "Still flying")
!    return 1000
end

return update, 1000
? update has to return the function to call next as well as the delay. Returning only 1000 gives ArduPilot no function, so the script stops. It should be return update, 1000.
```

---

## Fill in the blanks ✏️

Finish the script so it sends a WARNING every half second.

```blanks
sim.duration = 2
local function update()
    gcs:send_text([[4]], "Check the props")
    return update, [[500]]
end
return update()
```

---

## Try it ▶

Change the delay, the severity, or `sim.duration`, and run it again.

```try
sim.duration = 6

local count = 0
local function update()
    count = count + 1
    local seconds = millis():tofloat() / 1000
    gcs:send_text(6, string.format("Run %d at %.1f s", count, seconds))
    return update, 2000
end

return update()
```

The `count` variable is outside `update`, so it keeps its value between runs. That's how scripts remember things.

---

## Match them up 🧩

```match
gcs:send_text = Sends a message to the ground station
millis() = Milliseconds since the flight controller started
return update, 1000 = Call update again in one second
APM/scripts = The SD card folder ArduPilot loads scripts from
SCR_ENABLE = The parameter that turns scripting on
```

---

## Exercise: flight timer 🕒

Write a script that, for an 8-second simulation:

- sends `Flight timer started` as INFO once, straight away
- then every 2 seconds sends `Flight time: N s` as INFO, using `millis()`

It should print exactly:

```expected
0.0s [INFO] Flight timer started
2.0s [INFO] Flight time: 2 s
4.0s [INFO] Flight time: 4 s
6.0s [INFO] Flight time: 6 s
8.0s [INFO] Flight time: 8 s
```

**Hint:** send the first message on its own line near the top, then end the file with `return update, 2000`. Use `%d` with `millis():toint() // 1000`.

Stuck? Press **💡 Hint** for the next line to type.
