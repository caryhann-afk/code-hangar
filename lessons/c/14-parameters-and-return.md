# Lesson 14: Inputs and Answers

The function in Lesson 13 did the same thing every time. Most useful functions take some information in, work something out, and hand an answer back, like a flight computer: put in the temperature, get out the conversion.

By the end of this lesson, you will:

- give a function information with **parameters**
- get an answer back with **`return`**
- write a temperature converter

---

## Parameters: information going in

```c
void show_altitude(int feet) {
    printf("Altitude: %d feet\n", feet);
}
```

`int feet` inside the parentheses is a **parameter**: a variable that gets its value from whoever calls the function.

```c
show_altitude(3500);    // inside the function, feet is 3500
show_altitude(9000);    // this time, feet is 9000
```

The value you pass in (3500) is called an **argument**.

---

## Several parameters

Separate parameters with commas, each with its own type:

```c
void show_wind(int direction, int speed) {
    printf("Wind %d at %d knots\n", direction, speed);
}

show_wind(270, 12);     // Wind 270 at 12 knots
```

Arguments are matched to parameters **in order**: 270 goes into `direction`, 12 into `speed`.

---

## return: an answer coming back

```c
int add(int a, int b) {
    return a + b;
}
```

- The **`int`** at the start (instead of `void`) says this function hands back a whole number.
- **`return a + b;`** sends that value back to the caller and ends the function.

The caller can use the answer like any value:

```c
int total = add(3, 4);              // total gets 7
printf("%d\n", add(10, 5));         // displays 15
```

---

## main has been doing this all along

Remember `int main(void)` and `return 0;`? Now it makes sense:

- `int` says `main` returns a whole number.
- `return 0;` hands back 0, meaning "no problems," to whatever ran the program.

That's the **exit code** you see in the Output panel.

---

## Quick check

```quiz
What does this display?  int triple(int n) { return n * 3; }  ...  printf("%d\n", triple(5));
- 5
- 3
* 15
- n * 3
? Right. triple(5) puts 5 into n, works out 5 * 3, and returns 15, which printf displays.
```

---

## Returning a double

The return type can be any type. For a decimal answer, use `double`:

```c
double gallons_to_liters(double gallons) {
    return gallons * 3.785;
}

printf("%.2f\n", gallons_to_liters(10));    // 37.85
```

---

## Variables stay inside their function

A variable created inside a function only exists inside that function. That's called its **scope**.

```c
int add(int a, int b) {
    int sum = a + b;
    return sum;
}
// sum, a, and b don't exist out here
```

That's a good thing: each function can use simple names like `sum` without clashing with other functions.

---

## Quick check

```quiz
What's the difference between void and int at the start of a function?
- void functions can't have parameters
* void functions return nothing; int functions return a whole number
- int functions can only be called once
- There is no difference
? Correct. The type at the start is the return type. void means no answer comes back; int means a whole number comes back with return.
```

---

## Exercise: temperature converter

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

Notice the function is written once and used twice.

---

## Lesson 14 complete

Here are the new words:

- **Parameter:** a variable in a function's parentheses that receives a value.
- **Argument:** the value you pass in when calling.
- **`return`:** sends an answer back and ends the function.
- **Return type:** the type at the start (`int`, `double`, or `void` for nothing).
- **Scope:** where a variable exists. Variables inside a function stay inside.

**Next up, Module 6:** arrays, which store a whole list of values under one name.
