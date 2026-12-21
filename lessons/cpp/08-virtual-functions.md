# C++ Lesson 8: Virtual Functions 🎭

A drone switches flight modes all the time: Takeoff, Hold, Mission, Land. Every mode has the same job, "decide what the drone should do next," but each does it differently. The flight controller doesn't want a giant `if` for every mode. It just tells the **current mode** to do its job. **Virtual functions** make that possible.

## 🎯 What you'll learn

By the end of this lesson, you'll run a flight plan of three modes through one loop, with each mode doing its own job:

```text
TAKEOFF: altitude 30
HOLD: altitude 30
LAND: altitude 0
```

The plan:

1. See the problem: a base-class pointer calls the base version.
2. Meet `virtual` and `override`, which fix it.
3. Learn polymorphism: one pointer type, many kinds of objects.
4. Step through a loop of modes.
5. Practice, then finish the flight plan.

---

## The problem

```cpp
class FlightMode {
public:
    void run() { std::cout << "generic mode\n"; }
};

class Land : public FlightMode {
public:
    void run() { std::cout << "descending\n"; }
};

Land land;
FlightMode *mode = &land;
mode->run();   // prints "generic mode"!
```

`mode` is a `FlightMode` pointer, so C++ calls `FlightMode`'s `run`, even though the object is really a `Land`. Not what we want.

---

## 🆕 Meet the words: `virtual` and `override`

- **`virtual`** on a base-class function means "the real object decides which version runs."
- **`override`** on a derived-class function means "this replaces the base version." If nothing matches (say, a typo), the compiler tells you.
- **Kind of word:** C++ keywords.
- **Why they exist:** a flight controller holds "the current mode" as a `FlightMode *`. With `virtual`, calling `mode->run()` runs Land's version when it's really a Land.

---

## The fix: virtual

Mark the base function **`virtual`**, and mark the replacements **`override`**:

```cpp
class FlightMode {
public:
    virtual void run() { std::cout << "generic mode\n"; }
};

class Land : public FlightMode {
public:
    void run() override { std::cout << "descending\n"; }
};
```

Now `mode->run()` prints `descending`. C++ checks what the object *really* is while the program runs, and calls that version.

**`override`** is optional, but always use it. If you misspell the name, the compiler tells you there's nothing to override.

---

## Quick check

```quiz
What does virtual do?
- Makes a function run faster
- Makes a function private
* Lets a base-class pointer call the derived class's version
- Stops derived classes from changing the function
? Right! With virtual, a FlightMode pointer pointing at a Land object calls Land's run.
```

---

## Polymorphism

**Polymorphism** means "many shapes": one kind of pointer, many kinds of objects behind it, each doing the job its own way.

```cpp
Takeoff t;
Hold h;
Land l;
FlightMode *modes[3] = {&t, &h, &l};

for (int i = 0; i < 3; i++) {
    modes[i]->run();
}
```

The loop doesn't know or care which mode is which. Adding a new mode later means writing one new class, and the loop never changes. That's exactly how PX4 handles its flight tasks.

---

## Pure virtual: "every mode must have one"

Sometimes the base class has no sensible version at all. Write **`= 0`** to make it **pure virtual**:

```cpp
class FlightMode {
public:
    virtual void run() = 0;
    virtual ~FlightMode() {}
};
```

Now every derived class *must* write its own `run`, and you can't make a plain `FlightMode` object. A class like this is called **abstract**: a template for others, never used alone.

**One more rule:** a class with virtual functions should have a **virtual destructor**, like `virtual ~FlightMode() {}`. It makes sure the right destructor runs when an object is deleted through a base pointer.

---

## Predict it 🔮

```predict
#include <iostream>

class Mode {
public:
    virtual void run() { std::cout << "mode\n"; }
    virtual ~Mode() {}
};

class Hold : public Mode {
public:
    void run() override { std::cout << "holding\n"; }
};

class Orbit : public Mode {
};

int main() {
    Hold h;
    Orbit o;
    Mode *a = &h;
    Mode *b = &o;
    a->run();
    b->run();
    return 0;
}
===
holding
mode
```

