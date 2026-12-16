# Rust Lesson 9: Final project, a flight safety monitor 🏁

This is the last lesson of the Rust track. You'll write the kind of code Rust is chosen for: a **failsafe monitor** that reads the drone's telemetry and decides, on its own, when the drone must come home or land.

You'll use everything from the track:

- **enums** for flight modes and message types
- **Result** and `?` to read telemetry that might be broken
- a **struct** with methods to hold the monitor's state
- **Option** for values not seen yet
- the **Display** trait to print modes

---

## The rules

The monitor reads one message per line: `time,KIND,value`.

| Message | Example | Meaning |
|---------|---------|---------|
| `MODE` | `0.0,MODE,AUTO` | The pilot changed the mode |
| `BATT` | `7.5,BATT,29` | Battery percent |
| `GPS` | `8.0,GPS,4` | Satellites in view |

Its failsafe rules:

1. Battery under 30% while in `AUTO`: switch to `RTL` (return to launch).
2. Battery under 15% in any mode except `LAND`: switch to `LAND`.
3. Fewer than 6 satellites while in `AUTO` or `RTL`: switch to `LAND`, because the drone can't navigate home without GPS.

A broken line or an unknown message is reported and skipped. The monitor never stops because of bad input.

---

## Quick check

```quiz
The drone is in RTL and the battery reads 25%. What does the monitor do?
* Nothing: rule 1 only applies in AUTO, and 25% isn't under 15%
- Switches to RTL again
- Switches to LAND
- Stops reading
? Right! It's already coming home. Only the critical battery rule (under 15%) would change it now.
```

---

## The types

```rust
#[derive(Clone, Copy, PartialEq)]
enum Mode {
    Stabilize,
    Auto,
    Rtl,
    Land,
}

enum Message {
    SetMode(Mode),
    Battery(u32),
    Gps(u32),
}

struct Reading {
    time: f64,
    message: Message,
}
```

`#[derive(Clone, Copy, PartialEq)]` lets a `Mode` be copied freely and compared with `==`.

---

## Predict it 🔮

```predict
#[derive(Clone, Copy, PartialEq)]
enum Mode { Auto, Rtl, Land }

fn after_battery(mode: Mode, pct: u32) -> Mode {
    if pct < 15 && mode != Mode::Land {
        Mode::Land
    } else if pct < 30 && mode == Mode::Auto {
        Mode::Rtl
    } else {
        mode
    }
}

fn name(m: Mode) -> &'static str {
    match m { Mode::Auto => "AUTO", Mode::Rtl => "RTL", Mode::Land => "LAND" }
}

fn main() {
    println!("{}", name(after_battery(Mode::Auto, 45)));
    println!("{}", name(after_battery(Mode::Auto, 22)));
    println!("{}", name(after_battery(Mode::Rtl, 22)));
    println!("{}", name(after_battery(Mode::Rtl, 9)));
}
===
AUTO
RTL
RTL
LAND
```

---

## Fill in the blanks ✏️

Finish the parser so the program prints `Battery 29%`.

```blanks
enum Message {
    Battery(u32),
}

fn parse(kind: &str, value: &str) -> Result<Message, String> {
    [[match]] kind {
        "BATT" => {
            let pct = value.parse().map_err(|_| format!("bad value '{value}'"))[[?]];
            Ok(Message::Battery(pct))
        }
        _ => Err(format!("unknown message type '{kind}'")),
    }
}

fn main() {
    match parse("BATT", "29") {
        Ok(Message::Battery(pct)) => println!("Battery {pct}%"),
        Err(e) => println!("{e}"),
    }
}
```

---

## Find the bug 🐛

The monitor switches to LAND when the battery reads exactly 30%, but the rule says *under* 15%. Which line is wrong?

```bug
fn check_battery(mode: &str, pct: u32) -> &str {
!    if pct < 30 && mode != "LAND" {
        return "LAND";
    }
    if pct < 30 && mode == "AUTO" {
        return "RTL";
    }
    mode
}

fn main() {
    println!("{}", check_battery("AUTO", 29));
}
? The critical rule should use 15, not 30: if pct < 15 && mode != "LAND". As written, any battery under 30% lands instead of returning home.
```

---

## Put it in order 🔢

Arrange the lines of `main` so it reads every line, numbers them from 1, and handles each one.

```order
fn main() {
    let lines = ["0.0,MODE,AUTO", "1.5,BATT,82"];
    for (i, line) in lines.iter().enumerate() {
        let number = i + 1;
        println!("line {number}: {line}");
    }
    println!("done");
}
```

---

## Try it ▶

Here's the battery part of the monitor on its own. Change the readings and watch the failsafes.

```try input=AUTO\n82\n61\n29\n24\n13\n9
use std::io::{self, BufRead};

fn main() {
    let mut lines = io::stdin().lock().lines();
    let mut mode = lines.next().unwrap().unwrap();
    println!("Starting in {mode}");

    for line in lines {
        let pct: u32 = match line.unwrap().trim().parse() {
            Ok(p) => p,
            Err(_) => continue,
        };
        let before = mode.clone();
        if pct < 15 && mode != "LAND" {
            mode = String::from("LAND");
        } else if pct < 30 && mode == "AUTO" {
            mode = String::from("RTL");
        }
        if mode != before {
            println!("Battery {pct}%: {before} -> {mode}");
        } else {
            println!("Battery {pct}%");
        }
    }
}
```

---

## Final exercise: the failsafe monitor 🏁

The Program input box holds a flight's telemetry, with one broken line and one unknown message. Finish the monitor so it prints exactly:

```expected
0.0s MODE STABILIZE -> AUTO (pilot)
6.0s skipped line 6: bad value 'x9'
7.5s FAILSAFE battery 29% -> RTL
8.0s FAILSAFE only 4 satellites -> LAND
10.0s skipped line 10: unknown message type 'WIND'
Messages: 8 good, 2 skipped
Failsafes: 2
Final mode: LAND
Lowest battery: 14%
Fewest satellites: 4
Rust track complete!
```

**How:**

1. `Mode` implements `Display`, and `Mode::from_name` turns `"AUTO"` into `Some(Mode::Auto)`.
2. `parse_line` returns `Result<Reading, String>`. The error for a bad number is `bad value '...'`, and for an unknown kind it's `unknown message type '...'`. When `main` skips a line, it prints the time from the line's first field, the line number and the error.
3. `Monitor::handle` applies the rules above, prints each change, and counts failsafes.
4. `lowest_battery` and `fewest_sats` are `Option<u32>`, starting at `None`.
5. Print the summary and the closing line.
