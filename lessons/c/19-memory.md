# Lesson 19: Asking for Memory 🧠

Every array so far had a size baked into the code, like `int scores[5]`. But often you don't know the size until the program runs: how many friends are in this group chat? This lesson shows how to ask for exactly the memory you need, and how to give it back.

By the end of this lesson, you'll:

- know the difference between the **stack** and the **heap**
- request memory with `malloc` and return it with `free`
- read a list when you don't know how long it'll be

---

## Two kinds of memory

**The stack:** where normal variables live. It's automatic. A function's variables appear when it's called and disappear when it ends. Fast and tidy, but sizes have to be known ahead of time.

**The heap:** a big pool of memory you ask for by hand while the program runs. You can request any amount. But it never cleans up after itself: you have to give it back.

Think of the stack like your school locker: assigned to you automatically, a fixed size. The heap is like renting a storage unit: get exactly the size you need, but you have to return the key when you're done. 🔑

---

## malloc: ask for memory

`malloc` ("memory allocate") lives in `<stdlib.h>`:

```c
#include <stdlib.h>

int n = 4;
int *nums = malloc(n * sizeof(int));
```

- **`sizeof(int)`** is how many bytes one `int` takes up (usually 4).
- **`n * sizeof(int)`** is room for n of them.
- `malloc` returns the **address** of the new memory, so it goes in a pointer.

Now `nums` works just like an array: `nums[0]`, `nums[1]`, … `nums[3]`.

---

## Always check for NULL

If the computer can't give you the memory, `malloc` returns **`NULL`**, a special address that means "points to nothing."

```c
if (nums == NULL) {
    printf("Out of memory\n");
    return 1;
}
```

Using a `NULL` pointer crashes the program, so check before you use it. (Returning 1 from `main` means something went wrong.)

---

## free: give it back

When you're done with heap memory, return it:

```c
free(nums);
```

Forgetting to `free` is called a **memory leak**. In a tiny program, it doesn't matter much, because everything gets returned when the program ends. But in an app that runs for days (like a game left open, or a server), leaks pile up until the memory runs out and things slow down or crash.

After `free`, don't touch that pointer again. The memory isn't yours anymore.

---

## Quick check

```quiz
What does malloc give back?
- The values stored in the new memory
* The address of the new memory, or NULL if it failed
- The number of bytes reserved
- A new variable name
? Right! malloc returns an address, which you store in a pointer. If it can't get the memory, it returns NULL instead.
```

---

## Quick check

```quiz
What's a memory leak?
- Reading past the end of an array
- Using a variable before giving it a value
* Asking for heap memory and never freeing it
- A pointer that holds NULL
? Correct! Heap memory stays reserved until you free it. Memory that's never freed is "leaked" and can't be used for the rest of the program.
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

## Exercise: flip the list 🔃

Read a count, then that many numbers, and display them in **reverse** order on one line.

The input box has `4 10 20 30 40` (the 4 means four numbers follow). The output must be exactly:

```expected
40 30 20 10
```

**How:**

1. Read `n`, then `malloc` room for `n` ints. Check for `NULL`.
2. Loop `i` from 0 to `n - 1`, reading each number into `values[i]`.
3. Loop **backwards**, from `i = n - 1` down to 0, displaying each value.
4. Put a space **between** numbers, but not after the last one. End with a newline.
5. `free` the memory.

**Hint for step 4:** display the number with `%d`, then, if `i > 0`, display a space.

---

## Lesson 19 complete! 🎉

New words:

- **Stack:** automatic memory for normal variables.
- **Heap:** memory you ask for with `malloc` and return with `free`.
- **`sizeof`:** how many bytes a type uses.
- **`NULL`:** an address that means "nothing." `malloc` returns it if it fails.
- **Memory leak:** heap memory that never gets freed.

**Next up, Module 9:** structs, which bundle related info together.
