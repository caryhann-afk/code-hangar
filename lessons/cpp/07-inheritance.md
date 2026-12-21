# C++ Lesson 7: Inheritance 🧬

A quadcopter and a fixed-wing drone are different aircraft, but they share a lot: both have a name, a battery, and an altitude, and both take off and land. Writing all of that twice would be a waste. **Inheritance** lets one class build on another, keeping everything it has and adding more.

## 🎯 What you'll learn

By the end of this lesson, you'll build a fixed-wing survey drone on top of a general `Aircraft` class, reusing everything an aircraft already has:

```text
Survey-1: battery 100
Wingspan: 1.8 m
Survey-1 gliding
```

The plan:

1. Meet **inheritance**: one class built on another.
2. Call the base class's constructor.
3. Use `protected`, so the child class can reach the parent's data.
4. Step through making a derived object.
5. Practice, then build the survey wing.

---

## 🆕 Meet the words: inheritance and `protected`

- **Inheritance** means a class **inherits** everything from another class, like a kid inheriting traits from a parent, then adds its own.
- **`: public Aircraft`** after a class name means "this class is built on Aircraft."
- **`protected`** means "private to everyone else, but the child classes can use it."
- **Why it exists:** a quadcopter and a fixed-wing both have a name, a battery, and a way to land. Write that once in `Aircraft`, and both get it for free.

---

## Base and derived

```cpp
class Aircraft {
public:
    std::string name;
    int battery = 100;

    void land() {
        std::cout << name << " landing\n";
    }
};

class Multicopter : public Aircraft {
public:
    int rotors = 4;
};
```

**`: public Aircraft`** means "a Multicopter is an Aircraft, plus more." `Aircraft` is the **base** class (or parent). `Multicopter` is the **derived** class (or child).

A `Multicopter` gets `name`, `battery`, and `land()` for free, and adds `rotors`:

```cpp
Multicopter quad;
quad.name = "Hawk";
quad.land();                        // from Aircraft
std::cout << quad.rotors << "\n";   // its own
```

---

## The "is a" test

Inheritance fits when you can say "**is a**":

- A multicopter **is an** aircraft. ✅
- A fixed-wing **is an** aircraft. ✅
- A battery **is an** aircraft? ❌ An aircraft **has a** battery. That's a member variable, not inheritance.

PX4 works the same way: every flight mode (Takeoff, Land, Hold, Mission) **is a** flight task, built on one shared base class.

---

## Quick check

```quiz
Which pair is a good fit for inheritance?
- Base: Drone, Derived: Propeller
* Base: FlightMode, Derived: LandMode
- Base: Battery, Derived: Drone
- Base: GPS, Derived: Altitude
? Right! Land mode IS A flight mode. A drone HAS propellers and a battery, which makes them members, not derived classes.
```

---

## Calling the base constructor

When the base class has a constructor, the derived class calls it first, in its initializer list:

```cpp
class Aircraft {
public:
    std::string name;
    Aircraft(std::string n) : name(n) {}
};

class FixedWing : public Aircraft {
public:
    double wingspan;
    FixedWing(std::string n, double w) : Aircraft(n), wingspan(w) {}
};
```

`Aircraft(n)` sets up the "aircraft part" of the fixed-wing. Then `wingspan(w)` sets up its own part. The base part is always built first.

---

## 🎯 Goal: build a derived object

We want:

```text
Hawk landing
Rotors: 4
```

## Step through it 👣

Tap **Next**.

```walk
class Aircraft {
public:
    std::string name;
    Aircraft(std::string n) : name(n) {}
    void land() { std::cout << name << " landing\n"; }
};

class Multicopter : public Aircraft {
public:
    int rotors;
    Multicopter(std::string n, int r) : Aircraft(n), rotors(r) {}
};

Multicopter quad("Hawk", 4);
quad.land();
std::cout << "Rotors: " << quad.rotors << "\n";
===
1 | C++ learns `Aircraft`: a name, a constructor, and `land`. | |
8 | C++ learns `Multicopter`: everything from Aircraft, plus `rotors`. | |
14 | Build a Multicopter. Its constructor runs... | |
11 | ...and calls `Aircraft(n)` **first**, building the aircraft part. | quad.name = "Hawk" |
11 | Then it sets its own part, `rotors`. | quad.name = "Hawk", quad.rotors = 4 |
15 | `land` isn't written in Multicopter, but it inherited it from Aircraft. | quad.name = "Hawk", quad.rotors = 4 | Hawk landing
16 | `rotors` is its own. | quad.name = "Hawk", quad.rotors = 4 | Hawk landing\nRotors: 4
```

