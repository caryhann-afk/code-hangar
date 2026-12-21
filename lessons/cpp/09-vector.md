# C++ Lesson 9: std::vector 📋

In C, an array had a fixed size you picked up front: `int alts[50];`. If a flight log had 51 readings, you were stuck. If it had 3, you wasted space. C++'s **`std::vector`** is an array that grows as you add to it, and always knows its own size.

## 🎯 What you'll learn

By the end of this lesson, you'll read however many altitude readings are in the input, then summarize them:

```text
Readings: 6
Highest: 124 m
Average: 75 m
Over 121 m: 1
```

The plan:

1. Meet `std::vector`, an array that grows by itself.
2. Add items with `push_back`, and loop with the short **range-based for**.
3. Read input until it runs out.
4. Step through filling and scanning a vector.
5. Practice, then do the altitude log.

---

## 🆕 Meet the words: `std::vector` and `push_back`

- **Vector** here means a row of items that can grow, like an array that stretches.
- **`push_back`** means "**push** this onto the **back**": add it to the end.
- **Kind of word:** standard library tools: `#include <vector>`.
- **Why they exist:** a C array's size is fixed when you write the code. A vector makes room as you add, and always knows its size with `.size()`.
- **Read it out loud:** `std::vector<int> alts;` → "alts is a vector of ints."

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

## 🎯 Goal: read until the input runs out

The input box has `10 30 20`. We want:

```text
Readings: 3
Highest: 30
```

The plan in plain English:

1. Keep reading numbers and adding each to the vector, **until the input runs out**.
2. Show how many there are.
3. **For** each one, keep the biggest so far, then show it.

## Step through it 👣

The input is `10 30 20`. Tap **Next**.

```walk
std::vector<int> alts;
int a;
while (std::cin >> a) {
    alts.push_back(a);
}
std::cout << "Readings: " << alts.size() << "\n";
int highest = 0;
for (int x : alts) {
    if (x > highest) highest = x;
}
std::cout << "Highest: " << highest << "\n";
===
1 | An empty vector. | alts = [] |
3 | `std::cin >> a` reads 10. A successful read counts as true, so the loop runs. | alts = [], a = 10 |
4 | Add it to the end. | alts = [10], a = 10 |
3 | Read 30, add it. Read 20, add it. | alts = [10, 30, 20] |
3 | The input is empty, so the read fails and counts as false. The loop stops. | alts = [10, 30, 20] |
6 | `.size()` knows how many: 3. | alts = [10, 30, 20] | Readings: 3
8 | For each `x` in alts: 10 beats 0, 30 beats 10, 20 doesn't beat 30. | alts = [10, 30, 20], highest = 30 | Readings: 3
11 | Show it. | highest = 30 | Readings: 3\nHighest: 30
```

---

## 🎯 Your turn, step 1: fill a vector ✍️

The input for this one is `5 8 2 7`.

```write input=5 8 2 7
Read every number into a vector, then show how many: `Count: 4`.

1. `while (std::cin >> a) {`
2. Inside: `nums.push_back(a);`
3. Close the loop with `}`
4. `std::cout << "Count: " << nums.size() << "\n";`
=== starter
#include <iostream>
#include <vector>

int main() {
    std::vector<int> nums;
    int a;

    return 0;
}
=== expected
Count: 4
=== solution
#include <iostream>
#include <vector>

int main() {
    std::vector<int> nums;
    int a;
    while (std::cin >> a) {
        nums.push_back(a);
    }
    std::cout << "Count: " << nums.size() << "\n";

    return 0;
}
```

---

## 🎯 Your turn, step 2: loop and add up ✍️

```write
Add up every item with a range-based for, and show `Total: 22`.

1. `int total = 0;`
2. `for (int x : nums) {` then `total += x;` then `}`
3. `std::cout << "Total: " << total << "\n";`
=== starter
#include <iostream>
#include <vector>

int main() {
    std::vector<int> nums = {5, 8, 2, 7};

    return 0;
}
=== expected
Total: 22
=== solution
#include <iostream>
#include <vector>

int main() {
    std::vector<int> nums = {5, 8, 2, 7};
    int total = 0;
    for (int x : nums) {
        total += x;
    }
    std::cout << "Total: " << total << "\n";

    return 0;
}
```

The challenge reads (step 1), then finds the highest, the total and a count, all in one range-based for.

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

Stuck? Press **💡 Hint** for the next line to type.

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
