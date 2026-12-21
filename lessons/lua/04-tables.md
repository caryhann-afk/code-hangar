# Lua Lesson 4: Tables 📋

Lua has just one way to group data: the **table**. A table can be a list, like C's array or Python's list, or a set of named fields, like a C struct or a Python dictionary. Waypoint lists, mode names, and settings in ArduPilot scripts are all tables.

## 🎯 What you'll learn

By the end of this lesson, you'll go through a fleet of drones, flag the ones that need charging, and work out the average battery:

```text
Hawk: 82 percent
Bolt: 25 percent, charge it
...
Need charging: 2
Average battery: 54
```

The plan:

1. Meet the **table**, Lua's one way to group data, used as a list.
2. Loop over a list with `ipairs`.
3. Use named fields, then lists of tables.
4. Step through looping over a fleet.
5. Practice, then do the fleet status.

---

## 🆕 Meet the words: table and `ipairs`

- **Table** is Lua's only way to group data. It can be a list (`{30, 45, 60}`) or a set of named fields (`{name = "Hawk", battery = 82}`).
- **`ipairs`** means "**i**ndex **pairs**": go through a list giving each position and value, in order.
- **Kind of word:** `ipairs` is a built-in Lua function. Tables are written with curly braces.
- **Watch out:** Lua counts from **1**, not 0.

---

## Lists

```lua
local altitudes = { 30, 45, 60 }

print(altitudes[1])     -- 30
print(#altitudes)       -- 3
```

- Curly braces make a table. Commas separate the items.
- **Lua counts from 1**, not 0. `altitudes[1]` is the first item.
- `#` gives the length.

---

## Quick check

```quiz
local legs = { 120, 85, 200 }   What is legs[3]?
- 85
* 200
- nil
- An error
? Right! Lua lists start at 1, so legs[3] is the third item, 200. legs[4] would be nil, not an error.
```

---

## Looping over a list

`ipairs` gives you each position and value, in order:

```lua
local altitudes = { 30, 45, 60 }
for i, alt in ipairs(altitudes) do
    print("Waypoint " .. i .. ": " .. alt .. " m")
end
```

Add to the end of a list with `table.insert(list, value)`.

---

## Predict it 🔮

```predict
local sats = { 9, 12 }
table.insert(sats, 7)
local total = 0
for _, s in ipairs(sats) do
    total = total + s
end
print(#sats, total)
print(sats[4])
===
3	28
nil
```

The name `_` is a habit for "I don't need this value". Here it's the position.

---

## Named fields

A table can hold values under names instead of numbers:

```lua
local drone = { name = "Hawk", battery = 82, armed = false }

print(drone.name)           -- Hawk
drone.battery = 79           -- change a field
drone.mode = "AUTO"          -- add a new one
```

`drone.name` is a shortcut for `drone["name"]`. Use the long form when the name is in a variable.

---

## Fill in the blanks ✏️

Finish the program so it prints `Kite is in LOITER`.

```blanks
local drone = [[{]] name = "Kite", mode = "LOITER" }
print(drone[[.]]name .. " is in " .. drone.mode)
```

---

## Lists of tables

Put the two together and you have real flight data:

```lua
local mission = {
    { name = "Takeoff", alt = 30 },
    { name = "Survey", alt = 60 },
    { name = "Land", alt = 0 },
}
for i, wp in ipairs(mission) do
    print(i, wp.name, wp.alt)
end
```

There's also `pairs`, which loops over every named field. It doesn't promise any order, so use `ipairs` for lists.

---

## 🎯 Goal: loop over a fleet

We want:

```text
Hawk: 82
Bolt: 25 (low)
```

## Step through it 👣

Tap **Next**.

