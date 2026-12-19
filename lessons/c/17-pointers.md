# Lesson 17: Pointers 👉

## 🎯 What you'll learn

The starter for this lesson's challenge has an `altitude` of 40. Your job: make it 25, **without ever writing `altitude =`**.

```text
Altitude before: 40
Altitude after: 25
```

That sounds impossible. The trick is a **pointer**: a box that holds the **location** of another box. With it, you can reach in and change a box from somewhere else.

Pointers have a reputation as "the hard part" of C. Honestly? They're just that one idea. Take this lesson slow, and use Back as much as you want.

The plan:

1. Learn that every box lives at an **address**.
2. Meet `&` (where is it?) and `*` (go there).
3. Step through a pointer changing a box.
4. Practice reading and changing through a pointer.
5. Do the challenge.

---

## Every box lives somewhere 🏠

The computer's memory is like a giant street with millions of houses, and every house has a number. Every variable lives in one house, and that house number is its **address**.

```c
int altitude = 40;
```

This box has a **value** (40) **and** an **address** (some house number, like 7,340,112). Up to now, you've only used the value.

Why care about the address? Sometimes one part of a program needs to change a box that belongs to another part. Instead of handing over a copy of the value, you hand over the address, like giving someone your street address instead of a photo of your house.

---

## 🆕 Meet the symbols: `&` and `*`

Pointers use two symbols, not words:

- **`&`** means "**the address of**": where a box lives. You've typed it since `scanf("%d", &battery)`.
- **`*`** means "**go to the address**" and use the box that's there. (Yes, it's also multiply. C figures out which one you mean from where it sits.)

They're opposites: `&` asks "**where is it?**" and `*` asks "**what's there?**"

To **make** a pointer, you also use `*`, in the line that creates it:

```c
int altitude = 40;
int *p = &altitude;
```

→ "`p` is a pointer to an int, and it holds **the address of** `altitude`."

Now `p` **points to** `altitude`. It's like writing a friend's address on a piece of paper. The paper isn't the house, but it tells you exactly how to get there.

```quiz
After these lines, what does `p` hold?
> int lives = 3;
> int *p = &lives;
- 3
* The address of `lives`
- A copy of `lives`
- The letter p
? Right! p holds where lives is kept (its address). To get to the 3, you follow the pointer with *. That's next.
```

---

## The `*` symbol has two jobs

This confuses everyone, so here it is plainly:

| Where you see it | What it means |
| --- | --- |
| In the line that **makes** the pointer: `int *p = ...;` | "p is a pointer" |
| **Anywhere else**: `*p` | "go to where p points" |

So:

- `printf("%d\n", *p);` → "go to where p points, and show what's there."
- `*p = 25;` → "go to where p points, and put 25 **there**."

`*p = 25` doesn't change `p`. It goes to the house `p` points at, and changes what's inside. Following a pointer like this is called **dereferencing**.

---

## 🎯 Goal: change a box through a pointer

Let's watch it happen. We want:

```text
40
25
```

The plan in plain English:

1. Make a box `altitude` holding 40.
2. Make a pointer `p` holding the **address of** `altitude`.
3. Show what `p` points at (40).
4. **Go to** where `p` points, and put 25 there.
5. Show `altitude` itself. It should be 25, even though we never wrote `altitude =`.

## Step through it 👣

Tap **Next**.

```walk
int altitude = 40;
int *p = &altitude;
printf("%d\n", *p);
*p = 25;
printf("%d\n", altitude);
===
1 | Make a box `altitude` holding 40. Say it lives at house number 5000. | altitude = 40 |
2 | `&altitude` means "the address of altitude": 5000. Store that in the pointer `p`. Now `p` points at `altitude`. | altitude = 40, p = (address of altitude) |
3 | `*p`: go to the address in `p` (house 5000) and read what's there: 40. | altitude = 40, p = (address of altitude) | 40
4 | `*p = 25`: go to the address in `p`, and put 25 **there**. That's `altitude`'s house, so `altitude` changes! `p` itself still holds the same address. | altitude = 25, p = (address of altitude) | 40
5 | Show `altitude`. It's 25, though the code never said `altitude =` after the start. | altitude = 25, p = (address of altitude) | 40\n25
```

