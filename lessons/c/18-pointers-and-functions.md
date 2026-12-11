# Lesson 18: Pointers and Functions 🔄

This is where pointers really earn their keep. On its own, a function can't change your variables, because it only ever gets copies. Pointers fix that.

By the end of this lesson, you'll:

- see why a function normally can't change your variables
- pass a pointer so it can
- write the classic `swap` function

---

## Functions get copies

```c
void climb(int altitude) {
    altitude = altitude + 10;
}

int main(void) {
    int height = 30;
    climb(height);
    printf("%d\n", height);    // still 30!
    return 0;
}
```

When you call `climb(height)`, the function's `altitude` parameter gets a **copy** of 30. It changes its copy to 40, then the copy gets thrown away when the function ends. `height` was never touched.

This is called **passing by value**. It's like sending someone a screenshot of your notes: they can draw all over the screenshot, and your original notes don't change.

---

## Quick check

```quiz
void double_it(int n) { n = n * 2; }   With x = 5, after double_it(x), what is x?
* 5
- 10
- 0
- 25
? Right! double_it gets a copy of 5 and doubles the copy. x itself stays 5.
```

---

## Pass the address instead

To let a function change your variable, give it the **address**. That's like sharing the actual doc with edit access, not a screenshot:

```c
void climb(int *altitude) {
    *altitude = *altitude + 10;
}

int main(void) {
    int height = 30;
    climb(&height);
    printf("%d\n", height);    // 40
    return 0;
}
```

Three changes:

1. The parameter is `int *altitude`, a pointer.
2. Inside, `*altitude` follows the pointer to the real variable.
3. The call passes `&height`, the address.

This is exactly what `scanf` does with `&`.

---

## Predict it 🔮

Does the function change x or not?

```predict
#include <stdio.h>

void change(int n) {
    n = 99;
}

void really_change(int *n) {
    *n = 99;
}

int main(void) {
    int x = 5;
    change(x);
    printf("%d\n", x);
    really_change(&x);
    printf("%d\n", x);
    return 0;
}
===
5
99
```

---

## The swap problem

A classic puzzle: swap the values of two variables. Mission apps do this when you drag one waypoint ahead of another to reorder a route.

You can't just write `a = b; b = a;`. After the first line, a's original value is gone forever.

Think of swapping the drinks in two cups. You need a third, empty cup:

```c
// pour cup a into the empty cup
int temp = a;
a = b;          // pour cup b into cup a
// pour the empty cup (a's original drink) into cup b
b = temp;
```

🥤 → 🫙 → 🥤

---

## swap as a function

Put that in a function, and it needs pointers, because it has to change **both** of your variables:

```c
void swap(int *x, int *y) {
    int temp = *x;
    *x = *y;
    *y = temp;
}
```

Call it with addresses: `swap(&a, &b);`

---

## Quick check

```quiz
Which call correctly uses void swap(int *x, int *y) on variables a and b?
- swap(a, b);
* swap(&a, &b);
- swap(*a, *b);
- swap(a, &b);
? Correct! The function takes pointers, so you pass the addresses of a and b with &.
```

---

## Try it: climb ▶

This function makes the drone climb through a pointer. Try making a `descend` function that subtracts instead.

```try
#include <stdio.h>

void climb(int *altitude, int amount) {
    *altitude = *altitude + amount;
}

int main(void) {
    int height = 30;
    climb(&height, 10);
    climb(&height, 5);
    printf("Height: %d\n", height);
    return 0;
}
```

---

## Put it in order 🧩

Arrange the lines of the swap function. Think about the three cups!

```order
void swap(int *x, int *y) {
    int temp = *x;
    *x = *y;
    *y = temp;
}
```

---

## Find the bug 🐛

This swap ends up with both variables holding the same value. Which line is wrong?

```bug
void swap(int *x, int *y) {
    int temp = *x;
    *x = *y;
!    *y = *x;
}
? By then *x has already been overwritten. The last line should use the saved copy: *y = temp;
```

---

## Exercise: write swap

The starter code has `a = 4` and `b = 9`, and calls `swap(&a, &b)`. Fill in the `swap` function so the output is exactly:

```expected
Before: a = 4, b = 9
After: a = 9, b = 4
```

**How:**

1. Inside `swap`, make `int temp` holding `*x`.
2. Put `*y` into `*x`.
3. Put `temp` into `*y`.

Try it first **without** the stars (`temp = x;` and so on) and read what the compiler complains about. Then put them back.

---

## Lesson 18 complete! 🎉

New words:

- **Pass by value:** the function gets a copy. Changes don't affect the original.
- **Pass a pointer:** the function gets the address and can change the original with `*`.
- **Swap:** trade two values using a temporary variable.

Match them up:

```match
pass by value = The function gets a copy
pass a pointer = The function can change the original
temp = A spare spot that holds a value during a swap
&a = Passes the address of a
```

**Next up, Module 8:** asking for memory while the program is running.
