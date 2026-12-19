# Lesson 15: Arrays 📋

## 🎯 What you'll learn

A drone checks its altitude over and over during a flight. By the end of this lesson, you'll take a list of five readings and find the highest one:

```text
Max altitude: 117 m
```

To do it, you'll learn **arrays**: a way to keep a whole list of numbers under one name.

The plan:

1. See why separate variables don't work for lists.
2. Learn how to make an array and reach each item.
3. Use a `for` loop to visit every item.
4. Step through the "find the highest" trick.
5. Write small array programs, then the challenge.

---

## The problem: too many boxes

Say you want to keep the last five altitude readings. With what you know, you'd make five boxes:

```c
int alt1 = 12;
int alt2 = 48;
int alt3 = 117;
int alt4 = 86;
int alt5 = 20;
```

That's already messy. Now imagine 500 readings. You can't type 500 names, and you can't loop over them, because a loop can't go "alt1, alt2, alt3…" by itself.

You need **one** name for the whole list, with a way to say "item number 3."

---

## An array is a row of boxes

A variable is one labeled box. An **array** is a **row** of boxes with one label, where each box has a number. Like a row of school lockers.

```c
int altitudes[5] = {12, 48, 117, 86, 20};
```

→ "Make a row of **5** whole-number boxes named `altitudes`, filled with 12, 48, 117, 86, and 20."

- **`int`**: every box holds a whole number.
- **`altitudes`**: the name of the whole row. You make it up.
- **`[5]`**: how many boxes. This can't change later.
- **`{...}`**: the starting values, in order.

---

## Counting starts at 0 (yes, really)

You reach one box by its **index** (position number) in square brackets. In C, **the first index is 0**, not 1.

| Index | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| Value | 12 | 48 | 117 | 86 | 20 |

- `altitudes[0]` is 12, the **first** item.
- `altitudes[4]` is 20, the **last** item.
- `altitudes[1] = 50;` changes the second item to 50.

An array of 5 has indexes **0 through 4**. There is no `altitudes[5]`. This feels weird at first, and then you get used to it.

```quiz
What is `pets[2]`?
> int pets[4] = {12, 30, 18, 25};
- 30
* 18
- 12
- 25
? Right! Indexes start at 0, so pets[0] is 12, pets[1] is 30, and pets[2] is 18.
```

---

## Arrays and for loops are best friends

Here's why arrays are so useful: the index can be a **variable**. So a `for` loop's counter can visit every box:

```c
for (int i = 0; i < 5; i++) {
    printf("%d\n", altitudes[i]);
}
```

→ "For `i` from 0 while `i` is less than 5: show box number `i`."

`i` is 0, 1, 2, 3, 4, which hits every index exactly once. Notice the question is `i < 5`, not `i <= 5`, because there's no box 5.

## 🎯 Your turn, step 1: show every item ✍️

```write
The starter has an array of 4 numbers. Write a `for` loop that shows each one on its own line.

1. `for (int i = 0; i < 4; i++) {`
2. Inside: `printf("%d\n", nums[i]);`
3. Close the loop with `}`
=== starter
#include <stdio.h>

int main(void) {
    int nums[4] = {7, 14, 21, 28};
    // Write your for loop here.

    return 0;
}
=== expected
7
14
21
28
=== solution
#include <stdio.h>

int main(void) {
    int nums[4] = {7, 14, 21, 28};
    for (int i = 0; i < 4; i++) {
        printf("%d\n", nums[i]);
    }

    return 0;
}
```

---

## Going past the end ⚠️

C does **not** stop you from using an index that doesn't exist. Writing `a[7] = 100;` into an array of 5 gives **no error**. It quietly writes into memory that belongs to something else. The program might crash, or act weird later for no obvious reason. This is one of the most famous sources of bugs (and hacks) in C.

**Rule:** an array of size N has indexes 0 through N − 1. Stay inside them.

## Find the bug 🐛

The array has 5 items. One line makes the loop go one step too far.

```bug
int altitudes[5] = {10, 20, 30, 40, 50};
!for (int i = 0; i <= 5; i++) {
    printf("%d\n", altitudes[i]);
}
? With <= 5 the loop also uses altitudes[5], which is past the end. An array of 5 has indexes 0 to 4, so use i < 5.
```

---

## 🎯 Goal: find the highest number

Now the trick for the challenge. How would *you* find the highest number in a list by hand? You'd probably flip through the list, remembering the **biggest one you've seen so far**.

The plan in plain English:

1. Start by assuming the **first** item is the highest. Put it in a box called `highest`.
2. **For** each of the other items:
    - **if** it's bigger than `highest`, it becomes the new `highest`
3. When you've looked at them all, `highest` holds the biggest.

Plan → code:

