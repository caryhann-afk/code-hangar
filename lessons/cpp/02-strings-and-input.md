# C++ Lesson 2: Text and Input 💬

In C, text was a `char` array, and you had to worry about its size and the hidden `\0` at the end. C++ has **`std::string`**, a text type that grows and shrinks by itself. You'll also read input with **`std::cin`**.

By the end of this lesson, you'll:

- store text in a `std::string`
- join strings with `+` and compare them with `==`
- read input with `std::cin` and `std::getline`

---

## std::string

```cpp
#include <iostream>
#include <string>

int main() {
    std::string name = "Hawk";
    std::cout << name << " has " << name.size() << " letters\n";
    return 0;
}
```

- **`#include <string>`** brings in the string type.
- **`name.size()`** gives the number of characters. No `strlen`, no `\0` to count.

The dot in `name.size()` means "ask `name` for its size." A function that belongs to a type like this is called a **member function**. You'll write your own in Lesson 4.

---

## Joining and comparing

Strings can be joined with **`+`** and compared with **`==`**, just like numbers:

```cpp
std::string mode = "HOLD";
std::string label = "Mode: " + mode;

if (mode == "HOLD") {
    std::cout << "Hovering in place\n";
}
```

In C you needed `strcat` and `strcmp` for this, and a mistake could overflow the array. A `std::string` makes room automatically.

---

## Quick check

```quiz
In C++, how do you check whether the string mode holds the text "LAND"?
- strcmp(mode, "LAND")
* mode == "LAND"
- mode = "LAND"
- mode.equals("LAND")
? Right! std::string works with ==. A single = would put "LAND" into mode instead of comparing.
```

---

## Predict it 🔮

```predict
#include <iostream>
#include <string>

int main() {
    std::string callsign = "Bolt";
    std::string full = callsign + "-2";
    std::cout << full << "\n";
    std::cout << full.size() << "\n";
    return 0;
}
===
Bolt-2
6
```

---

## Reading input with cin

**`std::cin`** (say "see-in") is the keyboard, or the Program input box here. The **`>>`** arrows point the other way, pulling a value *out* of the input and into a variable:

```cpp
std::string name;
int battery;
std::cin >> name >> battery;
```

With the input `Hawk 87`, `name` gets `Hawk` and `battery` gets `87`. No `&` and no `%d`, unlike `scanf`.

**Remember:** `<<` pushes toward `cout`, and `>>` pulls out of `cin`. The arrows point where the data goes.

---

## Reading a whole line

`cin >> word` stops at the first space. To read a full line, spaces and all, use **`std::getline`**:

```cpp
std::string note;
std::getline(std::cin, note);
```

With the input `Wind gusts at the field`, `note` gets the whole line.

---

## Try it ▶

Change the input box: try a different name and battery number.

```try input=Kite 64
#include <iostream>
#include <string>

int main() {
    std::string name;
    int battery;
    std::cin >> name >> battery;
    std::cout << name << " reports " << battery << " percent\n";
    if (battery < 30) {
        std::cout << "Return to home!\n";
    }
    return 0;
}
```

---

## Find the bug 🐛

This reads the wrong way. Which line?

```bug
#include <iostream>

int main() {
    int sats;
!    std::cin << sats;
    std::cout << sats << "\n";
    return 0;
}
? Reading uses >>, pulling data out of cin: std::cin >> sats;
```

---

## Fill in the blanks ✏️

```blanks
#include <iostream>
#include <string>

int main() {
    std::[[string]] mode = "MISSION";
    std::cout << mode.[[size]]() << "\n";
    return 0;
}
```

---

## Exercise: radio check 📻

The input box has a drone's name and battery level. Read both, then print exactly:

```expected
Hawk-1 reports 87 percent
Callsign length: 6
Status: GO
```

**How:**

1. Read with `std::cin >> name >> battery;`.
2. Build `std::string callsign = name + "-1";`.
3. Print the first line with `callsign` and `battery`.
4. Print `callsign.size()` on the second line.
5. Print `Status: GO` if `battery >= 30`, otherwise `Status: NO GO`.

---

## C++ Lesson 2 complete! 🎉

```match
std::string = Text that grows and shrinks by itself
.size() = How many characters a string has
std::cin = The input, for reading
>> = Pulls a value out of cin
std::getline = Reads a whole line, spaces and all
```

**Next up:** references, a simpler cousin of pointers.
