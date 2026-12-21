# C++ Lesson 12: Smart Pointers and Moving 🧠

In C Lesson 19, you asked for memory with `malloc` and had to remember to `free` it. Forget, and you leak memory. Free it twice, and the program can crash. In a drone that flies for 40 minutes, either one is a real problem. Modern C++ hands that job to **smart pointers**, which free memory by themselves.

## 🎯 What you'll learn

By the end of this lesson, you'll keep a list of different sensors that clean up their own memory, and hand one sensor over to a backup list:

```text
GPS: 14 satellites
Barometer: 1013 hPa
GPS: 14 satellites
Slot 0 empty: yes
```

The plan:

1. See the old way (`new` and `delete`) and why it's risky.
2. Meet `std::unique_ptr` and `std::make_unique`.
3. Hand ownership over with `std::move`.
4. Step through a move.
5. Practice, then build the sensor suite.

---

## new and delete (the old way)

C++'s version of `malloc` and `free` is `new` and `delete`:

```cpp
Drone *d = new Drone("Hawk");
// ... use d ...
delete d;   // forget this, and the memory leaks
```

It has the exact same problem as C: a human has to remember the `delete`, on every path out of the function. Modern C++ code almost never writes `delete` by hand.

---

## 🆕 Meet the words: `unique_ptr` and `std::move`

- **`std::unique_ptr`** means a **unique** **p**oin**t**e**r**: the one and only owner of an object. When it goes away, it deletes the object for you.
- **`std::move`** means "**move** ownership" from one owner to another.
- **Kind of word:** standard library tools: `#include <memory>` (and `<utility>` for `move`, usually included already).
- **Why they exist:** `malloc`/`free` and `new`/`delete` rely on you remembering to clean up. A `unique_ptr` can't forget.

---

## std::unique_ptr

A **`std::unique_ptr`** is a pointer that **owns** its object. When the `unique_ptr` goes away, it deletes the object for you. That's RAII from Lesson 5, applied to memory.

```cpp
#include <memory>

auto d = std::make_unique<Drone>("Hawk");
d->takeoff();
// no delete needed: d cleans up at the closing brace
```

- **`std::make_unique<Drone>(...)`** makes a new `Drone`, passing `...` to its constructor.
- Use it with **`->`** and **`*`**, like a normal pointer.

---

## Quick check

```quiz
When is the object inside a unique_ptr deleted?
- Only when you call delete
- When the program ends
* Automatically, when the unique_ptr itself goes away
- Never
? Right! The unique_ptr owns the object, so its destructor deletes it. That's RAII: cleanup you can't forget.
```

---

## Unique means one owner

Only one `unique_ptr` can own an object at a time, so you **can't copy** one:

```cpp
auto a = std::make_unique<Drone>("Hawk");
auto b = a;              // error: can't copy
auto c = std::move(a);   // fine: ownership moves to c
```

**`std::move`** hands ownership over. After the move, `c` owns the drone and `a` is empty (it holds `nullptr`). Like handing over the controller: only one pilot holds it at a time.

---

## Predict it 🔮

```predict
#include <iostream>
#include <memory>

struct Probe {
    int id;
    Probe(int i) : id(i) { std::cout << "make " << id << "\n"; }
    ~Probe() { std::cout << "free " << id << "\n"; }
};

int main() {
    auto a = std::make_unique<Probe>(1);
    {
        auto b = std::make_unique<Probe>(2);
    }
    auto c = std::move(a);
    std::cout << (a == nullptr) << "\n";
    return 0;
}
===
make 1
make 2
free 2
1
free 1
```

(Probe 1 is freed only once, at the end, by `c`, its new owner.)

---

## 🎯 Goal: hand an object over

We want:

```text
Hawk taking off
a empty: yes
```

## Step through it 👣

Tap **Next**.

```walk
auto a = std::make_unique<Drone>("Hawk");
auto c = std::move(a);
c->takeoff();
std::cout << "a empty: " << (a == nullptr ? "yes" : "no") << "\n";
===
1 | Make a new Drone named Hawk. `a` owns it. | a → Hawk |
2 | `std::move` hands ownership to `c`. Now `c` owns Hawk, and `a` holds `nullptr`: it points at nothing. | a → nothing, c → Hawk |
3 | Use it through `c`, with the arrow, like any pointer. | a → nothing, c → Hawk | Hawk taking off
4 | Check: `a` really is empty. | a → nothing, c → Hawk | Hawk taking off\na empty: yes
```

