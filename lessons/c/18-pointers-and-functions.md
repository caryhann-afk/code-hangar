# Lesson 18: Pointers and Functions

Here's where pointers earn their keep. On its own, a function can't change the caller's variables, because it only ever gets copies. Pointers fix that.

By the end of this lesson, you will:

- see why a function can't normally change your variables
- pass a pointer so it can
- write the classic `swap` function

---

## Functions get copies

```c
void add_fuel(int fuel) {
    fuel = fuel + 10;
}

int main(void) {
    int tank = 30;
    add_fuel(tank);
    printf("%d\n", tank);    // still 30!
    return 0;
}
```

When you call `add_fuel(tank)`, the function's `fuel` parameter gets a **copy** of 30. It changes its copy to 40, then the copy is thrown away when the function ends. `tank` was never touched.

This is called **passing by value**. It's like handing someone a photocopy of the fuel log: they can scribble on it all they want, and the original is unchanged.

---

## Quick check

```quiz
void double_it(int n) { n = n * 2; }   With x = 5, after double_it(x), what is x?
* 5
- 10
- 0
- 25
? Right. double_it receives a copy of 5 and doubles the copy. x itself stays 5.
```

---

## Passing the address instead

To let a function change your variable, give it the **address** (the original log, not a photocopy):

```c
void add_fuel(int *fuel) {
    *fuel = *fuel + 10;
}

int main(void) {
    int tank = 30;
    add_fuel(&tank);
    printf("%d\n", tank);    // 40
    return 0;
}
```

Three changes:

1. The parameter is `int *fuel`, a pointer.
2. Inside, `*fuel` follows the pointer to the real variable.
3. The call passes `&tank`, the address.

This is exactly what `scanf` does with `&`.

---

## The swap problem

A classic exercise: swap the values of two variables.

You can't just write `a = b; b = a;`. After the first line, a's original value is gone. You need a temporary holder, like moving two planes between hangars with a spare spot:

```c
int temp = a;   // park a in the spare spot
a = b;          // move b into a's spot
b = temp;       // move the original a into b's spot
```

---

## swap as a function

Put that in a function and it needs pointers, because it has to change **both** of the caller's variables:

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
? Correct. The function takes pointers, so you pass the addresses of a and b with &.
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

Try it first **without** the stars (`temp = x;` and so on) and read the compiler's complaint. Then add them back.

---

## Lesson 18 complete

Here are the new words:

- **Pass by value:** the function gets a copy. Changes don't affect the original.
- **Pass a pointer:** the function gets the address and can change the original with `*`.
- **Swap:** exchange two values using a temporary variable.

**Next up, Module 8:** asking for memory while the program runs.
