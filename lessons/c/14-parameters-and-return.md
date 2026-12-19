# Lesson 14: Inputs and Answers 📥📤

The function in Lesson 13 did the exact same thing every time. Most useful functions take some information in, work something out, and hand an answer back. Like a calculator: put in numbers, get out an answer.

By the end of this lesson, you'll:

- give a function information with **parameters**
- get an answer back with **`return`**
- build a meters-to-feet converter 📏

---

## Parameters: info going in

```c
void show_battery(int percent) {
    printf("Battery: %d percent\n", percent);
}
```

`int percent` inside the parentheses is a **parameter**: a variable that gets its value from whoever calls the function.

```c
// inside the function, percent is 85
show_battery(85);
// this time, percent is 40
show_battery(40);
```

The value you pass in (85) is called an **argument**.

---

## Several parameters

Separate parameters with commas, each with its own type:

```c
void show_motor(int motor, int rpm) {
    printf("Motor %d: %d RPM\n", motor, rpm);
}

// Motor 2: 5400 RPM
show_motor(2, 5400);
```

Arguments match up with parameters **in order**: 2 goes into `motor`, 5400 into `rpm`. (RPM means revolutions per minute: how fast a propeller spins.)

---

## 🆕 Meet the word: `return`

- **What it means:** "**hand this answer back** to whoever asked," like returning a library book.
- **Kind of word:** a C keyword. You've typed it since Lesson 1 in `return 0;`.
- **Why it exists:** a function that works something out (like converting meters to feet) needs a way to give the answer back to the code that called it.
- **Read it out loud:** `return m * 3.28084;` → "Work out m times 3.28084 and hand that back."

The word in front of the function name says what kind of answer comes back: `double m_to_ft(...)` hands back a decimal number, `int main(...)` hands back a whole number, and `void` hands back nothing.

---

## return: an answer coming back

```c
int add(int a, int b) {
    return a + b;
}
```

- The **`int`** at the start (instead of `void`) says this function hands back a whole number.
- **`return a + b;`** sends that value back and ends the function.

Whoever called it can use the answer like any value:

```c
// total gets 7
int total = add(3, 4);
// displays 15
printf("%d\n", add(10, 5));
```

---

## main has been doing this all along

Remember `int main(void)` and `return 0;`? Now it clicks:

- `int` says `main` returns a whole number.
- `return 0;` hands back 0, meaning "no problems," to whatever ran the program.

That's the **exit code** you see in the Output panel. 💡

---

## Quick check

```quiz
What does this display?  int triple(int n) { return n * 3; }  ...  printf("%d\n", triple(5));
- 5
- 3
* 15
- n * 3
? Right! triple(5) puts 5 into n, works out 5 * 3, and returns 15, which printf displays.
```

---

## Returning a double

The return type can be any type. For a decimal answer, use `double`:

```c
double half(double x) {
    return x / 2;
}

printf("%.1f\n", half(7));    // 3.5
```

---

## Try it: make your own function ▶

`triple` takes a number and returns it times 3. Try writing a `square` function underneath it and calling it from `main`.

```try
#include <stdio.h>

int triple(int n) {
    return n * 3;
}

int main(void) {
    printf("%d\n", triple(4));
    printf("%d\n", triple(10));
    return 0;
}
```

---

## Variables stay inside their function

A variable made inside a function only exists inside that function. That's called its **scope**.

```c
int add(int a, int b) {
    int sum = a + b;
    return sum;
}
// sum, a, and b don't exist out here
```

That's actually a good thing: every function can use simple names like `sum` without clashing with other functions. What happens in the function stays in the function.

---

## Quick check

```quiz
What's the difference between void and int at the start of a function?
- void functions can't have parameters
* void functions return nothing; int functions return a whole number
- int functions can only be called once
- There's no difference
? Correct! The type at the start is the return type. void means no answer comes back; int means a whole number comes back with return.
```

---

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

---

## Fill in the blanks ✏️

Finish a function that adds two numbers and hands back the answer.

```blanks
[[int]] add(int a, int [[b]]) {
    [[return]] a + b;
}
```

---

## Find the bug 🐛

The compiler complains about this function. Which line breaks the rules?

```bug
void double_it(int n) {
!    return n * 2;
}
? A void function promises to return nothing, so it can't return a value. Change void to int.
```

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

---

## Lesson 14 complete! 🎉

New words:

- **Parameter:** a variable in a function's parentheses that receives a value.
- **Argument:** the value you pass in when calling.
- **`return`:** sends an answer back and ends the function.
- **Return type:** the type at the start (`int`, `double`, or `void` for nothing).
- **Scope:** where a variable exists. Variables inside a function stay inside.

Match them up:

```match
parameter = A variable in the parentheses that receives a value
argument = The value you pass in when calling
return = Sends an answer back
return type = The type at the start, like int or double
scope = Where a variable exists
```

**Next up, Module 6:** arrays, which store a whole list under one name.
