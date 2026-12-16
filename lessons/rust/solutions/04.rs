struct Drone {
    name: String,
    battery: u32,
    altitude: u32,
    flights: u32,
}

impl Drone {
    fn new(name: &str) -> Drone {
        Drone { name: name.to_string(), battery: 100, altitude: 0, flights: 0 }
    }

    fn climb(&mut self, m: u32) {
        if self.altitude == 0 {
            self.flights += 1;
        }
        self.altitude += m;
        self.battery -= m / 10;
    }

    fn descend(&mut self, m: u32) {
        let drop = m.min(self.altitude);
        self.altitude -= drop;
        self.battery -= drop / 10;
    }

    fn state(&self) -> &str {
        if self.altitude > 0 { "FLYING" } else { "LANDED" }
    }

    fn report(&self) -> String {
        format!("{}: {} m, {}%, {}", self.name, self.altitude, self.battery, self.state())
    }
}

fn main() {
    let mut hawk = Drone::new("Hawk");
    println!("{}", hawk.report());
    hawk.climb(50);
    println!("{}", hawk.report());
    hawk.descend(30);
    println!("{}", hawk.report());
    hawk.descend(40);
    println!("{}", hawk.report());
    println!("Flights: {}", hawk.flights);
}
