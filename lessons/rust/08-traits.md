# Rust Lesson 8: Traits 🧩

A drone has many sensors: a barometer, a GPS, a battery monitor. They work differently, but the flight software wants to ask each one the same questions: what's your name, what do you read, are you healthy? A **trait** describes that shared set of methods.

## 🎯 What you'll learn

By the end of this lesson, you'll ask four very different sensors the same questions, and report which ones are healthy:

```text
barometer    30.2  OK
gps           4.0  FAULT
battery      11.6  OK
compass      91.5  OK
Healthy: 3 of 4
Faults: gps
```

The plan:

1. Meet the **trait**: a shared set of methods.
2. Give a trait a default method.
3. Keep different types in one list with `Box<dyn Trait>`, and step through it.
4. Practice.
5. Do the sensor health check.

---

## 🆕 Meet the words: `trait` and `impl ... for`

- **`trait`** means a set of methods that several types promise to have, like a job description.
- **`impl Sensor for Gps`** means "here's how a Gps does the Sensor job."
- **Kind of word:** Rust keywords.
- **Why they exist:** a barometer and a GPS work differently, but the flight software wants to ask both "what's your name?" and "what do you read?" A trait lets it ask without caring which kind it is.

---

## A trait

```rust
trait Sensor {
    fn name(&self) -> String;
    fn read(&self) -> f64;
}

struct Barometer {
    altitude: f64,
}

struct BatteryMonitor {
    volts: f64,
}

impl Sensor for Barometer {
    fn name(&self) -> String {
        String::from("barometer")
    }
    fn read(&self) -> f64 {
        self.altitude
    }
}

impl Sensor for BatteryMonitor {
    fn name(&self) -> String {
        String::from("battery")
    }
    fn read(&self) -> f64 {
        self.volts
    }
}
```

A trait only lists what the methods look like. Each `impl Sensor for ...` fills them in for one type.

---

## Quick check

```quiz
A type says impl Sensor for Gps but leaves out the read method. What happens?
- read returns 0
- The program crashes when read is called
* It doesn't compile until read is written
- Gps uses Barometer's read
? Right! Implementing a trait means providing every method it requires (except ones with a default).
```

---

## Default methods

A trait can include a method with a body. Every type gets it for free, and can replace it if it needs to:

```rust
trait Sensor {
    fn name(&self) -> String;
    fn read(&self) -> f64;

    fn report(&self) -> String {
        format!("{}: {:.1}", self.name(), self.read())
    }
}
```

---

## Different types in one list

To keep a barometer and a battery monitor in the same `Vec`, store each as a `Box<dyn Sensor>`: "something on the heap that implements Sensor".

```rust
fn main() {
    let sensors: Vec<Box<dyn Sensor>> = vec![
        Box::new(Barometer { altitude: 30.2 }),
        Box::new(BatteryMonitor { volts: 11.84 }),
    ];
    for s in &sensors {
        println!("{}", s.report());
    }
}
```

The right `read` is called for each one.

---

## 🎯 Goal: one loop, different sensors

We want:

```text
barometer 30.2
battery 11.8
```

## Step through it 👣

Tap **Next**.

```walk
fn main() {
    let sensors: Vec<Box<dyn Sensor>> = vec![
        Box::new(Barometer { altitude: 30.2 }),
        Box::new(BatteryMonitor { volts: 11.8 }),
    ];
    for s in &sensors {
        println!("{} {}", s.name(), s.read());
    }
}
===
2 | A Vec of boxes. Each box holds "something that implements Sensor." | |
3 | A Barometer goes in one box. | sensors = [Barometer] |
4 | A BatteryMonitor goes in another. Different types, same list. | sensors = [Barometer, BatteryMonitor] |
6 | First, `s` is the Barometer. | s = Barometer |
7 | Its own `name` and `read` run. | s = Barometer | barometer 30.2
6 | Next, `s` is the BatteryMonitor. | s = BatteryMonitor | barometer 30.2
7 | Same line of code, but the BatteryMonitor's methods run. | s = BatteryMonitor | barometer 30.2\nbattery 11.8
```

---

## 🎯 Your turn: implement a trait ✍️

```write
Write `impl Sensor for Compass`, so `main` shows `compass 91.5`.

1. `impl Sensor for Compass {`
2. `fn name(&self) -> String { String::from("compass") }`
3. `fn read(&self) -> f64 { self.heading }`
4. `}`
5. In `main`, remove the `// ` before `println!`.
=== starter
trait Sensor {
    fn name(&self) -> String;
    fn read(&self) -> f64;
}

struct Compass {
    heading: f64,
}

fn main() {
    let c = Compass { heading: 91.5 };
    // println!("{} {}", c.name(), c.read());
    let _ = c.heading;
}
=== expected
compass 91.5
=== solution
trait Sensor {
    fn name(&self) -> String;
    fn read(&self) -> f64;
}

