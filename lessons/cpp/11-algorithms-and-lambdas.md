# C++ Lesson 11: Algorithms and Lambdas 🧰

You've written a lot of loops to find the highest value, count matches, or search for something. Those jobs come up so often that C++ ships ready-made versions in **`<algorithm>`**. To tell them *what* to look for, you'll write tiny throwaway functions called **lambdas**.

## 🎯 What you'll learn

By the end of this lesson, you'll triage a fleet: sort it by battery, count who needs charging, and find the first drone that's ready, without writing a single counting loop:

```text
By battery: Kite 18, Bolt 25, Moth 47, Hawk 82, Wasp 91
Need charging: 2
First ready: Hawk
```

The plan:

1. Sort with `std::sort`.
2. Meet the **lambda**: a tiny function written right where you need it.
3. Hand lambdas to algorithms like `std::count_if` and `std::find_if`.
4. Step through `count_if`.
5. Practice, then do the fleet triage.

---

## Sorting

```cpp
#include <algorithm>

std::vector<int> alts = {96, 12, 118, 45};
std::sort(alts.begin(), alts.end());
// alts is now 12 45 96 118
```

**`alts.begin()`** and **`alts.end()`** mark the start and the end of the vector. Most algorithms take a pair like this, meaning "work on everything from here to there." These markers are called **iterators**.

---

## 🆕 Meet the word: lambda

- **What it means:** a small, unnamed function written right in the middle of your code. The name comes from math (the Greek letter λ).
- **Kind of word:** a C++ feature, written `[](parameters) { body }`.
- **Why it exists:** algorithms like `count_if` need to be told **what** to look for. Writing a whole named function for "battery under 30" would be overkill. A lambda says it in one line, right where it's used.
- **Read it out loud:** `[](int b) { return b < 30; }` → "given b, answer whether b is under 30."

---

## Lambdas: a function in one line

A **lambda** is a small function written right where you need it:

```cpp
auto isLow = [](int b) { return b < 30; };

std::cout << isLow(25) << "\n";   // 1 (true)
std::cout << isLow(80) << "\n";   // 0 (false)
```

Reading it piece by piece:

- **`[]`** starts a lambda.
- **`(int b)`** is the parameter list, like any function.
- **`{ return b < 30; }`** is the body.

Lambdas are a **modern C++** feature, added in 2011. You'll see them all over PX4 and other current C++ code.

---

## Quick check

```quiz
What does  [](int a) { return a > 121; }  do?
- Prints numbers over 121
* Takes a number and says whether it's over 121
- Sets a to 121
- Sorts numbers over 121
? Right! It's a tiny function: give it a number and it returns true when the number is over 121.
```

---

## Algorithms + lambdas

Now hand a lambda to an algorithm:

```cpp
std::vector<int> batt = {82, 25, 47, 18, 91};

int low = std::count_if(batt.begin(), batt.end(),
                        [](int b) { return b < 30; });
// low is 2
```

`count_if` runs the lambda on every item and counts the `true` answers. No loop, no counter variable.

Sorting can take a lambda too, to choose the order:

```cpp
std::sort(batt.begin(), batt.end(),
          [](int a, int b) { return a > b; });   // biggest first
```

---

## Predict it 🔮

```predict
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> alts = {40, 130, 75, 125};
    std::sort(alts.begin(), alts.end());
    std::cout << alts[0] << " " << alts[3] << "\n";
    int high = std::count_if(alts.begin(), alts.end(),
                             [](int a) { return a > 121; });
    std::cout << high << "\n";
    return 0;
}
===
40 130
2
```

---

## 🎯 Goal: count matches without a loop

We want:

```text
Low: 2
```

## Step through it 👣

Tap **Next**.

```walk
std::vector<int> batt = {82, 25, 18};
int low = std::count_if(batt.begin(), batt.end(),
                        [](int b) { return b < 30; });
std::cout << "Low: " << low << "\n";
===
1 | Three battery levels. | batt = [82, 25, 18] |
2 | `count_if` goes through the vector, from `begin()` to `end()`, and asks the lambda about each item. | batt = [82, 25, 18] |
3 | The lambda gets 82: is 82 < 30? false. | batt = [82, 25, 18], count = 0 |
3 | It gets 25: true. Count it. | batt = [82, 25, 18], count = 1 |
3 | It gets 18: true. Count it. | batt = [82, 25, 18], count = 2 |
2 | `count_if` hands back how many said true. | low = 2 |
4 | Show it. | low = 2 | Low: 2
```

---

## 🎯 Your turn, step 1: count with a lambda ✍️

