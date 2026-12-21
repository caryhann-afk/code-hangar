# Python Lesson 15: Mission Runner 🚁

This is it: you're going to write a program that flies a whole mission. The drone will arm, take off, fly through waypoints, decide on its own when it doesn't have enough battery to keep going, and come home.

Code Hangar can't connect to a real drone, so you'll fly a **simulated** one. Real drone developers start the same way: they test their scripts on a simulator (PX4 and ArduPilot both have one, called SITL) long before trying them on real hardware.

## 🎯 What you'll learn

By the end of this lesson, your program will fly a simulated drone through a mission, notice on its own when the battery is too low to safely go on, and come home:

```text
Falcon1 armed
Taking off to 30 m
Flying to (0, 300): 300 m, battery 85
Flying to (400, 300): 400 m, battery 65
Not enough battery for (400, 600). Returning home.
Flying to (0, 0): 500 m, battery 40
Landed with 40 percent battery
Waypoints reached: 2 of 4
```

The plan:

1. See what real drone code (MAVSDK-Python) looks like, and what `async` and `await` mean.
2. Meet the simulated drone you'll fly.
3. Learn the flight planner's safety question.
4. Step through a loop that turns back before the battery gets too low.
5. Practice the loop and the safety check, then fly the mission.

---

## Real drone code: MAVSDK-Python

Here's the core of MAVSDK-Python's official takeoff-and-land example, trimmed down:

```python
import asyncio
from mavsdk_grpc import System

async def run():
    drone = System()
    await drone.connect(system_address="udpin://0.0.0.0:14540")
    await drone.action.arm()
    await drone.action.takeoff()
    await asyncio.sleep(10)
    await drone.action.land()

asyncio.run(run())
```

You already know almost everything here: an `import`, a function, an object (`drone`), and methods (`arm`, `takeoff`, `land`). The only new words are `async` and `await`.

(Library details change between versions. When you use MAVSDK for real, copy from its current examples.)

---

## async and await

Talking to a drone takes time. Sending "take off" and waiting for the drone to climb could take several seconds. You don't want the whole program frozen while it waits.

- **`async def`** marks a function that can pause in the middle.
- **`await`** means "start this, and pause here until it's done." While it's paused, other parts of the program can keep running, like watching the battery.
- **`asyncio.run(...)`** starts the whole thing.

You won't need `async` for this lesson's simulator. Just recognize it when you read real drone scripts.

---

## Quick check

```quiz
In real drone code, why is it "await drone.action.takeoff()" instead of just "drone.action.takeoff()"?
- await makes the drone fly faster
* The takeoff takes time, and await waits for it to finish without freezing the whole program
- await is how Python spells print
- It's required on every line of Python
? Right! await pauses this function until the slow job (talking to the drone) finishes, while letting other parts of the program keep working.
```

---

## The simulated drone

The starter code gives you a `SimDrone` class. It works like a mini MAVSDK:

| Method | What it does |
| --- | --- |
| `drone.arm()` | arms the motors |
| `drone.takeoff(alt)` | climbs to `alt` meters |
| `drone.goto(x, y)` | flies to `(x, y)` and uses battery: 1 percent per 20 meters |
| `drone.land()` | lands and reports the battery |
| `drone.cost_to(x, y)` | **how much battery** it would take to fly from here to `(x, y)` |

---

## Predict it 🔮

Here's a tiny version of the battery math.

```predict
import math

battery = 100
x, y = 0, 0
for wx, wy in [(0, 200), (150, 200)]:
    dist = math.hypot(wx - x, wy - y)
    battery -= dist / 20
    x, y = wx, wy
    print(f"At ({x}, {y}), battery {battery:.0f}")
===
At (0, 200), battery 90
At (150, 200), battery 82
```

(150 meters uses 7.5 percent, so 90 becomes 82.5, which shows as 82. An f-string rounds a half to the nearest even number.)

