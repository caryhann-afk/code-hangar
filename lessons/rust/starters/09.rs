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
        // "STABILIZE", "AUTO", "RTL" and "LAND"
        None
    }
}

impl fmt::Display for Mode {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        let name = "?"; // match self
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

fn parse_line(line: &str) -> Result<Reading, String> {
    let parts: Vec<&str> = line.split(',').collect();
    // Parse the time, then match on the kind
    Err(String::from("not written yet"))
}

struct Monitor {
    mode: Mode,
    failsafes: u32,
    lowest_battery: Option<u32>,
    fewest_sats: Option<u32>,
}

impl Monitor {
    fn handle(&mut self, r: &Reading) {
        // Apply the failsafe rules
    }
}

fn main() {
    let mut monitor = Monitor { mode: Mode::Stabilize, failsafes: 0, lowest_battery: None, fewest_sats: None };
    let mut good = 0;
    let mut skipped = 0;

    for (i, line) in io::stdin().lock().lines().enumerate() {
        let line = line.unwrap();
        // match parse_line(&line)
    }

    // Print the summary
}
