# Lesson 20: Structs

An aircraft has a tail number, a seat count, and a fuel load. Keeping those in three separate variables, or three separate arrays for a whole fleet, gets confusing fast. A **struct** bundles related values into one thing.

By the end of this lesson, you will:

- define your own type with `struct`
- create variables of that type and use their fields
- write a function that takes a struct

---

## A struct is a form with fields

Think of a struct as a blank form: an aircraft record with labeled fields. You design the form once, then fill out as many copies as you need.

```c
struct Aircraft {
    char tail[10];
    int seats;
    double fuel;
};
```

This doesn't create any aircraft yet. It defines a new **type** called `struct Aircraft`, with three **fields** (also called members). Note the semicolon after the closing brace. It's required, and easy to forget.

---

## Filling one out

```c
struct Aircraft plane = {"N172SP", 4, 53.0};
```

The values go into the fields in the order they were defined: tail, seats, fuel.

Use a **dot** to reach a field:

```c
printf("%s has %d seats\n", plane.tail, plane.seats);
plane.fuel = plane.fuel - 8.5;     // burned 8.5 gallons
```

Read `plane.fuel` as "plane's fuel."

---

## Quick check

```quiz
Given struct Aircraft plane = {"N9876A", 2, 24.5}; what is plane.seats?
- "N9876A"
* 2
- 24.5
- 3
? Right. Values fill the fields in order: tail is "N9876A", seats is 2, fuel is 24.5.
```

---

## typedef: a shorter name

Writing `struct Aircraft` every time is wordy. `typedef` gives a type a new name:

```c
typedef struct {
    char tail[10];
    int seats;
    double fuel;
} Aircraft;

Aircraft plane = {"N172SP", 4, 53.0};    // no "struct" needed
```

Most C code uses this style.

---

## Arrays of structs

A fleet is just an array of aircraft:

```c
Aircraft fleet[2] = {
    {"N172SP", 4, 53.0},
    {"N9876A", 2, 24.5}
};

for (int i = 0; i < 2; i++) {
    printf("%s\n", fleet[i].tail);
}
```

`fleet[i].tail` reads as "aircraft number i's tail number."

---

## Structs and functions

You can pass a struct to a function like any other value:

```c
void show(Aircraft a) {
    printf("%s: %d seats, %.1f gal\n", a.tail, a.seats, a.fuel);
}

show(fleet[0]);
```

Like any parameter, the function gets a **copy**. To change the original, you'd pass a pointer, and then use an arrow instead of a dot: `a->fuel`. The arrow means "follow the pointer, then get the field."

---

## Quick check

```quiz
In a function with parameter Aircraft *a (a pointer), how do you read the fuel field?
- a.fuel
* a->fuel
- *a.fuel
- a[fuel]
? Correct. With a pointer to a struct, use the arrow: a->fuel means "follow a, then get its fuel."
```

---

## Exercise: fleet report

The starter code defines an `Aircraft` type and a fleet of two. Write the `show` function and call it for each aircraft, so the output is exactly:

```expected
N172SP: 4 seats, 53.0 gal
N9876A: 2 seats, 24.5 gal
```

**How:**

1. Fill in `show` with one `printf` using `"%s: %d seats, %.1f gal\n"` and `a.tail`, `a.seats`, `a.fuel`.
2. In `main`, loop over the fleet and call `show(fleet[i])`.

---

## C track complete

You've finished the C track. Look how far you've come:

- programs, compiling, and reading errors
- variables, types, and input
- math, decisions, and loops
- functions, parameters, and return values
- arrays and strings
- pointers and memory
- structs

That's the foundation every C program is built on, and most of it carries directly into C++.

**Next up:** the C++ track, which builds on everything here.
