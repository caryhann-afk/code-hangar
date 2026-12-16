#[derive(Clone, Copy, PartialEq)]
enum Mode {
    Stabilize,
    Auto,
    Rtl,
    Land,
}

impl Mode {
    fn name(&self) -> &str {
        match self {
            Mode::Stabilize => "STABILIZE",
            Mode::Auto => "AUTO",
            Mode::Rtl => "RTL",
            Mode::Land => "LAND",
        }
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
        match e {
            Event::SetMode(new_mode) => {
                println!("{} -> {}", mode.name(), new_mode.name());
                mode = *new_mode;
            }
            Event::Battery(pct) => {
                if mode == Mode::Auto && *pct < 30 {
                    println!("{} -> {} (battery {}%)", mode.name(), Mode::Rtl.name(), pct);
                    mode = Mode::Rtl;
                } else {
                    println!("Battery {pct}%");
                }
                lowest = match lowest {
                    Some(low) if low <= *pct => Some(low),
                    _ => Some(*pct),
                };
            }
        }
    }

    println!("Final mode: {}", mode.name());
    if let Some(low) = lowest {
        println!("Lowest battery: {low}%");
    }
}
