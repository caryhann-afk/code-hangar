# C++ Lesson 10: std::map 🗂️

PX4 has hundreds of settings, called **parameters**, each with a name like `RTL_RETURN_ALT` (how high to fly when returning home). You look them up by name, not by number. For that kind of job, C++ has **`std::map`**: a lookup table from a **key** to a **value**. It's the same idea as a Python dictionary.

By the end of this lesson, you'll:

- make a `std::map` and look things up by key
- add and update entries
- check whether a key exists
- loop over every entry in order

---

## Making a map

```cpp
#include <map>

std::map<std::string, int> params = {
    {"RTL_RETURN_ALT", 60},
    {"MIS_TAKEOFF_ALT", 25}
};

std::cout << params["RTL_RETURN_ALT"] << "\n";   // 60
params["LNDMC_ALT_MAX"] = 120;                    // add a new one
params["MIS_TAKEOFF_ALT"] = 30;                   // update one
```

**`std::map<std::string, int>`** reads as "a map from strings to ints." The first type is the key, the second is the value.

---

## Quick check

```quiz
What does  speeds["Hawk"] = 12;  do if "Hawk" isn't in the map yet?
- Crashes the program
- Nothing
* Adds "Hawk" with the value 12
- Prints an error
? Right! Assigning with [ ] adds the key if it's missing, or updates it if it's already there.
```

---

## Careful: [ ] adds missing keys

Here's a surprise. Just *reading* a missing key with `[ ]` adds it, with a value of 0:

```cpp
std::map<std::string, int> params;
std::cout << params["TYPO_NAME"] << "\n";   // prints 0
std::cout << params.size() << "\n";         // 1! It was added.
```

To check without adding, use **`.count(key)`**, which gives 1 if the key is there and 0 if not:

```cpp
if (params.count("RTL_RETURN_ALT")) {
    std::cout << "found\n";
}
```

---

## Looping over a map

A range-based for visits every entry. Each entry has a **`.first`** (the key) and a **`.second`** (the value):

```cpp
for (const auto &p : params) {
    std::cout << p.first << " = " << p.second << "\n";
}
```

A `std::map` always keeps its keys **sorted**, so this prints them in alphabetical order, whatever order you added them.

---

## Predict it 🔮

```predict
#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> flights;
    flights["Kite"] = 2;
    flights["Bolt"] = 1;
    flights["Kite"] = flights["Kite"] + 1;
    for (const auto &p : flights) {
        std::cout << p.first << ": " << p.second << "\n";
    }
    return 0;
}
===
Bolt: 1
Kite: 3
```

---

## Counting with a map

Because a missing key starts at 0, a map is perfect for counting or adding up:

```cpp
std::map<std::string, int> minutes;
minutes["Hawk"] += 22;
minutes["Bolt"] += 31;
minutes["Hawk"] += 18;   // Hawk is now 40
```

No need to check whether the key exists first.

---

## Find the bug 🐛

The map should hold parameter names and decimal values like `5.5`, but the decimals get cut off. Which line?

```bug
#include <map>
#include <string>
!std::map<std::string, int> params;
params["MPC_XY_VEL_MAX"] = 5.5;
params["MPC_Z_VEL_MAX_UP"] = 3.0;
? The value type is int, so 5.5 is cut down to 5. Use std::map<std::string, double>.
```

---

## Try it ▶

Add another parameter, change a value, and look one up that doesn't exist using `.count`.

```try
#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, double> params = {
        {"RTL_RETURN_ALT", 60},
        {"MPC_XY_VEL_MAX", 12}
    };
    params["MIS_TAKEOFF_ALT"] = 2.5;
    for (const auto &p : params) {
        std::cout << p.first << " = " << p.second << "\n";
    }
    return 0;
}
```

---

## Match them up 🧩

```match
std::map = A lookup table from keys to values
key = What you look up by
.first = An entry's key
.second = An entry's value
.count(k) = Checks for k without adding it
```

---

## Exercise: fleet hours ⏱️

The input box has one flight per line: a drone's name and the minutes it flew. Add up the minutes for each drone, then print exactly:

```expected
Bolt: 31 min
Hawk: 40 min
Kite: 12 min
Drones: 3
```

**How:**

1. Make `std::map<std::string, int> minutes;`.
2. Read pairs with `while (std::cin >> name >> m) { ... }`, adding `m` to `minutes[name]`.
3. Loop over the map and print each entry. The map sorts the names for you.
4. Print `minutes.size()` on the last line.

---

## C++ Lesson 10 complete! 🎉

**Next up:** algorithms and lambdas, the standard library's ready-made tools for sorting and searching.
