# Lesson 19: Asking for Memory 🧠

Every array so far had a size baked into the code, like `int altitudes[5]`. But often you don't know the size until the program runs: how many waypoints are in the mission the pilot just planned? This lesson shows how to ask for exactly the memory you need, and how to give it back.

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

## 🆕 Meet the words: `malloc`, `free`, `NULL`

- **`malloc`** means "**m**emory **alloc**ate": ask the computer for a chunk of memory while the program runs.
- **`free`** means "give that memory back."
- **`NULL`** means "an address that points to nothing." `malloc` gives back `NULL` if it couldn't find memory.
- **Kind of word:** `malloc` and `free` are library tools from `stdlib.h` (the "standard library" toolbox). `NULL` is a name that toolbox defines.
- **Why they exist:** a regular array's size is fixed when you write the code. But you often don't know the size until the program runs, like how many waypoints a pilot will plan.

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

Forgetting to `free` is called a **memory leak**. In a tiny program, it doesn't matter much, because everything gets returned when the program ends. But in an app that runs for days (like a flight controller during a long flight, or a server), leaks pile up until the memory runs out and things slow down or crash.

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

## Predict it 🔮

How many bytes does each type take up? (On this computer, it's the usual answer.)

```predict
#include <stdio.h>

int main(void) {
    printf("%zu\n", sizeof(int));
    printf("%zu\n", sizeof(double));
    printf("%zu\n", sizeof(char));
    return 0;
}
===
4
8
1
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

## Try it: malloc in action ▶

This asks for room for 5 numbers, fills them in, and frees the memory. Change `n` to 10.

```try
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 5;
    int *nums = malloc(n * sizeof(int));
    if (nums == NULL) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        nums[i] = i * i;
    }
    for (int i = 0; i < n; i++) {
        printf("%d ", nums[i]);
    }
    printf("\n");
    free(nums);
    return 0;
}
```

---

## Fill in the blanks ✏️

Ask for memory, then give it back.

```blanks
int *nums = [[malloc]](n * [[sizeof]](int));
if (nums == [[NULL]]) {
    return 1;
}
[[free]](nums);
```

---

## Find the bug 🐛

One line uses memory after it was given back.

```bug
int *nums = malloc(3 * sizeof(int));
nums[0] = 7;
free(nums);
!printf("%d\n", nums[0]);
? After free, that memory isn't yours anymore. Use it before you free it, never after.
```

---

## Exercise: fly it back home 🔃

A drone flew through some waypoints, and now it should retrace its route to fly home. Read a count, then that many waypoint numbers, and display them in **reverse** order on one line.

The input box has `4 10 20 30 40` (the 4 means four waypoints follow). The output must be exactly:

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

Match them up:

```match
stack = Automatic memory for normal variables
heap = Memory you ask for while the program runs
malloc = Asks for heap memory
free = Gives heap memory back
NULL = An address that means "nothing"
memory leak = Heap memory that never gets freed
```

**Next up, Module 9:** structs, which bundle related info together.
