# C++ Lesson 2: Text and Input 💬

In C, text was a `char` array, and you had to worry about its size and the hidden `\0` at the end. C++ has **`std::string`**, a text type that grows and shrinks by itself. You'll also read input with **`std::cin`**.

## 🎯 What you'll learn

By the end of this lesson, you'll write a radio check: read a drone's name and battery, build its callsign, and decide if it's good to go:

```text
Hawk-1 reports 87 percent
Callsign length: 6
Status: GO
```

The plan:

1. Meet `std::string`, text that sizes itself.
2. Join strings with `+`, and get their length.
3. Meet `std::cin`, which reads input.
4. Step through reading and joining.
5. Practice, then do the radio check.

---

## 🆕 Meet the words: `std::string` and `std::cin`

- **`std::string`** means a **string** of characters: text. Unlike a C `char` array, it grows and shrinks by itself, and there's no `\0` to worry about.
- **`cin`** (say "see-in") means "**c**haracter **in**put." `std::cin >> name;` reads one word from the input into `name`. The arrows point **into** the variable.
- **Kind of word:** standard library tools: `#include <string>` and `#include <iostream>`.
- **Read it out loud:** `std::cin >> name >> battery;` → "Read a word into name, then a number into battery."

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

## 🎯 Goal: read a name and build a callsign

The input box has `Kite 64`. We want:

```text
Kite-2: 64
Length: 6
```

The plan in plain English:

1. Read a name and a battery number.
2. Glue `-2` onto the end of the name.
3. Show the callsign and battery, then how long the callsign is.

## Step through it 👣

The input is `Kite 64`. Tap **Next**.

```walk
std::string name;
int battery = 0;
std::cin >> name >> battery;
std::string callsign = name + "-2";
std::cout << callsign << ": " << battery << "\n";
std::cout << "Length: " << callsign.size() << "\n";
===
1 | An empty string. It will size itself to fit. | name = "" |
2 | A number, starting at 0. | name = "", battery = 0 |
3 | `cin` reads the first word, Kite, into `name`, then the next value, 64, into `battery`. No `&` needed. | name = "Kite", battery = 64 |
4 | `+` glues strings together. | name = "Kite", callsign = "Kite-2" |
5 | Show the callsign and battery. | callsign = "Kite-2", battery = 64 | Kite-2: 64
6 | `.size()` counts the characters: K, i, t, e, -, 2 = 6. | callsign = "Kite-2" | Kite-2: 64\nLength: 6
```

---

## 🎯 Your turn, step 1: read and greet ✍️

The input for this one is `Raven`.

```write input=Raven
Read a name and greet it: `Hi, Raven!`

1. `std::string name;`
2. `std::cin >> name;`
3. `std::cout << "Hi, " << name << "!\n";`
=== starter
#include <iostream>
#include <string>

int main() {

    return 0;
}
=== expected
Hi, Raven!
=== solution
#include <iostream>
#include <string>

int main() {
    std::string name;
    std::cin >> name;
    std::cout << "Hi, " << name << "!\n";

    return 0;
}
```

---

## 🎯 Your turn, step 2: join and measure ✍️

```write
Make `tag` by gluing `"-X"` onto `name`, then show the tag and its length: `Wren-X has 6 letters`.

1. `std::string tag = name + "-X";`
2. `std::cout << tag << " has " << tag.size() << " letters\n";`
=== starter
#include <iostream>
#include <string>

int main() {
    std::string name = "Wren";

    return 0;
}
=== expected
Wren-X has 6 letters
=== solution
#include <iostream>
#include <string>

int main() {
    std::string name = "Wren";
    std::string tag = name + "-X";
    std::cout << tag << " has " << tag.size() << " letters\n";

    return 0;
}
```

The challenge reads two values, builds a callsign like this, and adds an `if` for GO / NO GO.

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

Stuck? Press **💡 Hint** for the next line to type.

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
