fn main() {
    let readings = [92, 71, 48, 33, 19];
    let mut lowest = 100;
    let mut return_minute = 0;

    for (i, pct) in readings.iter().enumerate() {
        let minute = i + 1;
        let label = match pct {
            50..=100 => "OK",
            25..=49 => "CAUTION",
            _ => "RETURN HOME",
        };
        println!("Minute {minute}: {pct}% {label}");
        if label == "RETURN HOME" && return_minute == 0 {
            return_minute = minute;
        }
        if *pct < lowest {
            lowest = *pct;
        }
    }

    println!("Return triggered at minute {return_minute}");
    println!("Lowest reading: {lowest}%");
}
