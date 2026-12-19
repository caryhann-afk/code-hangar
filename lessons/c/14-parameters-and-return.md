# Lesson 14: Inputs and Answers 📥📤

## 🎯 What you'll learn

Drone apps often show altitude in **meters**, but US drone rules use **feet** (most drones must stay at or below 400 feet). By the end of this lesson, you'll write your own converter and use it twice:

```text
100.0 m = 328.1 ft
120.0 m = 393.7 ft
```

The function from Lesson 13 did the exact same thing every time. This one is different: you **give** it a number of meters, and it **hands back** the number of feet. Like a calculator: numbers in, answer out.

The plan:

1. Give a function information with **parameters**.
2. Get an answer back with **`return`**.
3. Step through a function that does both.
4. Write small functions yourself.
5. Write the meters-to-feet converter.

---

## The problem: a function that always does the same thing

Last lesson's `print_divider` always showed the same ten dashes. That's handy, but limited.

What if you want a function that shows the battery level? The level is different every time. The function needs a way to be **told** the number.

And for converting meters to feet, the function has to work out an answer and **give it back** so you can show it or use it.

So functions need two new things: a way for info to go **in**, and a way for an answer to come **out**.

---

## Info going in: parameters

```c
void show_battery(int percent) {
    printf("Battery: %d percent\n", percent);
}
```

`int percent` inside the parentheses is a **parameter**: a box that gets filled with a value each time the function is called.

```c
show_battery(85);
show_battery(40);
```

The first call puts 85 into `percent`, so it shows `Battery: 85 percent`. The second call puts 40 in. The value you pass in is called an **argument**.

You can have several parameters, separated by commas. They fill up **in order**:

```c
void show_motor(int motor, int rpm) {
    printf("Motor %d: %d RPM\n", motor, rpm);
}

show_motor(2, 5400);
```

2 goes into `motor`, 5400 into `rpm`, and it shows `Motor 2: 5400 RPM`. (RPM means revolutions per minute: how fast a propeller spins.)

```quiz
What does this show?
> void show_battery(int percent) {
>     printf("Battery: %d\n", percent);
> }
>
> show_battery(60);
- Battery: percent
* Battery: 60
- Battery: %d
- Nothing, it needs a return
? Right! The call puts 60 into percent, and printf shows it.
```

---

## 🆕 Meet the word: `return`

- **What it means:** "**hand this answer back** to whoever asked," like returning a library book.
- **Kind of word:** a C keyword. You've typed it since Lesson 1 in `return 0;`.
- **Why it exists:** a function that works something out (like converting meters to feet) needs a way to give the answer back to the code that called it.
- **Read it out loud:** `return a + b;` → "Work out a plus b and hand that back."

When a function hands an answer back, the word in front of its name says **what kind** of answer:

| Start of the function | What it hands back |
| --- | --- |
| `void beep(void)` | nothing |
| `int add(int a, int b)` | a whole number |
| `double m_to_ft(double m)` | a decimal number |
| `int main(void)` | a whole number (the `0` in `return 0;`) |

That's why `main` has always ended with `return 0;`: it hands back 0, meaning "no problems," to whatever ran the program.

---

## 🎯 Goal: add two numbers with a function

Let's watch a function that takes info in **and** hands an answer back. We want:

```text
7
```

The plan in plain English:

1. **Define** a function named `add` that's given two whole numbers, `a` and `b`, and hands back `a + b`.
2. In `main`:
    - call `add` with 3 and 4, and store the answer in `total`
    - show `total`

---

## Step through it 👣

Watch the numbers go **in**, and the answer come **back out**. Tap **Next**.

```walk
#include <stdio.h>

int add(int a, int b) {
    return a + b;
}

int main(void) {
    int total = add(3, 4);
    printf("%d\n", total);
    return 0;
}
===
3 | C learns what `add` means. Nothing runs yet. | |
7 | The program starts at `main`. | |
8 | To fill `total`, it first has to call `add(3, 4)`. Jump into `add`, putting **3** into `a` and **4** into `b`. | a = 3, b = 4 |
4 | Work out 3 + 4 = 7, and **return** it: hand 7 back and leave the function. | a = 3, b = 4 |
8 | Back in `main`, `add(3, 4)` is replaced by its answer, 7. So `total` gets 7. (`a` and `b` are gone now: they only exist inside `add`.) | total = 7 |
9 | Show `total`. | total = 7 | 7
```

A function call **turns into its answer**. Anywhere you could write 7, you can write `add(3, 4)`, even inside a `printf`: `printf("%d\n", add(3, 4));`

---

## Quick check

