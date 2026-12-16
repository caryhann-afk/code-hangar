# Lua Lesson 3: Functions 🧰

ArduPilot scripts are built out of functions. The flight controller calls one of your functions over and over, and that function calls smaller helpers. Time to learn how they work in Lua.

By the end of this lesson, you'll:

- write functions with `local function`
- return one value, or several at once
- format numbers neatly with `string.format`

---

## Writing a function

```lua
local function minutes_left(battery, drain)
    return battery // drain
end

print(minutes_left(80, 4))     -- 20
```

- `local function` makes a function, just like `local` makes a variable.
- Parameters have no types.
- `return` sends a value back. The function ends with `end`.

A function has to be written **above** the line that calls it, because Lua runs the file from the top down.

---

## Quick check

```quiz
What happens if a function is called with fewer values than it has parameters?
- Lua stops with an error
- The missing parameters become 0
* The missing parameters become nil
- Lua repeats the last value
? Right! Missing parameters are nil. Extra values are simply ignored. This is why ArduPilot scripts check for nil so often.
```

---

## Returning several values

A Lua function can return more than one value. Separate them with commas:

```lua
local function wind(speed)
    if speed > 10 then
        return false, "too windy"
    end
    return true, "OK to fly"
end

local ok, reason = wind(14)
print(ok, reason)       -- false   too windy
```

ArduPilot uses this pattern too. Your script's main function returns **two** values: the function to call next, and how long to wait. You'll see that in Lesson 6.

---

## Predict it 🔮

```predict
local function climb(alt, rate, seconds)
    local new_alt = alt + rate * seconds
    return new_alt, new_alt > 120
end

local a, high = climb(100, 3, 5)
print(a, high)
local b = climb(20, 2, 5)
print(b)
===
115	false
30
```

---

## string.format

`string.format` builds text from a pattern, like C's `printf`:

```lua
print(string.format("Battery %d%%, %.2f volts", 76, 11.9567))
-- Battery 76%, 11.96 volts
```

| Code | Means |
|---|---|
| `%d` | a whole number |
| `%.1f` | a decimal with 1 digit after the point |
| `%s` | text |
| `%%` | a real percent sign |

---

## Fill in the blanks ✏️

Finish the function so it prints `Distance: 1.5 km`.

```blanks
local [[function]] to_km(metres)
    return metres / 1000
end
print(string.format("Distance: [[%.1f]] km", to_km(1500)))
```

---

## Find the bug 🐛

This prints an error instead of `Ready: true`. Which line is the problem?

```bug
print("Ready: " .. tostring(ready_to_fly(14)))
!local function ready_to_fly(sats)
    return sats >= 8
end
? The function is created after the line that calls it, so when print runs, ready_to_fly is still nil. Move the function above the print.
```

---

## Try it ▶

Change the numbers passed to `check` and see which message comes back.

```try
local function check(battery, wind)
    if battery < 30 then
        return false, "battery too low"
    elseif wind > 10 then
        return false, "too windy"
    end
    return true, "go"
end

local ok, why = check(85, 6)
print(string.format("Go: %s (%s)", tostring(ok), why))
ok, why = check(25, 6)
print(string.format("Go: %s (%s)", tostring(ok), why))
```

---

## Match them up 🧩

```match
local function = Makes a function that belongs to this file
return a, b = Sends back two values at once
%d = Formats a whole number
%.1f = Formats a decimal with one digit after the point
tostring = Turns any value into text
```

---

## Exercise: preflight check ✅

Write a function `preflight(battery, satellites)` that returns **two** values: `true` or `false`, and a reason.

- battery under 30: `false, "battery 25%"` (with the real number)
- otherwise, satellites under 8: `false, "only 5 satellites"`
- otherwise: `true, "all checks passed"`

The starter already calls it three times. Make it print exactly:

```expected
Hawk: GO (all checks passed)
Bolt: NO GO (battery 25%)
Kite: NO GO (only 5 satellites)
```

**Hint:** use `string.format("battery %d%%", battery)` for the battery reason.
