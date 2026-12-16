trait Sensor {
    fn name(&self) -> String;
    fn read(&self) -> f64;
    fn healthy(&self) -> bool {
        true
    }
}

struct Barometer {
    altitude: f64,
}

struct Gps {
    sats: u32,
}

struct BatteryMonitor {
    volts: f64,
}

struct Compass {
    heading: f64,
}

impl Sensor for Barometer {
    fn name(&self) -> String { String::from("barometer") }
    fn read(&self) -> f64 { self.altitude }
}

// impl Sensor for Gps, BatteryMonitor and Compass

fn main() {
    let sensors: Vec<Box<dyn Sensor>> = vec![
        Box::new(Barometer { altitude: 30.2 }),
        // Add Gps { sats: 4 }, BatteryMonitor { volts: 11.6 }, Compass { heading: 91.5 }
    ];

    // Print each sensor, then the two summary lines
    for s in &sensors {
        println!("{:<10} {:>6.1}", s.name(), s.read());
    }
}
