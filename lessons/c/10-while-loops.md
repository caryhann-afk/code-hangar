# Lesson 10: Repeating with while 🔁

## 🎯 What you'll learn

Before takeoff, a drone app counts down: **5, 4, 3, 2, 1, Liftoff!**

By the end of this lesson, you'll write that countdown yourself. Along the way you'll learn how to make a program **repeat** something, one of the most important ideas in all of programming. A flight controller does the same few jobs (read the sensors, adjust the motors) hundreds of times a second for the whole flight, and it's all done with repeating code.

The plan:

1. Meet `while`, the word that makes code repeat.
2. Watch a countdown run, one line at a time.
3. Write small loops yourself.
4. Learn the one mistake to avoid.
5. Write the full countdown.

---

## The problem: repeating yourself

Without a loop, a countdown looks like this:

```c
printf("5\n");
printf("4\n");
printf("3\n");
printf("2\n");
printf("1\n");
printf("Liftoff!\n");
```

That works for 5. But what about counting down from 100? Or checking a drone's battery every second for a whole 20-minute flight? You'd be typing thousands of lines.

Notice that the countdown is really the **same two jobs** over and over: *show the number, then make it one smaller*. A loop lets you write those two jobs **once** and have the computer repeat them.

---

## 🆕 Meet the word: `while`

- **What it means:** "**as long as**." It's the same *while* as in English: "*while* the light is green, keep driving."
- **Kind of word:** a C keyword, built in like `if`.
- **Why it exists:** to repeat code without typing it again and again.
- **Read it out loud:**

```c
while (battery > 20) {
    printf("Hovering\n");
}
```

→ "**As long as** the battery is above 20, keep showing *Hovering*."

`while` looks a lot like `if`, and that's on purpose. `if` asks its question **once**. `while` asks it **again and again**, running the code inside the braces each time the answer is yes. It stops the first time the answer is no.

```quiz
What does `while` mean in plain English?
* As long as
- Only once
- After that
- Never
? Right! while means "as long as." The code inside its braces repeats as long as the question in the parentheses is true.
```

---

## 🎯 Goal: a takeoff countdown

We want the screen to show:

```text
5
4
3
2
1
Liftoff!
```

Before writing code, here's the **plan in plain English**:

1. Start a counter at **5**.
2. **As long as** the counter is above 0:
    - show the counter
    - make the counter one smaller
3. When that's done, show **Liftoff!**

Each line of the plan turns into one line of code:

| Plan | Code |
| --- | --- |
| Start a counter at 5 | `int count = 5;` |
| As long as it's above 0… | `while (count > 0) {` |
| …show it | `printf("%d\n", count);` |
| …make it one smaller | `count--;` |
| (end of the repeating part) | `}` |
| Show Liftoff! | `printf("Liftoff!\n");` |

`count--` is the shortcut from Lesson 7 that subtracts 1. (`count++` adds 1.)

---

## Step through it 👣

Here's the plan as real code. Tap **Next** to run it one line at a time. Watch the highlighted line, the value in the `count` box, and what's on the screen.

```walk
int count = 5;
while (count > 0) {
    printf("%d\n", count);
    count--;
}
printf("Liftoff!\n");
===
1 | Make a box named `count` and put **5** in it. The countdown starts here. | count = 5 |
2 | The question: is `count` more than 0? It's 5, so **yes**. Go inside the braces. | count = 5 |
3 | Show `count` on the screen. | count = 5 | 5
4 | `count--` subtracts 1. | count = 4 | 5
5 | That's the end of the braces. Instead of moving on, a loop **jumps back up** to the question. | count = 4 | 5
2 | Is 4 more than 0? **Yes**, so go inside again. | count = 4 | 5
3 | Show 4. | count = 4 | 5\n4
4 | Subtract 1. | count = 3 | 5\n4
5 | End of the braces, so jump back up to the question again. | count = 3 | 5\n4
4 | Fast-forward: the same thing happens for 3, 2, and 1. Each time the number is shown, then made smaller. Now `count` is **0**. | count = 0 | 5\n4\n3\n2\n1
2 | Is 0 more than 0? **No!** So the loop is over. Skip past the closing brace. | count = 0 | 5\n4\n3\n2\n1
6 | The program carries on after the loop and shows Liftoff! 🚀 | count = 0 | 5\n4\n3\n2\n1\nLiftoff!
```

