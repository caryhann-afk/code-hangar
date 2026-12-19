# Lesson 20: Structs 🎮

## 🎯 What you'll learn

A fleet has several drones, and each one has a **name**, a **battery** level, and an **altitude**. By the end of this lesson, you'll show a roster of the fleet, one line per drone:

```text
Hawk: battery 82, 53.0 m
Bolt: battery 47, 24.5 m
```

To do it, you'll make your **own type** of box, called a **struct**, that holds all three facts about one drone together.

The plan:

1. See why separate boxes get messy.
2. Design a struct and fill one in.
3. Reach each fact with a dot.
4. Step through an array of structs.
5. Pass a struct to a function, then do the challenge.

---

## The problem: facts that belong together

One drone has three facts. With what you know, that's three boxes:

```c
char name[10] = "Hawk";
int battery = 82;
double altitude = 53.0;
```

Now a fleet of 2. Six boxes? Or three separate arrays: `names[]`, `batteries[]`, `altitudes[]`? It works, but nothing ties Hawk's name to Hawk's battery except that they happen to be at the same index. Mix one up, and Hawk gets Bolt's battery.

It'd be much better to keep **each drone's facts in one bundle**.

---

## 🆕 Meet the words: `struct` and `typedef`

- **`struct`** is short for **structure**: one box that holds several related values together.
- **`typedef`** means "**type definition**": it gives a type a name of your own, so you can write `Drone` like you write `int`.
- **Kind of word:** both are C keywords. The names you give (like `Drone`) are your own.
- **Why they exist:** to keep facts that belong together, together.

Think of a struct like a blank **status card** for a drone, with spots for name, battery, and altitude. You design the card once, then fill one out for every drone.

Designing the card:

```c
typedef struct {
    char name[10];
    int battery;
    double altitude;
} Drone;
```

→ "Make a new type called `Drone`. Every `Drone` has a name, a battery, and an altitude."

- Each line inside is a **field**: one spot on the card.
- This doesn't make any drones yet. It just designs the card.
- Note the **semicolon** at the very end. It's required, and super easy to forget.

