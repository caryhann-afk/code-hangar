# Lesson 11: Counting with for 🔢

Most loops count: 1 to 10, every motor on a drone, every waypoint on a route. The `for` loop puts all the counting pieces on one line, so they're harder to forget.

By the end of this lesson, you'll:

- write a `for` loop
- add up numbers with a loop
- print a climb table for a drone

---

## 🆕 Meet the word: `for`

- **What it means:** "**for** each count from here to there." Like "do 10 push-ups: *for* each number from 1 to 10, do one."
- **Kind of word:** a C keyword, built in like `while`.
- **Why it exists:** in Lesson 10, counting with `while` took three separate lines (make the counter, check it, change it), and it was easy to forget one and get a loop that never ends. Counting is so common that C has a special word that keeps all three parts in **one line**.
- **Read it out loud:** `for (int i = 1; i <= 5; i++)` → "**For** `i` starting at 1, as long as `i` is 5 or less, adding 1 each time…"

`for` doesn't do anything `while` can't. It's a tidier way to write a counting loop.

---

## The three parts of counting

Every counting loop needs three things:

1. **Start:** where the counter begins (`int i = 1`)
2. **Keep going while:** the condition (`i <= 5`)
3. **Step:** how the counter changes each time (`i++`)

Here's counting from 1 to 5 the Lesson 10 way, with `while`. The three parts are on three separate lines:

```c
// 1. start
int i = 1;
// 2. keep going while
while (i <= 5) {
    printf("%d\n", i);
    // 3. step
    i++;
}
```

And here's the exact same loop with `for`. The same three parts, squeezed into one line, separated by semicolons:

```c
for (int i = 1; i <= 5; i++) {
    printf("%d\n", i);
}
```

Both show 1 through 5, each on its own line. Match them up: `int i = 1` is the start, `i <= 5` is keep-going-while, `i++` is the step.

---

## Reading a for loop

```c
for (start; keep going while; step) {
    body
}
```

What happens, in order:

1. Run **start** once.
2. Check **keep going while**. If it's false, the loop is over.
3. Run the **body**.
4. Run **step**.
5. Go back to 2.

The two semicolons inside the parentheses separate the three parts. They're required.

---

## Why i?

`i` is the classic name for a loop counter (short for "index"). You'll see it everywhere. You can use any name, like `motor` or `waypoint`, if that's clearer.

A quadcopter has 4 motors, so checking each one is a perfect `for` loop:

```c
for (int motor = 1; motor <= 4; motor++) {
    printf("Motor %d: OK\n", motor);
}
```

The counter made in the `for` line only exists inside the loop. Once the loop ends, `i` is gone.

---

## Quick check

```quiz
What does this display?  for (int i = 0; i < 3; i++) { printf("%d ", i); }
- 1 2 3
* 0 1 2
- 0 1 2 3
- 3 2 1
? Right! i starts at 0 and the loop runs while i < 3, so i is 0, 1, then 2. When i hits 3, the condition is false and the loop stops.
```

---

## Adding things up

A super common pattern: keep a running **total** and add to it each time around.

```c
int total = 0;

for (int i = 1; i <= 4; i++) {
    // add i to the total
    total += i;
}
printf("Total: %d\n", total);
```

Each trip adds the next number: 0+1 = 1, then 3, then 6, then 10. It displays `Total: 10`.

Always start the total at 0. A variable you forget to set starts with random leftover junk in it.

---

## Try it: running total ▶

This adds up 1 through 5. Change the 5 to 100 and see how fast the computer does it.

```try
#include <stdio.h>

int main(void) {
    int total = 0;
    for (int i = 1; i <= 5; i++) {
        total += i;
    }
    printf("Total: %d\n", total);
    return 0;
}
```

---

## Counting by other steps

The step doesn't have to be `i++`:

```c
for (int n = 10; n <= 50; n += 10) {
    // altitude checkpoints: 10, 20, 30, 40, 50
    printf("%d\n", n);
}

for (int i = 10; i > 0; i--) {
    // counts down from 10
    printf("%d\n", i);
}
```

---

## Quick check

```quiz
What's in total afterward?  int total = 0; for (int i = 1; i <= 3; i++) { total += i * 2; }
- 6
* 12
- 3
- 18
? Correct! It adds 1×2, then 2×2, then 3×2: 2 + 4 + 6 = 12.
```

---

## Predict it 🔮

Look closely at the start, the condition, and the step.

```predict
#include <stdio.h>

int main(void) {
    for (int i = 2; i <= 8; i += 2) {
        printf("%d ", i);
    }
    printf("\n");
    return 0;
}
===
2 4 6 8
```

