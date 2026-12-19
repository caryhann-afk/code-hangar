# Lesson 12: Steering Loops 🕹️

## 🎯 What you'll learn

A drone's route is made of several straight legs. A pilot types in the length of each leg, then types 0 to say "that's all." By the end of this lesson, you'll write a program that adds up every leg and shows the total:

```text
Total: 45 meters
```

The catch: the program doesn't know **how many** legs there will be. It just has to keep going until it sees the 0.

The plan:

1. Meet `break` and `continue`, which steer a loop from the inside.
2. Learn the **running total** trick for adding things up.
3. Learn `while (1)`, a loop that runs until you say stop.
4. Write small versions yourself.
5. Write the total-distance program.

---

## The problem: you don't always know when to stop

Every loop so far knew its stopping point ahead of time: "count to 5," "as long as count is above 0."

Real flying isn't like that:

- A drone keeps flying **until** its battery gets low, not for an exact number of minutes.
- A program reading a route keeps reading **until** the pilot types 0.

You need a way to stop a loop from the **inside**, the moment something happens.

---

## 🆕 Meet the words: `break` and `continue`

- **`break`** means "**stop the loop right now**," like breaking out of a line you were standing in.
- **`continue`** means "**skip the rest of this round and continue with the next one**."
- **Kind of word:** C keywords, built in.
- **Why they exist:** to steer a loop from the inside: leave early (the battery hit the failsafe level), or skip one round (a waypoint is blocked).
- **Read it out loud:** `if (battery < 20) { break; }` → "If the battery is below 20, stop looping."

```quiz
A drone is flying waypoints 1 to 5. Waypoint 3 is blocked, so it should skip just that one. Which word do you want?
- break
* continue
- while
- return
? Right! continue skips the rest of this round (waypoint 3) and moves on to the next one. break would end the whole route.
```

---

## Step through it: `break` 👣

This loop is set to count to 10, but a `break` stops it early. Tap **Next**.

```walk
for (int i = 1; i <= 10; i++) {
    if (i == 4) {
        break;
    }
    printf("%d\n", i);
}
printf("Done\n");
===
1 | Start: `i` is 1. Question: is 1 <= 10? Yes, go inside. | i = 1 |
2 | Is `i` equal to 4? No, so skip the braces of the `if`. | i = 1 |
5 | Show 1. | i = 1 | 1
1 | Step: `i` becomes 2. The same thing happens for 2 and 3: not 4, so they're shown. | i = 3 | 1\n2\n3
1 | Step: `i` becomes 4. Is 4 <= 10? Yes, go inside. | i = 4 | 1\n2\n3
2 | Is `i` equal to 4? **Yes!** Go inside the `if`. | i = 4 | 1\n2\n3
3 | `break`: leave the loop **right now**. The `printf` for 4 never runs, and 5 through 10 never happen. | i = 4 | 1\n2\n3
7 | The program carries on after the loop. | | 1\n2\n3\nDone
```

`continue` works the same way, except instead of leaving the loop, it jumps straight to the next round.

```quiz
What does this show?
> for (int i = 1; i <= 5; i++) {
>     if (i == 3) {
>         continue;
>     }
>     printf("%d ", i);
> }
- 1 2
* 1 2 4 5
- 1 2 3 4 5
- 3
? Right! When i is 3, continue skips the printf and jumps to the next round. The loop keeps going with 4 and 5.
```

---

## 🎯 Goal: add up numbers as they come in

To total up the legs, you need a way to **add things up** in a loop. The trick is called a **running total**:

1. Make a box called `total` and put **0** in it.
2. Each time a new number comes in, **add it to `total`**: `total += meters;`
3. When the loop is done, `total` holds the sum of everything.

It's like a scoreboard that starts at 0 and goes up each time someone scores.

Always start the total at 0. A box you forget to fill starts out holding leftover junk from memory.

---

## 🆕 Meet `while (1)`: a loop that waits for `break`

In C, **1 counts as true** and **0 counts as false**. So `while (1)` asks "is true true?" which is always yes. It means "**repeat forever**."

On its own, that's the loop that never ends. But paired with `break`, it means: **keep going until I say stop.**

The plan for adding up legs, in plain English:

1. Start `total` at 0.
2. Repeat forever:
    - read one number
    - if it's 0, **stop** (`break`)
    - otherwise, add it to `total`
3. Show the total.

---

## Step through it 👣

Here's that plan as code, with the input `4 6 0`. Tap **Next**.