At the end, `c` goes away and deletes Hawk for you. `a` owns nothing, so it deletes nothing. No leak, no double delete.

---

## 🎯 Your turn: make one ✍️

```write
Make a `Drone` named Kite with `std::make_unique`, and call its `takeoff`. It should show `Kite taking off`.

1. `auto d = std::make_unique<Drone>("Kite");`
2. `d->takeoff();`
=== starter
#include <iostream>
#include <memory>
#include <string>

class Drone {
    std::string name;
public:
    Drone(std::string n) : name(n) {}
    void takeoff() const { std::cout << name << " taking off\n"; }
};

int main() {

    return 0;
}
=== expected
Kite taking off
=== solution
#include <iostream>
#include <memory>
#include <string>

class Drone {
    std::string name;
public:
    Drone(std::string n) : name(n) {}
    void takeoff() const { std::cout << name << " taking off\n"; }
};

int main() {
    auto d = std::make_unique<Drone>("Kite");
    d->takeoff();

    return 0;
}
```

The challenge keeps several of these in a vector, then moves one into a second vector, like the step-through.

---

## A list of different things

Lesson 8 kept flight modes in an array of plain pointers, which meant making each mode as its own variable first. A vector of `unique_ptr`s can hold different derived classes *and* own them:

```cpp
std::vector<std::unique_ptr<FlightMode>> plan;
plan.push_back(std::make_unique<Takeoff>());
plan.push_back(std::make_unique<Land>());

for (const auto &m : plan) {
    m->run();
}
```

When `plan` goes away, every mode is deleted automatically. This is how real C++ code keeps a list of sensors, modes, or tasks.

---

## Find the bug 🐛

Which line won't compile?

```bug
auto gps = std::make_unique<Sensor>("GPS");
!std::unique_ptr<Sensor> backup = gps;
backup->read();
? A unique_ptr can't be copied, because only one owner is allowed. To hand it over, write std::move(gps).
```

---

## shared_ptr, briefly

Sometimes several parts of a program really do need to share one object. **`std::shared_ptr`** allows many owners. It keeps a count, and deletes the object when the last owner goes away.

Reach for `unique_ptr` first. Use `shared_ptr` only when there truly is more than one owner.

---

## Try it ▶

Add a third sensor to the list. Notice you never write `delete`, yet every sensor is cleaned up.

```try
#include <iostream>
#include <memory>
#include <string>
#include <vector>

struct Sensor {
    std::string name;
    Sensor(std::string n) : name(n) {}
    ~Sensor() { std::cout << name << " shut down\n"; }
};

int main() {
    std::vector<std::unique_ptr<Sensor>> sensors;
    sensors.push_back(std::make_unique<Sensor>("GPS"));
    sensors.push_back(std::make_unique<Sensor>("Barometer"));
    for (const auto &s : sensors) {
        std::cout << s->name << " online\n";
    }
    return 0;
}
```

---

## Match them up 🧩

```match
std::unique_ptr = A pointer that owns its object, alone
std::make_unique = Makes an object owned by a unique_ptr
std::move = Hands ownership to someone else
std::shared_ptr = A pointer with many owners and a count
nullptr = An empty pointer
```

---

## Exercise: sensor suite 📡

The starter has a `Sensor` base class and two derived sensors. Put them in a vector of `unique_ptr`s and read them all, so the output is exactly:

```expected
GPS: 14 satellites
Barometer: 1013 hPa
GPS: 14 satellites
Slot 0 empty: yes
```

**How:**

1. Make `std::vector<std::unique_ptr<Sensor>> sensors;`.
2. Add a GPS and a Barometer with `push_back(std::make_unique<Gps>())` and `push_back(std::make_unique<Barometer>())`.
3. Loop over `sensors` and call `read()` on each.
4. Then make a **second** vector called `backup`, and `push_back(std::move(sensors[0]))` into it, handing it the GPS. Call `backup[0]->read()`.
5. Finally, check that the move emptied the old slot: print `Slot 0 empty: ` and then `(sensors[0] == nullptr ? "yes" : "no")`.

Stuck? Press **💡 Hint** for the next line to type.

---

## C++ Lesson 12 complete! 🎉

You'll rarely write `new` or `delete` again. Smart pointers are how modern C++, PX4 included, handles memory.

**Next up, Module 6:** templates, code that works for any type.