---

## Thinking like a flight planner

Here's the key safety idea. Before flying to the next waypoint, the drone asks:

> If I fly there, will I still have enough battery to get **home** from there, with some left over?

In code:

```python
needed = drone.cost_to(x, y) + cost_home_from_there
if drone.battery - needed < RESERVE:
    # not safe: go home now instead
```

`RESERVE` is the minimum battery you want left when you land, say 20 percent. Real flight controllers do a smarter version of this to decide when to return home on their own.

---

## 🎯 Goal: turn back before it's too late

A simpler version, with the battery cost of each leg written in a list. With 50 percent battery and a 20 percent reserve, we want:

```text
Battery 40
Battery 25
Turning back
```

The plan in plain English:

1. **For** each leg's cost:
    - **if** flying it would leave less than the reserve, say "Turning back" and **stop the loop**
    - **otherwise**, fly it (use up that much battery) and show the battery

## Step through it 👣

Tap **Next**.

```walk
RESERVE = 20
battery = 50
for cost in [10, 15, 30]:
    if battery - cost < RESERVE:
        print("Turning back")
        break
    battery -= cost
    print(f"Battery {battery}")
===
1 | Always land with at least 20 percent. | |
2 | Start with 50 percent. | battery = 50 |
3 | First leg costs 10. | battery = 50, cost = 10 |
4 | The safety question: 50 − 10 = 40. Is 40 < 20? No, it's safe. | battery = 50, cost = 10 |
7 | Fly it. | battery = 40, cost = 10 |
8 | Show it. | battery = 40, cost = 10 | Battery 40
3 | Next leg costs 15. 40 − 15 = 25. Is 25 < 20? No. | battery = 40, cost = 15 | Battery 40
8 | Fly it and show it. | battery = 25, cost = 15 | Battery 40\nBattery 25
4 | Next leg costs 30. 25 − 30 = −5. Is −5 < 20? **Yes!** Not safe. | battery = 25, cost = 30 | Battery 40\nBattery 25
5 | Say so. | battery = 25, cost = 30 | Battery 40\nBattery 25\nTurning back
6 | `break`: stop the loop. The 30-cost leg is never flown. | battery = 25 | Battery 40\nBattery 25\nTurning back
```

---

## 🎯 Your turn, step 1: loop over waypoints ✍️

```write
Loop over the waypoints, showing each one and counting them. The screen should show `Waypoint (0, 300)`, then `Waypoint (400, 300)`, then `Reached: 2`.

1. `reached = 0`
2. `for x, y in mission:`
3. Indented: `print(f"Waypoint ({x}, {y})")` and `reached += 1`
4. After the loop: `print(f"Reached: {reached}")`
=== starter
mission = [(0, 300), (400, 300)]
=== expected
Waypoint (0, 300)
Waypoint (400, 300)
Reached: 2
=== solution
mission = [(0, 300), (400, 300)]
reached = 0
for x, y in mission:
    print(f"Waypoint ({x}, {y})")
    reached += 1
print(f"Reached: {reached}")
```

`for x, y in mission:` unpacks each waypoint tuple into `x` and `y`, like the split in Lesson 3.

---

## 🎯 Your turn, step 2: the safety check ✍️

```write
Write the turn-back loop from the step-through, with a 30 percent reserve. The screen should show `Battery 50`, then `Turning back`.

1. `for cost in costs:`
2. Indented: `if battery - cost < RESERVE:` then, indented again, `print("Turning back")` and `break`
3. Back at the first indent: `battery -= cost` then `print(f"Battery {battery}")`
=== starter
RESERVE = 30
battery = 70
costs = [20, 25, 10]
=== expected
Battery 50
Turning back
=== solution
RESERVE = 30
battery = 70
costs = [20, 25, 10]
for cost in costs:
    if battery - cost < RESERVE:
        print("Turning back")
        break
    battery -= cost
    print(f"Battery {battery}")
```