| Plan | Code |
| --- | --- |
| Assume the first is highest | `int highest = nums[0];` |
| For each of the others | `for (int i = 1; i < 4; i++) {` |
| If it's bigger | `if (nums[i] > highest) {` |
| It's the new highest | `highest = nums[i];` |

The loop starts at `i = 1`, because item 0 is already in `highest`.

---

## Step through it 👣

Here's the trick on a short list of 4. Watch `highest` change. Tap **Next**.

```walk
int nums[4] = {30, 80, 50, 90};
int highest = nums[0];
for (int i = 1; i < 4; i++) {
    if (nums[i] > highest) {
        highest = nums[i];
    }
}
printf("Highest: %d\n", highest);
===
1 | Make the array: box 0 is 30, box 1 is 80, box 2 is 50, box 3 is 90. | |
2 | Assume the first one is the highest so far. | highest = 30 |
3 | Start the loop at `i = 1`. Is 1 < 4? Yes. | highest = 30, i = 1 |
4 | Is `nums[1]` (80) bigger than 30? **Yes.** | highest = 30, i = 1 |
5 | 80 is the new highest. | highest = 80, i = 1 |
3 | Step: `i` is 2. Is 2 < 4? Yes. | highest = 80, i = 2 |
4 | Is `nums[2]` (50) bigger than 80? **No.** Skip. `highest` stays 80. | highest = 80, i = 2 |
3 | Step: `i` is 3. Is 3 < 4? Yes. | highest = 80, i = 3 |
4 | Is `nums[3]` (90) bigger than 80? **Yes.** | highest = 80, i = 3 |
5 | 90 is the new highest. | highest = 90, i = 3 |
3 | Step: `i` is 4. Is 4 < 4? **No.** The loop is over. | highest = 90 |
8 | Show it. | highest = 90 | Highest: 90
```

---

## Quick check

```quiz
In the step-through, why does the loop start at `i = 1` instead of `i = 0`?
- Arrays start at 1
* Item 0 was already put into `highest`, so there's no need to check it
- Starting at 0 would cause an error
- It's a typo
? Right! highest already starts as nums[0], so comparing nums[0] to itself would be a wasted step. (Starting at 0 would still give the right answer, just with one extra check.)
```

---

## 🎯 Your turn, step 2: find the lowest ✍️

Same trick, flipped. This uses the exact pattern you'll need in the challenge.

```write
Find the **lowest** number in the array and show `Lowest: 3`.

1. `int lowest = nums[0];`
2. Loop `i` from 1 while `i < 4`.
3. Inside: if `nums[i]` is **smaller** (`<`) than `lowest`, put it in `lowest`.
4. After the loop: `printf("Lowest: %d\n", lowest);`
=== starter
#include <stdio.h>

int main(void) {
    int nums[4] = {9, 3, 7, 5};

    return 0;
}
=== expected
Lowest: 3
=== solution
#include <stdio.h>

int main(void) {
    int nums[4] = {9, 3, 7, 5};
    int lowest = nums[0];
    for (int i = 1; i < 4; i++) {
        if (nums[i] < lowest) {
            lowest = nums[i];
        }
    }
    printf("Lowest: %d\n", lowest);

    return 0;
}
```

---

## Predict it 🔮

Remember: counting starts at 0.

```predict
#include <stdio.h>

int main(void) {
    int a[4] = {5, 10, 15, 20};
    a[1] = a[0] + a[3];
    printf("%d %d\n", a[0], a[3]);
    printf("%d\n", a[1]);
    return 0;
}
===
5 20
25
```

## Fill in the blanks ✏️

Add up every item in the array, using a running total from Lesson 12.

```blanks
int total = 0;
for (int i = 0; i < 5; i++) {
    total [[+=]] nums[ [[i]] ];
}
```

---

## Exercise: highest altitude 🏔️

The starter code has an array of five altitude readings from a flight, in meters. Find the highest and display exactly:

```expected
Max altitude: 117 m
```

**How:**

1. Create `int highest` and set it to `altitudes[0]`.
2. Loop with `i` starting at 1, while `i < 5`.
3. Inside, if `altitudes[i]` is bigger than `highest`, put it in `highest`.
4. After the loop, display the result.

Then move 117 to a different spot in the array and run it again. It should still find it.

Stuck? Press **💡 Hint** for the next line to type.

---

## Lesson 15 complete! 🎉

What you learned:

- An **array** is a row of boxes under one name: `int altitudes[5] = {...};`
- You reach a box by its **index** in square brackets. **The first index is 0.**
- A `for` loop's counter makes a perfect index for visiting every box.
- **"Biggest so far":** start with the first item, then keep whichever is bigger.
- **Out of bounds:** C won't stop you from going past the end, so be careful.

Match them up:

```match
array = A row of values under one name
index = A position number in square brackets
nums[0] = The first item
nums[4] = The last item in an array of 5
out of bounds = Using an index past the end
```

**Next up:** strings, which are arrays of letters.
