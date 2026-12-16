fn check(name: &str, pct: u32, sats: u32) -> String {
    if pct < 30 {
        return format!("{name}: NO GO (battery {pct}%)");
    }
    if sats < 6 {
        return format!("{name}: NO GO (only {sats} satellites)");
    }
    format!("{name}: GO")
}

fn is_go(line: &str) -> bool {
    line.ends_with(": GO")
}

fn main() {
    let names = ["Hawk", "Bolt", "Kite", "Wasp"];
    let batteries = [82, 25, 64, 18];
    let satellites = [12, 11, 5, 14];
    let mut ready = 0;

    for i in 0..names.len() {
        let line = check(names[i], batteries[i], satellites[i]);
        println!("{line}");
        if is_go(&line) {
            ready += 1;
        }
    }

    println!("Fleet ready: {} of {}", ready, names.len());
}
