# Lesson 19: Asking for Memory

Every array so far had a size fixed in the code, like `int altitudes[5]`. But often you don't know the size until the program runs: how many legs is this trip? This lesson shows how to ask for exactly the memory you need, and how to give it back.

By the end of this lesson, you will:

- know the difference between the **stack** and the **heap**
- request memory with `malloc` and return it with `free`
- read a list whose length isn't known in advance

---

## Two kinds of memory

**The stack:** where ordinary variables live. It's automatic. A function's variables appear when it's called and vanish when it returns. Fast and tidy, but sizes must be known ahead of time.

**The heap:** a big pool of memory you request by hand while the program runs. You can ask for any amount. But it never cleans itself up: you have to give it back.

Think of the stack as the seats assigned on every flight, and the heap as a charter: book exactly what you need, and return the plane when you're done.

---

## malloc: request memory

`malloc` ("memory allocate") lives in `<stdlib.h>`:

```c
#include <stdlib.h>

int n = 4;
int *legs = malloc(n * sizeof(int));
```

- **`sizeof(int)`** is how many bytes one `int` takes (usually 4).
- **`n * sizeof(int)`** is room for n of them.
- `malloc` returns the **address** of the new memory, so it goes in a pointer.

Now `legs` works like an array: `legs[0]`, `legs[1]`, … `legs[3]`.

---

## Always check for NULL

If the computer can't provide the memory, `malloc` returns **`NULL`**, a special address meaning "points to nothing."

```c
if (legs == NULL) {
    printf("Out of memory\n");
    return 1;
}
```

Using a `NULL` pointer crashes the program, so check before using it. (Returning 1 from `main` signals that something went wrong.)

---

## free: give it back

When you're finished with heap memory, return it:

```c
free(legs);
```

Forgetting to `free` is called a **memory leak**. In a short program it doesn't matter much, because everything is returned when the program ends. In a program that runs for days, like an avionics system, leaks pile up until memory runs out.

After `free`, don't use that pointer again. The memory isn't yours anymore.

---

## Quick check

```quiz
What does malloc give back?
- The values stored in the new memory
* The address of the new memory, or NULL if it failed
- The number of bytes reserved
- A new variable name
? Right. malloc returns an address, which you store in a pointer. If it can't get the memory, it returns NULL instead.
```

---

## Quick check

```quiz
What's a memory leak?
- Reading past the end of an array
- Using a variable before giving it a value
* Requesting heap memory and never freeing it
- A pointer that holds NULL
? Correct. Heap memory stays reserved until you free it. Memory that's never freed is "leaked": unusable for the rest of the program.
```

---

## A complete example

Read how many numbers are coming, then the numbers themselves:

```c
int n;
scanf("%d", &n);

int *values = malloc(n * sizeof(int));
if (values == NULL) {
    return 1;
}

for (int i = 0; i < n; i++) {
    scanf("%d", &values[i]);
}

// ... use values[0] through values[n - 1] ...

free(values);
```

`&values[i]` is the address of box i, which is what `scanf` needs.

---

## Exercise: reverse a list

Read a count, then that many numbers, and display them in **reverse** order on one line.

The input box contains `4 10 20 30 40` (the 4 means four numbers follow). The output must be exactly:

```expected
40 30 20 10
```

**How:**

1. Read `n`, then `malloc` room for `n` ints. Check for `NULL`.
2. Loop `i` from 0 to `n - 1`, reading each number into `values[i]`.
3. Loop **backwards**, `i` from `n - 1` down to 0, displaying each value.
4. Put a space **between** numbers, not after the last one. A newline goes at the end.
5. `free` the memory.

**Hint for step 4:** display the number with `%d`, then, if `i > 0`, display a space.

---

## Lesson 19 complete

Here are the new words:

- **Stack:** automatic memory for ordinary variables.
- **Heap:** memory you request with `malloc` and return with `free`.
- **`sizeof`:** how many bytes a type uses.
- **`NULL`:** an address meaning "nothing." `malloc` returns it on failure.
- **Memory leak:** heap memory that's never freed.

**Next up, Module 9:** structs, which bundle related values together.
