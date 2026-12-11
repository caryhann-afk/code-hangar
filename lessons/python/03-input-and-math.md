# Python Lesson 3: Input and Math 🧮

Remember how much there was to `scanf("%d", &battery);`? Python's version is a lot shorter, with one catch you need to know about.

By the end of this lesson, you'll:

- read input with `input()`
- turn text into numbers with `int()` and `float()`
- know Python's math operators, including two C doesn't have

---

## Reading input

```python
name = input()
print(f"Hello, {name}!")
```

`input()` reads one **line** from the Program input box and hands it back. No `&`, no `%d`.

You can also put a question inside the parentheses, like `input("Drone name? ")`. The question gets shown first. In these lessons, the answers are already in the input box, so we'll leave the question out to keep the output clean.

---

## The catch: input is always text

`input()` always gives you a **string**, even if the person typed a number:

```python
battery = input()
# "80" is text, so this doesn't add, it errors!
print(battery + 10)
```

To do math, convert it first:

```python
battery = int(input())
# now battery is the number 80
print(battery + 10)
```

- `int(...)` turns text into a whole number.
- `float(...)` turns text into a decimal number.

---

## Quick check

```quiz
The input box has 45. Which line gives you a number you can do math with?
- altitude = input()
* altitude = int(input())
- altitude = input(int)
- int altitude = input()
? Right! input() always returns text. Wrapping it in int( ) converts "45" into the number 45.
```

---

## Find the bug 🐛

The input box has `20`. This crashes. Which line is the problem?

```bug
!speed = input()
time = 3
print(speed * time)
? input() gave back the text "20". Python can't multiply text the way you mean here. Convert it: speed = int(input()).
```

(Fun fact: `"20" * 3` actually *works* in Python and gives `202020`. Text times a number repeats it. Not what you wanted!)

---

## Two values on one line

If the input box has `4 8` on one line, `input()` reads the whole line as `"4 8"`. Use **`.split()`** to break it apart at the spaces:

```python
batteries, minutes = input().split()
total = int(batteries) * int(minutes)
print(f"Total flight time: {total} minutes")
```

`.split()` gives back two pieces, and Python drops them into the two variables in order, like `scanf("%d %d", ...)` did.

---

## Try it: change the input ▶

Change the number in the input box and run it again.

```try input=80
battery = int(input())
print(f"Battery: {battery} percent")
print(f"After a 15 percent flight: {battery - 15} percent")
```

---

## Math operators

| Operator | Meaning | Example | Result |
| --- | --- | --- | --- |
| `+` `-` `*` | same as C | `7 * 3` | `21` |
| `/` | divide (**always** a float) | `7 / 2` | `3.5` |
| `//` | divide and drop the remainder | `7 // 2` | `3` |
| `%` | remainder | `7 % 2` | `1` |
| `**` | to the power of | `2 ** 3` | `8` |

Big difference from C: in Python, `7 / 2` is `3.5`, not `3`. If you want C's chop-off behavior, use `//`.

---

## Predict it 🔮

```predict
print(215 // 60)
print(215 % 60)
print(10 / 4)
print(3 ** 2)
===
3
35
2.5
9
```

---

## Rounding

`round(x, 1)` rounds to 1 decimal place:

```python
# 393.70078...
feet = 120 * 3.28084
# shows 393.7
print(round(feet, 1))
```

---

## Fill in the blanks ✏️

Turn 215 seconds into minutes and seconds.

```blanks
minutes = 215 [[//]] 60
seconds = 215 [[%]] 60
```

---

## Exercise: flight time calculator ⏱️

The input box has two numbers: how many batteries you packed, and how many minutes each one lasts. Read both and display the total flight time. The output must be exactly:

```expected
Total flight time: 32 minutes
```

**How:**

1. Read the line and split it: `batteries, minutes = input().split()`
2. Multiply them, converting each with `int()`.
3. Print the result with an f-string.

Then change the input to `3 25` and run it again.

---

## Python Lesson 3 complete! 🎉

Match them up:

```match
input() = Reads one line of input as text
int() = Turns text into a whole number
.split() = Breaks a line apart at the spaces
// = Divides and drops the remainder
** = To the power of
```

**Next up:** decisions, and why that indentation rule matters so much.
