# Start Here: The Code Inside a Drone 🚁

## 🎯 What you'll learn

A drone is a flying computer. The propellers and the battery get the attention, but **code** is what keeps it level, holds it steady in the wind, and brings it home when the battery runs low.

This course teaches programming from the ground up, and every example comes from the drone world. This first lesson is the big picture, with no real coding yet. By the end, you'll know:

- what jobs the code on and around a drone does
- which programming languages do each job
- why this course starts with **C**

And at the end, you'll change one word in a real C program and run it, so you see how that works before Lesson 1.

---

## A drone is a team of programs

There isn't one program in a drone. There are several, each doing its own job:

1. **The flight controller** is a tiny computer on the drone. It reads the sensors and adjusts the motors hundreds of times every second so the drone stays balanced.
2. **The ground station** is the app on a laptop or tablet. It shows the map, the battery, and the altitude, and lets the pilot plan a route.
3. **The messages between them** travel over a radio link. Drones and ground stations agree on a shared message format, kind of like a shared language.
4. **Extra brains** are optional add-ons. A small computer riding on the drone can recognize objects in camera images or fly a mission on its own.
5. **The cloud** stores flight logs, photos, and maps after the flight.

---

## Quick check

```quiz
Which program keeps the drone balanced in the air?
- The ground station app
* The flight controller
- The cloud
- The camera
? Right! The flight controller is the computer on the drone that reads the sensors and adjusts the motors many times a second.
```

---

## Which languages do which job?

Different jobs need different tools. Here's what the big real-world drone projects use:

| Job | Main languages |
| --- | --- |
| Flight controller (PX4, ArduPilot) | **C** and **C++** |
| Small add-on scripts on the drone (ArduPilot) | **Lua** |
| Messages between drone and ground (MAVLink) | **C** and **Python** libraries |
| Extra brains, mission scripts, log analysis | **Python** and **C++** |
| Ground station apps | **C++** (QGroundControl), **C#** (Mission Planner) |
| Phone apps that fly drones | **Kotlin** or **Java** (Android), **Swift** (iPhone) |

PX4 and ArduPilot are free, open-source flight software. Thousands of drones fly with them, and anyone can read their code.

---

## Match them up 🧩

```match
Flight controller = Mostly C and C++
ArduPilot scripts = Lua
Mission and log scripts = Python
Android drone app = Kotlin or Java
iPhone drone app = Swift
```

---

## Why does the flight controller use C?

The flight controller is a small chip, not a big laptop. Its code needs to be:

- **Fast:** it has to react in a few thousandths of a second. If it's slow, the drone wobbles or tips over.
- **Small:** the chip has very little memory.
- **Close to the hardware:** it talks straight to sensors and motors.

C and C++ are great at all three. That's why the code that actually keeps drones in the air is mostly C and C++.

**Python** is the opposite trade: slower, but much quicker to write. That makes it perfect for jobs that don't have to react instantly, like planning a mission or reading a flight log afterward.

---

## Quick check

```quiz
Why is Python NOT the main language inside a flight controller?
- Python can't do math
- Python is too new
* It's slower, and the flight controller has to react in thousandths of a second
- Python only runs on phones
? Exactly. Python is easy to write but runs slower. The flight controller needs every bit of speed, so it uses C and C++. Python shines on jobs that can wait a moment.
```

---

## Put it in order 🧩

Here's what happens, in order, every time the flight controller goes around its loop. Arrange it.

```order
Read the sensors (which way is the drone tilted?)
Compare that to where the drone should be
Work out how much to change each motor
Send the new speeds to the motors
```

That loop runs hundreds of times per second. By Lesson 10 you'll be writing loops yourself, and near the end of the course you'll write a mini version of this one.

---

## The plan for this course

1. **C, start to finish.** Everything here builds on C, and C is what flies the drone.
2. **Drone lessons in C:** control loops, sensor data, radio messages, and a mini stabilizer.
3. **Python next,** for mission planning and flight-log analysis.
4. **Later:** C++ the way PX4 uses it, and Lua scripts the way ArduPilot uses them.

Everything you learn transfers. Loops, decisions, and variables work almost the same in every language.

---

## Predict it 🔮

Here's a taste of C. Don't worry about the symbols yet; Lessons 1 and 2 explain every one. Just guess what appears on the screen.

```predict
#include <stdio.h>

int main(void) {
    printf("Battery: 100%%\n");
    printf("Ready for takeoff!\n");
    return 0;
}
===
Battery: 100%
Ready for takeoff!
```

(The `%%` is how C writes a single `%` on the screen. You'll learn why later.)

---

## How a challenge works

Every lesson ends with a **🏁 challenge**: a small program you finish yourself. Here's what that looks like:

1. There's a box with code in it (below on a phone, on the right on a computer). You can type in it.
2. **▶ Run** sends the code to a computer that builds it and runs it. What it shows appears in the **Output** box.
3. The challenge tells you exactly what the output must be. When your output matches, you pass.

This first one only asks you to change one word. Later challenges ask more, and every lesson walks you through each piece first.

---

## Exercise: wake up the drone ⚡

The code is already written for you. It shows that the drone is offline.

1. Press **▶ Run** to see what it shows now.
2. In the code, find the word `offline` and change it to `ready`.
3. Press **Run** again.

The output must be exactly:

```expected
Drone status: ready
```

---

## Ready for takeoff! 🎉

New words:

- **Flight controller:** the small computer on a drone that keeps it balanced.
- **Ground station:** the app the pilot uses to watch and control the drone.
- **Open source:** software whose code anyone can read and improve, like PX4 and ArduPilot.

Fill in the blanks:

```blanks
The flight controller is mostly written in [[C]] and C++.
ArduPilot's add-on scripts are written in [[Lua]].
Mission planning and log analysis are often done in [[Python]].
```

**Next up:** Lesson 1, where you'll write your first real program.
