# Lesson 20: Structs 🎮

A drone in a fleet has a name, a battery level, and an altitude. Keeping those in three separate variables (or three separate arrays for a whole fleet) gets confusing fast. A **struct** bundles related info into one thing.

By the end of this lesson, you'll:

- create your own type with `struct`
- make variables of that type and use their fields
- write a function that takes a struct

---

## 🆕 Meet the words: `struct` and `typedef`

- **`struct`** is short for **structure**: one box that holds several related values together, like a drone's name, battery, and altitude.
- **`typedef`** means "**type definition**": give a type a shorter name of your own, so you can write `Drone` instead of `struct Drone`.
- **Kind of word:** both are C keywords. The names you give your structs (like `Drone`) are your own names.
- **Why they exist:** keeping a drone's name in one variable, its battery in another, and its altitude in a third gets messy fast, especially for a whole fleet. A struct keeps each drone's facts together.

---

## A struct is a status card

Think of a struct like a blank status card for a drone: it has spots for name, battery, and altitude. You design the card once, then fill out one for every drone in the fleet.

```c
struct Drone {
    char name[10];
    int battery;
    double altitude;
};
```

This doesn't create any drones yet. It defines a new **type** called `struct Drone`, with three **fields** (also called members). Note the semicolon after the closing brace. It's required, and super easy to forget.

---

## Filling one out

```c
struct Drone scout = {"Hawk", 82, 53.0};
```

The values go into the fields in the order they were defined: name, battery, altitude.

Use a **dot** to reach a field:

```c
printf("%s has %d percent battery\n", scout.name, scout.battery);
// descend 8.5 meters
scout.altitude = scout.altitude - 8.5;
```

Read `scout.altitude` as "scout's altitude."

---

## Quick check

```quiz
Given struct Drone p = {"Bolt", 47, 24.5}; what is p.battery?
- "Bolt"
* 47
- 24.5
- 48
? Right! Values fill the fields in order: name is "Bolt", battery is 47, altitude is 24.5.
```

---

## typedef: a shorter name

Typing `struct Drone` every time is a lot. `typedef` gives a type a new, shorter name:

```c
typedef struct {
    char name[10];
    int battery;
    double altitude;
} Drone;

// no "struct" needed
Drone scout = {"Hawk", 82, 53.0};
```

Most C code uses this style.

---

## Try it: make a drone ▶

Change the name, battery, and altitude. Then try making it descend: `scout.altitude = scout.altitude - 20;`

```try
#include <stdio.h>

typedef struct {
    char name[10];
    int battery;
    double altitude;
} Drone;

int main(void) {
    Drone scout = {"Hawk", 82, 53.0};
    printf("%s has battery %d at %.1f m\n", scout.name, scout.battery, scout.altitude);
    return 0;
}
```

---

## Arrays of structs

A fleet is just an array of drones:

```c
Drone fleet[2] = {
    {"Hawk", 82, 53.0},
    {"Bolt", 47, 24.5}
};

for (int i = 0; i < 2; i++) {
    printf("%s\n", fleet[i].name);
}
```

`fleet[i].name` reads as "drone number i's name."

---

## Structs and functions

You can pass a struct to a function like any other value:

```c
void show(Drone p) {
    printf("%s: battery %d, %.1f m\n", p.name, p.battery, p.altitude);
}

show(fleet[0]);
```

Like any parameter, the function gets a **copy**. To change the original (say, to land a drone), you'd pass a pointer, and use an arrow instead of a dot: `p->altitude`. The arrow means "follow the pointer, then get the field."

---

## Quick check

```quiz
In a function with parameter Drone *p (a pointer), how do you read the altitude field?
- p.altitude
* p->altitude
- *p.altitude
- p[altitude]
? Correct! With a pointer to a struct, use the arrow: p->altitude means "follow p, then get its altitude."
```

---

## Predict it 🔮

Fields fill in order. Then one changes.

```predict
#include <stdio.h>

typedef struct {
    char name[10];
    int battery;
    double altitude;
} Drone;

int main(void) {
    Drone p = {"Kite", 90, 99.5};
    p.battery = p.battery - 10;
    printf("%s %d\n", p.name, p.battery);
    printf("%.1f\n", p.altitude);
    return 0;
}
===
Kite 80
99.5
```

---

## Fill in the blanks ✏️

Use a dot for a struct, and an arrow for a pointer to a struct.

```blanks
Drone scout = {"Hawk", 82, 53.0};
Drone *p = &scout;
printf("%d\n", scout[[.]]battery);
printf("%.1f\n", p[[->]]altitude);
```

---

## Find the bug 🐛

This struct definition won't compile. Which line?

```bug
struct Drone {
    char name[10];
    int battery;
!}
? The closing brace of a struct definition needs a semicolon after it: };
```

---

## Exercise: fleet roster 🛸

The starter code defines a `Drone` type and a fleet of two. Write the `show` function and call it for each drone, so the output is exactly:

```expected
Hawk: battery 82, 53.0 m
Bolt: battery 47, 24.5 m
```

**How:**

1. Fill in `show` with one `printf` using `"%s: battery %d, %.1f m\n"` and `p.name`, `p.battery`, `p.altitude`.
2. In `main`, loop over the fleet and call `show(fleet[i])`.

---

## Core C complete! 🏆

You finished the core of C. Seriously, look how far you've come:

- programs, compiling, and reading errors
- variables, types, and input
- math, decisions, and loops
- functions, parameters, and return values
- arrays and strings
- pointers and memory
- structs

That's the foundation every C program is built on, including the flight code in PX4 and ArduPilot, and most of it carries straight over to C++, Python, and other languages. You're a programmer now. 🎉

One last match for core C:

```match
struct = Bundles related values into one thing
field = One value inside a struct
. = Reaches a field, like scout.battery
-> = Reaches a field through a pointer
typedef = Gives a type a shorter name
```

**Next up, Module 10:** real drone code. You'll write a control loop, decode sensor data, check radio messages, and build a mini stabilizer.
