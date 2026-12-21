# Rust Lesson 4: Structs and methods 🏗️

A drone has a name, a battery level, an altitude, a mode. A **struct** groups those together into one type, and `impl` gives it methods.

## 🎯 What you'll learn

By the end of this lesson, you'll build a `Drone` type with methods that climb, descend, and report:

```text
Hawk: 0 m, 100%, LANDED
Hawk: 50 m, 95%, FLYING
Hawk: 20 m, 92%, FLYING
Hawk: 0 m, 90%, LANDED
Flights: 1
```

The plan:

1. Define a struct and make values of it.
2. Meet `impl`, `&self`, and `&mut self`.
3. Write a constructor called `new`.
4. Step through a method changing a drone.
5. Practice, then build the drone type.

---

## A struct

```rust
struct Drone {
    name: String,
    battery: u32,
    altitude: f64,
}

fn main() {
    let mut hawk = Drone {
        name: String::from("Hawk"),
        battery: 90,
        altitude: 0.0,
    };
    hawk.altitude = 25.0;
    println!("{} at {} m", hawk.name, hawk.altitude);
}
```

To change any field, the whole variable has to be `mut`.

---

## 🆕 Meet the words: `impl` and `self`

- **`impl`** means "**impl**ementation": the block where you write a struct's methods.
- **`&self`** means the method only **reads** the drone. **`&mut self`** means it can **change** it.
- **Kind of word:** Rust keywords.
- **Why they exist:** Rust makes you say up front whether a method changes things, so the compiler can check you never change something you only borrowed to read.

---

## Methods

```rust
impl Drone {
    // A constructor: Drone::new("Hawk")
    fn new(name: &str) -> Drone {
        Drone { name: name.to_string(), battery: 100, altitude: 0.0 }
    }

    // &self: reads the drone
    fn is_flying(&self) -> bool {
        self.altitude > 0.0
    }

    // &mut self: changes the drone
    fn climb(&mut self, metres: f64) {
        self.altitude += metres;
    }
}
```

Call them with a dot: `hawk.climb(10.0)`, `hawk.is_flying()`. Functions without `self`, like `new`, are called with `::`: `Drone::new("Hawk")`.

---

## 🎯 Goal: a method changes the drone

We want:

```text
Hawk at 25 m
```

## Step through it 👣

Tap **Next**.

```walk
struct Drone { name: String, altitude: u32 }

impl Drone {
    fn new(name: &str) -> Drone {
        Drone { name: name.to_string(), altitude: 0 }
    }
    fn climb(&mut self, m: u32) {
        self.altitude += m;
    }
}

fn main() {
    let mut hawk = Drone::new("Hawk");
    hawk.climb(25);
    println!("{} at {} m", hawk.name, hawk.altitude);
}
===
1 | Rust learns the struct: a name and an altitude. | |
13 | `Drone::new` is called with `::` because it has no `self`: it makes a new drone. `mut` lets hawk change later. | |
5 | Build the drone and hand it back. | hawk.altitude = 0 |
14 | Call `climb` with a dot. It takes `&mut self`, so it may change hawk. | hawk.altitude = 0 |
8 | `self` is hawk. 0 + 25. | hawk.altitude = 25 |
15 | Show it. | hawk.altitude = 25 | Hawk at 25 m
```

---

## 🎯 Your turn: write a method ✍️

```write
Add a method `land(&mut self)` that sets `self.altitude` to 0, then remove the `//` in `main`. It should show `Hawk at 0 m`.

1. Inside `impl Drone`, add: `fn land(&mut self) { self.altitude = 0; }`
2. In `main`, delete the `// ` before `hawk.land();`
=== starter
struct Drone { name: String, altitude: u32 }

impl Drone {
    fn new(name: &str) -> Drone {
        Drone { name: name.to_string(), altitude: 0 }
    }
    fn climb(&mut self, m: u32) {
        self.altitude += m;
    }
}

fn main() {
    let mut hawk = Drone::new("Hawk");
    hawk.climb(25);
    // hawk.land();
    println!("{} at {} m", hawk.name, hawk.altitude);
}
=== expected
Hawk at 0 m
=== solution
struct Drone { name: String, altitude: u32 }

impl Drone {
    fn new(name: &str) -> Drone {
        Drone { name: name.to_string(), altitude: 0 }
    }
    fn climb(&mut self, m: u32) {
        self.altitude += m;
    }
    fn land(&mut self) { self.altitude = 0; }
}