```walk
int meters;
int total = 0;
while (1) {
    scanf("%d", &meters);
    if (meters == 0) {
        break;
    }
    total += meters;
}
printf("Total: %d\n", total);
===
1 | Make an empty box for each number as it's read. | meters = ? |
2 | Start the running total at 0. | meters = ?, total = 0 |
3 | `while (1)`: repeat forever (until a `break`). | meters = ?, total = 0 |
4 | Read the first number from the input: **4**. | meters = 4, total = 0 |
5 | Is it 0? No, so skip the `break`. | meters = 4, total = 0 |
8 | Add it to the total: 0 + 4. | meters = 4, total = 4 |
4 | Back to the top. Read the next number: **6**. | meters = 6, total = 4 |
8 | Not 0, so add it: 4 + 6. | meters = 6, total = 10 |
4 | Read the next number: **0**. | meters = 0, total = 10 |
5 | Is it 0? **Yes!** | meters = 0, total = 10 |
6 | `break`: leave the loop. The 0 never gets added. | meters = 0, total = 10 |
10 | Show the total. | meters = 0, total = 10 | Total: 10
```

---

## 🎯 Your turn, step 1: a running total ✍️

Start small: add up a fixed list with a `for` loop.

```write
Add up the numbers 1 through 4 and show `Total: 10`.

1. The starter already has `int total = 0;`
2. Write a `for` loop where `i` goes from 1 to 4.
3. Inside it, add `i` to the total: `total += i;`
4. After the loop, show it: `printf("Total: %d\n", total);`
=== starter
#include <stdio.h>

int main(void) {
    int total = 0;
    // Write your for loop here.

    return 0;
}
=== expected
Total: 10
=== solution
#include <stdio.h>

int main(void) {
    int total = 0;
    for (int i = 1; i <= 4; i++) {
        total += i;
    }
    printf("Total: %d\n", total);

    return 0;
}
```

---

## 🎯 Your turn, step 2: stop at 0 ✍️

Now the real pattern: keep reading until a 0 shows up. The input for this one is `2 3 0`.

```write input=2 3 0
Read numbers until a 0, add them up, and show `Total: 5`.

1. Write `while (1) {`
2. Inside: read a number with `scanf("%d", &n);`
3. Inside: `if (n == 0) {` then `break;` then `}`
4. Inside: add it with `total += n;`, then close the loop with `}`
5. After the loop: `printf("Total: %d\n", total);`
=== starter
#include <stdio.h>

int main(void) {
    int n;
    int total = 0;
    // Write your while (1) loop here.

    return 0;
}
=== expected
Total: 5
=== solution
#include <stdio.h>

int main(void) {
    int n;
    int total = 0;
    while (1) {
        scanf("%d", &n);
        if (n == 0) {
            break;
        }
        total += n;
    }
    printf("Total: %d\n", total);

    return 0;
}
```

That's the whole challenge in miniature. The real one uses `meters` and ends with the word "meters."

---

## Find the bug 🐛

This is supposed to stop when it reads a 0, but it never does. Which line?

```bug
while (1) {
    scanf("%d", &meters);
    if (meters == 0) {
!        continue;
    }
    total += meters;
}
? continue just skips to the next round, so the loop keeps going forever. To leave the loop, use break.
```

## Quick check

```quiz
In C, which of these counts as false?
- 1
- -1
* 0
- 100
? Correct! In C, 0 is false and any other number counts as true. That's why while (1) repeats until it hits a break.
```

---

## Exercise: total flight distance 🗺️

A drone's route is made of several straight legs. Write a program that reads the length of each leg one at a time and adds them up, stopping when it reads a `0`. Then display the total.

The input box has `15 22 8 0`. With that input, the output must be exactly:

```expected
Total: 45 meters
```

**How:**

1. Create `int meters;` and `int total = 0;`.
2. Write a `while (1)` loop.
3. Inside: read one number into `meters` with `scanf("%d", &meters);`. If it's 0, `break`. Otherwise add it to `total`.
4. After the loop, display the total.

Then try your own numbers, like `5 5 5 5 0`, and check the answer.

---

## Lesson 12 complete! 🎉

What you learned:

- **`break`** leaves a loop immediately. **`continue`** skips to the next round.
- **Running total:** start a box at 0, then add to it each time around.
- **`while (1)`** repeats forever, so it needs a `break` inside as the exit door.
- **Stop value:** a special input, like 0, that means "that's the end."

**Module 4 done!** You now know the core of almost every program ever written: variables, input, decisions, and loops. 💪

Match them up:

```match
break = Leaves the loop immediately
continue = Skips to the next trip around
while (1) = Repeat until something says stop
total += n = Adds n to the running total
0 = Counts as false in C
```

**Next up, Module 5:** functions, which let you name a chunk of code and reuse it.
