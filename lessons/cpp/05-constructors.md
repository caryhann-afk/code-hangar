# C++ Lesson 5: Constructors and Destructors 🏗️

A drone that powers on with a random battery number and no name would be a problem. In C, you had to remember to fill in every field of a struct yourself. C++ classes can set themselves up automatically the moment they're created, and clean up automatically when they're done.

By the end of this lesson, you'll:

- write a **constructor** that sets up a new object
- use a member initializer list
- write a **destructor** that runs when an object goes away
- know what **RAII** means, one of C++'s most important ideas

---

## Constructors

A **constructor** is a member function with the same name as the class and no return type. It runs automatically when an object is made:

```cpp
class Drone {
public:
    std::string name;
    int battery;

    Drone(std::string n, int b) {
        name = n;
        battery = b;
    }
};

Drone hawk("Hawk", 90);   // the constructor runs right here
```

You can't forget to set up a `Drone` now, because there's no way to make one without giving a name and a battery.

---

## The initializer list

C++ has a shorter, preferred way to write that constructor:

```cpp
Drone(std::string n, int b) : name(n), battery(b) {
}
```

After the colon, `name(n)` means "start `name` off as `n`." The body in `{ }` is empty because there's nothing left to do. PX4 constructors look like this all over.

---

## Quick check

```quiz
What's special about a constructor?
- It must be called by hand after the object is made
* It has the class's name, no return type, and runs automatically when an object is made
- It returns the new object
- It can only set numbers, not strings
? Right! You never call a constructor yourself. Making the object calls it.
```

---

## Destructors

A **destructor** runs automatically when an object goes away. Its name is the class name with a **`~`** (tilde) in front:

```cpp
class Motor {
public:
    int id;
    Motor(int i) : id(i) {
        std::cout << "Motor " << id << " spinning up\n";
    }
    ~Motor() {
        std::cout << "Motor " << id << " stopped\n";
    }
};
```

When does an object "go away"? A variable made inside `{ }` goes away at the closing brace, the end of its **scope**.

---

## Predict it 🔮

Watch the order. The last one made is the first one stopped, like a stack of plates.

```predict
#include <iostream>

class Motor {
public:
    int id;
    Motor(int i) : id(i) { std::cout << "start " << id << "\n"; }
    ~Motor() { std::cout << "stop " << id << "\n"; }
};

int main() {
    Motor a(1);
    {
        Motor b(2);
        std::cout << "hover\n";
    }
    std::cout << "land\n";
    return 0;
}
===
start 1
start 2
hover
stop 2
land
stop 1
```

---

## RAII: cleanup you can't forget

**RAII** stands for "Resource Acquisition Is Initialization," which is a mouthful. The idea is simple:

- the **constructor** grabs something (memory, a file, a radio link, a motor)
- the **destructor** lets it go

Because destructors run automatically, the cleanup *always* happens, even if the function returns early. In C Lesson 19, forgetting `free` caused memory leaks. With RAII, C++ classes clean up after themselves.

`std::string` is RAII: it grabs memory for its text and frees it in its destructor. You've been using RAII since Lesson 2 without knowing it.

---

## Find the bug 🐛

Which line won't compile?

```bug
class Drone {
public:
    int battery;
!    void Drone(int b) : battery(b) {}
};
? A constructor has no return type at all, not even void. It should be: Drone(int b) : battery(b) {}
```

---

## Try it ▶

Add a third motor inside the inner braces and watch the order of the messages.

```try
#include <iostream>

class Motor {
public:
    int id;
    Motor(int i) : id(i) {
        std::cout << "Motor " << id << " spinning up\n";
    }
    ~Motor() {
        std::cout << "Motor " << id << " stopped\n";
    }
};

int main() {
    Motor front(1);
    {
        Motor back(2);
        std::cout << "Flying\n";
    }
    std::cout << "Back motor is off\n";
    return 0;
}
```

---

## Fill in the blanks ✏️

```blanks
class Light {
public:
    [[Light]]() { std::cout << "on\n"; }
    [[~]]Light() { std::cout << "off\n"; }
};
```

---

## Exercise: flight session 🛫

The starter has a `FlightSession` class. Fill in its constructor and destructor so that the output is exactly:

```expected
Session start: Hawk
Flying a survey
Session end: Hawk
Done
```

The constructor and destructor are already there, with empty bodies.

**How:**

1. In the constructor's body, print `Session start: ` and the name.
2. In the destructor's body, print `Session end: ` and the name.
3. Don't change `main`. Notice it never calls either one: the braces do it for you.

---

## C++ Lesson 5 complete! 🎉

```match
constructor = Sets up an object when it's made
destructor = Cleans up when an object goes away
~ = Starts a destructor's name
scope = The braces a variable lives inside
RAII = Grab in the constructor, let go in the destructor
```

**Next up:** `const`, and keeping an object's data safe.
