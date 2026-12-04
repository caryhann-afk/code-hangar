# Lesson 15: Arrays

What if you need to store the altitude at five waypoints? Five separate variables (`alt1`, `alt2`…) gets messy fast, and impossible with 500. An **array** holds a whole list under one name.

By the end of this lesson, you will:

- create an array and fill it with values
- read and change a single item by its position
- loop through an array to find the highest value

---

## An array is a row of boxes

A variable is one labeled box. An array is a **row** of boxes with one label, where each box has a number.

```c
int altitudes[5] = {3000, 4500, 9500, 6000, 2500};
```

- **`int`**: every box holds a whole number.
- **`altitudes`**: the name of the whole row.
- **`[5]`**: how many boxes. This can't change later.
- **`{...}`**: the starting values, in order.

---

## Counting starts at 0

Each box is reached by its **index** (position number), in square brackets. In C, **the first index is 0**, not 1.

| Index | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| Value | 3000 | 4500 | 9500 | 6000 | 2500 |

```c
printf("%d\n", altitudes[0]);   // 3000, the first item
printf("%d\n", altitudes[4]);   // 2500, the last item
altitudes[1] = 5000;            // change the second item
```

An array of 5 has indexes 0 through 4. There is no `altitudes[5]`.

---

## Quick check

```quiz
int legs[4] = {12, 30, 18, 25};  What is legs[2]?
- 30
* 18
- 12
- 25
? Right. Indexes start at 0, so legs[0] is 12, legs[1] is 30, and legs[2] is 18.
```

---

## Arrays and for loops work together

A `for` loop's counter makes a perfect index:

```c
int altitudes[5] = {3000, 4500, 9500, 6000, 2500};

for (int i = 0; i < 5; i++) {
    printf("Waypoint %d: %d feet\n", i + 1, altitudes[i]);
}
```

The loop runs with `i` = 0, 1, 2, 3, 4, which is exactly every index. Note the condition is `i < 5`, not `i <= 5`.

(`i + 1` is only there so the display says "Waypoint 1" for people, who count from 1.)

---

## Going past the end

C does **not** stop you from using an index that doesn't exist:

```c
int a[5];
a[7] = 100;    // no error from the compiler!
```

This writes into memory that belongs to something else. The program might crash, or quietly behave strangely later. This is one of the most famous sources of bugs, and security holes, in C.

**Rule:** an array of size N has indexes 0 through N − 1. Stay inside them.

---

## Finding the highest value

A classic pattern: assume the first item is the highest, then check each of the others.

```c
int highest = altitudes[0];

for (int i = 1; i < 5; i++) {
    if (altitudes[i] > highest) {
        highest = altitudes[i];
    }
}
```

After the loop, `highest` holds the largest value. Like scanning a row of gauges and remembering the biggest reading so far.

---

## Quick check

```quiz
For an array declared as int speeds[10], what is the last valid index?
- 10
* 9
- 11
- 1
? Correct. Indexes start at 0, so 10 items use indexes 0 through 9. speeds[10] would be past the end.
```

---

## Exercise: highest waypoint

The starter code has an array of five altitudes. Find the highest and display exactly:

```expected
Highest: 9500 feet
```

**How:**

1. Create `int highest` and set it to `altitudes[0]`.
2. Loop with `i` from 1 while `i < 5`.
3. Inside, if `altitudes[i]` is greater than `highest`, put it in `highest`.
4. After the loop, display the result.

Then move 9500 to a different position in the array and run it again. It should still find it.

---

## Lesson 15 complete

Here are the new words:

- **Array:** a fixed-size row of values of the same type, under one name.
- **Index:** a position in the array, in square brackets. **Starts at 0.**
- **Out of bounds:** using an index past the end. C won't stop you, so be careful.

**Next up:** strings, which are arrays of characters.
