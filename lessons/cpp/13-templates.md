# C++ Lesson 13: Templates 🧩

You've been using templates since Lesson 9: the `<int>` in `std::vector<int>` is a template at work. One `vector` was written once and works for ints, doubles, strings, and drones. This lesson shows how to write your own code that works for **any type**.

By the end of this lesson, you'll:

- write a **function template**
- write a **class template**
- know why PX4 uses templates for its math and messages

---

## The problem

Say you want a `clamp` that keeps a value between a low and a high limit. Throttle is an `int`, altitude is a `double`. Without templates, you'd write it twice:

```cpp
int clampInt(int v, int lo, int hi) { ... }
double clampDouble(double v, double lo, double hi) { ... }
```

Same code, different type. Copying code like that means fixing every bug twice.

---

## A function template

```cpp
template <typename T>
T clampTo(T v, T lo, T hi) {
    if (v < lo) return lo;
    if (v > hi) return hi;
    return v;
}
```

**`template <typename T>`** says "T stands for some type, to be filled in later." Then you use `T` like any type name.

When you call it, the compiler fills in `T` for you:

```cpp
clampTo(140, 0, 100);         // T is int, gives 100
clampTo(130.5, 0.0, 121.0);   // T is double, gives 121
```

Behind the scenes, the compiler writes the `int` version and the `double` version for you.

---

## Quick check

```quiz
In  template <typename T> T twice(T x) { return x + x; }  what is twice(2.5)?
- 4
* 5
- 2.5
- It won't compile
? Right! The compiler sees 2.5, makes T a double, and returns 2.5 + 2.5 = 5.
```

---

## Predict it 🔮

```predict
#include <iostream>
#include <string>

template <typename T>
T bigger(T a, T b) {
    return (a > b) ? a : b;
}

int main() {
    std::cout << bigger(3, 9) << "\n";
    std::cout << bigger(1.5, 0.5) << "\n";
    std::cout << bigger(std::string("Hawk"), std::string("Bolt")) << "\n";
    return 0;
}
===
9
1.5
Hawk
```

(Strings compare alphabetically, and "Hawk" comes after "Bolt".)

---

## A class template

Classes can be templates too. Here's a holder that remembers the latest reading from any sensor, whatever type it gives:

```cpp
template <typename T>
class Latest {
    T value{};
    int count = 0;
public:
    void update(T v) { value = v; count++; }
    T get() const { return value; }
    int updates() const { return count; }
};

Latest<int> sats;
Latest<double> volts;
sats.update(14);
volts.update(16.4);
```

You pick the type in `< >` when you make the object, just like `std::vector<int>`. The `{}` in `T value{}` starts the value at zero (or empty), whatever `T` turns out to be.

---

## Templates in PX4

PX4's math library is built from templates. A `matrix::Vector3<float>` holds an x, y, and z (like a velocity or an acceleration), and the same code works for `float` or `double`. Its message queues are templates too, so one piece of code can carry GPS messages, battery messages, or any other kind.

---

## Find the bug 🐛

Which line won't compile?

```bug
template <typename T>
T clampTo(T v, T lo, T hi) {
    if (v < lo) return lo;
    if (v > hi) return hi;
    return v;
}
!double a = clampTo(130.5, 0, 121);
? The three arguments are a double and two ints, so the compiler can't decide what T is. Make them match: clampTo(130.5, 0.0, 121.0).
```

---

## Try it ▶

Make a `Latest<std::string>` that remembers the flight mode, and update it a couple of times.

```try
#include <iostream>

template <typename T>
class Latest {
    T value{};
    int count = 0;
public:
    void update(T v) { value = v; count++; }
    T get() const { return value; }
    int updates() const { return count; }
};

int main() {
    Latest<int> sats;
    Latest<double> volts;
    sats.update(12);
    sats.update(14);
    volts.update(16.4);
    std::cout << sats.get() << " sats after " << sats.updates() << " updates\n";
    std::cout << volts.get() << " V\n";
    return 0;
}
```

---

## Fill in the blanks ✏️

```blanks
#include <iostream>

[[template]] <typename T>
T twice(T x) {
    return x + x;
}

int main() {
    std::cout << twice(21) << "\n";
    return 0;
}
```

---

## Exercise: limits and ranges 📊

The starter has two templates to finish. Then the output must be exactly:

```expected
Throttle: 100
Altitude: 121
Lowest volts: 15.2
Highest volts: 16.8
```

**How:**

1. Finish `clampTo`: return `lo` when `v` is below it, `hi` when `v` is above it, and `v` otherwise.
2. Finish `MinMax::add`: on the first value, set both `lowest` and `highest` to it. After that, update whichever one it beats.
3. Don't change `main`.

---

## C++ Lesson 13 complete! 🎉

```match
template = Code written once for any type
typename T = A stand-in for a type
function template = A function that works for any type
class template = A class that works for any type
Latest<int> = A class template with T filled in as int
```

**Next up:** exceptions, C++'s way to handle things going wrong.
