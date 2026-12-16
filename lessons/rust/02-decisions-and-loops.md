# Rust Lesson 2: Decisions and loops 🔁

A drone's software makes decisions hundreds of times a second: is the battery low, are there enough satellites, has it reached the waypoint? This lesson covers how Rust decides and repeats.

By the end of this lesson, you'll:

- choose with `if` and `else`, and use `if` to pick a value
- repeat with `for`, `while` and `loop`
- choose between many cases with `match`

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
