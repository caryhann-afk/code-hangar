# Python Lesson 10: Classes 🛸

In C, you made a `Drone` struct to hold the data, and separate functions to work on it. Python can bundle **both** into one thing, called a **class**. This matters for drone work because the big Python drone libraries are built this way: you get a drone object, then call methods on it like `drone.takeoff()`.

By the end of this lesson, you'll:

- write a class with `__init__`
- know what `self` means
- add methods that change the object's data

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
