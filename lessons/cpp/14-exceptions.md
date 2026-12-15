# C++ Lesson 14: Exceptions ⚠️

Things go wrong: a radio message arrives garbled, a mission file asks for 300 meters, a sensor stops answering. In C, functions reported trouble with special return values like `-1`, and it was easy to forget to check. C++ adds **exceptions**: a way to stop, jump straight to the code that knows how to handle the problem, and deal with it there.

By the end of this lesson, you'll:

- `throw` an exception when something's wrong
- `try` risky code and `catch` the problem
- use the standard exception types
- know when flight code uses exceptions and when it doesn't

---

## throw

When a function can't do its job, it can **throw** an exception:

```cpp
#include <stdexcept>

void setAltitude(int alt) {
    if (alt > 121) {
        throw std::out_of_range("above the 121 m limit");
    }
    std::cout << "Altitude set to " << alt << "\n";
}
```

`throw` stops the function right there. Nothing after it runs, and the function doesn't return normally.

---

## try and catch

The caller wraps risky code in **`try`**, and handles the problem in **`catch`**:

```cpp
try {
    setAltitude(300);
    std::cout << "This line is skipped\n";
} catch (const std::exception &e) {
    std::cout << "Error: " << e.what() << "\n";
}
std::cout << "Still running\n";
```

Output:

```text
Error: above the 121 m limit
Still running
```

**`e.what()`** gives the message the exception was made with. After the `catch`, the program carries on normally.

---

## Quick check

```quiz
What happens to the lines inside try after the one that throws?
- They run normally
* They're skipped, and the program jumps to catch
- The program ends right away
- They run after catch finishes
? Right! A throw jumps straight to the matching catch. The rest of the try block is skipped.
```

---

## The standard exception types

`<stdexcept>` has ready-made exceptions for common problems:

| Type | Use it when |
| --- | --- |
| `std::runtime_error` | something went wrong while running |
| `std::out_of_range` | a value is outside its allowed range |
| `std::invalid_argument` | a value doesn't make sense at all |

All of them are kinds of **`std::exception`**, which is why `catch (const std::exception &e)` catches any of them. (That's inheritance from Lesson 7 at work.)

Some library functions throw them too. **`std::stoi`** turns text into an int, and throws `std::invalid_argument` if the text isn't a number:

```cpp
int n = std::stoi("42");    // 42
int m = std::stoi("abc");   // throws std::invalid_argument
```

---

## Predict it 🔮

```predict
#include <iostream>
#include <stdexcept>

int check(int sats) {
    if (sats < 6) throw std::runtime_error("weak GPS");
    return sats;
}

int main() {
    try {
        std::cout << check(12) << "\n";
        std::cout << check(3) << "\n";
        std::cout << "done\n";
    } catch (const std::exception &e) {
        std::cout << "caught: " << e.what() << "\n";
    }
    std::cout << "end\n";
    return 0;
}
===
12
caught: weak GPS
end
```

---

## Catching different problems differently

You can have several `catch` blocks. C++ uses the first one that fits:

```cpp
try {
    int alt = std::stoi(text);
    setAltitude(alt);
} catch (const std::invalid_argument &) {
    std::cout << "Not a number: " << text << "\n";
} catch (const std::out_of_range &e) {
    std::cout << "Too high: " << e.what() << "\n";
}
```

---

## Do drones use exceptions?

Here's a real-world twist. **PX4's flight code turns exceptions off.** On a small flight controller chip, the extra code and the unpredictable timing aren't worth it, so PX4 functions return error codes instead, like C.

Exceptions are common in the C++ that runs on bigger computers: ground stations like QGroundControl, companion-computer apps, and tools that read mission files or logs. So it's worth knowing both styles.

---

## Find the bug 🐛

The error message never shows, and the program crashes instead. Which line is the problem?

```bug
#include <iostream>
#include <stdexcept>

void arm(int battery) {
    if (battery < 20) throw std::runtime_error("battery too low to arm");
}

int main() {
!    arm(10);
    std::cout << "Armed\n";
    return 0;
}
? arm(10) throws, but nothing catches it, so the program stops with an error. Wrap it: try { arm(10); } catch (const std::exception &e) { ... }
```

---

## Try it ▶

Change the input to a number, then to something over 121, then back to text.

```try input=abc
#include <iostream>
#include <stdexcept>
#include <string>

int main() {
    std::string text;
    std::cin >> text;
    try {
        int alt = std::stoi(text);
        if (alt > 121) throw std::out_of_range("above the limit");
        std::cout << "Climbing to " << alt << " m\n";
    } catch (const std::invalid_argument &) {
        std::cout << "Not a number: " << text << "\n";
    } catch (const std::exception &e) {
        std::cout << "Error: " << e.what() << "\n";
    }
    return 0;
}
```

---

## Match them up 🧩

```match
throw = Signals that something went wrong
try = Runs code that might throw
catch = Handles a thrown problem
e.what() = The exception's message
std::stoi = Turns text into an int, or throws
```

---

## Exercise: command checker 🎛️

The input box has altitude commands, one per line, like `ALT 50`. Some are bad. Handle every one without crashing, so the output is exactly:

```expected
Altitude set to 50
Error: not a number: abc
Error: 300 is above the 121 m limit
Altitude set to 80
Commands OK: 2 of 4
```

**How:**

1. `setAltitude` should `throw std::out_of_range(...)` when `alt` is over 121. Build the message as `std::to_string(alt) + " is above the 121 m limit"`.
2. In the loop in `main`, wrap the work in `try`: turn `value` into an int with `std::stoi`, call `setAltitude`, and add 1 to `ok`.
3. `catch (const std::invalid_argument &)` and print `Error: not a number: ` and the value.
4. `catch (const std::out_of_range &e)` and print `Error: ` and `e.what()`.

---

## C++ Lesson 14 complete! 🎉

That finishes the core of C++. One module left: putting it all together the way PX4 does.

**Next up, Module 7:** drone C++, starting with how PX4's parts talk to each other.
