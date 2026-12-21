# Python Lesson 10: Classes 🛸

In C, you made a `Drone` struct to hold the data, and separate functions to work on it. Python can bundle **both** into one thing, called a **class**. This matters for drone work because the big Python drone libraries are built this way: you get a drone object, then call methods on it like `drone.takeoff()`.

## 🎯 What you'll learn

By the end of this lesson, you'll finish a `Drone` class whose methods take off and fly, changing the drone's own data:

```text
Falcon1 taking off to 30 m
Falcon1: 30 m, battery 80
```

The plan:

1. Meet `class`: a blueprint that bundles data and actions.
2. Learn `__init__` and `self`.
3. Write methods: things a drone can do.
4. Step through a method changing an object.
5. Practice, then build the drone.

---

## 🆕 Meet the words: `class` and `self`

- **`class`** means a **kind** of thing, like "drone." It's a blueprint: it says what every drone has and can do.
- **`self`** means "**this one**": the particular drone a method is working on.
- **Kind of word:** `class` is a Python keyword. `self` is just a name, but every Python programmer uses it.
- **Why they exist:** C kept a struct's data and its functions separate. A class keeps them together, so `hawk.takeoff(30)` reads like plain English.
- **Read it out loud:** `self.battery = 100` → "this drone's battery is 100."

---

## A class is a blueprint

A class describes what every drone **has** (data) and what every drone **can do** (methods):

```python
class Drone:
    def __init__(self, name):
        self.name = name
        self.battery = 100
        self.altitude = 0
```

Then you make actual drones from it:

```python
hawk = Drone("Hawk")
bolt = Drone("Bolt")
# Hawk
print(hawk.name)
# 100
print(hawk.battery)
```

Each one is a separate **object** with its own data, like separate struct variables in C.

---

## __init__ and self

- **`__init__`** (two underscores on each side) runs automatically when you make a new object. It sets up the starting values.
- **`self`** means "this particular drone." `self.battery` is *this* drone's battery.

When you write `Drone("Hawk")`, Python makes a new object, passes it in as `self`, and passes `"Hawk"` in as `name`.

---

## Quick check

```quiz
Inside a method, what does self.altitude mean?
- The altitude of every drone
* This particular drone's altitude
- A global variable named altitude
- The altitude limit
? Right! self is the object the method was called on, so self.altitude belongs to that one drone.
```

---

## Methods: things a drone can do

A **method** is a function inside the class. Its first parameter is always `self`:

```python
class Drone:
    def __init__(self, name):
        self.name = name
        self.altitude = 0

    def takeoff(self, altitude):
        self.altitude = altitude
        print(f"{self.name} taking off to {altitude} m")

hawk = Drone("Hawk")
hawk.takeoff(30)
```

You call it with a dot, and you **don't** pass `self` yourself. Python fills it in.

