# C++ Lesson 4: Classes 🧱

In C Lesson 20, a `struct` bundled a drone's name, battery, and altitude. The functions that worked on that data were separate, floating around elsewhere. A **class** puts the data *and* the functions together in one package. That's the biggest idea C++ adds to C.

## 🎯 What you'll learn

By the end of this lesson, you'll finish a `Battery` class that keeps its charge private and only changes it through its own functions:

```text
Charge: 100
Charge: 65
Charge: 0
Empty: yes
```

The plan:

1. Meet `class`: data and actions in one package.
2. Make objects and call their functions.
3. Use `public` and `private` to protect data.
4. Step through an object being changed by its own function.
5. Practice, then finish the battery manager.

---

## 🆕 Meet the words: `class`, `public`, `private`

- **`class`** means a **kind** of thing: a blueprint saying what every one of them has and can do.
- **`public`** means "anyone can use this." **`private`** means "only the class's own functions can touch this."
- **Kind of word:** C++ keywords.
- **Why they exist:** a C struct's data could be changed by any code, anywhere. A class can protect its data, so a battery's charge can't be set to −50 by mistake: it only changes through functions that follow the rules.

---

## Data plus actions

Think about what a drone **has** and what it **does**:

- **has:** a name, a battery level, an altitude
- **does:** take off, climb, land, report its status

A class holds both lists in one place:

```cpp
class Drone {
public:
    std::string name;
    int battery;
    double altitude;

    void climb(double meters) {
        altitude = altitude + meters;
    }
};
```

The data are called **member variables**. The functions are **member functions** (or **methods**). Note the semicolon after the closing brace, just like a struct.

---

## Objects

The class is the blueprint. An **object** is one real thing built from it:

```cpp
Drone hawk;
hawk.name = "Hawk";
hawk.battery = 90;
hawk.altitude = 0;

hawk.climb(30);
std::cout << hawk.altitude << "\n";   // 30
```

Inside `climb`, `altitude` means *this* drone's altitude. Call `bolt.climb(10)` and only Bolt climbs.

---

## Quick check

```quiz
What's the difference between a class and an object?
- They're two words for the same thing
* The class is the blueprint, and an object is one thing built from it
- An object is the blueprint, and a class is one thing built from it
- A class can only have functions, and an object can only have data
? Right! One Drone class can make as many drone objects as you like, each with its own name, battery, and altitude.
```

---

## public and private

Right now anyone can write `hawk.battery = 500;`, which is nonsense. A class can lock its data away:

```cpp
class Drone {
private:
    int battery = 100;

public:
    void drain(int amount) {
        battery = battery - amount;
        if (battery < 0) battery = 0;
    }
    int getBattery() {
        return battery;
    }
};
```

- **`private`** members can only be used by the class's own functions.
- **`public`** members can be used by anyone.

Now the only way to change the battery is through `drain`, which never lets it go below zero. The class protects its own rules. This is called **encapsulation**.

---

## 🎯 Goal: an object changes itself

We want:

```text
Altitude: 30
```

## Step through it 👣

Tap **Next**.

```walk
class Drone {
public:
    double altitude = 0;
    void climb(double meters) {
        altitude = altitude + meters;
    }
};

int main() {
    Drone hawk;
    hawk.climb(30);
    std::cout << "Altitude: " << hawk.altitude << "\n";
}
===
1 | C++ learns the blueprint. No drone exists yet. | |
10 | Build one drone, `hawk`, from the blueprint. Its altitude starts at 0. | hawk.altitude = 0 |
11 | Call `climb` **on hawk**. | hawk.altitude = 0 |
5 | Inside a member function, `altitude` means *this* drone's altitude: hawk's. 0 + 30. | hawk.altitude = 30 |
12 | Show hawk's altitude. | hawk.altitude = 30 | Altitude: 30
```

---

## 🎯 Your turn: finish a member function ✍️

```write
Finish `land` so it sets `altitude` to 0. `main` already climbs, lands, and shows `Altitude: 0`.

Inside `land`'s braces: `altitude = 0;`
=== starter
#include <iostream>

class Drone {
public:
    double altitude = 0;
    void climb(double meters) {
        altitude = altitude + meters;
    }
    void land() {
    }
};

int main() {
    Drone hawk;
    hawk.climb(30);
    hawk.land();
    std::cout << "Altitude: " << hawk.altitude << "\n";
    return 0;
}
=== expected
Altitude: 0
=== solution
#include <iostream>

class Drone {
public:
    double altitude = 0;
    void climb(double meters) {
        altitude = altitude + meters;
    }
    void land() {
        altitude = 0;
    }
};

int main() {
    Drone hawk;
    hawk.climb(30);
    hawk.land();
    std::cout << "Altitude: " << hawk.altitude << "\n";
    return 0;
}
```

The challenge has three member functions to finish, with a `private` value.

---

## Find the bug 🐛

Which line won't compile?

```bug
class Drone {
private:
    int battery = 100;
public:
    int getBattery() { return battery; }
};

Drone d;
!d.battery = 50;
std::cout << d.getBattery() << "\n";
? battery is private, so code outside the class can't touch it. Use a public member function to change it instead.
```

---

## class vs struct

In C++, `struct` and `class` are almost the same. The one difference: a `struct`'s members are public unless you say otherwise, and a `class`'s are private unless you say otherwise.

By habit, C++ programmers use `struct` for simple bundles of data, and `class` when the data has rules to protect. PX4 does the same: its messages are structs, and its flight modes are classes.

---

## Predict it 🔮

```predict
#include <iostream>

class Counter {
private:
    int count = 0;
public:
    void tick() { count = count + 1; }
    int get() { return count; }
};

int main() {
    Counter a;
    Counter b;
    a.tick();
    a.tick();
    b.tick();
    std::cout << a.get() << " " << b.get() << "\n";
    return 0;
}
===
2 1
```

---

## Try it ▶

Add a `descend` member function that lowers the altitude, and call it.

```try
#include <iostream>
#include <string>

class Drone {
public:
    std::string name = "Hawk";
    double altitude = 0;

    void climb(double meters) {
        altitude = altitude + meters;
    }
    void report() {
        std::cout << name << " at " << altitude << " m\n";
    }
};

int main() {
    Drone d;
    d.climb(25);
    d.report();
    d.climb(10);
    d.report();
    return 0;
}
```

---

## Match them up 🧩

```match
class = A blueprint with data and functions
object = One thing built from a class
member function = A function that belongs to a class
private = Only the class's own functions can use it
encapsulation = A class protecting its own data
```

---

## Exercise: battery manager 🔋

The starter has a `Battery` class with a private `percent`. Finish its three member functions, so the output is exactly:

```expected
Charge: 100
Charge: 65
Charge: 0
Empty: yes
```

**How:**

1. `use(int amount)`: subtract `amount` from `percent`. If it drops below 0, set it to 0.
2. `charge()`: return `percent`.
3. `isEmpty()`: return `true` when `percent` is 0. (It returns a `bool`, C++'s true-or-false type.)
4. Don't change `main`.

**New in `main`:** `b.isEmpty() ? "yes" : "no"` is a one-line if/else. Read it as "if `b.isEmpty()` is true, use `"yes"`, otherwise use `"no"`."

Stuck? Press **💡 Hint** for the next line to type.

---

## C++ Lesson 4 complete! 🎉

You just wrote your first class. Almost all of PX4 is built from classes like this.

**Next up:** constructors, which set up an object the moment it's created.
