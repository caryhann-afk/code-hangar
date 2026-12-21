# C++ Lesson 16: A Mini Flight Controller 🏁

Final project! You'll finish a small flight controller that flies a whole plan, Takeoff, Mission, Land, and triggers a **failsafe** when the battery runs low. It uses almost everything from this track: classes, inheritance, virtual functions, `std::vector`, and `std::unique_ptr`. PX4's Commander and flight task modules are built on the same ideas, just much bigger.

## 🎯 What you'll learn

By the end of this lesson, your flight controller will fly Takeoff and Mission, notice the battery getting low, and switch to Land on its own:

```text
T1 TAKEOFF: alt 10 m, battery 49
...
T6 MISSION: alt 30 m, battery 19
FAILSAFE: low battery, switching to LAND
T7 LAND: alt 15 m, battery 13
T8 LAND: alt 0 m, battery 7
Landed after 8 ticks
```

The plan:

1. Meet the pieces: a vehicle, flight modes, and a plan.
2. Walk through one tick of the main loop.
3. Learn what a failsafe does.
4. Step through the failsafe tripping.
5. Write a mode and a failsafe check, then fly the plan.

---

## The pieces

The program has three parts:

1. **`Vehicle`**, a struct with the drone's altitude and battery.
2. **`FlightMode`**, an abstract base class. Every mode has a `name()`, an `update()` that changes the vehicle a little, and a `done()` that says when the mode is finished.
3. **The plan**, a `std::vector<std::unique_ptr<FlightMode>>` holding the modes in order.

The main loop runs over and over. Each time around is one **tick**: update the current mode, drain the battery a bit, print the state, then decide what's next.

---

## Quick check

```quiz
Why is the plan a vector of unique_ptr<FlightMode> instead of a vector<FlightMode>?
- unique_ptr makes the loop faster
* It lets one vector hold different kinds of modes, and cleans them up automatically
- vector can't hold classes
- FlightMode is too big to copy
? Right! FlightMode is abstract, and each mode is a different derived class. Pointers to the base class let one vector hold them all (polymorphism), and unique_ptr deletes each one when the plan goes away.
```

---

## One tick of the loop

```cpp
FlightMode &mode = *plan[current];
mode.update(v);
v.battery = v.battery - 6;
// print the state...
if (mode.done(v)) {
    current++;
}
```

**`FlightMode &mode = *plan[current];`** gives a short name to the current mode. `*plan[current]` follows the `unique_ptr` to the mode it owns, and the `&` makes `mode` a reference to it, not a copy.

When `done()` says yes, `current` moves on to the next mode. When it runs past the last mode, the loop ends.

---

## Put it in order 🧩

Arrange one tick of the loop.

```order
FlightMode &mode = *plan[current];
mode.update(v);
v.battery = v.battery - 6;
if (mode.done(v)) current++;
```

---

## Failsafes

A **failsafe** is an automatic safety action. PX4 has many: low battery, lost radio link, leaving a geofence. When one trips, the Commander switches the drone into a safe mode, like Return to Launch or Land, no matter what mission it was flying.

In our controller, the failsafe goes at the end of each tick:

- If the battery is below 25 **and** the drone isn't already landing, print a warning and jump straight to the Land mode.
- Otherwise, move on normally when the mode is done.

The check for "isn't already landing" matters. Without it, the drone would trip the failsafe again on every tick while it lands.

---

## 🎯 Goal: the failsafe check

At the end of each tick, the controller decides what's next. In plain English:

1. **If** the battery is below 25 **and** the drone isn't already landing: announce the failsafe and jump to the last mode (Land).
2. **Otherwise, if** this mode is done: move on to the next one.

## Step through it 👣

The drone is in MISSION mode, and the battery just dropped to 19. Tap **Next**.