In the challenge, the cost comes from the drone (`drone.cost_to(x, y)`) plus the cost of getting home from there, and "fly it" is `drone.goto(x, y)`.

---

## Find the bug 🐛

This only checks the cost of the next leg, not the trip home afterward. Which line?

```bug
for x, y in mission:
!    needed = drone.cost_to(x, y)
    if drone.battery - needed < RESERVE:
        break
    drone.goto(x, y)
? It forgets about getting home. The drone could reach the waypoint and then be stranded. needed must also include the cost from (x, y) back to home.
```

---

## Try it: fly a short mission ▶

Change the waypoints, or the takeoff altitude, and run it.

```try
import math

class SimDrone:
    def __init__(self, name):
        self.name = name
        self.x, self.y = 0, 0
        self.battery = 100.0

    def goto(self, x, y):
        dist = math.hypot(x - self.x, y - self.y)
        self.battery -= dist / 20
        self.x, self.y = x, y
        print(f"Flying to ({x}, {y}): {dist:.0f} m, battery {self.battery:.0f}")

drone = SimDrone("Falcon1")
for x, y in [(0, 100), (100, 100), (0, 0)]:
    drone.goto(x, y)
```

---

## Fill in the blanks ✏️

```blanks
for x, y [[in]] mission:
    needed = drone.cost_to(x, y) + cost_home
    if drone.battery - needed [[<]] RESERVE:
        print("Returning home")
        [[break]]
    drone.goto(x, y)
```

---

## Exercise: fly the mission 🗺️

The starter code has `SimDrone`, a 4-waypoint mission, and `RESERVE = 20`. It already arms and takes off. Finish `run_mission` so the drone flies waypoints until it isn't safe, then comes home. The output must be exactly:

```expected
Falcon1 armed
Taking off to 30 m
Flying to (0, 300): 300 m, battery 85
Flying to (400, 300): 400 m, battery 65
Not enough battery for (400, 600). Returning home.
Flying to (0, 0): 500 m, battery 40
Landed with 40 percent battery
Waypoints reached: 2 of 4
```

**How:** inside `run_mission`, after the takeoff line:

1. Start `reached = 0`.
2. Loop: `for x, y in mission:`
3. Work out the cost home from that waypoint: `home_cost = math.hypot(x, y) / 20` (home is `(0, 0)`).
4. Work out `needed = drone.cost_to(x, y) + home_cost`.
5. If `drone.battery - needed < RESERVE`: print `f"Not enough battery for ({x}, {y}). Returning home."` and `break`.
6. Otherwise: `drone.goto(x, y)` and add 1 to `reached`.
7. After the loop: `drone.goto(0, 0)`, `drone.land()`, then print `f"Waypoints reached: {reached} of {len(mission)}"`.

Then try `RESERVE = 10`. Does the drone make it farther?

Stuck? Press **💡 Hint** for the next line to type.

---

## Python track complete! 🏆🐍

Look at what you can do in Python now:

- variables, input, decisions, loops, and functions, all with less typing than C
- lists, strings, dictionaries, and classes
- mission math: distances, headings, and route lengths
- flight-log analysis from CSV
- decoding raw byte messages, the way pymavlink does
- reading JSON from cloud APIs
- a mission runner with a battery-reserve safety check

That's the same toolkit drone engineers use on the ground every day.

```match
SITL = A simulator for testing drone code safely
async def = A function that can pause while waiting
await = Waits for a slow job without freezing everything
RESERVE = Battery you insist on having left when you land
MAVSDK = A library for controlling drones from code
```

**What's next?** Try the simulator for real: PX4 and ArduPilot both have free SITL simulators you can run on a computer and control with MAVSDK-Python or pymavlink. That's how professionals start.

Want to see the flight code itself? The **C++ track** teaches the C++ that PX4 is written in, ending with a mini flight controller.
