# C++ Lesson 1: Hello, C++ 🚁

PX4, the flight software inside thousands of drones, is written mostly in **C++**. So is QGroundControl, the ground station app. C++ started as "C with extras," so everything you learned in the C track still works here. This lesson shows the first new pieces.

## 🎯 What you'll learn

By the end of this lesson, you'll show a drone's preflight check the C++ way:

```text
Drone: Hawk
Battery: 92 percent
Satellites: 14
```

The plan:

1. See how C++ relates to C.
2. Meet `std::cout` and the `<<` arrows.
3. Learn what `std::` means.
4. Step through a C++ program.
5. Write your own lines, then the preflight check.

---

## C++ is C, plus more

C++ was built on top of C in the 1980s. Almost every C program is also a valid C++ program. On top of C, C++ adds:

- **classes**, which bundle data and the functions that use it
- a big **standard library** with ready-made lists, text, and tools
- safer ways to handle memory

PX4 uses all three. Its flight modes, sensor drivers, and message system are C++ classes.

---

## Your first C++ program

```cpp
#include <iostream>

int main() {
    std::cout << "Drone online\n";
    return 0;
}
```

Compare it to C:

- **`#include <iostream>`** replaces `<stdio.h>`. "io" means input/output, and "stream" means a flow of text.
- **`int main()`** has empty parentheses. In C++ that already means "no inputs," so `void` isn't needed.
- **`std::cout << "..."`** replaces `printf("...")`.

---

## Quick check

```quiz
Which line replaces #include <stdio.h> for printing in C++?
- #include <stdlib.h>
* #include <iostream>
- #include <print.h>
- #include <cout>
? Right! <iostream> gives you std::cout for output and std::cin for input.
```

---

## 🆕 Meet the words: `std::cout` and `<<`

- **`cout`** (say "see-out") means "**c**haracter **out**put": the screen.
- **`<<`** means "push this toward" the screen. You can chain as many as you want.
- **Kind of word:** `cout` lives in the C++ standard library (`#include <iostream>`). `<<` is a symbol.
- **Why they exist:** `printf` needs placeholders like `%d` that must match the values. With `cout`, each value goes right where it's shown, and C++ works out its type.
- **Read it out loud:** `std::cout << "Battery: " << battery;` → "Show *Battery:*, then the battery."

---

## cout and the << arrows

**`std::cout`** (say "see-out") is the screen. The **`<<`** arrows push things toward it, in order, left to right:

```cpp
int battery = 87;
std::cout << "Battery: " << battery << " percent\n";
```

Output:

```text
Battery: 87 percent
```

No `%d` placeholders! `cout` figures out the type by itself, whether it's text, a whole number, or a decimal.

---

## What does std:: mean?

**`std`** is a **namespace**: a named group that keeps names from bumping into each other. Everything in the C++ standard library lives in `std`, so its full name is `std::cout`.

Think of it like a squadron and a callsign. Two squadrons can both have someone called "Viper." Saying the squadron first, `Hawks::Viper`, makes it clear which one you mean.

The **`::`** (two colons) means "the thing inside." Read `std::cout` as "cout from std."

---

## Predict it 🔮

```predict
#include <iostream>

int main() {
    int alt = 120;
    std::cout << "Alt: " << alt << " m\n";
    std::cout << alt / 2 << "\n";
    return 0;
}
===
Alt: 120 m
60
```

---

## Ending a line

There are two ways to end a line:

```cpp
std::cout << "Armed\n";
std::cout << "Armed" << std::endl;
```

Both move to a new line. `std::endl` also **flushes** the output, which means it pushes the text out right away instead of saving it up. That's a bit slower, so most C++ code uses `"\n"`. You'll see both in real code.

---

## 🎯 Goal: show text and a number

We want:

```text
Motors armed
Battery: 87 percent
```

## Step through it 👣

Tap **Next**.

```walk
#include <iostream>

int main() {
    int battery = 87;
    std::cout << "Motors armed\n";
    std::cout << "Battery: " << battery << " percent\n";
    return 0;
}
===
1 | Bring in the input/output toolbox, which holds `std::cout`. | |
3 | Like C, the program starts at `main`. | |
4 | A normal C variable. | battery = 87 |
5 | Push one piece of text to the screen. `\n` ends the line, just like in C. | battery = 87 | Motors armed
6 | Push three things, left to right: text, then the number in `battery`, then more text. | battery = 87 | Motors armed\nBattery: 87 percent
7 | Done. | battery = 87 | Motors armed\nBattery: 87 percent
```

---

## 🎯 Your turn: one cout line ✍️

```write
The starter has `int motors = 4;`. Show `Motors: 4` with `std::cout`.

Use `std::cout << "Motors: " << motors << "\n";`
=== starter
#include <iostream>

int main() {
    int motors = 4;

    return 0;
}
=== expected
Motors: 4
=== solution
#include <iostream>

int main() {
    int motors = 4;
    std::cout << "Motors: " << motors << "\n";

    return 0;
}
```

The challenge is three lines like this.

---

## Find the bug 🐛

One line won't compile. Which one?

```bug
#include <iostream>

int main() {
!    cout << "Hello\n";
    return 0;
}
? cout lives inside the std namespace, so its full name is std::cout. Without std:: the compiler doesn't know what cout is.
```

---

## Try it ▶

Change the numbers and the text. Try adding a line that prints the speed too.

```try
#include <iostream>

int main() {
    int battery = 92;
    double altitude = 45.5;
    std::cout << "Battery: " << battery << " percent\n";
    std::cout << "Altitude: " << altitude << " m\n";
    return 0;
}
```

---

## Fill in the blanks ✏️

```blanks
#include <[[iostream]]>

int main() {
    std::[[cout]] [[<<]] "Ready\n";
    return 0;
}
```

---

## Exercise: preflight check ✅

The starter code has three variables. Print them with `std::cout` so the output is exactly:

```expected
Drone: Hawk
Battery: 92 percent
Satellites: 14
```

**How:**

1. Write one `std::cout` line for each, chaining text and the variable with `<<`.
2. End each line with `"\n"`.

Stuck? Press **💡 Hint** for the next line to type.

---

## C++ Lesson 1 complete! 🎉

```match
#include <iostream> = Brings in C++ input and output
std::cout = The screen, for output
<< = Pushes a value toward cout
std = The namespace holding the standard library
:: = Means "the thing inside"
```

**Next up:** text with `std::string`, and reading input with `std::cin`.