```write
Count the speeds over 12 with `std::count_if`, and show `Fast: 2`.

1. `int fast = std::count_if(speeds.begin(), speeds.end(), [](int s) { return s > 12; });`
2. `std::cout << "Fast: " << fast << "\n";`
=== starter
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> speeds = {14, 9, 11, 18};

    return 0;
}
=== expected
Fast: 2
=== solution
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> speeds = {14, 9, 11, 18};
    int fast = std::count_if(speeds.begin(), speeds.end(), [](int s) { return s > 12; });
    std::cout << "Fast: " << fast << "\n";

    return 0;
}
```

---

## 🎯 Your turn, step 2: sort with a lambda ✍️

```write
Sort the speeds from **slowest** to fastest. The starter already shows them; it should show `9 11 14 18`.

On the marked line: `std::sort(speeds.begin(), speeds.end(), [](int a, int b) { return a < b; });`
=== starter
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> speeds = {14, 9, 18, 11};
    // Sort here:

    for (size_t i = 0; i < speeds.size(); i++) {
        if (i > 0) std::cout << " ";
        std::cout << speeds[i];
    }
    std::cout << "\n";
    return 0;
}
=== expected
9 11 14 18
=== solution
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> speeds = {14, 9, 18, 11};
    // Sort here:
    std::sort(speeds.begin(), speeds.end(), [](int a, int b) { return a < b; });

    for (size_t i = 0; i < speeds.size(); i++) {
        if (i > 0) std::cout << " ";
        std::cout << speeds[i];
    }
    std::cout << "\n";
    return 0;
}
```

In the challenge the items are `Drone` structs, so the lambdas compare `a.battery`, and you'll also use `find_if`, coming up next.

---

## Finding things

**`std::max_element`** finds the biggest, and **`std::find_if`** finds the first item that matches a lambda. Both give back an **iterator**, a marker pointing at the item. Put `*` in front to get the item itself, just like a pointer:

```cpp
auto top = std::max_element(alts.begin(), alts.end());
std::cout << *top << "\n";

auto it = std::find_if(alts.begin(), alts.end(),
                       [](int a) { return a > 100; });
if (it != alts.end()) {
    std::cout << "First over 100: " << *it << "\n";
}
```

If nothing matches, `find_if` gives back `alts.end()`, so always check before using `*it`.

---

## Find the bug 🐛

This crashes when no drone is low. Which line is the problem?

```bug
auto it = std::find_if(batt.begin(), batt.end(),
                       [](int b) { return b < 20; });
!std::cout << "Low: " << *it << "\n";
? When nothing matches, it equals batt.end(), which isn't a real item. Check if (it != batt.end()) before using *it.
```

---

## Try it ▶

Change the lambda in `count_if` to count drones above 80, then try sorting biggest first.

```try
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> batt = {82, 25, 47, 18, 91};
    std::sort(batt.begin(), batt.end());
    for (int b : batt) std::cout << b << " ";
    std::cout << "\n";
    int low = std::count_if(batt.begin(), batt.end(),
                            [](int b) { return b < 30; });
    std::cout << "Low: " << low << "\n";
    return 0;
}
```

---

## Fill in the blanks ✏️

```blanks
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v = {3, 1, 2};
    std::sort(v.[[begin]](), v.[[end]]());
    int big = std::[[count_if]](v.begin(), v.end(), [](int x) { return x > 1; });
    std::cout << big << "\n";
    return 0;
}
```

---

## Exercise: fleet triage 🔋

The starter has a vector of `Drone` structs. Use algorithms and lambdas so the output is exactly:

```expected
By battery: Kite 18, Bolt 25, Moth 47, Hawk 82, Wasp 91
Need charging: 2
First ready: Hawk
```

**How:**

1. Sort `fleet` by battery, lowest first: `std::sort(fleet.begin(), fleet.end(), [](const Drone &a, const Drone &b) { return a.battery < b.battery; });`
2. The starter already prints the sorted list.
3. Use `std::count_if` to count drones with battery under 30, and print `Need charging: ` and the count.
4. Use `std::find_if` to find the first drone (in the sorted order) with battery over 80, and print `First ready: ` and its name. The iterator points at a whole `Drone`, so use the arrow, `it->name`, just like a pointer to a struct.

Stuck? Press **💡 Hint** for the next line to type.

---

## C++ Lesson 11 complete! 🎉

```match
std::sort = Puts items in order
lambda = A small function written where it's used
[] = Starts a lambda
iterator = A marker pointing at an item
std::count_if = Counts items a lambda says yes to
```

**Next up, Module 5:** smart pointers, memory that cleans up after itself.
