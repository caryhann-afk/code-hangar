# Lesson 19: Asking for Memory 🧠

## 🎯 What you'll learn

A drone flew through some waypoints, and now it should retrace its route to fly home. By the end of this lesson, you'll read a list of waypoints and show them **backwards**:

```text
40 30 20 10
```

The catch: you don't know **how many** waypoints there will be until the program runs. The first number typed in tells you. So you can't write `int values[4]`, because you don't know it's 4.

The fix is to **ask the computer for memory while the program runs**, exactly as much as you need.

The plan:

1. See why a fixed-size array doesn't work here.
2. Learn the two kinds of memory: the **stack** and the **heap**.
3. Meet `malloc` (ask for memory) and `free` (give it back).
4. Step through reading a list into memory you asked for.
5. Practice, then the challenge.

---

## The problem: a size baked into the code

Every array so far had its size typed right into the code, like `int altitudes[5]`. That size is locked in before the program ever runs.

But real programs often don't know the size ahead of time:

- How many waypoints are in the mission the pilot **just** planned?
- How many readings are in a flight log that's still being written?

You could guess big (`int values[10000]`), but that wastes memory, and still breaks if someone needs 10,001.

---

## Two kinds of memory

**The stack:** where normal variables live. It's automatic: a function's boxes appear when it's called and disappear when it ends. Fast and tidy, but sizes have to be known ahead of time.

**The heap:** a big pool of memory you ask for **by hand while the program runs**. You can request any amount. But it never cleans up after itself: you have to give it back.

Think of the stack like your school locker: assigned to you automatically, a fixed size. The heap is like renting a storage unit: you get exactly the size you need, but you have to return the key when you're done. 🔑

---

## 🆕 Meet the words: `malloc`, `free`, `NULL`, `sizeof`

- **`malloc`** means "**m**emory **alloc**ate": ask for a chunk of heap memory.
- **`free`** means "give that memory back."
- **`NULL`** means "an address that points to nothing." `malloc` hands back `NULL` if it couldn't find memory.
- **`sizeof`** tells you how many bytes something takes up. One `int` is usually 4 bytes.
- **Kind of word:** `malloc` and `free` are library tools from `stdlib.h` (the "standard library" toolbox), so you need `#include <stdlib.h>`. `NULL` is a name that toolbox defines. `sizeof` is a C keyword.

Putting them together:

```c
int *nums = malloc(4 * sizeof(int));
```

→ "Ask for room for **4 ints**, and put the address of that memory in the pointer `nums`."

- `sizeof(int)` is the size of one int, so `4 * sizeof(int)` is room for four.
- `malloc` hands back an **address** (Lesson 17), so it goes in a pointer.

Here's the nice part: after that, `nums` works **just like an array**: `nums[0]`, `nums[1]`, `nums[2]`, `nums[3]`. And the 4 can be a variable, like `n`, that you read in.

```quiz
What does `malloc` hand back?
- The values stored in the new memory
* The address of the new memory, or `NULL` if it failed
- The number of bytes reserved
- A new variable name
? Right! malloc returns an address, which you store in a pointer. If it can't get the memory, it returns NULL instead.
```

---

## Check for NULL, then free when done

Two rules for every `malloc`:

**1. Check for `NULL` before using it.** Using a `NULL` pointer crashes the program.

```c
if (nums == NULL) {
    return 1;
}
```

(Returning 1 from `main` means "something went wrong.")

**2. `free` it when you're done.**

```c
free(nums);
```

Forgetting to `free` is called a **memory leak**. In a tiny program it doesn't matter much, because everything is returned when the program ends. But in something that runs for hours (like a flight controller on a long flight), leaks pile up until memory runs out.

After `free`, don't touch that memory again. It isn't yours anymore.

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

## 🎯 Your turn, step 1: ask for memory ✍️

```write
Ask for room for 3 ints, fill them, show them, and free them. The screen should show `5 6 7`.

1. `int *nums = malloc(3 * sizeof(int));`
2. `if (nums == NULL) { return 1; }`
3. Fill the boxes: `nums[0] = 5;` then `nums[1] = 6;` then `nums[2] = 7;`
4. `printf("%d %d %d\n", nums[0], nums[1], nums[2]);`
5. `free(nums);`
=== starter
#include <stdio.h>
#include <stdlib.h>

int main(void) {

    return 0;
}
=== expected
5 6 7
=== solution
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *nums = malloc(3 * sizeof(int));
    if (nums == NULL) {
        return 1;
    }
    nums[0] = 5;
    nums[1] = 6;
    nums[2] = 7;
    printf("%d %d %d\n", nums[0], nums[1], nums[2]);
    free(nums);

    return 0;
}
```

