# C++ Lesson 9: std::vector 📋

In C, an array had a fixed size you picked up front: `int alts[50];`. If a flight log had 51 readings, you were stuck. If it had 3, you wasted space. C++'s **`std::vector`** is an array that grows as you add to it, and always knows its own size.

By the end of this lesson, you'll:

- make a `std::vector` and add items with `push_back`
- loop over it with a **range-based for**
- let the compiler work out types with `auto`

---

## Making a vector

```cpp
#include <vector>

std::vector<int> alts = {0, 45, 118};
alts.push_back(96);              // add one to the end
std::cout << alts.size() << "\n";   // 4
std::cout << alts[1] << "\n";       // 45
```

- **`std::vector<int>`** reads as "a vector of ints." The type inside `< >` says what it holds.
- **`push_back`** adds an item to the end. The vector makes room by itself.
- **`.size()`** gives how many items it holds.
- **`[i]`** reads an item, just like a C array.

---

## Quick check

```quiz
After  std::vector<int> v = {5, 10};  v.push_back(15);  what is v.size()?
- 2
* 3
- 15
- 30
? Right! It started with 2 items, and push_back added a third.
```

---

## The range-based for loop

Looping over every item is so common that C++ has a short form:

```cpp
for (int a : alts) {
    std::cout << a << "\n";
}
```

Read it as "for each `a` in `alts`." No counter, no `size()`, no chance of going one past the end. That off-by-one bug from C Lesson 15 just can't happen.

To **change** the items, loop by reference:

```cpp
for (int &a : alts) {
    a = a + 10;   // changes the real item
}
```

---

## auto

Sometimes a type is long or obvious. **`auto`** tells the compiler, "you work it out":

```cpp
auto count = alts.size();      // whatever type size() gives
for (auto a : alts) { ... }    // a is an int
```

Use `auto` when the type is clear from the right-hand side. Spell it out when it helps the reader.

---

## Predict it 🔮

```predict
#include <iostream>
#include <vector>

int main() {
    std::vector<int> sats = {8, 12};
    sats.push_back(14);
    int total = 0;
    for (int s : sats) {
        total = total + s;
    }
    std::cout << sats.size() << " readings, total " << total << "\n";
    std::cout << sats.back() << "\n";
    return 0;
}
===
3 readings, total 34
14
```

(`.back()` gives the last item, and `.front()` gives the first.)

---

## Vectors of objects

A vector can hold anything, including strings and your own classes:

```cpp
std::vector<std::string> fleet = {"Hawk", "Bolt"};
fleet.push_back("Kite");

for (const auto &name : fleet) {
    std::cout << name << "\n";
}
```

**`const auto &`** is the usual way to loop over strings or objects: no copies, no changes.

---

## Find the bug 🐛

This compiles but reads past the end. Which line?

```bug
std::vector<int> alts = {10, 20, 30};
!for (int i = 0; i <= alts.size(); i++) {
    std::cout << alts[i] << "\n";
}
? <= goes one too far: with 3 items, i reaches 3, and alts[3] doesn't exist. A range-based for, for (int a : alts), avoids this bug completely.
```

---

## Try it ▶

Push a few more readings, and try adding up the readings in the loop.

```try
#include <iostream>
#include <vector>

int main() {
    std::vector<double> volts;
    volts.push_back(16.8);
    volts.push_back(16.1);
    volts.push_back(15.4);
    for (double v : volts) {
        std::cout << v << " V\n";
    }
    std::cout << volts.size() << " readings\n";
    return 0;
}
```

---

## Fill in the blanks ✏️

```blanks
#include <iostream>
#include <vector>

int main() {
    std::vector<int> alts = {0, 50};
    alts.[[push_back]](80);
    for (int a [[:]] alts) {
        std::cout << a << "\n";
    }
    return 0;
}
```

---

## Exercise: altitude log 📈

The input box has altitude readings, one number each, until the input runs out. Read them all into a vector, then print exactly:

```expected
Readings: 6
Highest: 124 m
Average: 75 m
Over 121 m: 1
```

**How:**

1. Make `std::vector<int> alts;`.
2. Read with `while (std::cin >> a) { alts.push_back(a); }`. The loop stops when the input runs out.
3. Loop over `alts` with a range-based for to find the highest, the total, and how many are over 121.
4. The average is `total / alts.size()`, a whole number.

---

## C++ Lesson 9 complete! 🎉

```match
std::vector = An array that grows by itself
push_back = Adds an item to the end
for (int a : v) = Visits every item in v
auto = Lets the compiler work out the type
.back() = The last item
```

**Next up:** `std::map`, for looking things up by name.