This is exactly what real drone code looks like. With MAVSDK-Python, a script calls methods like `drone.action.arm()` and `drone.action.takeoff()` (with the word `await` in front, which you'll meet in Lesson 15).

---

## Predict it 🔮

```predict
class Drone:
    def __init__(self, name):
        self.name = name
        self.battery = 100

    def fly(self, minutes):
        self.battery -= minutes * 3

kite = Drone("Kite")
wren = Drone("Wren")
kite.fly(5)
print(kite.battery)
print(wren.battery)
===
85
100
```

Flying Kite didn't touch Wren's battery. Each object has its own data.

---

## 🎯 Goal: a method that changes the drone

We want:

```text
Hawk: 90
```

The plan in plain English:

1. A `Drone` blueprint: each drone has a name and a battery starting at 100.
2. A method `fly` that uses up 10 percent battery.
3. Make Hawk, fly it, and show its battery.

## Step through it 👣

Tap **Next**.

```walk
class Drone:
    def __init__(self, name):
        self.name = name
        self.battery = 100

    def fly(self):
        self.battery -= 10

hawk = Drone("Hawk")
hawk.fly()
print(f"{hawk.name}: {hawk.battery}")
===
1 | Python learns the blueprint. No drone exists yet. | |
9 | `Drone("Hawk")` makes a new drone. Python runs `__init__`, with `self` as the new drone and `name` as "Hawk". | |
3 | Give this drone its name. | hawk.name = "Hawk" |
4 | ...and a full battery. The new drone is stored in `hawk`. | hawk.name = "Hawk", hawk.battery = 100 |
10 | Call `fly` on hawk. Python passes hawk in as `self` for you. | hawk.name = "Hawk", hawk.battery = 100 |
7 | `self` is hawk, so hawk's battery drops by 10. | hawk.name = "Hawk", hawk.battery = 90 |
11 | Show hawk's name and battery. | hawk.name = "Hawk", hawk.battery = 90 | Hawk: 90
```

---

## 🎯 Your turn: finish a method ✍️

```write
Finish the `climb` method so it adds `meters` to `self.altitude`. The bottom already climbs 15 m and shows `Kite at 15 m`.

Replace `pass` with `self.altitude += meters`
=== starter
class Drone:
    def __init__(self, name):
        self.name = name
        self.altitude = 0

    def climb(self, meters):
        pass

kite = Drone("Kite")
kite.climb(15)
print(f"{kite.name} at {kite.altitude} m")
=== expected
Kite at 15 m
=== solution
class Drone:
    def __init__(self, name):
        self.name = name
        self.altitude = 0

    def climb(self, meters):
        self.altitude += meters

kite = Drone("Kite")
kite.climb(15)
print(f"{kite.name} at {kite.altitude} m")
```

The challenge has two methods to finish, and one of them also prints.

---

## Find the bug 🐛

This crashes when `land` is called. Which line?

```bug
class Drone:
    def __init__(self, name):
        self.name = name
        self.altitude = 30

!    def land():
        self.altitude = 0
? Every method needs self as its first parameter. It should be def land(self):
```

---

## Try it: your own drone ▶

Add another method, like `climb(self, meters)`, and call it.

```try
class Drone:
    def __init__(self, name):
        self.name = name
        self.battery = 100
        self.altitude = 0

    def takeoff(self, altitude):
        self.altitude = altitude
        self.battery -= 5

    def status(self):
        print(f"{self.name}: {self.altitude} m, battery {self.battery}")

hawk = Drone("Hawk")
hawk.status()
hawk.takeoff(40)
hawk.status()
```

---

## Fill in the blanks ✏️

```blanks
[[class]] Drone:
    def [[__init__]](self, name):
        [[self]].name = name
```

---

## Put it in order 🧩

```order
class Drone:
    def __init__(self, name):
        self.name = name
    def arm(self):
        print("Armed")
d = Drone("Hawk")
d.arm()
```

---

## Exercise: build a drone 🛠️

The starter code has a `Drone` class with `__init__` and `status` already written. Finish the `takeoff` and `fly` methods so the output is exactly:

```expected
Falcon1 taking off to 30 m
Falcon1: 30 m, battery 80
```

**How:**

1. In `takeoff`, set `self.altitude = altitude`, then print `f"{self.name} taking off to {altitude} m"`.
2. In `fly`, subtract `minutes * 2` from `self.battery`.
3. Replace each `pass` with your code. (`pass` is Python's "do nothing yet" placeholder.)

The bottom of the starter already makes the drone and calls the methods.

Stuck? Press **💡 Hint** for the next line to type.

---

## Python Lesson 10 complete! 🎉

Module 2 done!

```match
class = A blueprint for objects
object = One thing made from a class
__init__ = Sets up a new object's starting values
self = This particular object
method = A function that belongs to a class
pass = Do nothing (a placeholder)
```

**Next up:** Module 3, real drone Python: mission math, flight logs, and messages.
