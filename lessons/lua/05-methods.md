# Lua Lesson 5: Methods and the Colon 🎯

Every ArduPilot script is full of lines like this:

```lua
gcs:send_text(6, "Hello")
```

What is that colon? In this lesson you'll find out, and you'll build your own objects the same way.

## 🎯 What you'll learn

By the end of this lesson, you'll build a battery object with its own methods, so the code reads like `batt:use(24)` and `batt:status()`:

```text
76 percent GOOD
41 percent LOW
11 percent CRITICAL
0 percent CRITICAL
```

The plan:

1. Put a function inside a table.
2. Meet the colon `:` and `self`.
3. Step through a method changing its own table.
4. Write a method yourself.
5. Make many objects with one function, then build the battery.

---

## Functions in a table

A table field can hold a function:

```lua
local drone = { name = "Hawk", alt = 0 }

drone.climb = function(d, metres)
    d.alt = d.alt + metres
end

drone.climb(drone, 20)
print(drone.alt)     -- 20
```

That works, but passing `drone` into its own function is clumsy. Lua has a shortcut.

---

## 🆕 Meet the words: `:` and `self`

- **`:`** (a colon) in a call, like `drone:climb(20)`, means "call climb **on** drone": Lua passes the drone in for you.
- **`self`** inside a method means "the table this was called on."
- **Kind of word:** `:` is Lua syntax; `self` is the name Lua gives that first value automatically.
- **Read it out loud:** `self.alt = self.alt + metres` → "this drone's altitude goes up by metres."

---

## The colon

These two lines do exactly the same thing:

```lua
drone.climb(drone, 20)
drone:climb(20)
```

A **colon** call passes the table in front of it as the first value. You can write the function with a colon too, and Lua names that first value **`self`** for you:

```lua
function drone:climb(metres)
    self.alt = self.alt + metres
end
```

A function used this way is called a **method**.

---

## Quick check

```quiz
gcs:send_text(6, "Armed") is the same as which line?
- gcs.send_text(6, "Armed")
* gcs.send_text(gcs, 6, "Armed")
- send_text(gcs, "Armed")
- gcs(6, "Armed")
? Right! The colon slips gcs in as the first value. That's why every ArduPilot object (gcs, battery, ahrs, vehicle) is used with a colon.
```

---

## Predict it 🔮

```predict
local counter = { count = 0 }
function counter:add(n)
    self.count = self.count + n
    return self.count
end

counter:add(5)
print(counter:add(3))
print(counter.count)
===
8
8
```

---

## Find the bug 🐛

This script stops with "attempt to index a nil value". Which line?

```bug
local battery = { pct = 64 }
function battery:remaining()
    return self.pct
end
!print(battery.remaining())
? With a dot, nothing is passed in, so self is nil inside the method and self.pct fails. Call it with a colon: battery:remaining().
```

---

## 🎯 Goal: a method changes its own table

We want:

```text
20
```

## Step through it 👣

Tap **Next**.

```walk
local drone = { alt = 0 }

function drone:climb(metres)
    self.alt = self.alt + metres
end

drone:climb(20)
print(drone.alt)
===
1 | A table with one field. | drone.alt = 0 |
3 | Lua learns the method and stores it in `drone.climb`. Nothing runs yet. | drone.alt = 0 |
7 | `drone:climb(20)` is the same as `drone.climb(drone, 20)`. Jump in: `self` is drone, `metres` is 20. | drone.alt = 0, metres = 20 |
4 | `self.alt` **is** `drone.alt`. 0 + 20. | drone.alt = 20 |
8 | Show it. | drone.alt = 20 | 20
```

---

## 🎯 Your turn: write a method ✍️

```write
Finish the `land` method so it sets `self.alt` to 0. The bottom climbs, lands, and shows `0`.

Inside `land`: `self.alt = 0`
=== starter
local drone = { alt = 0 }

function drone:climb(metres)
    self.alt = self.alt + metres
end

function drone:land()
end

drone:climb(30)
drone:land()
print(drone.alt)
=== expected
0
=== solution
local drone = { alt = 0 }

function drone:climb(metres)
    self.alt = self.alt + metres
end

function drone:land()
    self.alt = 0
end

drone:climb(30)
drone:land()
print(drone.alt)
```

The challenge has two methods to finish: one that changes `self.pct` (with a floor at 0), and one that returns a word.

---

## Making many objects

A function that builds and returns a table is a quick way to make several objects of the same kind:

```lua
local function new_drone(name)
    local d = { name = name, alt = 0 }
    function d:climb(m) self.alt = self.alt + m end
    function d:report() print(self.name .. " at " .. self.alt .. " m") end
    return d
end

local a = new_drone("Hawk")
local b = new_drone("Bolt")
a:climb(30)
a:report()     -- Hawk at 30 m
b:report()     -- Bolt at 0 m
```

---

## Fill in the blanks ✏️

Finish the method so the program prints `Mode: RTL`.

```blanks
local vehicle = { mode = "AUTO" }
function vehicle[[:]]set_mode(m)
    [[self]].mode = m
end
vehicle:set_mode("RTL")
print("Mode: " .. vehicle.mode)
```

---

## Try it ▶

Add a `land` method that sets `alt` to 0, then call it.

```try
local function new_drone(name)
    local d = { name = name, alt = 0, battery = 100 }
    function d:climb(m)
        self.alt = self.alt + m
        self.battery = self.battery - m // 5
    end
    function d:report()
        print(string.format("%s: %d m, %d percent", self.name, self.alt, self.battery))
    end
    return d
end

local hawk = new_drone("Hawk")
hawk:climb(30)
hawk:climb(25)
hawk:report()
```

---

## Match them up 🧩

```match
obj:method(x) = Calls a method and passes obj in as self
self = The table a method was called on
function t:f() = Writes a method inside table t
obj.method(x) = Calls the function without passing obj in
```

---

## Exercise: a battery object 🔋

Finish `new_battery` so the object has two methods:

- `battery:use(amount)` takes `amount` off `pct`, but never below 0
- `battery:status()` returns `"GOOD"` at 50 or more, `"LOW"` at 20 or more, and `"CRITICAL"` below that

The starter's main code already uses them. Make it print exactly:

```expected
76 percent GOOD
41 percent LOW
11 percent CRITICAL
0 percent CRITICAL
```

Stuck? Press **💡 Hint** for the next line to type.
