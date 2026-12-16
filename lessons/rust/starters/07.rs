use std::io::{self, BufRead};

fn parse_reading(line: &str) -> Result<(u32, f64, u32), String> {
    let parts: Vec<&str> = line.split(',').collect();
    // Check there are 3 fields, then parse each one with ?
    Err(String::from("not written yet"))
}

fn main() {
    let mut volts_total = 0.0;
    let mut good = 0;
    let mut skipped = 0;

    for (i, line) in io::stdin().lock().lines().enumerate() {
        let line = line.unwrap();
        // match parse_reading(&line)
    }

    // Print the totals
}
