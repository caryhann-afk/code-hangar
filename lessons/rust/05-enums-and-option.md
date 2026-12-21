# Rust Lesson 5: Enums and Option 🚦

A flight mode is one of a fixed set: STABILIZE, AUTO, LOITER, RTL, LAND. Rust's **enums** describe exactly that, and `match` makes sure every mode is handled. The same idea gives Rust `Option`, its safe replacement for null.

## 🎯 What you'll learn

By the end of this lesson, you'll process a stream of events from a drone, switching flight modes and stepping in when the battery gets low:

```text
STABILIZE -> AUTO
Battery 64%
AUTO -> RTL (battery 28%)
Battery 22%
RTL -> LAND
Final mode: LAND
Lowest battery: 22%
```

The plan:

1. Meet the **enum**: a type that's one of a fixed set.
2. Handle every variant with `match`.
3. Give variants data to carry.
4. Meet `Option`, Rust's safe "maybe a value," and step through it.
5. Practice, then handle the mode changes.

---

## 🆕 Meet the word: `enum`

- **What it means:** short for **enum**eration, a list of every possible choice. A `Mode` is exactly one of Stabilize, Auto, Rtl, or Land.
- **Kind of word:** a Rust keyword.
- **Why it exists:** a flight mode stored as a number could accidentally be 42. An enum can only ever be one of its listed choices, and `match` must handle every one.

---

## An enum

```rust
enum Mode {
    Stabilize,
    Auto,
    Loiter,
    Rtl,
    Land,
}

fn describe(mode: &Mode) -> &str {
    match mode {
        Mode::Stabilize => "pilot flies",
        Mode::Auto => "following the mission",
        Mode::Loiter => "holding position",
        Mode::Rtl => "returning home",
        Mode::Land => "landing",
    }
}

fn main() {
    let m = Mode::Rtl;
    println!("{}", describe(&m));
}
```

If you add a new mode later and forget to handle it, the program won't compile until you do. In flight software, that's exactly the mistake you want caught.

---

## Quick check

```quiz
What happens if a match on Mode leaves out Mode::Land (and has no _ arm)?
- Land is ignored at run time
- The program crashes when Land comes up
* The program doesn't compile
- Land matches the first arm
? Right! Rust checks that a match covers every variant before the program can run.
```

---

## Variants that carry data

Each variant can hold its own values:

```rust
enum Command {
    Takeoff(u32),                 // altitude in metres
    Goto { lat: f64, lng: f64 },  // named fields
    Land,
}

fn run(cmd: &Command) {
    match cmd {
        Command::Takeoff(alt) => println!("Taking off to {alt} m"),
        Command::Goto { lat, lng } => println!("Flying to {lat}, {lng}"),
        Command::Land => println!("Landing"),
    }
}
```

---

## Predict it 🔮

```predict
enum Event {
    Battery(u32),
    Gps(u32),
    Heartbeat,
}

fn main() {
    let events = [Event::Heartbeat, Event::Battery(42), Event::Gps(9)];
    for e in &events {
        match e {
            Event::Battery(pct) if *pct < 50 => println!("low {pct}"),
            Event::Battery(pct) => println!("battery {pct}"),
            Event::Gps(sats) => println!("sats {sats}"),
            Event::Heartbeat => println!("alive"),
        }
    }
}
===
alive
low 42
sats 9
```

`if *pct < 50` after a pattern is a **guard**: the arm only matches when the condition is true too.

---

## Option: maybe a value

Rust has no null. A value that might be missing is an `Option`, which is either `Some(value)` or `None`:

```rust
fn find_drone(names: &[&str], wanted: &str) -> Option<usize> {
    for (i, n) in names.iter().enumerate() {
        if *n == wanted {
            return Some(i);
        }
    }
    None
}

fn main() {
    let fleet = ["Hawk", "Bolt", "Kite"];
    match find_drone(&fleet, "Kite") {
        Some(i) => println!("Kite is drone {i}"),
        None => println!("No such drone"),
    }
}
```

You can't use the number inside until you've handled `None`. `if let Some(i) = ...` is a shorter way when you only care about one case.

---

## 🎯 Goal: track the lowest with an Option

At the start, there is no "lowest battery" yet. `Option` says that honestly: `None`. We want:

```text
Lowest: 22%
```

## Step through it 👣

Tap **Next**.

```walk
fn main() {
    let readings = [64, 22, 40];
    let mut lowest: Option<u32> = None;
    for pct in readings {
        lowest = match lowest {
            None => Some(pct),
            Some(l) => Some(l.min(pct)),
        };
    }
    if let Some(l) = lowest {
        println!("Lowest: {l}%");
    }
}
===
3 | No readings yet, so there's no lowest. Not 0, not 100: `None`. | lowest = None |
4 | First reading: 64. | pct = 64, lowest = None |
6 | `lowest` is `None`, so the first reading becomes the lowest. | lowest = Some(64) |
7 | Next, 22: `lowest` is `Some(64)`. Take the number out as `l` and keep the smaller. | lowest = Some(22) |
7 | Next, 40: the smaller of 22 and 40 is still 22. | lowest = Some(22) |
10 | `if let Some(l)`: only runs if there's a value inside, and takes it out as `l`. | lowest = Some(22) | Lowest: 22%
```