(`Orbit` didn't override `run`, so it uses the base version.)

---

## 🎯 Goal: one loop, many modes

We want:

```text
climbing
descending
```

## Step through it 👣

Tap **Next**.

```walk
class FlightMode { public: virtual void run() = 0; };
class Takeoff : public FlightMode { public: void run() override { std::cout << "climbing\n"; } };
class Land : public FlightMode { public: void run() override { std::cout << "descending\n"; } };

Takeoff t;
Land l;
FlightMode *plan[2] = {&t, &l};
for (int i = 0; i < 2; i++) {
    plan[i]->run();
}
===
1 | The base class: every mode has a `run`, but `= 0` means the base has no version of its own. | |
5 | Make one Takeoff and one Land. | |
7 | An array of `FlightMode` pointers. One points at the Takeoff, one at the Land. | |
8 | `i` is 0. | i = 0 |
9 | `plan[0]` is a FlightMode pointer, but the object is really a Takeoff. Because `run` is `virtual`, Takeoff's version runs. | i = 0 | climbing
8 | `i` is 1. | i = 1 | climbing
9 | `plan[1]` really points at a Land, so Land's version runs. Same line of code, different behavior. | i = 1 | climbing\ndescending
```

---

## 🎯 Your turn: override a function ✍️

```write
Finish `Hold` so its `name()` returns `"HOLD"`. `main` already shows `Mode: HOLD` through a `FlightMode *`.

Change `return "";` to `return "HOLD";`
=== starter
#include <iostream>
#include <string>

class FlightMode {
public:
    virtual std::string name() const = 0;
    virtual ~FlightMode() {}
};

class Hold : public FlightMode {
public:
    std::string name() const override { return ""; }
};

int main() {
    Hold h;
    FlightMode *mode = &h;
    std::cout << "Mode: " << mode->name() << "\n";
    return 0;
}
=== expected
Mode: HOLD
=== solution
#include <iostream>
#include <string>

class FlightMode {
public:
    virtual std::string name() const = 0;
    virtual ~FlightMode() {}
};

class Hold : public FlightMode {
public:
    std::string name() const override { return "HOLD"; }
};

int main() {
    Hold h;
    FlightMode *mode = &h;
    std::cout << "Mode: " << mode->name() << "\n";
    return 0;
}
```

The challenge has three modes, each with a `name()` and an `update` that changes the altitude through a reference.

---

## Find the bug 🐛

The compiler complains there's nothing to override. Which line?

```bug
class FlightMode {
public:
    virtual void update() {}
    virtual ~FlightMode() {}
};
class Land : public FlightMode {
public:
!    void updtae() override {}
};
? It's misspelled: updtae instead of update. That's exactly the mistake override is there to catch.
```

---

## Try it ▶

Add an `RTL` mode (return to launch) that prints `flying home`, and add it to the array.

```try
#include <iostream>

class FlightMode {
public:
    virtual void run() = 0;
    virtual ~FlightMode() {}
};

class Takeoff : public FlightMode {
public:
    void run() override { std::cout << "Takeoff: climbing\n"; }
};

class Land : public FlightMode {
public:
    void run() override { std::cout << "Land: descending\n"; }
};

int main() {
    Takeoff t;
    Land l;
    FlightMode *modes[2] = {&t, &l};
    for (int i = 0; i < 2; i++) {
        modes[i]->run();
    }
    return 0;
}
```

---

## Match them up 🧩

```match
virtual = Lets the real object's version be called
override = Marks a replacement, and catches typos
= 0 = Makes a function pure virtual
abstract class = A base class you can't make objects from
polymorphism = One pointer type, many kinds of objects
```

---

## Exercise: flight plan ✈️

The starter has an abstract `FlightMode` class with two pure virtual functions, `name()` and `update(double &alt)`. Finish the three modes so the output is exactly:

```expected
TAKEOFF: altitude 30
HOLD: altitude 30
LAND: altitude 0
```

**How:**

1. `Takeoff::update` adds 30 to `alt`. `Hold::update` leaves it alone. `Land::update` sets it to 0.
2. Each `name()` returns its name in capitals: `"TAKEOFF"`, `"HOLD"`, `"LAND"`.
3. Mark each with `override`.
4. Don't change `main`. It runs every mode through one `FlightMode *` pointer.

Stuck? Press **💡 Hint** for the next line to type.

---

## C++ Lesson 8 complete! 🎉

Classes, inheritance, and virtual functions are called **object-oriented programming**. You now know the core of it, and it's what flight software like PX4 is organized around.

**Next up, Module 4:** the standard library, starting with `std::vector`.
