use std::fmt;
use std::io::{self, BufRead};

#[derive(Clone, Copy, PartialEq)]
enum Mode {
    Stabilize,
    Auto,
    Rtl,
    Land,
}

impl Mode {
    fn from_name(name: &str) -> Option<Mode> {
        match name {
            "STABILIZE" => Some(Mode::Stabilize),
            "AUTO" => Some(Mode::Auto),
            "RTL" => Some(Mode::Rtl),
            "LAND" => Some(Mode::Land),
            _ => None,
        }
    }
}

impl fmt::Display for Mode {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        let name = match self {
            Mode::Stabilize => "STABILIZE",
            Mode::Auto => "AUTO",
            Mode::Rtl => "RTL",
            Mode::Land => "LAND",
        };
        write!(f, "{}", name)
    }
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

fn parse_number(value: &str) -> Result<u32, String> {
    value.parse().map_err(|_| format!("bad value '{value}'"))
}

fn parse_line(line: &str) -> Result<Reading, String> {
    let parts: Vec<&str> = line.split(',').collect();
    if parts.len() != 3 {
        return Err(String::from("wrong number of fields"));
    }
    let time: f64 = parts[0].parse().map_err(|_| format!("bad time '{}'", parts[0]))?;
    let message = match parts[1] {
        "MODE" => {
            let mode = Mode::from_name(parts[2]).ok_or(format!("unknown mode '{}'", parts[2]))?;
            Message::SetMode(mode)
        }
        "BATT" => Message::Battery(parse_number(parts[2])?),
        "GPS" => Message::Gps(parse_number(parts[2])?),
        other => return Err(format!("unknown message type '{other}'")),
    };
    Ok(Reading { time, message })
}

struct Monitor {
    mode: Mode,
    failsafes: u32,
    lowest_battery: Option<u32>,
    fewest_sats: Option<u32>,
}

impl Monitor {
    fn failsafe(&mut self, time: f64, reason: String, new_mode: Mode) {
        println!("{:.1}s FAILSAFE {} -> {}", time, reason, new_mode);
        self.mode = new_mode;
        self.failsafes += 1;
    }

    fn handle(&mut self, r: &Reading) {
        match r.message {
            Message::SetMode(m) => {
                println!("{:.1}s MODE {} -> {} (pilot)", r.time, self.mode, m);
                self.mode = m;
            }
            Message::Battery(pct) => {
                self.lowest_battery = Some(self.lowest_battery.map_or(pct, |low| low.min(pct)));
                if pct < 15 && self.mode != Mode::Land {
                    self.failsafe(r.time, format!("critical battery {pct}%"), Mode::Land);
                } else if pct < 30 && self.mode == Mode::Auto {
                    self.failsafe(r.time, format!("battery {pct}%"), Mode::Rtl);
                }
            }
            Message::Gps(sats) => {
                self.fewest_sats = Some(self.fewest_sats.map_or(sats, |low| low.min(sats)));
                if sats < 6 && (self.mode == Mode::Auto || self.mode == Mode::Rtl) {
                    self.failsafe(r.time, format!("only {sats} satellites"), Mode::Land);
                }
            }
        }
    }
}

fn main() {
    let mut monitor = Monitor { mode: Mode::Stabilize, failsafes: 0, lowest_battery: None, fewest_sats: None };
    let mut good = 0;
    let mut skipped = 0;

    for (i, line) in io::stdin().lock().lines().enumerate() {
        let line = line.unwrap();
        match parse_line(&line) {
            Ok(reading) => {
                monitor.handle(&reading);
                good += 1;
            }
            Err(e) => {
                let time = line.split(',').next().unwrap_or("?");
                println!("{}s skipped line {}: {}", time, i + 1, e);
                skipped += 1;
            }
        }
    }

    println!("Messages: {good} good, {skipped} skipped");
    println!("Failsafes: {}", monitor.failsafes);
    println!("Final mode: {}", monitor.mode);
    if let Some(b) = monitor.lowest_battery {
        println!("Lowest battery: {b}%");
    }
    if let Some(s) = monitor.fewest_sats {
        println!("Fewest satellites: {s}");
    }
    println!("Rust track complete!");
}