```walk
if (v.battery < 25 && mode.name() != "LAND") {
    std::cout << "FAILSAFE: low battery, switching to LAND\n";
    current = plan.size() - 1;
} else if (mode.done(v)) {
    current++;
}
===
1 | Is 19 < 25? Yes. Is the mode not LAND? It's MISSION, so yes. Both are true. | battery = 19, mode = MISSION, current = 1 |
2 | Announce it. | battery = 19, current = 1 | FAILSAFE: low battery, switching to LAND
3 | The plan has 3 modes (0, 1, 2), so the last is `plan.size() - 1` = 2: Land. The mission is abandoned. | battery = 19, current = 2 | FAILSAFE: low battery, switching to LAND
4 | The first branch ran, so the `else if` is skipped. Next tick runs Land. | battery = 19, current = 2 | FAILSAFE: low battery, switching to LAND
```

On the next tick, the battery is still low, but the mode **is** LAND, so the failsafe doesn't trip again.

---

## 🎯 Your turn, step 1: a landing mode ✍️

```write
Finish `update` so it lowers the altitude by 15, but never below 0. `main` updates twice from 20 m and shows `5`, then `0`.

1. `v.altitude = v.altitude - 15;`
2. `if (v.altitude < 0) v.altitude = 0;`
=== starter
#include <iostream>

struct Vehicle {
    double altitude = 20;
};

void update(Vehicle &v) {
}

int main() {
    Vehicle v;
    update(v);
    std::cout << v.altitude << "\n";
    update(v);
    std::cout << v.altitude << "\n";
    return 0;
}
=== expected
5
0
=== solution
#include <iostream>

struct Vehicle {
    double altitude = 20;
};

void update(Vehicle &v) {
    v.altitude = v.altitude - 15;
    if (v.altitude < 0) v.altitude = 0;
}

int main() {
    Vehicle v;
    update(v);
    std::cout << v.altitude << "\n";
    update(v);
    std::cout << v.altitude << "\n";
    return 0;
}
```

---

## 🎯 Your turn, step 2: the failsafe ✍️

```write
Write the failsafe check from the step-through. With battery 19 in MISSION mode, it should show the warning and `Next mode: 2`.

1. `if (battery < 25 && mode != "LAND") {`
2. Inside: `std::cout << "FAILSAFE: low battery, switching to LAND\n";` and `current = 2;`
3. `} else if (done) {` then `current++;` then `}`
=== starter
#include <iostream>
#include <string>

int main() {
    int battery = 19;
    std::string mode = "MISSION";
    bool done = false;
    int current = 1;

    std::cout << "Next mode: " << current << "\n";
    return 0;
}
=== expected
FAILSAFE: low battery, switching to LAND
Next mode: 2
=== solution
#include <iostream>
#include <string>

int main() {
    int battery = 19;
    std::string mode = "MISSION";
    bool done = false;
    int current = 1;
    if (battery < 25 && mode != "LAND") {
        std::cout << "FAILSAFE: low battery, switching to LAND\n";
        current = 2;
    } else if (done) {
        current++;
    }

    std::cout << "Next mode: " << current << "\n";
    return 0;
}
```

In the challenge, `update` goes inside the `Land` class (with `done` returning whether the altitude is 0), and the failsafe goes at the end of the main loop, using `mode.name()` and `plan.size() - 1`.

---

## Predict it 🔮

A tiny version: two takeoff ticks, then done.

```predict
#include <iostream>

struct Vehicle { double altitude = 0; int battery = 30; };

int main() {
    Vehicle v;
    for (int tick = 1; tick <= 3; tick++) {
        v.altitude = v.altitude + 10;
        v.battery = v.battery - 6;
        std::cout << "T" << tick << ": " << v.altitude << " m, " << v.battery << "\n";
        if (v.battery < 25) {
            std::cout << "FAILSAFE\n";
            break;
        }
    }
    return 0;
}
===
T1: 10 m, 24
FAILSAFE
```

---

## Find the bug 🐛

This Land mode never finishes, and the program runs forever. Which line?

```bug
class Land : public FlightMode {
public:
    std::string name() const override { return "LAND"; }
    void update(Vehicle &v) override {
        v.altitude = v.altitude - 15;
    }
!    bool done(const Vehicle &v) const override { return v.altitude == 0; }
};
? Starting from 40 m, the altitude goes 25, 10, -5, and never lands exactly on 0. Either keep it from going below 0 in update (if (v.altitude < 0) v.altitude = 0;), or check v.altitude <= 0 here.
```