fn main() {
    let mut hawk = Drone::new("Hawk");
    hawk.climb(25);
    hawk.land();
    println!("{} at {} m", hawk.name, hawk.altitude);
}
```

The challenge writes four methods like this: two that change the drone (`&mut self`) and two that only read it (`&self`).

---

## Quick check

```quiz
fn land(&self) { self.altitude = 0.0; }  Why won't this compile?
- altitude must be a whole number
* &self only lets the method read the drone; changing it needs &mut self
- Methods can't change fields
- land is a reserved word
? Right! The method's signature says what it may do. To change a field it must take &mut self.
```

---

## Predict it 🔮

```predict
struct Counter {
    count: u32,
}

impl Counter {
    fn bump(&mut self) -> u32 {
        self.count += 1;
        self.count
    }
}

fn main() {
    let mut c = Counter { count: 5 };
    c.bump();
    let n = c.bump();
    println!("{n}");
}
===
7
```

---

## Printing a struct quickly

Add `#[derive(Debug)]` above a struct, and `{:?}` prints all its fields. It's great while you're testing:

```rust
#[derive(Debug)]
struct Waypoint {
    lat: f64,
    lng: f64,
}

fn main() {
    let wp = Waypoint { lat: -35.36, lng: 149.16 };
    println!("{:?}", wp);   // Waypoint { lat: -35.36, lng: 149.16 }
}
```

---

## Fill in the blanks ✏️

Finish the method so the program prints `Hawk landed`.

```blanks
struct Drone {
    name: String,
    altitude: f64,
}

impl Drone {
    fn land(&[[mut]] self) {
        [[self]].altitude = 0.0;
    }
}

fn main() {
    let mut d = Drone { name: String::from("Hawk"), altitude: 30.0 };
    d.land();
    if d.altitude == 0.0 {
        println!("{} landed", d.name);
    }
}
```

---

## Find the bug 🐛

This won't compile: "cannot borrow `d` as mutable". Which line needs to change?

```bug
struct Drone {
    battery: u32,
}

impl Drone {
    fn drain(&mut self) {
        self.battery -= 5;
    }
}

fn main() {
!    let d = Drone { battery: 80 };
    d.drain();
    println!("{}", d.battery);
}
? drain changes the drone, so d has to be mutable: let mut d = Drone { battery: 80 };
```

---

## Try it ▶

Add a `descend` method, and call it.

```try
struct Drone {
    name: String,
    battery: f64,
    altitude: f64,
}

impl Drone {
    fn new(name: &str) -> Drone {
        Drone { name: name.to_string(), battery: 100.0, altitude: 0.0 }
    }

    fn climb(&mut self, metres: f64) {
        self.altitude += metres;
        self.battery -= metres / 10.0;
    }

    fn report(&self) -> String {
        format!("{}: {} m, {}%", self.name, self.altitude, self.battery)
    }
}

fn main() {
    let mut hawk = Drone::new("Hawk");
    println!("{}", hawk.report());
    hawk.climb(40.0);
    println!("{}", hawk.report());
}
```

---

## Put it in order 🔢

Arrange the lines into a program that prints `Kite 2`.

```order
struct Drone {
    name: String,
    flights: u32,
}
fn main() {
    let mut d = Drone { name: String::from("Kite"), flights: 1 };
    d.flights += 1;
    println!("{} {}", d.name, d.flights);
}
```

---

## Exercise: a drone type 🛩️

Finish the `Drone` struct and its methods so the program prints exactly:

```expected
Hawk: 0 m, 100%, LANDED
Hawk: 50 m, 95%, FLYING
Hawk: 20 m, 92%, FLYING
Hawk: 0 m, 90%, LANDED
Flights: 1
```

**How:**

1. `new(name)` sets the battery to 100, the altitude to 0 and flights to 0.
2. `climb(m)`: when it's on the ground, count a new flight. Add `m` to the altitude and use `m / 10` percent of battery.
3. `descend(m)`: never go below 0. Use one tenth of the distance actually descended.
4. `state()` gives `"FLYING"` above 0 m and `"LANDED"` at 0 m.
5. `report()` gives the line in the format above.

Keep the battery and altitude as whole numbers (`u32`).

Stuck? Press **💡 Hint** for the next line to type.