The key idea: at the closing brace `}`, a `while` loop **goes back up and asks its question again**. It only moves on when the answer is no.

---

## Quick check

```quiz
How many times does this loop show Hi?
> int n = 1;
> while (n <= 3) {
>     printf("Hi\n");
>     n++;
> }
- 2
* 3
- 4
- It never stops
? Right! It shows Hi with n = 1, 2, and 3. Then n becomes 4, the question 4 <= 3 is no, and the loop ends.
```

---

## 🎯 Your turn: a small loop

Now you write one. It's a smaller version of the countdown you'll write at the end.

```write
Make the screen show `3`, `2`, `1`, each on its own line, then `Go!`.

The starter already makes the counter. You write the loop:

1. `while (count > 0) {`
2. Inside: show `count` with `printf("%d\n", count);`
3. Inside: make it smaller with `count--;`
4. Close the loop with `}`, then show `Go!` with `printf("Go!\n");`
=== starter
#include <stdio.h>

int main(void) {
    int count = 3;
    // Write your while loop here.

    return 0;
}
=== expected
3
2
1
Go!
=== solution
#include <stdio.h>

int main(void) {
    int count = 3;
    while (count > 0) {
        printf("%d\n", count);
        count--;
    }
    printf("Go!\n");

    return 0;
}
```

---

## Predict it 🔮

Loops can count **up** too. The drone climbs 10 meters on each trip around this loop. What does the screen show?

```predict
#include <stdio.h>

int main(void) {
    int n = 1;
    while (n <= 4) {
        printf("%d ", n * 10);
        n++;
    }
    printf("\n");
    return 0;
}
===
10 20 30 40
```

(`n++` adds 1, so `n` goes 1, 2, 3, 4. When it becomes 5, the question `5 <= 4` is no, and the loop stops.)

---

## Put it in order 🧩

Build a loop that shows 1, 2, 3. Follow the plan: start the counter, ask the question, show it, change it, close the loop.

```order
int n = 1;
while (n <= 3) {
    printf("%d\n", n);
    n++;
}
```

---

## 🎯 The one mistake to avoid: a loop that never ends

What happens if you forget `count--`?

```c
int count = 5;
while (count > 0) {
    printf("%d\n", count);
}
```

`count` stays 5 forever. The question "is 5 more than 0?" is yes every single time, so the loop never stops. This is called an **infinite loop**.

**The rule:** something inside the loop has to change the thing the question checks, so the answer eventually becomes no.

In Code Hangar, the computer running your code stops it after a few seconds, so nothing breaks.

🚁 **Drone fact:** a flight controller's main loop is infinite *on purpose*. It runs from power-on to power-off: read the sensors, adjust the motors, repeat.

```quiz
What's missing that makes this loop never end?
> int x = 0;
> while (x < 10) {
>     printf("%d\n", x);
> }
- A semicolon after while
* Something that changes x, like x++
- An else block
- A second question
? Correct! Nothing inside the loop changes x, so x < 10 stays yes forever. Adding x++ inside the braces fixes it.
```

---

## Find the bug 🐛

This countdown never ends. Which line is the problem?

```bug
int count = 5;
while (count > 0) {
    printf("%d\n", count);
!    count++;
}
? count++ makes count go UP (6, 7, 8...), so it's always more than 0. A countdown needs count-- to go down.
```

---

## Exercise: takeoff countdown 🚀

Time for the real thing. It's your "3, 2, 1, Go!" loop again, starting from 5 and ending with `Liftoff!`. The output must be exactly:

```expected
5
4
3
2
1
Liftoff!
```

**How:**

1. Make an `int` called `count` that starts at 5.
2. Write a `while` loop that runs as long as `count > 0`.
3. Inside the loop: show `count` with `printf("%d\n", count);`, then `count--;`.
4. After the loop's closing brace, show `Liftoff!`.

Stuck? Press **💡 Hint**.

---

## Lesson 10 complete! 🎉

What you learned:

- **Loop:** code that repeats.
- **`while`:** repeats the code in its braces as long as its question is true.
- At the closing brace, a `while` loop **jumps back up** and asks again.
- **Infinite loop:** a loop whose question never becomes no. Something inside has to change it.

Match them up:

```match
loop = Code that repeats
while = Repeats as long as its question is true
count-- = Subtracts one from count
n++ = Adds one to n
infinite loop = A loop that never stops
```

**Next up:** the `for` loop, a shorter way to write a counting loop.
