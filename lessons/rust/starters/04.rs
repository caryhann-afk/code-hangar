struct Drone {
    name: String,
    battery: u32,
    altitude: u32,
    flights: u32,
}

impl Drone {
    fn new(name: &str) -> Drone {
        // Battery 100, altitude 0, flights 0
        Drone { name: name.to_string(), battery: 0, altitude: 0, flights: 0 }
    }

    // climb, descend, state and report
}

fn main() {
    let mut hawk = Drone::new("Hawk");
    // Uncomment these once the methods are written:
    // println!("{}", hawk.report());
    // hawk.climb(50);
    // println!("{}", hawk.report());
    // hawk.descend(30);
    // println!("{}", hawk.report());
    // hawk.descend(40);
    // println!("{}", hawk.report());
    println!("Flights: {}", hawk.flights);
}
