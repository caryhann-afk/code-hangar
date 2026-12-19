# Lesson 11: Counting with for 🔢

## 🎯 What you'll learn

A drone climbs 3 meters every second. By the end of this lesson, you'll write a program that shows its altitude for each of the first 5 seconds:

```text
Second 1: 3 m
Second 2: 6 m
Second 3: 9 m
Second 4: 12 m
Second 5: 15 m
```

To do it, you'll learn `for`, the loop programmers use most when they need to **count**.

The plan:

1. See why counting with `while` is easy to mess up.
2. Meet `for`, which fixes that.
3. Step through a `for` loop one line at a time.
4. Write small counting loops yourself.
5. Write the climb table.

---

## The problem: three parts, three places

In Lesson 10 you counted with `while`. Every counting loop needs three parts:

1. **Start:** make the counter (`int i = 1;`)
2. **Keep going while:** the question (`i <= 5`)
3. **Step:** change the counter each time (`i++`)

With `while`, those three parts end up in three different places:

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

The step is down at the bottom of the loop, far from the question. Forget it, and you get the loop that never ends from Lesson 10. Counting is so common that C has a better way.

---

## 🆕 Meet the word: `for`

- **What it means:** "**for** each count from here to there." Like "do 10 push-ups: *for* each number from 1 to 10, do one."
- **Kind of word:** a C keyword, built in like `while`.
- **Why it exists:** it puts all three parts of a counting loop on **one line**, so you can't forget one.
- **Read it out loud:**

```c
for (int i = 1; i <= 5; i++) {
    printf("%d\n", i);
}
```

→ "**For** `i` starting at 1, as long as `i` is 5 or less, adding 1 each time: show `i`."

Same three parts as the `while` version, in the same order, separated by **semicolons**:

| Part | `while` version | In the `for` line |
| --- | --- | --- |
| Start | `int i = 1;` above the loop | `int i = 1;` |
| Keep going while | `while (i <= 5)` | `i <= 5;` |
| Step | `i++;` at the bottom | `i++` |

`for` doesn't do anything `while` can't. It's just a tidier way to write a counting loop.

```quiz
In `for (int i = 1; i <= 5; i++)`, which part is the step?
- `int i = 1`
- `i <= 5`
* `i++`
- `for`
? Right! i++ is the step: it runs after each trip around the loop and adds 1 to i.
```

---

## 🎯 Goal: count from 1 to 3

Let's watch a small `for` loop run. We want the screen to show:

```text
1
2
3
Done
```

The plan in plain English:

1. **For** a counter `i` that starts at 1, as long as `i` is 3 or less, adding 1 each time:
    - show `i`
2. Then show **Done**.

The order is the tricky part, so watch it closely in the next step: the **start** happens once, then it's **question → inside → step**, over and over.

---

## Step through it 👣

Tap **Next** to run the loop one step at a time.

```walk
for (int i = 1; i <= 3; i++) {
    printf("%d\n", i);
}
printf("Done\n");
===
1 | First, the **start** part runs, just once: make a box named `i` and put 1 in it. | i = 1 |
1 | Now the **question**: is `i <= 3`? 1 is, so **yes**. Go inside the braces. | i = 1 |
2 | Show `i`. | i = 1 | 1
1 | At the end of the braces, the **step** runs: `i++` adds 1. Then it asks the question again: is 2 <= 3? **Yes**. | i = 2 | 1
2 | Show 2. | i = 2 | 1\n2
1 | Step: `i` becomes 3. Question: is 3 <= 3? **Yes** (3 equals 3, and `<=` means "less than or equal to"). | i = 3 | 1\n2
2 | Show 3. | i = 3 | 1\n2\n3
1 | Step: `i` becomes 4. Question: is 4 <= 3? **No!** The loop is over. | i = 4 | 1\n2\n3
4 | The program carries on after the loop. (The `i` box was made in the `for` line, so it only exists inside the loop. It's gone now.) | | 1\n2\n3\nDone
```

So the order is: **start** once, then **question → inside → step**, repeat, until the question says no.

---

## Quick check

```quiz
What does this show?
> for (int i = 0; i < 3; i++) {
>     printf("%d ", i);
> }
- 1 2 3
* 0 1 2
- 0 1 2 3
- 3 2 1
? Right! i starts at 0, and the loop keeps going while i < 3, so i is 0, 1, then 2. When i hits 3, the question is no, and it stops.
```

---

## Counters can have any name

`i` is the classic name for a counter (short for "index"). But you can use any name that makes the code clearer. A quadcopter has 4 motors, so checking each one could look like this:

```c
for (int motor = 1; motor <= 4; motor++) {
    printf("Motor %d: OK\n", motor);
}
```

→ "For each motor from 1 to 4, show *Motor (number): OK*."

## Find the bug 🐛

This loop won't build. What's wrong?

```bug
!for (int i = 1, i <= 5, i++) {
    printf("%d\n", i);
}
? The three parts of a for loop are separated by semicolons, not commas: for (int i = 1; i <= 5; i++)
```

---

## Counting by other steps

The step doesn't have to be `i++`. It can be any change:

- `n += 10` counts by tens: 10, 20, 30…
- `i--` counts **down**: 10, 9, 8…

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

(Start at 2. Each step adds 2. It stops after 8, because 10 <= 8 is no.)

## Fill in the blanks ✏️

Make the loop count from 1 up to 5.

```blanks
for (int i = [[1]]; i [[<=]] 5; i[[++]]) {
    printf("%d\n", i);
}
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

What you learned:

- **`for`** puts the three parts of a counting loop on one line: start; keep going while; step.
- The order it runs in: **start** once, then **question → inside → step**, over and over.
- A counter can have any name. `i` is the classic one.
- You can show two numbers with one `printf`, and do math right in the list, like `3 * i`.

Match the parts of a for loop:

```match
int i = 1 = The start: runs once at the beginning
i <= 5 = The question: keep going while it's true
i++ = The step: runs after each trip
3 * i = Math worked out right inside printf
```

**Next up:** stopping a loop early, and adding up numbers as they come in.
