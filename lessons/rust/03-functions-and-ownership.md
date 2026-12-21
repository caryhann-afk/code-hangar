# Rust Lesson 3: Functions and ownership 🔑

Functions in Rust look a lot like other languages. What's new is **ownership**: the rules that let Rust free memory safely without a garbage collector, and catch "use after free" bugs before the program runs.

## 🎯 What you'll learn

By the end of this lesson, you'll write check functions that build a GO / NO GO line for each drone, and count the ready ones:

```text
Hawk: GO
Bolt: NO GO (battery 25%)
Kite: NO GO (only 5 satellites)
Wasp: NO GO (battery 18%)
Fleet ready: 1 of 4
```

The plan:

1. Write functions with typed inputs and a return value.
2. Learn Rust's two kinds of text: `String` and `&str`.
3. Meet **ownership**, and lending with `&`.
4. Step through lending a value.
5. Practice, then write the preflight checks.

---

## Functions

```rust
fn flight_minutes(mah: u32, draw_per_min: u32) -> u32 {
    mah / draw_per_min
}

fn main() {
    let t = flight_minutes(5400, 300);
    println!("{t} minutes");
}
```

- Every input needs a type.
- `-> u32` is the return type.
- The **last line without a `;`** is the value the function returns. `return x;` also works, and is handy for leaving early.

---

## Quick check

```quiz
fn double(x: i32) -> i32 { x * 2; }  Why won't this compile?
- double is a reserved word
* The ; turns x * 2 into a statement, so the function returns nothing
- i32 can't be multiplied
- Functions need the return keyword
? Right! Without the ; the last expression is the return value. With it, the function gives back nothing, which doesn't match -> i32.
```

---

## String and &str

Rust has two kinds of text:

- `&str` is a view of text stored somewhere else, like the literal `"Hawk"`.
- `String` is text the program owns and can grow: `String::from("Hawk")` or `"Hawk".to_string()`.

```rust
let mut callsign = String::from("HAWK");
callsign.push_str("-01");
println!("{callsign}");   // HAWK-01
```

---

## 🆕 Meet the words: ownership and borrowing

- **Ownership** means every value has exactly one **owner**. When the owner goes away, the value's memory is freed.
- **Borrowing** means lending a value with `&` instead of giving it away. The owner keeps it.
- **Kind of word:** Rust rules, checked by the compiler.
- **Why they exist:** with one owner, memory is never freed twice, and never used after it's freed. Those are two of the most common bugs in C, and Rust catches them before the program ever runs.

---

## Ownership

Each value has exactly one **owner**. When you pass a `String` to a function, ownership **moves** into it, and the old variable can't be used any more:

```rust
fn log(msg: String) {
    println!("LOG: {msg}");
}

fn main() {
    let m = String::from("Armed");
    log(m);
    // println!("{m}");   // error: m was moved into log
}
```

When the owner goes away, the memory is freed. Because only one owner exists, it's never freed twice, and never used after being freed.

---

## Borrowing with &

Usually you just want to **lend** a value. Pass `&m`, and take `&String` or better `&str`:

```rust
fn log(msg: &str) {
    println!("LOG: {msg}");
}

fn main() {
    let m = String::from("Armed");
    log(&m);
    log(&m);           // still fine: m was only lent
    log("Taking off"); // a literal is already a &str
}
```

To let a function **change** what you lend it, lend it with `&mut`:

```rust
fn add_suffix(name: &mut String) {
    name.push_str("-01");
}
```

and call it with `add_suffix(&mut callsign);`.

---

## 🎯 Goal: lend a value twice

We want:

```text
LOG: Armed
LOG: Armed
```

## Step through it 👣

Tap **Next**.

```walk
fn log(msg: &str) {
    println!("LOG: {msg}");
}

fn main() {
    let m = String::from("Armed");
    log(&m);
    log(&m);
}
===
5 | The program starts at `main`. | |
6 | `main` owns a String. | m = "Armed" (owned by main) |
7 | `&m` **lends** it to `log`. `main` still owns it. | m = "Armed" (lent to log) |
2 | `log` reads it. | msg = "Armed" | LOG: Armed
3 | `log` ends. The loan is over; nothing is freed, because `log` never owned it. | m = "Armed" (owned by main) | LOG: Armed
8 | Lend it again. Without the `&`, the first call would have **moved** it away, and this line wouldn't compile. | m = "Armed" (lent to log) | LOG: Armed\nLOG: Armed
9 | `main` ends. Its owner goes away, so the String's memory is freed, exactly once. | | LOG: Armed\nLOG: Armed
```