---

## Fill in the blanks ✏️

Make the loop count from 1 up to 5.

```blanks
for (int i = [[1]]; i [[<=]] 5; i[[++]]) {
    printf("%d\n", i);
}
```

---

## Find the bug 🐛

This loop won't compile. What's wrong?

```bug
!for (int i = 1, i <= 5, i++) {
    printf("%d\n", i);
}
? The three parts of a for loop are separated by semicolons, not commas: for (int i = 1; i <= 5; i++)
```

---

## Your turn, step 1: write a loop ✍️

So far you've read loops. Now you'll write them. These three steps each build one piece of the challenge at the end of this lesson, so by the time you get there, you'll have done every part of it once already.

Type your code in the box, then press **Run & check**. Stuck? **💡 Hint** shows the next line to type.

```write
Write a `for` loop that shows the numbers **1 to 5**, one per line.

1. Start the loop with: `for (int i = 1; i <= 5; i++) {`
2. Inside it, show `i` with: `printf("%d\n", i);`
3. Close the loop with `}`.
=== starter
#include <stdio.h>

int main(void) {
    // Write your for loop here.

    return 0;
}
=== expected
1
2
3
4
5
=== solution
#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 5; i++) {
        printf("%d\n", i);
    }

    return 0;
}
```

---

## Two numbers in one printf

Remember `printf("Motors: %d, Satellites: %d\n", motors, satellites);` from Lesson 4? Each `%d` is a slot, and the values after the comma fill the slots **in order**.

```c
int i = 2;
// Second 2: 6 m
printf("Second %d: %d m\n", i, 3 * i);
```

- The first `%d` gets `i`, which is 2.
- The second `%d` gets `3 * i`, which is 6. You can do math right in the list.

## Your turn, step 2 ✍️

```write
The starter sets `i` to 2. Show exactly `Second 2: 6 m`, using `i` for the first number and `3 * i` for the second.

Use the pattern `"Second %d: %d m\n"`.
=== starter
#include <stdio.h>

int main(void) {
    int i = 2;
    // Show:  Second 2: 6 m

    return 0;
}
=== expected
Second 2: 6 m
=== solution
#include <stdio.h>

int main(void) {
    int i = 2;
    printf("Second %d: %d m\n", i, 3 * i);

    return 0;
}
```

---

## Your turn, step 3: put them together ✍️

Now combine steps 1 and 2: put the `printf` from step 2 **inside** a loop, so it runs once for each second.

This drone is slower. It climbs **2 meters** every second, and we want the first **3** seconds.

```write
Show exactly these three lines, using a `for` loop:

- `Second 1: 2 m`
- `Second 2: 4 m`
- `Second 3: 6 m`

Loop `i` from 1 to 3. Inside, use the `printf` from step 2, but with `2 * i`.
=== starter
#include <stdio.h>

int main(void) {
    // Loop i from 1 to 3.
    // Inside the loop, show:  Second i: (2 * i) m

    return 0;
}
=== expected
Second 1: 2 m
Second 2: 4 m
Second 3: 6 m
=== solution
#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 3; i++) {
        printf("Second %d: %d m\n", i, 2 * i);
    }

    return 0;
}
```

That's the whole challenge in miniature. The real one is the same idea with a faster drone and more seconds. You've got this. 🚀

---

## Exercise: climb table 📈

A drone climbs 3 meters every second. Use a `for` loop to display its altitude for the first 5 seconds. The output must be exactly:

```expected
Second 1: 3 m
Second 2: 6 m
Second 3: 9 m
Second 4: 12 m
Second 5: 15 m
```

**How:**

1. Write a `for` loop where `i` goes from 1 to 5.
2. Inside, display `i` and `3 * i` with this pattern: `"Second %d: %d m\n"`.

Match the spaces exactly: one after the colon, and one before the `m`.

Then try a faster climb, like 5 meters per second, or go all the way to 20 seconds. The computer does it instantly. 😎

---

## Lesson 11 complete! 🎉

New words:

- **`for` loop:** a loop with start, condition, and step on one line.
- **Counter:** the variable that changes each trip, often named `i`.
- **Running total:** a variable that starts at 0 and gets added to each trip.

Match the parts of a for loop:

```match
int i = 1 = The start: runs once at the beginning
i <= 5 = The condition: keep going while true
i++ = The step: runs after each trip
total = 0 = Starting a running total
```

**Next up:** stopping a loop early, and adding up a list of numbers.