```quiz
What does this show?
> int triple(int n) {
>     return n * 3;
> }
>
> printf("%d\n", triple(5));
- 5
- 3
* 15
- n * 3
? Right! triple(5) puts 5 into n, works out 5 * 3, and returns 15, which printf shows.
```

---

## 🎯 Your turn, step 1: a function that returns ✍️

```write
Finish the function `twice` so it **returns** `n * 2`. `main` already shows `twice(6)`, which should be `12`.
=== starter
#include <stdio.h>

int twice(int n) {
    // Hand back n times 2 here.
}

int main(void) {
    printf("%d\n", twice(6));
    return 0;
}
=== expected
12
=== solution
#include <stdio.h>

int twice(int n) {
    return n * 2;
}

int main(void) {
    printf("%d\n", twice(6));
    return 0;
}
```

---

## Decimal answers: `double`

For a decimal answer, start the function with `double`, and take a `double` in:

```c
double half(double x) {
    return x / 2;
}
```

Then show the answer with `%.1f` (one digit after the dot), like you learned in Lesson 5:

```c
printf("%.1f\n", half(7));
```

That shows `3.5`.

---

## 🎯 Your turn, step 2: a decimal function ✍️

This is the challenge's twin. In the challenge, you'll write the whole first line yourself, so look closely at this one. Instead of meters to feet, it's kilometers to miles (1 km is about 0.62 miles).

```write
The function `km_to_mi` is started for you. Look at its first line: it takes a decimal number `km` in, and hands a decimal number back.

1. Inside its braces, return `km * 0.62`.
2. `main` already shows the answer for 10 km. It should show `10.0 km = 6.2 mi`.
=== starter
#include <stdio.h>

double km_to_mi(double km) {
    // Hand back km times 0.62 here.
}

int main(void) {
    printf("%.1f km = %.1f mi\n", 10.0, km_to_mi(10));
    return 0;
}
=== expected
10.0 km = 6.2 mi
=== solution
#include <stdio.h>

double km_to_mi(double km) {
    return km * 0.62;
}

int main(void) {
    printf("%.1f km = %.1f mi\n", 10.0, km_to_mi(10));
    return 0;
}
```

Notice the `printf` has **two** `%.1f` spots: the first is filled by `10.0`, the second by the function's answer.

---

## Find the bug 🐛

The compiler complains about this function. Which line breaks the rules?

```bug
void double_it(int n) {
!    return n * 2;
}
? A void function promises to hand back nothing, so it can't return a value. Change void to int.
```

## Fill in the blanks ✏️

Finish a function that adds two numbers and hands back the answer.

```blanks
[[int]] add(int a, int [[b]]) {
    [[return]] a + b;
}
```

---

## Variables stay inside their function

A box made inside a function (including its parameters) only exists inside that function. That's called its **scope**. You saw it in the step-through: after `add` finished, `a` and `b` were gone.

That's a good thing: every function can use simple names like `sum` or `n` without clashing with other functions.

## Predict it 🔮

Work out what `square` returns, then what `main` does with it.

```predict
#include <stdio.h>

int square(int n) {
    return n * n;
}

int main(void) {
    printf("%d\n", square(4) + 1);
    printf("%d\n", square(square(2)));
    return 0;
}
===
17
16
```

(`square(4)` is 16, plus 1 is 17. `square(2)` is 4, and `square(4)` is 16.)

---

## Exercise: meters to feet 📏

Drone apps often show altitude in meters, but US drone rules use feet: most drones must stay at or below 400 feet. Write a function that converts meters to feet. The formula is: **feet = meters × 3.28084**.

Use it in `main` so the output is exactly:

```expected
100.0 m = 328.1 ft
120.0 m = 393.7 ft
```

**How:**

1. Write `double m_to_ft(double m)` that returns `m * 3.28084`.
2. In `main`, display `100.0` and `m_to_ft(100)` using `"%.1f m = %.1f ft\n"`.
3. Do the same for 120.

So 120 meters is just under the 400-foot limit.

Notice you wrote the formula once and used it twice. That's the whole point of functions.

Stuck? Press **💡 Hint** for the next line to type.

---

## Lesson 14 complete! 🎉

What you learned:

- A **parameter** is a box in the function's parentheses. Each call fills it with an **argument**.
- **`return`** hands an answer back and ends the function.
- The word at the start (`void`, `int`, `double`) says what kind of answer comes back.
- A function call **turns into its answer**, so you can use it anywhere a value goes.
- **Scope:** boxes made inside a function stay inside it.

Match them up:

```match
parameter = A box in the parentheses that receives a value
argument = The value you pass in when calling
return = Sends an answer back
return type = The type at the start, like int or double
scope = Where a variable exists
```

**Next up, Module 6:** arrays, which store a whole list under one name.