---

## 🎯 Your turn, step 1: a function that returns ✍️

```write
Finish `minutes_left` so it returns `pct / drain`. `main` shows `Minutes: 16`.

Inside the braces, with no semicolon: `pct / drain`
=== starter
fn minutes_left(pct: u32, drain: u32) -> u32 {
    0
}

fn main() {
    println!("Minutes: {}", minutes_left(80, 5));
}
=== expected
Minutes: 16
=== solution
fn minutes_left(pct: u32, drain: u32) -> u32 {
    pct / drain
}

fn main() {
    println!("Minutes: {}", minutes_left(80, 5));
}
```

(A last line with no `;` is the value the function hands back.)

---

## 🎯 Your turn, step 2: build a String ✍️

`format!` works just like `println!`, but hands back a `String` instead of showing it.

```write
Finish `status` so it returns `"<name>: <pct>%"` using `format!`. `main` shows `Hawk: 82%`.

Inside the braces: `format!("{name}: {pct}%")`
=== starter
fn status(name: &str, pct: u32) -> String {
    String::new()
}

fn main() {
    println!("{}", status("Hawk", 82));
}
=== expected
Hawk: 82%
=== solution
fn status(name: &str, pct: u32) -> String {
    format!("{name}: {pct}%")
}

fn main() {
    println!("{}", status("Hawk", 82));
}
```

The challenge's `check` builds its line with `format!` like this, with an `if` to pick which line.

---

## Predict it 🔮

```predict
fn shout(s: &str) -> String {
    s.to_uppercase() + "!"
}

fn main() {
    let word = String::from("land");
    let loud = shout(&word);
    println!("{word} {loud}");
}
===
land LAND!
```

---

## Fill in the blanks ✏️

Finish the function so the program prints `Hawk-01`.

```blanks
fn tag(name: &[[mut]] String) {
    name.push_str("-01");
}

fn main() {
    let mut name = String::from("Hawk");
    tag(&mut name);
    println!("{name}");
}
```

---

## Find the bug 🐛

This won't compile: "borrow of moved value". Which line causes it?

```bug
fn report(name: String) {
    println!("Checking {name}");
}

fn main() {
    let name = String::from("Kite");
!    report(name);
    println!("{name} is ready");
}
? report takes the String itself, so name moves into it and can't be used afterwards. Lend it instead: fn report(name: &str) and report(&name);
```

---

## Try it ▶

Add another check function, and call it from `main`.

```try
fn battery_ok(pct: u32) -> bool {
    pct >= 30
}

fn gps_ok(sats: u32) -> bool {
    sats >= 6
}

fn verdict(name: &str, pct: u32, sats: u32) -> String {
    if !battery_ok(pct) {
        return format!("{name}: NO GO (battery {pct}%)");
    }
    if !gps_ok(sats) {
        return format!("{name}: NO GO (only {sats} satellites)");
    }
    format!("{name}: GO")
}

fn main() {
    println!("{}", verdict("Hawk", 82, 12));
    println!("{}", verdict("Bolt", 25, 11));
    println!("{}", verdict("Kite", 64, 5));
}
```

`format!` works like `println!` but gives back a `String` instead of printing it.

---

## Match them up 🧩

```match
-> u32 = The type a function returns
&str = A borrowed view of some text
String = Text the program owns and can grow
& = Lends a value without giving it away
&mut = Lends a value so it can be changed
```

---

## Exercise: preflight checks 🛩️

Write the check functions so the program prints exactly:

```expected
Hawk: GO
Bolt: NO GO (battery 25%)
Kite: NO GO (only 5 satellites)
Wasp: NO GO (battery 18%)
Fleet ready: 1 of 4
```

**How:**

1. `fn check(name: &str, pct: u32, sats: u32) -> String` gives the line for one drone. Battery is checked first (30% or more), then satellites (6 or more).
2. `fn is_go(line: &str) -> bool` is true when the line ends with `GO`. Use `line.ends_with(": GO")`.
3. In `main`, check each drone, print the line, and count the ones that are go.

Stuck? Press **💡 Hint** for the next line to type.
