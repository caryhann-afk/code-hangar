#[derive(Clone, Copy, PartialEq)]
enum Mode {
    Stabilize,
    Auto,
    Rtl,
    Land,
}

impl Mode {
    fn name(&self) -> &str {
        // Give each mode's name in capitals
        "?"
    }
}

enum Event {
    SetMode(Mode),
    Battery(u32),
}

fn main() {
    let events = [
        Event::SetMode(Mode::Auto),
        Event::Battery(64),
        Event::Battery(28),
        Event::Battery(22),
        Event::SetMode(Mode::Land),
    ];

    let mut mode = Mode::Stabilize;
    let mut lowest: Option<u32> = None;

    for e in &events {
        // match on the event
    }

    println!("Final mode: {}", mode.name());
    // Print the lowest battery
}
