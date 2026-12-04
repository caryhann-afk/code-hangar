# Lesson 14: Inputs and Answers 📥📤

The function in Lesson 13 did the exact same thing every time. Most useful functions take some information in, work something out, and hand an answer back. Like a calculator: put in numbers, get out an answer.

By the end of this lesson, you'll:

- give a function information with **parameters**
- get an answer back with **`return`**
- build a temperature converter 🌡️

---

## Parameters: info going in

```c
void show_score(int points) {
    printf("Score: %d points\n", points);
}
```

`int points` inside the parentheses is a **parameter**: a variable that gets its value from whoever calls the function.

```c
show_score(350);    // inside the function, points is 350
show_score(900);    // this time, points is 900
```

The value you pass in (350) is called an **argument**.

---

## Several parameters

Separate parameters with commas, each with its own type:

```c
void show_player(int level, int lives) {
    printf("Level %d, %d lives left\n", level, lives);
}

show_player(4, 2);     // Level 4, 2 lives left
```

Arguments match up with parameters **in order**: 4 goes into `level`, 2 into `lives`.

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
int total = add(3, 4);              // total gets 7
printf("%d\n", add(10, 5));         // displays 15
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

## Exercise: temperature converter 🌡️

Write a function that converts Celsius to Fahrenheit. The formula is: **F = C × 9 / 5 + 32**.

Use it in `main` so the output is exactly:

```expected
15.0 C = 59.0 F
-5.0 C = 23.0 F
```

**How:**

1. Write `double c_to_f(double c)` that returns `c * 9 / 5 + 32`.
2. In `main`, display `15.0` and `c_to_f(15)` using `"%.1f C = %.1f F\n"`.
3. Do the same for -5.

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
