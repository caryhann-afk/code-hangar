fn main() {
    let name = "Hawk";
    let volts = 12.6;
    let satellites = 14;
    let altitude = 40;
    let battery_mah = 5400;
    let draw_mah_per_min = 300;

    println!("=== Preflight: {name} ===");
    println!("Battery: {:.1} V", volts);
    println!("Satellites: {satellites}");
    println!("Planned altitude: {altitude} m");
    println!("Flight time: {} minutes", battery_mah / draw_mah_per_min);
    println!("Status: READY");
}