---

## 🎯 Your turn: inherit and construct ✍️

```write
Make `Rover` inherit from `Vehicle`, and give it a constructor that calls the base one. `main` should show `Rover-1: battery 100`.

1. Change `class Rover {` to `class Rover : public Vehicle {`
2. In `public:`, add `Rover(std::string n) : Vehicle(n) {}`
3. In `main`, remove the `//` from both lines.
=== starter
#include <iostream>
#include <string>

class Vehicle {
protected:
    std::string name;
    int battery = 100;
public:
    Vehicle(std::string n) : name(n) {}
    void status() const { std::cout << name << ": battery " << battery << "\n"; }
};

class Rover {
public:
};

int main() {
    // Rover r("Rover-1");
    // r.status();
    return 0;
}
=== expected
Rover-1: battery 100
=== solution
#include <iostream>
#include <string>

class Vehicle {
protected:
    std::string name;
    int battery = 100;
public:
    Vehicle(std::string n) : name(n) {}
    void status() const { std::cout << name << ": battery " << battery << "\n"; }
};

class Rover : public Vehicle {
public:
    Rover(std::string n) : Vehicle(n) {}
};

int main() {
    Rover r("Rover-1");
    r.status();
    return 0;
}
```

The challenge is this, plus one more value in the constructor and a new member function.

---

## protected

Remember `private`: only the class's own functions can use it. That includes derived classes, which are locked out too. **`protected`** is in between:

| Keyword | Who can use it |
| --- | --- |
| `public` | everyone |
| `protected` | the class and classes derived from it |
| `private` | only the class itself |

Use `protected` for data that child classes need but the outside world shouldn't touch.

---

## Find the bug 🐛

`Quad` can't read `battery`. Which line is the problem?

```bug
class Aircraft {
!private:
    int battery = 100;
};

class Quad : public Aircraft {
public:
    int getBattery() const { return battery; }
};
? private members are hidden even from derived classes. Change private: to protected: so Quad can use battery.
```

---

## Predict it 🔮

```predict
#include <iostream>
#include <string>

class Aircraft {
public:
    std::string name;
    Aircraft(std::string n) : name(n) { std::cout << "Aircraft " << name << "\n"; }
};

class Quad : public Aircraft {
public:
    Quad(std::string n) : Aircraft(n) { std::cout << "Quad ready\n"; }
};

int main() {
    Quad q("Bolt");
    std::cout << q.name << "\n";
    return 0;
}
===
Aircraft Bolt
Quad ready
Bolt
```

---

## Try it ▶

Add a `FixedWing` class with a `wingspan`, built on `Aircraft` the same way.

```try
#include <iostream>
#include <string>

class Aircraft {
protected:
    std::string name;
public:
    Aircraft(std::string n) : name(n) {}
    void land() { std::cout << name << " landing\n"; }
};

class Multicopter : public Aircraft {
    int rotors;
public:
    Multicopter(std::string n, int r) : Aircraft(n), rotors(r) {}
    void hover() { std::cout << name << " hovering on " << rotors << " rotors\n"; }
};

int main() {
    Multicopter hex("Hex", 6);
    hex.hover();
    hex.land();
    return 0;
}
```

---

## Put it in order 🧩

Arrange a derived class with a constructor that calls its base.

```order
class Quad : public Aircraft {
public:
    Quad(std::string n) : Aircraft(n) {}
};
```

---

## Exercise: survey wing ✈️

The starter has an `Aircraft` base class. Finish the `FixedWing` class built on it, so the output is exactly:

```expected
Survey-1: battery 100
Wingspan: 1.8 m
Survey-1 gliding
```

**How:**

1. Make `FixedWing` inherit from `Aircraft` with `: public Aircraft`.
2. Write its constructor: `FixedWing(std::string n, double w) : Aircraft(n), wingspan(w) {}`
3. Write `glide()`, printing the name and `gliding`. (`name` is `protected`, so `FixedWing` can use it.)
4. In `main`, remove the `//` from the four lines that use `w`.

Stuck? Press **💡 Hint** for the next line to type.

---

## C++ Lesson 7 complete! 🎉

```match
base class = The class others build on
derived class = A class built on another one
: public Aircraft = Means "is an Aircraft, plus more"
protected = Usable by the class and its children
Aircraft(n) = Calls the base constructor first
```

**Next up:** virtual functions, where each kind of aircraft does the same job its own way.
