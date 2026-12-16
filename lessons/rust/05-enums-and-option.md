# Rust Lesson 5: Enums and Option 🚦

A flight mode is one of a fixed set: STABILIZE, AUTO, LOITER, RTL, LAND. Rust's **enums** describe exactly that, and `match` makes sure every mode is handled. The same idea gives Rust `Option`, its safe replacement for null.

By the end of this lesson, you'll:

- define an enum, including variants that carry data
- handle every variant with `match`
- use `Option` for a value that might be missing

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
