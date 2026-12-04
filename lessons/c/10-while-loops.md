# Lesson 10: Repeating with while

Say you want to count down from 5 to 1. You could write five `printf` lines. But what about counting down from 1,000? Loops repeat code for you.

By the end of this lesson, you will:

- repeat code with a `while` loop
- use a counter to control how many times it runs
- avoid the never-ending loop

---

## A loop is a holding pattern

In a holding pattern, you fly the same racetrack over and over **while** you wait for clearance. Once cleared, you leave.

A `while` loop works the same way. It repeats a block of code **while** a condition is true, and stops as soon as the condition is false.

```c
while (condition) {
    // this repeats as long as the condition is true
}
```

---

## Counting down

```c
int count = 5;

while (count > 0) {
    printf("%d\n", count);
    count--;            // subtract one
}
printf("Liftoff!\n");
```

Output:

```text
5
4
3
2
1
Liftoff!
```

---

## Tracing it step by step

Each pass through the loop is called an **iteration**.

1. `count` is 5. Is 5 > 0? Yes, so display 5, then count becomes 4.
2. Is 4 > 0? Yes, so display 4, then count becomes 3.
3. …and so on down to 1…
4. count becomes 0. Is 0 > 0? **No**, so the loop ends.
5. The program continues after the loop and displays `Liftoff!`.

The condition is checked **before** every pass, including the first.

---

## Quick check

```quiz
How many times does this loop run?  int n = 1; while (n <= 3) { printf("Hi\n"); n++; }
- 2
* 3
- 4
- It never stops
? Right. It runs with n = 1, 2, and 3. When n becomes 4, the condition 4 <= 3 is false and the loop ends.
```

---

## The never-ending loop

What if the condition never becomes false?

```c
int count = 5;
while (count > 0) {
    printf("%d\n", count);
    // oops: forgot count--
}
```

`count` stays 5 forever, so the loop never stops. This is called an **infinite loop**.

In Code Hangar, the remote computer stops your program after a few seconds, so nothing breaks. On a normal computer, you'd stop it by pressing Ctrl+C.

**Rule:** something inside the loop must eventually make the condition false.

---

## Counting up

Loops can count in either direction:

```c
int lap = 1;
while (lap <= 3) {
    printf("Lap %d\n", lap);
    lap++;
}
```

Output:

```text
Lap 1
Lap 2
Lap 3
```

---

## Quick check

```quiz
What's missing that would make this an infinite loop?  int x = 0; while (x < 10) { printf("%d\n", x); }
- A semicolon after while
* Something that changes x, like x++
- An else block
- A second condition
? Correct. Nothing inside the loop changes x, so x < 10 stays true forever. Adding x++ inside the braces fixes it.
```

---

## Exercise: countdown

Write a countdown from 5 to 1, followed by `Liftoff!`. The output must be exactly:

```expected
5
4
3
2
1
Liftoff!
```

**How:**

1. Create an `int` called `count` starting at 5.
2. Write a `while` loop that runs while `count > 0`.
3. Inside the loop: display `count` with `%d\n`, then subtract one with `count--;`.
4. After the loop's closing brace, display `Liftoff!`.

Then try counting down from 10 instead.

---

## Lesson 10 complete

Here are the new words:

- **Loop:** code that repeats.
- **`while`:** repeats a block as long as its condition is true.
- **Iteration:** one pass through a loop.
- **Infinite loop:** a loop whose condition never becomes false. Something inside must change it.

**Next up:** the `for` loop, a tidier way to count.