```walk
local fleet = {
    { name = "Hawk", battery = 82 },
    { name = "Bolt", battery = 25 },
}
for i, d in ipairs(fleet) do
    if d.battery < 30 then
        print(d.name .. ": " .. d.battery .. " (low)")
    else
        print(d.name .. ": " .. d.battery)
    end
end
===
1 | A list of two tables, each with named fields. | |
5 | First trip: position 1, and `d` is Hawk's table. | i = 1, d = Hawk |
6 | `d.battery` is 82. Is 82 < 30? No. | i = 1, d = Hawk |
9 | Show it. | i = 1, d = Hawk | Hawk: 82
5 | Second trip: position 2, Bolt. | i = 2, d = Bolt | Hawk: 82
6 | Is 25 < 30? **Yes.** | i = 2, d = Bolt | Hawk: 82
7 | Show it, flagged. | i = 2, d = Bolt | Hawk: 82\nBolt: 25 (low)
5 | No more items, so the loop ends. | | Hawk: 82\nBolt: 25 (low)
```

---

## 🎯 Your turn, step 1: loop over a list ✍️

```write
Show each altitude as `Waypoint 1: 30 m`, `Waypoint 2: 45 m`.

1. `for i, alt in ipairs(alts) do`
2. Inside: `print("Waypoint " .. i .. ": " .. alt .. " m")`
3. `end`
=== starter
local alts = { 30, 45 }
=== expected
Waypoint 1: 30 m
Waypoint 2: 45 m
=== solution
local alts = { 30, 45 }
for i, alt in ipairs(alts) do
    print("Waypoint " .. i .. ": " .. alt .. " m")
end
```

---

## 🎯 Your turn, step 2: add up fields ✍️

```write
Add up every drone's battery and show `Total: 107`.

1. Inside the loop: `total = total + d.battery`
2. After the loop: `print("Total: " .. total)`
=== starter
local fleet = {
    { name = "Hawk", battery = 82 },
    { name = "Bolt", battery = 25 },
}
local total = 0
for i, d in ipairs(fleet) do
end
=== expected
Total: 107
=== solution
local fleet = {
    { name = "Hawk", battery = 82 },
    { name = "Bolt", battery = 25 },
}
local total = 0
for i, d in ipairs(fleet) do
    total = total + d.battery
end
print("Total: " .. total)
```

The challenge does both inside one loop (show each drone, add up the batteries), plus a count of the low ones.

---

## Find the bug 🐛

This should print all three drones, but it prints only two. Which line?

```bug
local fleet = { "Hawk", "Bolt", "Kite" }
!for i = 0, #fleet - 1 do
    print(fleet[i])
end
? That's a C-style loop. Lua lists start at 1, so fleet[0] is nil and the loop stops before the last drone. Use for i = 1, #fleet do, or ipairs.
```

---

## Try it ▶

Add another waypoint to the mission and run it again.

```try
local mission = {
    { name = "Takeoff", alt = 30 },
    { name = "Survey", alt = 60 },
    { name = "Land", alt = 0 },
}
table.insert(mission, 3, { name = "Photo", alt = 45 })

local highest = mission[1]
for i, wp in ipairs(mission) do
    print(string.format("%d. %-8s %3d m", i, wp.name, wp.alt))
    if wp.alt > highest.alt then
        highest = wp
    end
end
print("Highest: " .. highest.name)
```

`table.insert(list, 3, value)` puts the value at position 3 and shifts the rest down.

---

## Match them up 🧩

```match
#list = The number of items in a list
ipairs = Loops over a list in order
table.insert = Adds an item to a list
drone.name = Reads the field called name
list[1] = The first item in a list
```

---

## Exercise: fleet status 🛩️

The starter has a fleet of four drones. Finish it so it prints exactly:

```expected
Hawk: 82 percent
Bolt: 25 percent, charge it
Kite: 18 percent, charge it
Wasp: 91 percent
Need charging: 2
Average battery: 54
```

**How:**

1. Loop over `fleet` with `ipairs`.
2. Print each drone. Add `, charge it` when its battery is under 30, and count those.
3. Add up the batteries and print the average with `//` so it's a whole number.

Stuck? Press **💡 Hint** for the next line to type.
