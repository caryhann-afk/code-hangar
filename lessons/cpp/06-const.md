# C++ Lesson 6: const and Safe Classes 🔒

Flight code has rules that must never break: the altitude limit is 121 meters, a motor speed stays between 0 and 100 percent. C++ lets you write those rules into the code, so the compiler stops mistakes before the drone ever flies. The tool is **`const`**.

By the end of this lesson, you'll:

- make named constants with `const` and `constexpr`
- mark member functions `const` when they only look
- use getters and setters that guard a class's rules

---

## Constants

In C you used `#define MAX_ALTITUDE 121`. C++ prefers real constants, which have a type and follow the normal rules:

```cpp
const int MAX_SATS = 32;
constexpr double MAX_ALTITUDE = 121.0;
```

- **`const`** means "this never changes after it's set." Try to change it and the compiler stops you.
- **`constexpr`** means the same, plus "the value is known before the program even runs." PX4 uses `constexpr` for limits and settings.

---

## Quick check

```quiz
What happens if your code tries  MAX_ALTITUDE = 150;  after  constexpr double MAX_ALTITUDE = 121.0;
- The limit becomes 150
- It's ignored
* The program won't compile
- The drone crashes
? Right! A const or constexpr value can't be changed, so the compiler reports an error. Better a compiler error on the ground than a bug in the air.
```

---

## const member functions

Some member functions only **look** at an object. Put `const` after the parentheses to promise that:

```cpp
class Drone {
private:
    double altitude = 0;
public:
    double getAltitude() const {   // only looks
        return altitude;
    }
    void climb(double m) {         // changes things, so no const
        altitude = altitude + m;
    }
};
```

If a `const` function tried to change `altitude`, the compiler would refuse.

---

## Why it matters: const references

Remember `const &` from Lesson 3? A function that takes `const Drone &d` promises not to change `d`, so it may only call `d`'s **const** member functions:

```cpp
void report(const Drone &d) {
    std::cout << d.getAltitude() << "\n";  // fine: getAltitude is const
    // d.climb(5);  // error: climb is not const
}
```

That's why you mark every "look only" function `const`. Without it, you couldn't call it on a `const` object at all.

---

## Find the bug 🐛

Which line won't compile?

```bug
class Drone {
private:
    int battery = 100;
public:
    int getBattery() const {
!        battery = battery - 1;
        return battery;
    }
};
? getBattery is marked const, so it promises not to change the object. Changing battery inside it breaks that promise. A getter should only return the value.
```

---

## Setters that guard the rules

A **getter** returns a private value. A **setter** changes it, and is the perfect place to enforce rules:

```cpp
class Motor {
private:
    int throttle = 0;
public:
    void setThrottle(int t) {
        if (t < 0) t = 0;
        if (t > 100) t = 100;
        throttle = t;
    }
    int getThrottle() const { return throttle; }
};
```

No matter what number anyone passes in, the throttle stays between 0 and 100. That's encapsulation doing its job.

---

## Predict it 🔮

```predict
#include <iostream>

class Motor {
private:
    int throttle = 0;
public:
    void setThrottle(int t) {
        if (t < 0) t = 0;
        if (t > 100) t = 100;
        throttle = t;
    }
    int getThrottle() const { return throttle; }
};

int main() {
    Motor m;
    m.setThrottle(140);
    std::cout << m.getThrottle() << "\n";
    m.setThrottle(-5);
    std::cout << m.getThrottle() << "\n";
    return 0;
}
===
100
0
```

---

## Try it ▶

Try calling `d.climb(5)` inside `report`. Read the error, then take it back out.

```try
#include <iostream>

class Drone {
private:
    double altitude = 0;
public:
    double getAltitude() const { return altitude; }
    void climb(double m) { altitude = altitude + m; }
};

void report(const Drone &d) {
    std::cout << "Altitude: " << d.getAltitude() << " m\n";
}

int main() {
    Drone d;
    d.climb(42);
    report(d);
    return 0;
}
```

---

## Fill in the blanks ✏️

```blanks
[[constexpr]] double MAX_ALTITUDE = 121.0;

class Drone {
private:
    double altitude = 0;
public:
    double getAltitude() [[const]] { return altitude; }
};
```

---

## Exercise: altitude limiter 📐

The starter has a `Drone` class with a private altitude and a `MAX_ALTITUDE` constant. Finish it so the output is exactly:

```expected
Altitude: 80
Altitude: 121
Altitude: 0
```

**How:**

1. `setAltitude(double a)`: keep `a` between `0` and `MAX_ALTITUDE`, then store it.
2. `getAltitude()`: return the altitude, and mark the function `const`. (`show` reads the drone through a `const &`, so it can only call const functions.)
3. In `show`, remove the `//` from the start of the print line.
4. Don't change `main`.

---

## C++ Lesson 6 complete! 🎉

```match
const = Can't be changed after it's set
constexpr = A constant known before the program runs
const member function = Only looks, never changes the object
getter = Returns a private value
setter = Changes a value and checks the rules
```

**Next up, Module 3:** inheritance, building new classes on top of old ones.
