# Lesson 20: Structs 🎮

A character in a game has a name, a level, and a health bar. Keeping those in three separate variables (or three separate arrays for a whole team) gets confusing fast. A **struct** bundles related info into one thing.

By the end of this lesson, you'll:

- create your own type with `struct`
- make variables of that type and use their fields
- write a function that takes a struct

---

## A struct is a character card

Think of a struct like a blank character card in a game: it has spots for name, level, and health. You design the card once, then fill out as many as you need.

```c
struct Player {
    char name[10];
    int level;
    double health;
};
```

This doesn't create any players yet. It defines a new **type** called `struct Player`, with three **fields** (also called members). Note the semicolon after the closing brace. It's required, and super easy to forget.

---

## Filling one out

```c
struct Player hero = {"Nova", 4, 53.0};
```

The values go into the fields in the order they were defined: name, level, health.

Use a **dot** to reach a field:

```c
printf("%s is level %d\n", hero.name, hero.level);
hero.health = hero.health - 8.5;     // took some damage!
```

Read `hero.health` as "hero's health."

---

## Quick check

```quiz
Given struct Player p = {"Rex", 2, 24.5}; what is p.level?
- "Rex"
* 2
- 24.5
- 3
? Right! Values fill the fields in order: name is "Rex", level is 2, health is 24.5.
```

---

## typedef: a shorter name

Typing `struct Player` every time is a lot. `typedef` gives a type a new, shorter name:

```c
typedef struct {
    char name[10];
    int level;
    double health;
} Player;

Player hero = {"Nova", 4, 53.0};    // no "struct" needed
```

Most C code uses this style.

---

## Try it: make a player ▶

Change the name, level, and health. Then try giving the player some damage: `hero.health = hero.health - 20;`

```try
#include <stdio.h>

typedef struct {
    char name[10];
    int level;
    double health;
} Player;

int main(void) {
    Player hero = {"Nova", 4, 53.0};
    printf("%s is level %d with %.1f HP\n", hero.name, hero.level, hero.health);
    return 0;
}
```

---

## Arrays of structs

A team is just an array of players:

```c
Player team[2] = {
    {"Nova", 4, 53.0},
    {"Rex", 2, 24.5}
};

for (int i = 0; i < 2; i++) {
    printf("%s\n", team[i].name);
}
```

`team[i].name` reads as "player number i's name."

---

## Structs and functions

You can pass a struct to a function like any other value:

```c
void show(Player p) {
    printf("%s: level %d, %.1f HP\n", p.name, p.level, p.health);
}

show(team[0]);
```

Like any parameter, the function gets a **copy**. To change the original (say, to heal a player), you'd pass a pointer, and use an arrow instead of a dot: `p->health`. The arrow means "follow the pointer, then get the field."

---

## Quick check

```quiz
In a function with parameter Player *p (a pointer), how do you read the health field?
- p.health
* p->health
- *p.health
- p[health]
? Correct! With a pointer to a struct, use the arrow: p->health means "follow p, then get its health."
```

---

## Predict it 🔮

Fields fill in order. Then one changes.

```predict
#include <stdio.h>

typedef struct {
    char name[10];
    int level;
    double health;
} Player;

int main(void) {
    Player p = {"Zed", 7, 99.5};
    p.level = p.level + 1;
    printf("%s %d\n", p.name, p.level);
    printf("%.1f\n", p.health);
    return 0;
}
===
Zed 8
99.5
```

---

## Fill in the blanks ✏️

Use a dot for a struct, and an arrow for a pointer to a struct.

```blanks
Player hero = {"Nova", 4, 53.0};
Player *p = &hero;
printf("%d\n", hero[[.]]level);
printf("%.1f\n", p[[->]]health);
```

---

## Find the bug 🐛

This struct definition won't compile. Which line?

```bug
struct Player {
    char name[10];
    int level;
!}
? The closing brace of a struct definition needs a semicolon after it: };
```

---

## Exercise: team roster

The starter code defines a `Player` type and a team of two. Write the `show` function and call it for each player, so the output is exactly:

```expected
Nova: level 4, 53.0 HP
Rex: level 2, 24.5 HP
```

**How:**

1. Fill in `show` with one `printf` using `"%s: level %d, %.1f HP\n"` and `p.name`, `p.level`, `p.health`.
2. In `main`, loop over the team and call `show(team[i])`.

---

## C track complete! 🏆

You finished the entire C track. Seriously, look how far you've come:

- programs, compiling, and reading errors
- variables, types, and input
- math, decisions, and loops
- functions, parameters, and return values
- arrays and strings
- pointers and memory
- structs

That's the foundation every C program is built on, and most of it carries straight over to C++ and other languages. You're a programmer now. 🎉

One last match for the whole C track:

```match
struct = Bundles related values into one thing
field = One value inside a struct
. = Reaches a field, like hero.level
-> = Reaches a field through a pointer
typedef = Gives a type a shorter name
```

**Next up:** the C++ track, which builds on everything here.
