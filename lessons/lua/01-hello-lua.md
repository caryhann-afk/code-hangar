# Lua Lesson 1: Hello, Lua 🌙

Welcome to Lua! Lua (Portuguese for "moon") is a small, fast language made to be tucked inside bigger programs. That's exactly how ArduPilot uses it: the flight controller can run Lua **scripts** that add new behavior to a drone without changing its C++ firmware.

## 🎯 What you'll learn

By the end of this lesson, you'll write a preflight report in Lua, including a bit of math:

```text
Drone: Bolt
Battery: 87 percent
Flight time left: 17 minutes
```

The plan:

1. Run your first Lua program.
2. Make variables with `local`.
3. Meet `..`, which joins text together.
4. Step through a Lua program.
5. Practice, learn Lua's two kinds of numbers, then do the report.

---

## Your first Lua program

```lua
print("Hello from the flight controller!")
```

That's the whole program. Compared to C or C++:

- no `#include`
- no `main` function. Lua runs the file from top to bottom.
- no semicolons (you're allowed to use them, but nobody does)

`print` adds a new line at the end by itself.

---

## Variables

```lua
local name = "Hawk"
local battery = 92
local altitude = 30.5
```

- **`local`** makes a variable that belongs to this part of the program. Always use it. Without `local`, the variable is **global** and any code anywhere can change it by accident.
- No types to write. Lua works out that `"Hawk"` is a string and `92` is a number.
- **Comments** start with two dashes: `-- this is a comment`

---

## Quick check

```quiz
What does this line do?  battery = 92  (without local)
- It causes an error
* It makes a global variable that the whole program can see and change
- It makes a constant that can't change
- It makes a local variable
? Right! Leaving out local makes a global. It works, but globals cause bugs that are hard to track down, so Lua programmers (and ArduPilot's own examples) use local everywhere.
```

---

## 🆕 Meet the words: `local` and `..`

- **`local`** means "this variable belongs **here**," to this part of the program, so other code can't change it by accident.
- **`..`** (two dots) means "join these into one piece of text." Lua calls it **concatenation**.
- **Kind of word:** `local` is a Lua keyword; `..` is a symbol.
- **Read it out loud:** `print("Drone: " .. name)` → "show *Drone:* joined with the name."

---

## Joining text with ..

Lua joins strings with **two dots**, not `+`:

```lua
local name = "Hawk"
print("Drone: " .. name)
print("Battery: " .. 92 .. " percent")
```

```
Drone: Hawk
Battery: 92 percent
```

Numbers turn into text automatically when you join them. `+` is only for math. `"10" + 5` gives `15`, which surprises people coming from Python or JavaScript.

`print` can also take several values separated by commas. It puts a **tab** between them: `print("Battery:", 92)`.

---

## 🎯 Goal: build a line of text

We want:

```text
Hawk at 30 m
```

## Step through it 👣

Tap **Next**.

```walk
local name = "Hawk"
local alt = 30
print(name .. " at " .. alt .. " m")
===
1 | Make a local variable holding text. | name = "Hawk" |
2 | And one holding a number. | name = "Hawk", alt = 30 |
3 | Join four pieces left to right. The number 30 turns into the text "30" automatically when joined. | name = "Hawk", alt = 30 | Hawk at 30 m
```

---

## 🎯 Your turn: join some text ✍️

```write
The starter has `local motors = 4`. Show `Motors: 4` by joining text and the variable with `..`.

Use `print("Motors: " .. motors)`
=== starter
local motors = 4
=== expected
Motors: 4
=== solution
local motors = 4
print("Motors: " .. motors)
```

The challenge is three lines like this, and the third needs a little math first.

---

## Fill in the blanks ✏️

Finish this program so it prints `Callsign: Hawk-1`.

```blanks
local callsign = [["Hawk-1"]]
print("Callsign: " [[..]] callsign)
```

---

## Whole numbers and decimals

Lua 5.3 (the version ArduPilot uses) has two kinds of numbers: **integers** like `92` and **floats** like `30.5`.

- `/` always gives a float: `10 / 2` is `5.0`
- `//` divides and rounds down to a whole number: `7 // 2` is `3`
- `%` gives the remainder: `7 % 2` is `1`

---

## Predict it 🔮

```predict
local minutes = 25
local reserve = 5
print(minutes - reserve)
print(minutes / reserve)
print(minutes // 10)
print(minutes % 10)
===
20
5.0
2
5
```

---

## nil: no value

A variable that was never given a value holds **`nil`**, Lua's word for "nothing here".

```lua
local gps
print(gps)     -- prints: nil
```

ArduPilot uses `nil` a lot. For example, asking for the drone's location gives back `nil` before the GPS has a position. You'll check for that in later lessons.

---

## Put it in order 🧩

Arrange the lines so the program prints the drone's name, then its battery.

```order
local name = "Kite"
local battery = 64
print("Drone: " .. name)
print("Battery: " .. battery .. " percent")
```

---

## Try it ▶

Change the values and run it again. Try `print(battery / 4)` and `print(battery // 4)`.

```try
local name = "Hawk"
local battery = 92
local satellites = 14

print("Drone: " .. name)
print("Battery: " .. battery .. " percent")
print("Satellites:", satellites)
```

---

## Match them up 🧩

```match
.. = Joins two pieces of text
-- = Starts a comment
local = Makes a variable that only this part of the program can see
nil = Means "no value"
// = Divides and rounds down to a whole number
```

---

## Exercise: preflight report 🚁

The starter has three variables. Finish the program so it prints exactly:

```expected
Drone: Bolt
Battery: 87 percent
Flight time left: 17 minutes
```

**How:**

1. Print `Drone: ` joined with `name`.
2. Print `Battery: `, the battery, and ` percent`.
3. The drone uses 5 percent per minute. Work out the minutes with `battery // 5` and print `Flight time left: 17 minutes`.

Stuck? Press **💡 Hint** for the next line to type.
