use std::io::{self, BufRead};

fn parse_reading(line: &str) -> Result<(u32, f64, u32), String> {
    let parts: Vec<&str> = line.split(',').collect();
    if parts.len() < 3 {
        return Err(String::from("missing percent"));
    }
    let minute: u32 = parts[0].parse().map_err(|_| format!("bad minute '{}'", parts[0]))?;
    let volts: f64 = parts[1].parse().map_err(|_| format!("bad volts '{}'", parts[1]))?;
    let pct: u32 = parts[2].parse().map_err(|_| format!("bad percent '{}'", parts[2]))?;
    if pct > 100 {
        return Err(format!("percent out of range: {pct}"));
    }
    Ok((minute, volts, pct))
}

fn main() {
    let mut volts_total = 0.0;
    let mut good = 0;
    let mut skipped = 0;

    for (i, line) in io::stdin().lock().lines().enumerate() {
        let line = line.unwrap();
        match parse_reading(&line) {
            Ok((minute, volts, pct)) => {
                println!("Minute {minute}: {volts:.1} V, {pct}%");
                volts_total += volts;
                good += 1;
            }
            Err(e) => {
                println!("Line {} skipped: {}", i + 1, e);
                skipped += 1;
            }
        }
    }

    println!("Good readings: {good}, skipped: {skipped}");
    println!("Average: {:.1} V", volts_total / good as f64);
}
