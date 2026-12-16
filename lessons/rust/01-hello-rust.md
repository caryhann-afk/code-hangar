# Rust Lesson 1: Hello, Rust 🦀

Rust is a fast language like C and C++, with one big difference: the compiler checks your code for whole families of memory bugs before it ever runs. That's why new drone and aerospace projects are starting to use it.

By the end of this lesson, you'll:

- write and run a Rust program
- print text and values with `println!`
- make variables with `let`, and know when they need `mut`

---

## Your first program

```rust
fn main() {
    println!("Hello from the hangar!");
}
```

- `fn main()` is where every Rust program starts.
- `println!` prints a line. The `!` means it's a **macro**, a bit of code that writes code for you. For now, just remember the `!`.
- Lines end with `;`.

---

## Printing values

Put `{}` where a value should go:

```rust
fn main() {
    let name = "Hawk";
    let battery = 87;
    println!("{} has {}% battery", name, battery);
    println!("{name} is ready");   // a variable's name can go right inside the braces
}
```

`{:.1}` prints a number with one decimal place, like `{:.1}` for `12.34` printing `12.3`.

---

## Quick check

```quiz
What does println!("{} m", 30) print?
- {} m
* 30 m
- 30
- println 30 m
? Right! The {} is replaced with the value after the comma.
```

---

## Variables can't change unless you say so

In Rust, a variable is **fixed** by default. To change it later, add `mut`:

```rust
fn main() {
    let max_alt = 120;       // never changes
    let mut alt = 0;         // can change
    alt = alt + 30;
    alt += 10;
    println!("{alt} of {max_alt} m");
}
```

Forgetting `mut` is a compile error, not a bug that shows up in flight. Rust prefers to catch mistakes early.

---

## Types

Rust works out most types for you, but you can write them:

| Type | Holds | Example |
|------|-------|---------|
| `i32` | Whole numbers | `let alt: i32 = -5;` |
| `u32` | Whole numbers, never negative | `let sats: u32 = 12;` |
| `f64` | Decimal numbers | `let volts: f64 = 11.8;` |
| `bool` | true or false | `let armed: bool = false;` |
| `&str` | Text | `let mode: &str = "AUTO";` |

Rust never mixes number types silently. To do maths with an `i32` and an `f64`, convert one with `as`: `alt as f64`.

---

## Predict it 🔮

```predict
fn main() {
    let mut alt = 10;
    alt += 15;
    let volts = 11.84;
    println!("{alt} m");
    println!("{:.1} V", volts);
}
===
25 m
11.8 V
```

---

## Fill in the blanks ✏️

Finish the program so it prints `Speed: 12 m/s`.

```blanks
fn main() {
    let [[mut]] speed = 10;
    speed += 2;
    [[println!]]("Speed: {} m/s", speed);
}
```

---

## Find the bug 🐛

This won't compile. Which line needs to change?

```bug
fn main() {
!    let battery = 100;
    battery -= 15;
    println!("{battery}%");
}
? battery is changed on the next line, so it has to be declared with mut: let mut battery = 100;
```

---

## Try it ▶

Change the name and numbers, then run it.

```try
fn main() {
    let name = "Hawk";
    let mut alt = 0;
    let climb_rate = 2.5;

    println!("{name} taking off");
    alt += 20;
    println!("Altitude {alt} m, climbing at {climb_rate} m/s");
    println!("Time to 50 m: {:.1} s", (50 - alt) as f64 / climb_rate);
}
```

---

## Match them up 🧩

```match
fn main() = Where the program starts
println! = Prints a line of text
let = Makes a new variable
mut = Lets a variable change
f64 = A decimal number
```

---

## Exercise: preflight card 🛩️

Finish the program so it prints exactly:

```expected
=== Preflight: Hawk ===
Battery: 12.6 V
Satellites: 14
Planned altitude: 40 m
Flight time: 18 minutes
Status: READY
```

**How:**

1. The values are already in variables. Print each line with `println!`.
2. Print the voltage with one decimal place.
3. The flight time is `battery_mah / draw_mah_per_min`. Both are whole numbers, so the answer is too.