---

## 🎯 Your turn, step 1: match an enum ✍️

```write
Finish `name` so each mode gives its name in capitals. `main` shows `AUTO`, then `LAND`.

Replace `"?"` with a `match self { ... }`:
1. `Mode::Auto => "AUTO",`
2. `Mode::Land => "LAND",`
=== starter
enum Mode {
    Auto,
    Land,
}

impl Mode {
    fn name(&self) -> &str {
        "?"
    }
}

fn main() {
    println!("{}", Mode::Auto.name());
    println!("{}", Mode::Land.name());
}
=== expected
AUTO
LAND
=== solution
enum Mode {
    Auto,
    Land,
}

impl Mode {
    fn name(&self) -> &str {
        match self {
            Mode::Auto => "AUTO",
            Mode::Land => "LAND",
        }
    }
}

fn main() {
    println!("{}", Mode::Auto.name());
    println!("{}", Mode::Land.name());
}
```

---

## 🎯 Your turn, step 2: an Option ✍️

```write
Finish the loop so `highest` ends up holding the biggest speed, starting from `None`. It should show `Highest: 18`.

Inside the loop:
1. `highest = match highest {`
2. `None => Some(s),`
3. `Some(h) => Some(h.max(s)),`
4. `};`
=== starter
fn main() {
    let speeds = [14, 9, 18, 11];
    let mut highest: Option<u32> = None;
    for s in speeds {
    }
    if let Some(h) = highest {
        println!("Highest: {h}");
    }
}
=== expected
Highest: 18
=== solution
fn main() {
    let speeds = [14, 9, 18, 11];
    let mut highest: Option<u32> = None;
    for s in speeds {
        highest = match highest {
            None => Some(s),
            Some(h) => Some(h.max(s)),
        };
    }
    if let Some(h) = highest {
        println!("Highest: {h}");
    }
}
```

The challenge matches on an `Event` enum (with data inside its variants), names the modes like step 1, and tracks the lowest battery like step 2.

---

## Fill in the blanks ✏️

Finish the program so it prints `Home is 120 m away`.

```blanks
fn distance_home(have_fix: bool) -> Option<u32> {
    if have_fix { [[Some]](120) } else { [[None]] }
}

fn main() {
    match distance_home(true) {
        Some(d) => println!("Home is {d} m away"),
        None => println!("No GPS fix"),
    }
}
```

---

## Find the bug 🐛

This won't compile: "expected `u32`, found `Option<u32>`". Which line is wrong?

```bug
fn last_reading(readings: &[u32]) -> Option<u32> {
    readings.last().copied()
}

fn main() {
!    let pct: u32 = last_reading(&[90, 85, 80]);
    println!("{pct}");
}
? last_reading gives an Option, because the list might be empty. Handle it, for example: let pct = last_reading(&[90, 85, 80]).unwrap_or(0);
```

---

## Try it ▶

Add a new command, like `Hold(u32)` for a pause in seconds, and handle it.

```try
enum Command {
    Takeoff(u32),
    Goto { lat: f64, lng: f64 },
    Land,
}

fn main() {
    let mission = [
        Command::Takeoff(30),
        Command::Goto { lat: -35.3632, lng: 149.1652 },
        Command::Goto { lat: -35.3611, lng: 149.1657 },
        Command::Land,
    ];

    for (step, cmd) in mission.iter().enumerate() {
        let text = match cmd {
            Command::Takeoff(alt) => format!("take off to {alt} m"),
            Command::Goto { lat, lng } => format!("fly to {lat}, {lng}"),
            Command::Land => String::from("land"),
        };
        println!("Step {}: {}", step + 1, text);
    }
}
```

---

## Match them up 🧩

```match
enum = A type that is exactly one of a fixed set of variants
Some(x) = An Option that holds a value
None = An Option with nothing in it
_ = A pattern that matches anything else
if let = Handles just one pattern, without a full match
```

---

## Exercise: mode changes 🛩️

A list of events came in from the drone. Finish `handle` so the program prints exactly:

```expected
STABILIZE -> AUTO
Battery 64%
AUTO -> RTL (battery 28%)
Battery 22%
RTL -> LAND
Final mode: LAND
Lowest battery: 22%
```

**How:**

1. `Mode` has a `name()` method that gives its name in capitals.
2. `Event::SetMode(m)` prints `OLD -> NEW` and changes the mode.
3. `Event::Battery(pct)` prints `Battery N%`, but when the mode is `Auto` and the battery is under 30, it switches to `Rtl` and prints `AUTO -> RTL (battery N%)` instead.
4. Track the lowest battery in an `Option<u32>`: it starts as `None`.

Stuck? Press **💡 Hint** for the next line to type.