That's the whole trick of pointers: **changing a box from somewhere else.**

---

## Quick check

```quiz
What is `score` now?
> int score = 300;
> int *p = &score;
> *p = *p + 50;
- 300
* 350
- 50
- The address plus 50
? Correct! *p means "the box at score's address," so *p = *p + 50 reads 300, adds 50, and stores 350 back into score.
```

---

## 🎯 Your turn, step 1: read through a pointer ✍️

```write
The starter has a box `lives` and a pointer `p` pointing at it. **Using `*p`** (not `lives`), show the value, so the screen shows `Lives: 3`.

Use `printf("Lives: %d\n", *p);`
=== starter
#include <stdio.h>

int main(void) {
    int lives = 3;
    int *p = &lives;

    return 0;
}
=== expected
Lives: 3
=== solution
#include <stdio.h>

int main(void) {
    int lives = 3;
    int *p = &lives;
    printf("Lives: %d\n", *p);

    return 0;
}
```

---

## 🎯 Your turn, step 2: change through a pointer ✍️

This is the challenge's twin, going **up** instead of down.

```write
Using only the pointer `p`, add 10 to `speed`. Don't write `speed =` anywhere. The last line already shows `speed`, and it should show `Speed: 30`.

On the marked line, write `*p = *p + 10;`
=== starter
#include <stdio.h>

int main(void) {
    int speed = 20;
    int *p = &speed;

    // Add 10 using only p:

    printf("Speed: %d\n", speed);
    return 0;
}
=== expected
Speed: 30
=== solution
#include <stdio.h>

int main(void) {
    int speed = 20;
    int *p = &speed;

    // Add 10 using only p:
    *p = *p + 10;

    printf("Speed: %d\n", speed);
    return 0;
}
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

## Fill in the blanks ✏️

Make `p` point to `score`, then use it to set score to 99.

```blanks
int score = 0;
int *p = [[&]]score;
[[*]]p = 99;
```

---

## So THAT'S why scanf needs &

```c
scanf("%d", &age);
```

`scanf` has to put a value **into** your box. If you passed `age`, it would only get a copy of what's in there now, with nowhere to put the new value.

Passing `&age` gives it the **address**, so it can go there and change the real box. Exactly what you just did with `*p`.

And strings don't need `&` because an array's name already works like the address of its first box. Mystery solved. 🕵️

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

(`*p = *p + 5` makes x 15. Then x doubles to 30. `*p` is just x, so it's 30 too.)

---

## Exercise: descend by pointer 👉

The starter code has an `altitude` variable and a pointer `p` pointing to it. **Without** writing `altitude =` anywhere, use only the pointer to descend 15 meters, so the output is exactly:

```expected
Altitude before: 40
Altitude after: 25
```

**How:**

1. On the marked line, subtract 15 through the pointer: `*p = *p - 15;`
2. Run it. The last line displays `altitude` directly, and it changed!

That's the whole trick of pointers: changing something from somewhere else. Flight code does this constantly: one part of the program reads a sensor and updates a value, and every other part sees the new number.

Stuck? Press **💡 Hint** for the next line to type.

---

## Lesson 17 complete! 🎉

What you learned:

- Every box lives at an **address** in memory.
- **`&x`** is the address of x ("where is it?").
- A **pointer** holds an address. Make one with `int *p = &x;`
- **`*p`** goes to that address ("what's there?"), to read or change the box.
- That's why `scanf` needs `&`: it needs to know where to put the value.

Match them up:

```match
address = Where a variable lives in memory
&x = The address of x
int *p = Makes p a pointer
*p = The box at the address in p
```

**Next up:** using pointers to let a function change your variables.