(Without `typedef`, you'd write `struct Drone { ... };` and then have to type `struct Drone` every time. Most C code uses the `typedef` style.)

---

## Filling out a card, and reading it

Make a drone by listing its values **in the same order** as the fields:

```c
Drone scout = {"Hawk", 82, 53.0};
```

→ "Make a `Drone` named `scout`: name Hawk, battery 82, altitude 53.0."

Use a **dot** to reach one field. Read `scout.battery` as "scout's battery":

```c
printf("%s has %d percent\n", scout.name, scout.battery);
scout.altitude = scout.altitude - 8.5;
```

The first line shows `Hawk has 82 percent`. The second makes scout descend 8.5 meters.

```quiz
What is `p.battery`?
> Drone p = {"Bolt", 47, 24.5};
- "Bolt"
* 47
- 24.5
- 48
? Right! Values fill the fields in order: name is "Bolt", battery is 47, altitude is 24.5.
```

---

## 🎯 Your turn, step 1: use the dot ✍️

```write
The starter makes a drone named `scout`. Show its name and altitude, so the screen shows `Hawk at 53.0 m`.

Use `printf("%s at %.1f m\n", scout.name, scout.altitude);`
=== starter
#include <stdio.h>

typedef struct {
    char name[10];
    int battery;
    double altitude;
} Drone;

int main(void) {
    Drone scout = {"Hawk", 82, 53.0};

    return 0;
}
=== expected
Hawk at 53.0 m
=== solution
#include <stdio.h>

typedef struct {
    char name[10];
    int battery;
    double altitude;
} Drone;

int main(void) {
    Drone scout = {"Hawk", 82, 53.0};
    printf("%s at %.1f m\n", scout.name, scout.altitude);

    return 0;
}
```

---

## 🎯 Goal: show every drone in a fleet

A fleet is just an **array of drones** (Lesson 15):

```c
Drone fleet[2] = {
    {"Hawk", 82, 53.0},
    {"Bolt", 47, 24.5}
};
```

Each `{...}` inside is one drone's card. `fleet[0]` is Hawk, `fleet[1]` is Bolt.

To reach a field of one drone in the array, put the index first, then the dot: `fleet[1].name` → "drone number 1's name" → Bolt.

The plan in plain English:

1. **For** each drone `i` in the fleet:
    - show drone `i`'s name

## Step through it 👣

Tap **Next**.

```walk
Drone fleet[2] = {
    {"Hawk", 82, 53.0},
    {"Bolt", 47, 24.5}
};
for (int i = 0; i < 2; i++) {
    printf("%s\n", fleet[i].name);
}
===
1 | Make an array of 2 drone cards. Card 0 is Hawk, card 1 is Bolt. | fleet[0] = Hawk, fleet[1] = Bolt |
5 | Loop: `i` is 0. Is 0 < 2? Yes. | i = 0 |
6 | `fleet[0].name`: card 0's name. Show Hawk. | i = 0 | Hawk
5 | Step: `i` is 1. Is 1 < 2? Yes. | i = 1 | Hawk
6 | `fleet[1].name`: card 1's name. Show Bolt. | i = 1 | Hawk\nBolt
5 | Step: `i` is 2. Is 2 < 2? No. Done. | | Hawk\nBolt
```

---

## Structs and functions

You can hand a whole struct to a function, like any other value:

```c
void show(Drone p) {
    printf("%s has %d percent\n", p.name, p.battery);
}
```

→ "A function `show` that's given a `Drone` (called `p` inside), and shows its name and battery."

Call it with one drone: `show(fleet[0]);` Inside, `p` is a copy of Hawk's card.

Like any parameter (Lesson 18), the function gets a **copy**. To change the original, you'd pass a pointer, and use an **arrow** instead of a dot: `p->altitude`. The arrow means "follow the pointer, then get the field."

```quiz
In a function given `Drone *p` (a pointer), how do you read the altitude?
- `p.altitude`
* `p->altitude`
- `*p.altitude`
- `p[altitude]`
? Correct! With a pointer to a struct, use the arrow: p->altitude means "follow p, then get its altitude."
```

---

## 🎯 Your turn, step 2: a function that takes a struct ✍️

This is the challenge's twin with only one drone.

```write
Fill in `show` so it shows the drone's name and battery. `main` already calls `show(scout);`, and the screen should show `Hawk: battery 82`.

Inside `show`: `printf("%s: battery %d\n", p.name, p.battery);`
=== starter
#include <stdio.h>

typedef struct {
    char name[10];
    int battery;
    double altitude;
} Drone;

void show(Drone p) {
    // Show p's name and battery here.
}

int main(void) {
    Drone scout = {"Hawk", 82, 53.0};
    show(scout);
    return 0;
}
=== expected
Hawk: battery 82
=== solution
#include <stdio.h>

typedef struct {
    char name[10];
    int battery;
    double altitude;
} Drone;

void show(Drone p) {
    printf("%s: battery %d\n", p.name, p.battery);
}

int main(void) {
    Drone scout = {"Hawk", 82, 53.0};
    show(scout);
    return 0;
}
```

In the challenge, you'll add the altitude, and call `show(fleet[i])` inside a loop like the step-through.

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

## Find the bug 🐛

This struct design won't build. Which line?

```bug
struct Drone {
    char name[10];
    int battery;
!}
? The closing brace of a struct design needs a semicolon after it: };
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

## Exercise: fleet roster 🛸

The starter code defines a `Drone` type and a fleet of two. Write the `show` function and call it for each drone, so the output is exactly:

```expected
Hawk: battery 82, 53.0 m
Bolt: battery 47, 24.5 m
```

**How:**

1. Fill in `show` with one `printf` using `"%s: battery %d, %.1f m\n"` and `p.name`, `p.battery`, `p.altitude`.
2. In `main`, loop over the fleet and call `show(fleet[i])`.

Stuck? Press **💡 Hint** for the next line to type.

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