---

## 🎯 Goal: read a list of any length

Now the real pattern: the first number typed in says how many come next. With the input `3 5 6 7`, the program should read 3, then make room for 3 numbers, then read 5, 6, and 7 into them.

The plan in plain English:

1. Read how many numbers are coming, into `n`.
2. Ask for room for `n` ints. Check for `NULL`.
3. **For** each box from 0 to `n - 1`: read a number into it.
4. (Use the numbers.)
5. Give the memory back.

To read into box `i`, `scanf` needs its address: `&values[i]`.

## Step through it 👣

The input is `3 5 6 7`. Tap **Next**.

```walk
int n;
scanf("%d", &n);
int *values = malloc(n * sizeof(int));
if (values == NULL) {
    return 1;
}
for (int i = 0; i < n; i++) {
    scanf("%d", &values[i]);
}
free(values);
===
2 | Read the first number: **3**. That's how many waypoints are coming. | n = 3 |
3 | Ask the heap for room for 3 ints (3 × 4 = 12 bytes). `values` now holds that memory's address. | n = 3, values = [?, ?, ?] |
4 | Did it work? `values` isn't `NULL`, so carry on. | n = 3, values = [?, ?, ?] |
7 | Loop: `i` is 0. Is 0 < 3? Yes. | n = 3, values = [?, ?, ?], i = 0 |
8 | Read the next number, **5**, into box 0. | n = 3, values = [5, ?, ?], i = 0 |
8 | `i` is 1: read **6** into box 1. | n = 3, values = [5, 6, ?], i = 1 |
8 | `i` is 2: read **7** into box 2. | n = 3, values = [5, 6, 7], i = 2 |
7 | `i` is 3. Is 3 < 3? No. The loop is over. All 3 numbers are stored. | n = 3, values = [5, 6, 7] |
10 | Done with the memory, so give it back. | n = 3 |
```

If the input had been `5 …`, the very same code would have made room for 5. That's the whole point.

---

## 🎯 Your turn, step 2: show a list backwards ✍️

The last piece of the challenge: showing numbers in **reverse**, with spaces **between** them (but not after the last one).

To go backwards, count down: start at the last index (`n - 1`), keep going while `i >= 0`, and step with `i--`.

To put spaces only **between** numbers: after showing each number, show a space **if `i > 0`** (meaning there's still another one coming).

```write
The starter has 3 numbers. Show them backwards on one line, so the screen shows `3 2 1`.

1. `for (int i = 2; i >= 0; i--) {`
2. Inside: `printf("%d", nums[i]);`
3. Inside: `if (i > 0) { printf(" "); }`
4. Close the loop with `}`
5. After the loop: `printf("\n");`
=== starter
#include <stdio.h>

int main(void) {
    int nums[3] = {1, 2, 3};

    return 0;
}
=== expected
3 2 1
=== solution
#include <stdio.h>

int main(void) {
    int nums[3] = {1, 2, 3};
    for (int i = 2; i >= 0; i--) {
        printf("%d", nums[i]);
        if (i > 0) {
            printf(" ");
        }
    }
    printf("\n");

    return 0;
}
```

Put the step-through and step 2 together, and you have the challenge. (In the challenge, the last index is `n - 1` instead of 2.)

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

## Quick check

```quiz
What's a memory leak?
- Reading past the end of an array
- Using a variable before giving it a value
* Asking for heap memory and never freeing it
- A pointer that holds `NULL`
? Correct! Heap memory stays reserved until you free it. Memory that's never freed is "leaked" and can't be used for the rest of the program.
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

Stuck? Press **💡 Hint** for the next line to type.

---

## Lesson 19 complete! 🎉

What you learned:

- **Stack:** automatic memory for normal boxes. Sizes are fixed ahead of time.
- **Heap:** memory you ask for while the program runs, any size you need.
- **`malloc(n * sizeof(int))`** asks for room for n ints and hands back its address.
- Always check for **`NULL`**, and **`free`** the memory when you're done.
- Count **backwards** with `i = n - 1; i >= 0; i--`.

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
