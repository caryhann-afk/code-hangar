fn check(name: &str, pct: u32, sats: u32) -> String {
    // Battery first (30% or more), then satellites (6 or more)
    format!("{name}: ?")
}

fn is_go(line: &str) -> bool {
    // True when the line ends with ": GO"
    false
}

fn main() {
    let names = ["Hawk", "Bolt", "Kite", "Wasp"];
    let batteries = [82, 25, 64, 18];
    let satellites = [12, 11, 5, 14];
    let mut ready = 0;

    for i in 0..names.len() {
        // Check drone i, print its line, and count it if it's go
    }

    println!("Fleet ready: {} of {}", ready, names.len());
}
