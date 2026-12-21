# Rust Lesson 2: Decisions and loops 🔁

A drone's software makes decisions hundreds of times a second: is the battery low, are there enough satellites, has it reached the waypoint? This lesson covers how Rust decides and repeats.

## 🎯 What you'll learn

By the end of this lesson, you'll go through a flight's battery readings, label each one, and spot when the drone should head home:

```text
Minute 1: 92% OK
...
Minute 5: 19% RETURN HOME
Return triggered at minute 5
Lowest reading: 19%
```

The plan:

1. Choose with `if` and `else`.
2. Repeat with `for`, `while`, and `loop`.
3. Meet `match`, which picks between many cases.
4. Step through a loop with a `match` inside.
5. Practice, then do the battery watch.

---

## if and else

```rust
fn main() {
    let battery = 24;
    if battery < 20 {
        println!("LAND NOW");
    } else if battery < 30 {
        println!("Return home");
    } else {
        println!("Continue mission");
    }
}
```

No brackets around the condition, but the `{ }` are always needed.

`if` can also give back a value:

```rust
let status = if battery < 30 { "LOW" } else { "OK" };
```

---

## Quick check

```quiz
let n = 5; if n { println!("yes"); }  What happens?
- It prints yes
- It prints nothing
* It doesn't compile, because n is a number, not a bool
- It prints 5
? Right! Rust needs a true/false condition. Write if n > 0 instead. C would quietly accept this; Rust doesn't.
```

---

## Loops

```rust
fn main() {
    // for over a range: 1, 2, 3, 4 (the end is left out)
    for wp in 1..5 {
        println!("Waypoint {wp}");
    }

    // for over a list
    let readings = [12.4, 12.1, 11.7];
    for v in readings {
        println!("{v} V");
    }

    // while a condition is true
    let mut alt = 0;
    while alt < 30 {
        alt += 10;
    }

    // loop forever, until break
    let mut tries = 0;
    loop {
        tries += 1;
        if tries == 3 {
            break;
        }
    }
    println!("{alt} m after {tries} tries");
}
```

`1..=5` includes the 5.

---

## Predict it 🔮

```predict
fn main() {
    let mut total = 0;
    for i in 1..=4 {
        if i % 2 == 0 {
            continue;
        }
        total += i;
    }
    println!("{total}");
}
===
4
```

---

## 🆕 Meet the word: `match`

- **What it means:** compare a value against several patterns, and use the first one that **matches**.
- **Kind of word:** a Rust keyword.
- **Why it exists:** it's a tidier, safer chain of `if`/`else if`. The compiler checks that **every** possible value is covered, so you can't forget a case.
- **Read it out loud:** `25..=49 => "CAUTION"` → "if it's anywhere from 25 to 49, the answer is CAUTION."

---

## match

`match` compares a value with patterns, top to bottom, and runs the first one that fits:

```rust
fn main() {
    let sats = 7;
    let fix = match sats {
        0 => "no fix",
        1..=3 => "2D fix",
        4..=9 => "3D fix",
        _ => "excellent fix",
    };
    println!("{fix}");   // 3D fix
}
```

`_` means "anything else". The compiler checks that every possible value is covered, so you can't forget a case.

---

## 🎯 Goal: label each reading

We want:

```text
80% OK
30% CAUTION
```

## Step through it 👣

Tap **Next**.

```walk
fn main() {
    let readings = [80, 30];
    for pct in readings {
        let label = match pct {
            50..=100 => "OK",
            25..=49 => "CAUTION",
            _ => "RETURN HOME",
        };
        println!("{pct}% {label}");
    }
}
===
2 | An array of two readings. | readings = [80, 30] |
3 | First trip: `pct` is 80. | pct = 80 |
4 | `match` checks each pattern from the top. | pct = 80 |
5 | Is 80 anywhere from 50 to 100? Yes, so `label` is "OK". The rest aren't checked. | pct = 80, label = "OK" |
9 | A variable's name can go right inside the braces. | pct = 80, label = "OK" | 80% OK
3 | Second trip: `pct` is 30. | pct = 30 | 80% OK
6 | 30 isn't 50 to 100, but it is 25 to 49: "CAUTION". | pct = 30, label = "CAUTION" | 80% OK
9 | Show it. | pct = 30, label = "CAUTION" | 80% OK\n30% CAUTION
```

