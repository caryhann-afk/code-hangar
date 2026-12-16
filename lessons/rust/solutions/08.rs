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

impl Sensor for Gps {
    fn name(&self) -> String { String::from("gps") }
    fn read(&self) -> f64 { self.sats as f64 }
    fn healthy(&self) -> bool { self.sats >= 6 }
}

impl Sensor for BatteryMonitor {
    fn name(&self) -> String { String::from("battery") }
    fn read(&self) -> f64 { self.volts }
    fn healthy(&self) -> bool { self.volts > 10.5 }
}

impl Sensor for Compass {
    fn name(&self) -> String { String::from("compass") }
    fn read(&self) -> f64 { self.heading }
}

fn main() {
    let sensors: Vec<Box<dyn Sensor>> = vec![
        Box::new(Barometer { altitude: 30.2 }),
        Box::new(Gps { sats: 4 }),
        Box::new(BatteryMonitor { volts: 11.6 }),
        Box::new(Compass { heading: 91.5 }),
    ];

    let mut faults: Vec<String> = Vec::new();
    for s in &sensors {
        let state = if s.healthy() { "OK" } else { "FAULT" };
        println!("{:<10} {:>6.1}  {}", s.name(), s.read(), state);
        if !s.healthy() {
            faults.push(s.name());
        }
    }

    println!("Healthy: {} of {}", sensors.len() - faults.len(), sensors.len());
    println!("Faults: {}", faults.join(", "));
}
