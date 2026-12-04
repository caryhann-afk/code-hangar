# Lesson 11: Counting with for

Most loops count: 1 to 10, every item in a list, every leg of a trip. The `for` loop puts all the counting pieces on one line, so they're harder to forget.

By the end of this lesson, you will:

- write a `for` loop
- add up numbers with a loop
- print a times table

---

## The three parts of counting

Every counting loop needs three things:

1. **Start:** where the counter begins (`int i = 1`)
2. **Keep going while:** the condition (`i <= 5`)
3. **Step:** how the counter changes each time (`i++`)

With `while`, those are spread across three lines. With `for`, they're together:

```c
for (int i = 1; i <= 5; i++) {
    printf("%d\n", i);
}
```

This displays 1 through 5, each on its own line.

---

## Reading a for loop

```c
for (start; keep going while; step) {
    body
}
```

The order of events:

1. Run **start** once.
2. Check **keep going while**. If false, the loop is over.
3. Run the **body**.
4. Run **step**.
5. Go back to 2.

The two semicolons inside the parentheses separate the three parts. They're required.

---

## Why i?

`i` is a traditional name for a loop counter (short for "index"). You'll see it everywhere. You can use any name, like `lap` or `leg`, when that's clearer.

The counter created in the `for` line only exists inside the loop. After the loop ends, `i` is gone.

---

## Quick check

```quiz
What does this display?  for (int i = 0; i < 3; i++) { printf("%d ", i); }
- 1 2 3
* 0 1 2
- 0 1 2 3
- 3 2 1
? Right. i starts at 0 and the loop runs while i < 3, so i is 0, 1, then 2. When i reaches 3, the condition is false and the loop stops.
```

---

## Adding things up

A very common pattern: keep a running **total** and add to it each time around.

```c
int total = 0;

for (int i = 1; i <= 4; i++) {
    total += i;            // add i to the total
}
printf("Total: %d\n", total);
```

Each pass adds the next number: 0+1 = 1, then 3, then 6, then 10. It displays `Total: 10`.

Always start the total at 0. A variable you forget to set starts with leftover garbage in it.

---

## Counting by other steps

The step doesn't have to be `i++`:

```c
for (int alt = 1000; alt <= 5000; alt += 1000) {
    printf("%d feet\n", alt);      // 1000, 2000, 3000, 4000, 5000
}

for (int i = 10; i > 0; i--) {
    printf("%d\n", i);             // counts down from 10
}
```

---

## Quick check

```quiz
What is in total afterward?  int total = 0; for (int i = 1; i <= 3; i++) { total += i * 2; }
- 6
* 12
- 3
- 18
? Correct. It adds 1×2, then 2×2, then 3×2: 2 + 4 + 6 = 12.
```

---

## Exercise: times table

Use a `for` loop to display the 7 times table, from 1 to 5. The output must be exactly:

```expected
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
```

**How:**

1. Write a `for` loop where `i` goes from 1 to 5.
2. Inside, display `i` and `7 * i` with this pattern: `"7 x %d = %d\n"`.

There's a space on both sides of the `x` and the `=`. Match them exactly.

Then try the 9 times table, or go up to 12.

---

## Lesson 11 complete

Here are the new words:

- **`for` loop:** a loop with start, condition, and step on one line.
- **Counter:** the variable that changes each pass, often named `i`.
- **Running total:** a variable that starts at 0 and gets added to each pass.

**Next up:** stopping a loop early, and reading a list of numbers.