---

## Try it ▶

Here's a smaller controller with just Takeoff and Hold. Change the takeoff target, or the hold time, and watch the ticks change.

```try
#include <iostream>
#include <memory>
#include <string>
#include <vector>

struct Vehicle { double altitude = 0; };

class FlightMode {
public:
    virtual std::string name() const = 0;
    virtual void update(Vehicle &v) = 0;
    virtual bool done(const Vehicle &v) const = 0;
    virtual ~FlightMode() {}
};

class Takeoff : public FlightMode {
    double target;
public:
    Takeoff(double t) : target(t) {}
    std::string name() const override { return "TAKEOFF"; }
    void update(Vehicle &v) override { v.altitude = v.altitude + 10; }
    bool done(const Vehicle &v) const override { return v.altitude >= target; }
};

class Hold : public FlightMode {
    int ticksLeft;
public:
    Hold(int t) : ticksLeft(t) {}
    std::string name() const override { return "HOLD"; }
    void update(Vehicle &) override { ticksLeft--; }
    bool done(const Vehicle &) const override { return ticksLeft == 0; }
};

int main() {
    Vehicle v;
    std::vector<std::unique_ptr<FlightMode>> plan;
    plan.push_back(std::make_unique<Takeoff>(20));
    plan.push_back(std::make_unique<Hold>(2));
    size_t current = 0;
    while (current < plan.size()) {
        FlightMode &mode = *plan[current];
        mode.update(v);
        std::cout << mode.name() << ": " << v.altitude << " m\n";
        if (mode.done(v)) current++;
    }
    return 0;
}
```

---

## Match them up 🧩

```match
tick = One trip around the flight controller's loop
failsafe = An automatic safety action
Commander = The PX4 module that decides when to switch modes
*plan[current] = Follows the unique_ptr to the mode it owns
done() = Says when a mode has finished its job
```

---

## Exercise: fly the plan 🚁

The starter has the whole controller except two things: the `Land` mode and the failsafe. Press **Run** first. The drone "lands" at 30 m with the battery nearly flat, because nothing is finished yet! Finish it so the output is exactly:

```expected
T1 TAKEOFF: alt 10 m, battery 49
T2 TAKEOFF: alt 20 m, battery 43
T3 TAKEOFF: alt 30 m, battery 37
T4 MISSION: alt 30 m, battery 31
T5 MISSION: alt 30 m, battery 25
T6 MISSION: alt 30 m, battery 19
FAILSAFE: low battery, switching to LAND
T7 LAND: alt 15 m, battery 13
T8 LAND: alt 0 m, battery 7
Landed after 8 ticks
```

**How:**

1. `Land::update`: subtract 15 from `v.altitude`, and if it drops below 0, set it to 0.
2. `Land::done`: return `v.altitude == 0`.
3. The failsafe, in `main`: if `v.battery < 25 && mode.name() != "LAND"`, print the `FAILSAFE` line and set `current = plan.size() - 1;` (the last mode is Land). Otherwise, keep the existing `if (mode.done(v)) current++;`. Use `else if` to join them.

Then try a bigger battery in `Vehicle`, like `int battery = 80;`, and watch the drone finish the whole mission.

Stuck? Press **💡 Hint** for the next line to type.

---

## C++ track complete! 🏆

Look at what you can do in C++ now:

- `std::cout`, `std::cin`, `std::string`, and references
- classes, constructors, destructors, and `const`
- inheritance and virtual functions
- `std::vector`, `std::map`, algorithms, and lambdas
- smart pointers and moving
- templates and exceptions
- publish/subscribe messaging and a flight controller with a failsafe

That's the C++ that PX4, QGroundControl, and MAVSDK are written in. 🎉

**What's next?** PX4's source code is free on GitHub. Start with a small module like `src/modules/land_detector`: you'll recognize the classes, the uORB subscriptions, and the `update()` loop.
