# C++ Lesson 6: const and Safe Classes 🔒

Flight code has rules that must never break: the altitude limit is 121 meters, a motor speed stays between 0 and 100 percent. C++ lets you write those rules into the code, so the compiler stops mistakes before the drone ever flies. The tool is **`const`**.

## 🎯 What you'll learn

By the end of this lesson, you'll write an altitude limiter: no matter what number anyone passes in, the drone's altitude stays between 0 and 121 meters:

```text
Altitude: 80
Altitude: 121
Altitude: 0
```

The plan:

1. Make named constants with `const` and `constexpr`.
2. Mark functions `const` when they only look.
3. Write a setter that guards the rules.
4. Step through the setter fixing bad numbers.
5. Practice, then build the limiter.

---

## 🆕 Meet the words: `const` and `constexpr`

- **`const`** means "**const**ant": this never changes after it's set.
- **`constexpr`** means "a **const**ant whose value is known before the program runs" (an **expr**ession worked out at build time).
- **Kind of word:** C++ keywords.
- **Why they exist:** if code tries to change something that must never change, the **compiler** stops it, before the drone ever flies.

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

## 🎯 Goal: a setter that fixes bad numbers

We want the throttle kept between 0 and 100:

```text
100
```

## Step through it 👣

Tap **Next**.

```walk
void setThrottle(int t) {
    if (t < 0) t = 0;
    if (t > 100) t = 100;
    throttle = t;
}

m.setThrottle(250);
std::cout << m.getThrottle() << "\n";
===
7 | Someone asks for 250 percent throttle. Jump into the setter. | t = 250 |
2 | Is 250 < 0? No. | t = 250 |
3 | Is 250 > 100? **Yes**, so fix it to 100. | t = 100 |
4 | Only now store it in the private value. | t = 100, throttle = 100 |
8 | The getter reads it back. | throttle = 100 | 100
```

Because `throttle` is private, this setter is the **only** way in, so the rule can't be skipped.

---

## 🎯 Your turn, step 1: guard a value ✍️

```write
Finish `setSpeed` so the speed never goes above `MAX_SPEED` (20). `main` sets 35, then shows `Speed: 20`.

1. `if (s > MAX_SPEED) s = MAX_SPEED;`
2. `speed = s;`
=== starter
#include <iostream>

constexpr int MAX_SPEED = 20;

class Drone {
private:
    int speed = 0;
public:
    void setSpeed(int s) {
    }
    int getSpeed() const { return speed; }
};

int main() {
    Drone d;
    d.setSpeed(35);
    std::cout << "Speed: " << d.getSpeed() << "\n";
    return 0;
}
=== expected
Speed: 20
=== solution
#include <iostream>

constexpr int MAX_SPEED = 20;

class Drone {
private:
    int speed = 0;
public:
    void setSpeed(int s) {
        if (s > MAX_SPEED) s = MAX_SPEED;
        speed = s;
    }
    int getSpeed() const { return speed; }
};

int main() {
    Drone d;
    d.setSpeed(35);
    std::cout << "Speed: " << d.getSpeed() << "\n";
    return 0;
}
```

---

## 🎯 Your turn, step 2: a const getter ✍️

`show` takes a `const Drone &`, so it may only call functions marked `const`. This won't build until you fix the getter.

```write
Add `const` after `getSpeed()`'s parentheses, then remove the `//` in `show`. It should show `Speed: 12`.

1. `int getSpeed() const { return speed; }`
2. In `show`, delete the `// ` before `std::cout`.
=== starter
#include <iostream>

class Drone {
private:
    int speed = 12;
public:
    int getSpeed() { return speed; }
};

void show(const Drone &d) {
    // std::cout << "Speed: " << d.getSpeed() << "\n";
}

int main() {
    Drone d;
    show(d);
    return 0;
}
=== expected
Speed: 12
=== solution
#include <iostream>

class Drone {
private:
    int speed = 12;
public:
    int getSpeed() const { return speed; }
};

void show(const Drone &d) {
    std::cout << "Speed: " << d.getSpeed() << "\n";
}

int main() {
    Drone d;
    show(d);
    return 0;
}
```

The challenge needs both: a setter that guards **two** limits (0 and 121), and a const getter.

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

Stuck? Press **💡 Hint** for the next line to type.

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