---

## 🎯 Your turn, step 1: a match ✍️

```write
Label the wind speed with `match`: 0 to 10 is `Calm`, 11 to 25 is `Breezy`, anything else is `Too windy`. With 15, it shows `Breezy`.

1. `let label = match wind {`
2. `0..=10 => "Calm",` and `11..=25 => "Breezy",` and `_ => "Too windy",`
3. `};` then `println!("{label}");`
=== starter
fn main() {
    let wind = 15;
}
=== expected
Breezy
=== solution
fn main() {
    let wind = 15;
    let label = match wind {
        0..=10 => "Calm",
        11..=25 => "Breezy",
        _ => "Too windy",
    };
    println!("{label}");
}
```

---

## 🎯 Your turn, step 2: keep the lowest ✍️

```write
Loop over the readings and keep the lowest, then show `Lowest: 33%`. (`mut` lets a variable change.)

1. `for pct in readings {`
2. Inside: `if pct < lowest { lowest = pct; }`
3. `}` then `println!("Lowest: {lowest}%");`
=== starter
fn main() {
    let readings = [92, 48, 33, 71];
    let mut lowest = 100;
}
=== expected
Lowest: 33%
=== solution
fn main() {
    let readings = [92, 48, 33, 71];
    let mut lowest = 100;
    for pct in readings {
        if pct < lowest {
            lowest = pct;
        }
    }
    println!("Lowest: {lowest}%");
}
```

The challenge labels each reading (step 1), keeps the lowest (step 2), and also remembers the first minute that needed RETURN HOME.

---

## Fill in the blanks ✏️

Finish the program so it prints `Leg 1`, `Leg 2`, `Leg 3`.

```blanks
fn main() {
    [[for]] leg in 1..[[4]] {
        println!("Leg {leg}");
    }
}
```

---

## Find the bug 🐛

This won't compile: "non-exhaustive patterns". Which line is missing something?

```bug
fn main() {
    let mode = 3;
!    let name = match mode {
        0 => "STABILIZE",
        3 => "AUTO",
        6 => "RTL",
    };
    println!("{name}");
}
? match must cover every possible number. Add a catch-all arm, like _ => "OTHER", before the closing brace.
```

---

## Try it ▶

Change the battery readings, or the thresholds.

```try
fn main() {
    let readings = [92, 71, 48, 33, 19];
    for (i, pct) in readings.iter().enumerate() {
        let action = match pct {
            50..=100 => "continue",
            30..=49 => "plan to return",
            _ => "return home now",
        };
        println!("Minute {}: {}% -> {}", i + 1, pct, action);
    }
}
```

`.iter().enumerate()` gives each item with its position, starting at 0.

---

## Put it in order 🔢

Arrange the lines so the program counts down 3, 2, 1 then prints `Launch`.

```order
fn main() {
    let mut n = 3;
    while n > 0 {
        println!("{n}");
        n -= 1;
    }
    println!("Launch");
}
```

---

## Exercise: battery watch 🛩️

The battery readings for a flight are in an array. Print exactly:

```expected
Minute 1: 92% OK
Minute 2: 71% OK
Minute 3: 48% CAUTION
Minute 4: 33% CAUTION
Minute 5: 19% RETURN HOME
Return triggered at minute 5
Lowest reading: 19%
```

**How:**

1. Loop over the readings with their minute number.
2. Use `match` for the label: 50 and up is `OK`, 25 to 49 is `CAUTION`, anything lower is `RETURN HOME`.
3. Remember the first minute that needed `RETURN HOME`, and the lowest reading.

Stuck? Press **💡 Hint** for the next line to type.
