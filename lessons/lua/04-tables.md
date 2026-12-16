# Lua Lesson 4: Tables 📋

Lua has just one way to group data: the **table**. A table can be a list, like C's array or Python's list, or a set of named fields, like a C struct or a Python dictionary. Waypoint lists, mode names, and settings in ArduPilot scripts are all tables.

By the end of this lesson, you'll:

- make lists and loop over them with `ipairs`
- add to a list with `table.insert` and count it with `#`
- make tables with named fields and read them with a dot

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
