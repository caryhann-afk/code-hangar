# Python Lesson 1: Hello, Python 🐍

You already know how programs work from the C track. Python uses the same ideas (variables, decisions, loops, functions) but with a lot less typing. That's why it's the go-to language for drone work that happens **off** the flight controller:

- **Mission scripts** that tell a drone where to fly, using libraries like **pymavlink** and **MAVSDK-Python**
- **Companion computers** (small computers like a Raspberry Pi riding on the drone) that run Python to recognize things in camera images
- **Flight-log analysis** after landing
- **Cloud tools** that pull flight data, like the Python examples for Skydio's Cloud API

By the end of this lesson, you'll:

- write and run your first Python program
- see what Python leaves out compared to C
- know why indentation matters a lot in Python

---

## The whole program

Here's "Hello, World!" in C:

```c
#include <stdio.h>

int main(void) {
    printf("Hello, World!\n");
    return 0;
}
```

And here it is in Python:

```python
print("Hello, World!")
```

That's the entire program. One line.

---

## What Python leaves out

Compare the two. Python doesn't need:

- **`#include`**: `print` is always available.
- **`main`**: Python just starts at the top of the file and runs down.
- **Semicolons**: the end of the line ends the instruction.
- **`\n`**: `print` adds the new line for you.
- **`return 0`**: Python reports "everything went fine" on its own.

Less typing means fewer chances for a typo. That's a big reason people write drone *scripts* in Python. (The flight controller itself still uses C and C++, because it needs every bit of speed.)

---

## Quick check

```quiz
Where does a Python program start running?
- At the function called main
* At the top of the file, going down
- At the last line
- At the first print
? Right! Python has no main. It runs each line from the top of the file to the bottom.
```

---

## Predict it 🔮

`print` puts each message on its own line, no `\n` needed.

```predict
print("Motors armed")
print("Taking off")
print("Hovering at 10 m")
===
Motors armed
Taking off
Hovering at 10 m
```

---

## Try it: print a few things ▶

Change the messages, or add another `print` line. Press **Run it**.

```try
print("Preflight check")
print("Battery: 100 percent")
print("GPS: locked")
```

---

## Printing several things at once

`print` can take several items separated by commas. It puts a space between them:

```python
print("Altitude:", 45, "m")
```

That shows `Altitude: 45 m`. Notice there are no `%d` placeholders. Python figures out how to show the number.

---

## Comments use #

In C, comments start with `//`. In Python, they start with **`#`**:

```python
# This is a comment. Python skips it.
print("Ready")  # a comment can go after code too
```

---

## Indentation matters ⚠️

In C, braces `{ }` mark where a block starts and ends, and indentation is just for looks. Python has no braces. **The indentation is the block.**

```python
if 5 > 3:
    print("This line is inside the if")
print("This line is not")
```

The standard is **4 spaces** per level. If a line is indented when it shouldn't be, Python stops with an `IndentationError`. You'll see this a lot more in Lesson 4.

---

## Find the bug 🐛

This won't run. Which line is the problem?

```bug
print("Motors armed")
!    print("Taking off")
print("Hovering")
? That line is indented for no reason. In Python, indentation means "this is inside a block," and there's no block here. Line it up with the others.
```

---

## Quick check

```quiz
Which line is correct Python?
- printf("Ready\n");
- print("Ready")\n
* print("Ready")
- print "Ready";
? Correct! Python uses print( ) with the text in quotes. No semicolon, and no \n needed.
```

---

## Match them up 🧩

```match
print = Shows output, then starts a new line
# = Starts a comment
4 spaces = One level of indentation
no main = Python starts at the top of the file
pymavlink = A Python library for drone messages
```

---

## Exercise: preflight screen ✈️

The starter code prints the first line. Add two more `print` lines so the output is exactly:

```expected
Drone: Falcon1
Status: ready
Let's fly!
```

**How:**

1. Leave the first line alone.
2. On the next line, type `print("Status: ready")`.
3. On the line after that, print `Let's fly!` the same way.

Tip: `Let's` has an apostrophe. That's fine inside double quotes `" "`.

---

## Python Lesson 1 complete! 🎉

Fill in the blanks:

```blanks
[[print]]("Hello, Python!")
[[#]] this line is a comment
```

**Next up:** variables, without having to say `int` or `double`.
