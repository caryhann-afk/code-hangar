# Lesson 15: Arrays 📋

A drone checks its altitude over and over during a flight. What if you need to keep the last five readings? Five separate variables (`alt1`, `alt2`…) gets messy fast, and impossible with 500. An **array** holds a whole list under one name.

By the end of this lesson, you'll:

- create an array and fill it with values
- read and change one item by its position
- loop through an array to find the highest altitude 🏔️

---

## An array is a row of boxes

A variable is one labeled box. An array is a **row** of boxes with one label, where each box has a number. Like a row of school lockers.

```c
int altitudes[5] = {12, 48, 117, 86, 20};
```

- **`int`**: every box holds a whole number.
- **`altitudes`**: the name of the whole row.
- **`[5]`**: how many boxes. This can't change later.
- **`{...}`**: the starting values, in order.

---

## Counting starts at 0 (yes, really)

Each box is reached by its **index** (position number) in square brackets. In C, **the first index is 0**, not 1.

| Index | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| Value | 12 | 48 | 117 | 86 | 20 |

```c
// 12, the first item
printf("%d\n", altitudes[0]);
// 20, the last item
printf("%d\n", altitudes[4]);
// change the second item
altitudes[1] = 50;
```

An array of 5 has indexes 0 through 4. There is no `altitudes[5]`. This feels weird at first, and then you get used to it.

---

## Quick check

```quiz
int pets[4] = {12, 30, 18, 25};  What is pets[2]?
- 30
* 18
- 12
- 25
? Right! Indexes start at 0, so pets[0] is 12, pets[1] is 30, and pets[2] is 18.
```

---

## Arrays and for loops are best friends

A `for` loop's counter makes a perfect index:

```c
int altitudes[5] = {12, 48, 117, 86, 20};

for (int i = 0; i < 5; i++) {
    printf("Reading %d: %d m\n", i + 1, altitudes[i]);
}
```

The loop runs with `i` = 0, 1, 2, 3, 4, which hits every index exactly. Notice the condition is `i < 5`, not `i <= 5`.

(The `i + 1` is just so the display says "Reading 1" for humans, who count from 1.)

---

## Try it: array playground ▶

Change the numbers, change an item with `nums[2] = 99;`, or add up the whole array.

```try
#include <stdio.h>

int main(void) {
    int nums[5] = {4, 8, 15, 16, 23};
    for (int i = 0; i < 5; i++) {
        printf("nums[%d] = %d\n", i, nums[i]);
    }
    return 0;
}
```

---

## Going past the end ⚠️

C does **not** stop you from using an index that doesn't exist:

```c
int a[5];
a[7] = 100;    // no error from the compiler!
```

This writes into memory that belongs to something else. The program might crash, or act weird later for no obvious reason. This is one of the most famous sources of bugs (and hacks) in C.

**Rule:** an array of size N has indexes 0 through N − 1. Stay inside them.

---

## Finding the highest

A classic pattern: assume the first item is the highest, then check each of the others.

```c
int highest = altitudes[0];

for (int i = 1; i < 5; i++) {
    if (altitudes[i] > highest) {
        highest = altitudes[i];
    }
}
```

After the loop, `highest` holds the biggest value. It's like flipping through cards and remembering the best one you've seen so far.

---

## Quick check

```quiz
For an array declared as int nums[10], what's the last valid index?
- 10
* 9
- 11
- 1
? Correct! Indexes start at 0, so 10 items use 0 through 9. nums[10] would be past the end.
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

---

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

## Fill in the blanks ✏️

Add up every item in the array.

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

---

## Lesson 15 complete! 🎉

New words:

- **Array:** a fixed-size row of values of the same type, under one name.
- **Index:** a position in the array, in square brackets. **Starts at 0.**
- **Out of bounds:** using an index past the end. C won't stop you, so be careful.

Match them up:

```match
array = A row of values under one name
index = A position number in square brackets
nums[0] = The first item
nums[4] = The last item in an array of 5
out of bounds = Using an index past the end
```

**Next up:** strings, which are arrays of letters.
