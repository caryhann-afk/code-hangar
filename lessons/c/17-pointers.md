# Lesson 17: Pointers 👉

Pointers have a reputation as the "hard part" of C. Honestly? They're just one idea: **a variable that holds the location of another variable.** Take this one slow, and use Back as much as you want.

By the end of this lesson, you'll:

- know what a memory address is
- make a pointer and use it to read and change another variable
- finally understand why `scanf` needs `&`

---

## Every variable lives somewhere 🏠

The computer's memory is like a giant street with millions of houses, and every house has a number. Every variable lives in one house, and that house number is its **address**.

```c
int altitude = 40;
```

This variable has a value (40) **and** an address (some house number, like 7,340,112). Up to now, you've only used the value.

---

## 🆕 Meet the symbols: `&` and `*`

Pointers use two symbols, not words:

- **`&`** means "**the address of**": where a box lives in memory. You've used it since `scanf("%d", &battery)`.
- **`*`** means "**follow the address**" to the box it points at. (Yes, it's also multiply. C figures out which one you mean from where it sits.)
- **Why they exist:** sometimes one part of a program needs to change a box that belongs to another part. Instead of copying the value, you hand over its address, like giving someone your street address instead of a photo of your house.
- **Read it out loud:** `int *p = &altitude;` → "p holds the address of altitude." And `*p = 25;` → "Go to the address in p and put 25 there."

---

## & gives you the address

Put `&` in front of a variable to get its address:

```c
int altitude = 40;
printf("Value: %d\n", altitude);
printf("Address: %p\n", (void *)&altitude);
```

Output (the address changes every run):

```text
Value: 40
Address: 0x7ffd5e8c3a4c
```

`%p` displays an address, usually in hexadecimal (base 16, using 0–9 and a–f). The `(void *)` part just keeps `printf` happy. You'll rarely care about the actual number. The idea is what matters.

---

## A pointer holds an address

A **pointer** is a variable whose value is an address.

```c
int altitude = 40;
int *p = &altitude;
```

- **`int *p`** means "p is a pointer to an int." The `*` marks it as a pointer.
- **`= &altitude`** stores altitude' address in p.

Now `p` **points to** `altitude`. It's like writing your friend's address on a piece of paper. The paper isn't your friend's house, but it tells you exactly how to get there.

---

## Quick check

```quiz
After  int lives = 3;  int *p = &lives;  what does p hold?
- 3
* The address of lives
- A copy of lives
- The letter p
? Right! p holds where lives lives (its address). To get to the 3, you follow the pointer. That's next.
```

---

## * follows the pointer

Put `*` in front of a pointer to **go to** that address and use what's there. This is called **dereferencing**.

```c
int altitude = 40;
int *p = &altitude;

// 40: follow p to altitude, read the value
printf("%d\n", *p);

// follow p to altitude, and change it
*p = 25;
// 25: altitude itself changed!
printf("%d\n", altitude);
```

`*p = 25` didn't change `p`. It went to the house `p` points at, and changed what's inside.

---

## Try it: pointer playground ▶

Run it, then change `*p = 99;` to a different number. Notice `altitude` changes even though the code never says `altitude =` after the start.

```try
#include <stdio.h>

int main(void) {
    int altitude = 40;
    int *p = &altitude;
    printf("altitude = %d, *p = %d\n", altitude, *p);
    *p = 99;
    printf("altitude = %d, *p = %d\n", altitude, *p);
    return 0;
}
```

---

## The * symbol has two jobs

This confuses everyone, so here it is plainly:

- **In a declaration**, `int *p` means "p is a pointer."
- **Everywhere else**, `*p` means "go to where p points."

And remember:

- **`&x`**: the address of x. ("Where is it?")
- **`*p`**: the value at the address in p. ("What's there?")

They're opposites. `*&altitude` is just `altitude`.

---

## Quick check

```quiz
int score = 300;  int *p = &score;  *p = *p + 50;  What is score now?
- 300
* 350
- 50
- The address plus 50
? Correct! *p means "the value at score's address," so *p = *p + 50 reads 300, adds 50, and stores 350 back into score.
```

---

## So THAT'S why scanf needs &

```c
scanf("%d", &age);
```

`scanf` has to put a value **into** your variable. If you passed `age`, it would only get a copy of what's in there now, with nowhere to put the new value.

Passing `&age` gives it the **address**, so it can follow the pointer and change the real thing.

And strings don't need `&` because an array's name already works like the address of its first box. Mystery solved. 🕵️

---

## Predict it 🔮

Follow the pointer.

```predict
#include <stdio.h>

int main(void) {
    int x = 10;
    int *p = &x;
    *p = *p + 5;
    x = x * 2;
    printf("%d %d\n", x, *p);
    return 0;
}
===
30 30
```

---

## Fill in the blanks ✏️

Make `p` point to `score`, then use it to set score to 99.

```blanks
int score = 0;
int *p = [[&]]score;
[[*]]p = 99;
```

---

## Find the bug 🐛

The compiler warns about one of these lines. Which one?

```bug
int lives = 3;
!int *p = lives;
*p = 5;
? A pointer needs an address, so it should be int *p = &lives; Without the &, p gets the number 3 instead of a location.
```

---

## Exercise

The starter code has a `altitude` variable and a pointer `p` pointing to it. **Without** writing `altitude =` anywhere, use only the pointer to descend 15 meters, so the output is exactly:

```expected
Altitude before: 40
Altitude after: 25
```

**How:**

1. On the marked line, subtract 15 through the pointer: `*p = *p - 15;`
2. Run it. The last line displays `altitude` directly, and it changed!

That's the whole trick of pointers: changing something from somewhere else. Flight code does this constantly: one part of the program reads a sensor and updates a value, and every other part sees the new number.

---

## Lesson 17 complete! 🎉

New words:

- **Address:** where a variable lives in memory.
- **`&x`:** the address of x.
- **Pointer:** a variable that holds an address, declared like `int *p`.
- **Dereference, `*p`:** follow the pointer to read or change the value there.

Match them up:

```match
address = Where a variable lives in memory
&x = The address of x
int *p = Declares p as a pointer
*p = The value at the address in p
```

**Next up:** using pointers to let a function change your variables.
