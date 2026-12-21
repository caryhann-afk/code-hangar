# C++ Lesson 3: References 🔗

In C Lesson 18, a function could only change your variable if you passed a **pointer**: `&battery` going in, `*p` inside. It works, but the stars and ampersands pile up fast. C++ adds a simpler tool for the same job: the **reference**.

## 🎯 What you'll learn

By the end of this lesson, you'll write two functions that change the caller's variables (drain a battery, cap an altitude) without any pointers:

```text
Battery after 12 minutes: 76
Altitude capped: 121
```

The plan:

1. Meet the **reference**: a second name for a variable.
2. Use a reference as a parameter, so a function changes your variable.
3. Step through a function call with a reference.
4. Write reference functions yourself.
5. Learn `const &`, then do the flight adjustments.

---

## 🆕 Meet the symbol: `&` in a type

- **What it means:** in a type, like `int &b`, the `&` means "**reference**": `b` is another name for an existing variable, not a new box.
- **Kind of word:** a C++ symbol. (In C, `&x` meant "the address of x." Same symbol, different spot, different job.)
- **Why it exists:** it lets a function change your variable, like a pointer does, without all the `*` and `&` at every use.
- **Read it out loud:** `void drain(int &battery)` → "drain is given the caller's battery itself, not a copy."

---

## A reference is a nickname

A **reference** is another name for a variable that already exists. It isn't a copy. Both names point at the same box.

```cpp
int battery = 90;
int &b = battery;   // b is another name for battery

b = 75;
std::cout << battery << "\n";   // 75
```

Changing `b` changed `battery`, because they're the same box. Think of a pilot whose callsign is "Maverick." Telling Maverick to land and telling the pilot to land is the same order.

---

## Quick check

```quiz
After  int alt = 50;  int &a = alt;  a = a + 10;  what is alt?
- 50
* 60
- 10
- It won't compile
? Right! a is just another name for alt, so adding 10 to a adds 10 to alt.
```

---

## References as parameters

Here's where references shine. Put **`&`** after a parameter's type, and the function works on the caller's variable directly:

```cpp
void descend(double &alt, double meters) {
    alt = alt - meters;
}

double altitude = 80.0;
descend(altitude, 15.0);   // altitude is now 65.0
```

Compare it with C's pointer version: no `&altitude` at the call, and no `*alt` inside. The `&` in the parameter list does all the work.

---

## Predict it 🔮

One function takes a copy, the other takes a reference.

```predict
#include <iostream>

void addCopy(int n) { n = n + 5; }
void addRef(int &n) { n = n + 5; }

int main() {
    int sats = 10;
    addCopy(sats);
    std::cout << sats << "\n";
    addRef(sats);
    std::cout << sats << "\n";
    return 0;
}
===
10
15
```

---

## 🎯 Goal: a function that changes your variable

We want:

```text
Altitude: 65
```

## Step through it 👣

Tap **Next**.

```walk
void descend(double &alt, double meters) {
    alt = alt - meters;
}

int main() {
    double altitude = 80;
    descend(altitude, 15);
    std::cout << "Altitude: " << altitude << "\n";
}
===
6 | Make `altitude` holding 80. | altitude = 80 |
7 | Call `descend`. Because the parameter is `double &alt`, `alt` becomes another name for `altitude` itself. `meters` is a normal copy of 15. | altitude = 80, meters = 15 |
2 | Change `alt`... which **is** `altitude`. 80 − 15 = 65. | altitude = 65, meters = 15 |
3 | The function ends. Nothing to copy back: the real variable already changed. | altitude = 65 |
8 | Show it. | altitude = 65 | Altitude: 65
```

Without the `&`, `alt` would be a copy, and `altitude` would still be 80.

---

## 🎯 Your turn: a reference parameter ✍️

```write
Fix `climb` so it changes the caller's variable, and fill it in so it adds `meters`. `main` already shows `Height: 45`.

1. Change the parameter `int h` to `int &h`.
2. Inside the braces: `h = h + meters;`
=== starter
#include <iostream>

void climb(int h, int meters) {
}

int main() {
    int height = 30;
    climb(height, 15);
    std::cout << "Height: " << height << "\n";
    return 0;
}
=== expected
Height: 45
=== solution
#include <iostream>

void climb(int &h, int meters) {
    h = h + meters;
}

int main() {
    int height = 30;
    climb(height, 15);
    std::cout << "Height: " << height << "\n";
    return 0;
}
```

The challenge has two functions to fix like this, and one of them needs an `if`.

---

## const references: look, don't touch

Passing a `std::string` by value makes a full copy, which is wasted work for long text. A **`const &`** parameter passes the original without copying, and `const` promises the function won't change it:

```cpp
void announce(const std::string &msg) {
    std::cout << "[RADIO] " << msg << "\n";
}
```

PX4 code uses `const &` everywhere for exactly this reason. It's fast and safe.

**Rule of thumb:**

- small things like `int` and `double`: pass by value
- big things you only read: `const &`
- things the function should change: `&`

---

## Find the bug 🐛

This should cap the altitude at 121 m, but the drone's altitude never changes. Which line?

```bug
#include <iostream>

!void cap(double alt) {
    if (alt > 121.0) alt = 121.0;
}

int main() {
    double altitude = 130.0;
    cap(altitude);
    std::cout << altitude << "\n";
    return 0;
}
? The parameter is a copy, so the change disappears when cap ends. Make it a reference: void cap(double &alt)
```

---

## Try it ▶

Run it, then remove the `&` in `refuel` and run again. What changes?

```try
#include <iostream>

void refuel(int &battery) {
    battery = 100;
}

int main() {
    int battery = 23;
    std::cout << "Before: " << battery << "\n";
    refuel(battery);
    std::cout << "After: " << battery << "\n";
    return 0;
}
```

---

## Fill in the blanks ✏️

```blanks
void climb(double [[&]]alt, double meters) {
    alt = alt + meters;
}
void show([[const]] std::string &name) {
    std::cout << name << "\n";
}
```

---

## Exercise: flight adjustments ✈️

The starter code has two functions with empty bodies, and a `main` that calls them. Fill them in, and fix their parameters so they change the caller's variables. The output must be exactly:

```expected
Battery after 12 minutes: 76
Altitude capped: 121
```

**How:**

1. `drain` should take `int &battery` and subtract `2 * minutes` from it.
2. `cap` should take `double &alt` and set it to `121` when it's above 121.
3. Don't change `main`.

Stuck? Press **💡 Hint** for the next line to type.

---

## C++ Lesson 3 complete! 🎉

```match
reference = Another name for an existing variable
int &n = A parameter that changes the caller's variable
const & = Passes without copying, and promises not to change it
pass by value = The function gets its own copy
```

**Next up, Module 2:** classes, the heart of C++.
