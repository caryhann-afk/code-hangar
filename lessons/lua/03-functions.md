# Lua Lesson 3: Functions 🧰

ArduPilot scripts are built out of functions. The flight controller calls one of your functions over and over, and that function calls smaller helpers. Time to learn how they work in Lua.

## 🎯 What you'll learn

By the end of this lesson, you'll write a preflight check that hands back **two** answers at once, GO or NO GO, and the reason:

```text
Hawk: GO (all checks passed)
Bolt: NO GO (battery 25%)
Kite: NO GO (only 5 satellites)
```

The plan:

1. Write a function with `local function`.
2. Return more than one value.
3. Step through a function returning two values.
4. Practice, and meet `string.format`.
5. Do the preflight check.

---

## 🆕 Meet the words: `local function` and `return`

- **`local function`** makes a function that belongs to this script, just like `local` makes a variable.
- **`return`** hands answers back. In Lua it can hand back **several** at once: `return false, "too windy"`.
- **Kind of word:** Lua keywords.
- **Read it out loud:** `local ok, reason = wind(14)` → "call wind with 14, and put its two answers in ok and reason."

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

## 🎯 Goal: two answers from one function

We want:

```text
false too windy
```

## Step through it 👣

Tap **Next**.

```walk
local function wind(speed)
    if speed > 10 then
        return false, "too windy"
    end
    return true, "OK to fly"
end

local ok, reason = wind(14)
print(ok, reason)
===
1 | Lua learns the function. Nothing runs yet. | |
8 | Call `wind(14)`. Jump in with `speed` = 14. | speed = 14 |
2 | Is 14 > 10? Yes. | speed = 14 |
3 | Hand back **two** values and leave the function. | speed = 14 |
8 | The two answers drop into `ok` and `reason`, in order. | ok = false, reason = "too windy" |
9 | `print` with commas puts a gap between them. | ok = false, reason = "too windy" | false	too windy
```

---

## 🎯 Your turn: return two values ✍️

```write
Finish `check` so it returns `false, "too high"` when `alt` is over 121, and `true, "OK"` otherwise. The bottom shows `false too high`.

1. `if alt > 121 then return false, "too high" end`
2. `return true, "OK"`
=== starter
local function check(alt)
    return true, "OK"
end

local ok, reason = check(130)
print(ok, reason)
=== expected
false	too high
=== solution
local function check(alt)
    if alt > 121 then return false, "too high" end
    return true, "OK"
end

local ok, reason = check(130)
print(ok, reason)
```

The challenge is this with three possible answers, and one of the reasons is built with `string.format`, coming up next.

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

Stuck? Press **💡 Hint** for the next line to type.
