# C++ Lesson 13: Templates 🧩

You've been using templates since Lesson 9: the `<int>` in `std::vector<int>` is a template at work. One `vector` was written once and works for ints, doubles, strings, and drones. This lesson shows how to write your own code that works for **any type**.

## 🎯 What you'll learn

By the end of this lesson, you'll write one clamp function and one min/max tracker that each work for whole numbers **and** decimals:

```text
Throttle: 100
Altitude: 121
Lowest volts: 15.2
Highest volts: 16.8
```

The plan:

1. See the problem: the same function written over and over for each type.
2. Meet `template`, which writes it once for any type.
3. Step through the compiler filling in the type.
4. Write a template yourself.
5. Make a class template, then do the challenge.

---

## The problem

Say you want a `clamp` that keeps a value between a low and a high limit. Throttle is an `int`, altitude is a `double`. Without templates, you'd write it twice:

```cpp
int clampInt(int v, int lo, int hi) { ... }
double clampDouble(double v, double lo, double hi) { ... }
```

Same code, different type. Copying code like that means fixing every bug twice.

---

## 🆕 Meet the words: `template` and `typename`

- **`template`** means a pattern: code with a blank in it for a **type**, filled in later.
- **`typename T`** names the blank. `T` stands for "some type."
- **Kind of word:** C++ keywords.
- **Why they exist:** a clamp function for `int`, another for `double`, another for `float`... is the same code three times. A template is written once, and the compiler makes each version you use.
- **Read it out loud:** `template <typename T> T clampTo(T v, T lo, T hi)` → "for any type T, clampTo takes three T's and gives back a T."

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

## 🎯 Goal: one function, two types

We want:

```text
5
2.5
```

## Step through it 👣

Tap **Next**.

```walk
template <typename T>
T smaller(T a, T b) {
    if (a < b) return a;
    return b;
}

std::cout << smaller(5, 9) << "\n";
std::cout << smaller(2.5, 7.0) << "\n";
===
1 | C++ learns the pattern. `T` is a blank. No real function exists yet. | |
7 | `smaller(5, 9)`: both are ints, so the compiler fills in `T` as `int` and writes that version. | T = int, a = 5, b = 9 |
3 | Is 5 < 9? Yes, return 5. | T = int, a = 5, b = 9 | 5
8 | `smaller(2.5, 7.0)`: both are doubles, so the compiler writes a `double` version too. | T = double, a = 2.5, b = 7.0 |
3 | Is 2.5 < 7.0? Yes, return 2.5. | T = double, a = 2.5, b = 7.0 | 5\n2.5
```

---

## 🎯 Your turn: write a template ✍️

```write
Finish the template `bigger` so it returns the larger of `a` and `b`. `main` should show `9`, then `7.5`.

1. `if (a > b) return a;`
2. `return b;`
=== starter
#include <iostream>

template <typename T>
T bigger(T a, T b) {
    return a;
}

int main() {
    std::cout << bigger(5, 9) << "\n";
    std::cout << bigger(7.5, 2.0) << "\n";
    return 0;
}
=== expected
9
7.5
=== solution
#include <iostream>

template <typename T>
T bigger(T a, T b) {
    if (a > b) return a;
    return b;
}

int main() {
    std::cout << bigger(5, 9) << "\n";
    std::cout << bigger(7.5, 2.0) << "\n";
    return 0;
}
```

The challenge's `clampTo` is this with two checks, and `MinMax` is the class version, coming up next.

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

Stuck? Press **💡 Hint** for the next line to type.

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