struct Compass {
    heading: f64,
}

impl Sensor for Compass {
    fn name(&self) -> String { String::from("compass") }
    fn read(&self) -> f64 { self.heading }
}

fn main() {
    let c = Compass { heading: 91.5 };
    println!("{} {}", c.name(), c.read());
    let _ = c.heading;
}
```

The challenge implements three sensors like this, and two of them also replace the default `healthy`.

---

## Predict it 🔮

```predict
trait Check {
    fn ok(&self) -> bool;
    fn label(&self) -> &str {
        if self.ok() { "PASS" } else { "FAIL" }
    }
}

struct Sats(u32);
struct Volts(f64);

impl Check for Sats {
    fn ok(&self) -> bool { self.0 >= 6 }
}

impl Check for Volts {
    fn ok(&self) -> bool { self.0 > 11.0 }
    fn label(&self) -> &str { if self.ok() { "GOOD" } else { "LOW" } }
}

fn main() {
    let checks: Vec<Box<dyn Check>> = vec![Box::new(Sats(4)), Box::new(Volts(11.6)), Box::new(Sats(9))];
    let labels: Vec<&str> = checks.iter().map(|c| c.label()).collect();
    println!("{}", labels.join(" "));
}
===
FAIL GOOD PASS
```

`struct Sats(u32);` is a **tuple struct**: one unnamed field, reached with `.0`.

---

## Making a type printable

`println!("{}", x)` works for any type that implements the standard `Display` trait:

```rust
use std::fmt;

struct Waypoint {
    lat: f64,
    lng: f64,
}

impl fmt::Display for Waypoint {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "({:.4}, {:.4})", self.lat, self.lng)
    }
}

fn main() {
    let wp = Waypoint { lat: -35.36321, lng: 149.16523 };
    println!("Next waypoint {}", wp);   // Next waypoint (-35.3632, 149.1652)
}
```

---

## Fill in the blanks ✏️

Finish the code so it prints `GPS: 12`.

```blanks
trait Sensor {
    fn read(&self) -> u32;
}

struct Gps {
    sats: u32,
}

[[impl]] Sensor [[for]] Gps {
    fn read(&self) -> u32 {
        self.sats
    }
}

fn main() {
    let g = Gps { sats: 12 };
    println!("GPS: {}", g.read());
}
```

---

## Find the bug 🐛

This won't compile: "not all trait items implemented, missing: `read`". Which line has the problem?

```bug
trait Sensor {
    fn read(&self) -> f64;
}

struct Compass {
    heading: f64,
}

impl Sensor for Compass {
!    fn reading(&self) -> f64 {
        self.heading
    }
}

fn main() {
    println!("{}", Compass { heading: 90.0 }.read());
}
? The method's name has to match the trait exactly. Rename it to fn read(&self) -> f64.
```

---

## Try it ▶

Add a `Gps` sensor type that reads a satellite count, and put it in the list.

```try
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

struct BatteryMonitor {
    volts: f64,
}

impl Sensor for Barometer {
    fn name(&self) -> String { String::from("barometer") }
    fn read(&self) -> f64 { self.altitude }
}

impl Sensor for BatteryMonitor {
    fn name(&self) -> String { String::from("battery") }
    fn read(&self) -> f64 { self.volts }
    fn healthy(&self) -> bool { self.volts > 10.5 }
}

fn main() {
    let sensors: Vec<Box<dyn Sensor>> = vec![
        Box::new(Barometer { altitude: 30.2 }),
        Box::new(BatteryMonitor { volts: 10.2 }),
    ];
    for s in &sensors {
        let state = if s.healthy() { "OK" } else { "FAULT" };
        println!("{:<10} {:>6.1}  {}", s.name(), s.read(), state);
    }
}
```

`{:<10}` pads on the right to 10 characters, and `{:>6.1}` lines numbers up on the right.

---

## Match them up 🧩

```match
trait = A set of methods that several types can share
impl Trait for Type = Fills in a trait's methods for one type
default method = A trait method with a body that types get for free
Box<dyn Trait> = Holds any type that implements the trait
Display = The trait that lets {} print your type
```

---

## Exercise: sensor health check 🛩️

Finish the three sensor types and the health check so the program prints exactly:

```expected
barometer    30.2  OK
gps           4.0  FAULT
battery      11.6  OK
compass      91.5  OK
Healthy: 3 of 4
Faults: gps
```

**How:**

1. Each sensor implements `name` and `read`. The trait's default `healthy` is `true`.
2. `Gps` replaces `healthy`: healthy with 6 or more satellites. `BatteryMonitor` replaces it too: healthy above 10.5 V.
3. Print each sensor with `{:<10}` for the name and `{:>6.1}` for the reading, then `OK` or `FAULT`.
4. Count the healthy ones, and list the names of the faulty ones joined with `, `.

Stuck? Press **💡 Hint** for the next line to type.
