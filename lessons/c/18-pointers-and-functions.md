# Lesson 18: Pointers and Functions 🔄

## 🎯 What you'll learn

In a mission app, you can drag one waypoint ahead of another to reorder a route. Under the hood, that's a **swap**: two boxes trade values. By the end of this lesson, you'll write a `swap` function that does it:

```text
Before: a = 4, b = 9
After: a = 9, b = 4
```

There's a catch: on its own, a function **can't change your variables**. You'll see why, and then fix it with the pointers from Lesson 17.

The plan:

1. See why a function normally can't change your boxes.
2. Fix it by handing the function an **address**.
3. Learn the three-cup trick for swapping.
4. Step through a `swap` function.
5. Write your own functions with pointers, then the challenge.

---

## The problem: functions get copies

Try to make a function that climbs 10 meters:

```c
void climb(int altitude) {
    altitude = altitude + 10;
}
```

And call it:

```c
int height = 30;
climb(height);
printf("%d\n", height);
```

It shows **30**, not 40! Why?

When you call `climb(height)`, the function's `altitude` box gets a **copy** of 30. It changes its copy to 40, and then the copy is thrown away when the function ends. `height` was never touched.

This is called **passing by value**. It's like sending someone a screenshot of your notes: they can draw all over the screenshot, and your original notes don't change.

```quiz
With `x = 5`, after calling `double_it(x);` what is `x`?
> void double_it(int n) {
>     n = n * 2;
> }
* 5
- 10
- 0
- 25
? Right! double_it gets a copy of 5 and doubles the copy. x itself stays 5.
```

---

## The fix: hand over the address

To let a function change your box, give it the box's **address** instead. That's like sharing the actual doc with edit access, not a screenshot.

Three changes, one for each spot:

| Spot | Before (a copy) | After (the address) |
| --- | --- | --- |
| The parameter | `int altitude` | `int *altitude` (a pointer) |
| Inside the function | `altitude = altitude + 10;` | `*altitude = *altitude + 10;` (go to the real box) |
| The call | `climb(height);` | `climb(&height);` (pass the address) |

```c
void climb(int *altitude) {
    *altitude = *altitude + 10;
}
```

Now `climb(&height);` really makes `height` 40.

This is exactly what `scanf` does: `scanf("%d", &age)` hands over the address so it can fill your box.

## Predict it 🔮

Does each function change `x` or not?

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

## 🎯 Your turn, step 1: a function that changes your box ✍️

```write
Finish `descend` so it subtracts 5 from the box it points at. `main` already calls `descend(&height);` and shows `Height: 25`.

Inside the braces: `*altitude = *altitude - 5;`
=== starter
#include <stdio.h>

void descend(int *altitude) {
    // Subtract 5 from the real box here.
}

int main(void) {
    int height = 30;
    descend(&height);
    printf("Height: %d\n", height);
    return 0;
}
=== expected
Height: 25
=== solution
#include <stdio.h>

void descend(int *altitude) {
    *altitude = *altitude - 5;
}

int main(void) {
    int height = 30;
    descend(&height);
    printf("Height: %d\n", height);
    return 0;
}
```

---

## 🎯 Goal: swap two boxes

Now the swap. First, why can't you just write this?

```c
a = b;
b = a;
```

Say `a` is 4 and `b` is 9. After the first line, `a` is 9, and the 4 is **gone forever**. The second line puts 9 into `b`. Now both are 9.

Think of swapping the drinks in two cups. You need a **third, empty cup**:

1. Pour cup `a` into the empty cup (`temp`).
2. Pour cup `b` into cup `a`.
3. Pour the empty cup (a's original drink) into cup `b`.

🥤 → 🫙 → 🥤

As a function, it has to change **both** of your boxes, so it takes two pointers:

| Plan | Code |
| --- | --- |
| Take two addresses | `void swap(int *x, int *y) {` |
| Save a's drink in temp | `int temp = *x;` |
| Pour b into a | `*x = *y;` |
| Pour temp into b | `*y = temp;` |

---

## Step through it 👣

Tap **Next**, and watch the three cups.

```walk
void swap(int *x, int *y) {
    int temp = *x;
    *x = *y;
    *y = temp;
}

int main(void) {
    int a = 4;
    int b = 9;
    swap(&a, &b);
}
===
8 | Make `a` holding 4. | a = 4 |
9 | Make `b` holding 9. | a = 4, b = 9 |
10 | Call `swap` with the **addresses** of `a` and `b`. Jump into `swap`: `x` points at `a`, `y` points at `b`. | a = 4, b = 9 |
2 | Go to where `x` points (`a`) and copy its 4 into the spare cup. | a = 4, b = 9, temp = 4 |
3 | Go to where `y` points (`b`), get 9, and put it where `x` points (`a`). The 4 is safe in `temp`. | a = 9, b = 9, temp = 4 |
4 | Put `temp`'s 4 where `y` points (`b`). | a = 9, b = 4, temp = 4 |
5 | The function ends. `temp`, `x`, and `y` disappear, but `a` and `b` really changed, because the function worked on the real boxes. | a = 9, b = 4 |
```

---

## Quick check

```quiz
Which line correctly calls `swap` on `a` and `b`?
> void swap(int *x, int *y)
- `swap(a, b);`
* `swap(&a, &b);`
- `swap(*a, *b);`
- `swap(a, &b);`
? Correct! The function takes pointers, so you pass the addresses of a and b with &.
```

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

This swap ends up with both boxes holding the same value. Which line is wrong?

```bug
void swap(int *x, int *y) {
    int temp = *x;
    *x = *y;
!    *y = *x;
}
? By then *x has already been overwritten. The last line should use the saved copy: *y = temp;
```

---

## Exercise: write swap 🔄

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

Stuck? Press **💡 Hint** for the next line to type.

---

## Lesson 18 complete! 🎉

What you learned:

- **Pass by value:** a function normally gets a **copy**, so it can't change your box.
- **Pass a pointer:** give it the address (`&a`), take a pointer (`int *x`), and use `*x` inside. Now it changes the real box.
- **Swap:** trade two values with a spare `temp`, like pouring drinks between cups.

Match them up:

```match
pass by value = The function gets a copy
pass a pointer = The function can change the original
temp = A spare spot that holds a value during a swap
&a = Passes the address of a
```

**Next up, Module 8:** asking for memory while the program is running.
