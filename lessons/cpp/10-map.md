# C++ Lesson 10: std::map 🗂️

PX4 has hundreds of settings, called **parameters**, each with a name like `RTL_RETURN_ALT` (how high to fly when returning home). You look them up by name, not by number. For that kind of job, C++ has **`std::map`**: a lookup table from a **key** to a **value**. It's the same idea as a Python dictionary.

## 🎯 What you'll learn

By the end of this lesson, you'll add up each drone's flight minutes from a list of flights, then show the totals in alphabetical order:

```text
Bolt: 31 min
Hawk: 40 min
Kite: 12 min
Drones: 3
```

The plan:

1. Meet `std::map`, a lookup table from names to values.
2. Add, update, and look things up by key.
3. Loop over every entry, in order.
4. Step through adding up with a map.
5. Practice, then do the fleet hours.

---

## 🆕 Meet the word: `std::map`

- **What it means:** a **map** from keys to values, like a map key telling you what each symbol means.
- **Kind of word:** a standard library tool: `#include <map>`.
- **Why it exists:** to look things up by **name** instead of by position. It's the same idea as a Python dictionary.
- **Read it out loud:** `std::map<std::string, int> minutes;` → "minutes maps names (strings) to whole numbers."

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

## 🎯 Goal: add up by name

The input box has `Hawk 22 Bolt 31 Hawk 18`. We want:

```text
Bolt: 31
Hawk: 40
```

The plan in plain English:

1. Keep reading a name and some minutes, and add the minutes to that name's total.
2. **For** each entry in the map, show the name and its total.

## Step through it 👣

Tap **Next**.

```walk
std::map<std::string, int> minutes;
std::string name;
int m;
while (std::cin >> name >> m) {
    minutes[name] += m;
}
for (const auto &p : minutes) {
    std::cout << p.first << ": " << p.second << "\n";
}
===
1 | An empty map. | minutes = {} |
4 | Read Hawk and 22. | name = "Hawk", m = 22 |
5 | Hawk isn't in the map yet, so `minutes["Hawk"]` starts at 0. Add 22. | minutes = {Hawk: 22} |
5 | Read Bolt, 31: Bolt starts at 0, add 31. | minutes = {Bolt: 31, Hawk: 22} |
5 | Read Hawk, 18: Hawk is already there, so 22 + 18. | minutes = {Bolt: 31, Hawk: 40} |
4 | The input runs out, so the loop stops. | minutes = {Bolt: 31, Hawk: 40} |
7 | Visit each entry. A map keeps its keys sorted, so Bolt comes first. `.first` is the key, `.second` the value. | p = Bolt, 31 | Bolt: 31
8 | Then Hawk. | p = Hawk, 40 | Bolt: 31\nHawk: 40
```

---

## 🎯 Your turn, step 1: look one up ✍️

```write
Show Kite's speed from the map: `Kite: 11`.

Use `std::cout << "Kite: " << speeds["Kite"] << "\n";`
=== starter
#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> speeds = {{"Hawk", 14}, {"Kite", 11}};

    return 0;
}
=== expected
Kite: 11
=== solution
#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> speeds = {{"Hawk", 14}, {"Kite", 11}};
    std::cout << "Kite: " << speeds["Kite"] << "\n";

    return 0;
}
```

---

## 🎯 Your turn, step 2: loop over a map ✍️

```write
Show every entry as `name = speed`, in order: `Hawk = 14`, then `Kite = 11`.

1. `for (const auto &p : speeds) {`
2. Inside: `std::cout << p.first << " = " << p.second << "\n";`
3. `}`
=== starter
#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> speeds = {{"Kite", 11}, {"Hawk", 14}};

    return 0;
}
=== expected
Hawk = 14
Kite = 11
=== solution
#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> speeds = {{"Kite", 11}, {"Hawk", 14}};
    for (const auto &p : speeds) {
        std::cout << p.first << " = " << p.second << "\n";
    }

    return 0;
}
```

The challenge reads and adds up (like the step-through), loops over the map (like step 2), then shows how many drones there are.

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

Stuck? Press **💡 Hint** for the next line to type.

---

## C++ Lesson 10 complete! 🎉

**Next up:** algorithms and lambdas, the standard library's ready-made tools for sorting and searching.
