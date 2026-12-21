# Rust Lesson 6: Vectors and iterators 📊

Welcome to Module 2. Flight software is full of lists: sensor samples, waypoints, log entries. Rust's `Vec` holds a list that can grow, and **iterators** let you filter, transform and add up a list in one readable line.

## 🎯 What you'll learn

By the end of this lesson, you'll summarize a week of flights with one short line per answer:

```text
Flights: 6
Total: 112 minutes
Longest: 31 minutes
Long flights: [24, 31, 27]
Short flights: 1
Average: 18.7 minutes
```

The plan:

1. Build and change a `Vec`.
2. Meet **iterators**: `iter`, `filter`, `map`, `sum`, `max`, `collect`.
3. Step through filtering and collecting.
4. Practice each one.
5. Do the flight log summary.

---

## Vec

```rust
fn main() {
    let mut alts: Vec<f64> = Vec::new();
    alts.push(10.0);
    alts.push(20.5);

    let sats = vec![12, 11, 9, 14];   // vec! makes one with values in it

    println!("{} samples, first {}", alts.len(), alts[0]);
    println!("{:?}", sats);           // [12, 11, 9, 14]
}
```

`sats[10]` on a list of 4 doesn't read random memory like C might: the program stops with a clear error. `sats.get(10)` gives an `Option` instead, so you can handle it.

---

## Quick check

```quiz
let v = vec![1, 2, 3]; What does v.get(5) give?
- 0
- An error before the program runs
* None
- A random number
? Right! get returns an Option: Some(&value) when the index exists and None when it doesn't.
```

---

## 🆕 Meet the words: iterator and closure

- An **iterator** walks through a list one item at a time. `flights.iter()` makes one.
- A **closure** is a small unnamed function, written `|x| ...`. You hand it to tools like `filter` and `map`.
- **Why they exist:** "keep some items," "change every item," and "add them up" are the loops you write most. Iterators do each in one readable line, with no index to get wrong.
- **Read it out loud:** `flights.iter().filter(|m| **m >= 20)` → "go through the flights, keeping each m that's 20 or more."

---

## Iterators

```rust
fn main() {
    let volts = vec![12.6, 12.4, 12.1, 11.8, 11.5, 11.3];

    let total: f64 = volts.iter().sum();
    let avg = total / volts.len() as f64;

    let low: Vec<f64> = volts.iter().filter(|v| **v < 11.6).cloned().collect();

    let in_mv: Vec<u32> = volts.iter().map(|v| (v * 1000.0) as u32).collect();

    println!("{avg:.2} V average");
    println!("{:?}", low);    // [11.5, 11.3]
    println!("{:?}", in_mv);  // [12600, 12400, ...]
}
```

- `|v| ...` is a **closure**, a small unnamed function.
- `iter()` lends each item, so inside the closure `v` is a reference. That's why you see `*v` or `**v`.
- `collect()` builds a new `Vec` from the results.

---

## Predict it 🔮

```predict
fn main() {
    let sats = vec![12, 4, 9, 3, 14];
    let good = sats.iter().filter(|s| **s >= 6).count();
    let best = sats.iter().max().unwrap();
    let doubled: Vec<i32> = sats.iter().map(|s| s * 2).collect();
    println!("{good} {best}");
    println!("{:?}", doubled);
}
===
3 14
[24, 8, 18, 6, 28]
```

---

## Changing items in place

Loop with `iter_mut()` (or `for x in &mut list`) to change each item:

```rust
let mut alts = vec![10, 20, 30];
for a in alts.iter_mut() {
    *a += 5;
}
// alts is now [15, 25, 35]
```

The `*` reaches through the reference to the item itself.

---

## 🎯 Goal: filter and collect

We want just the long flights, in a new list:

```text
[24, 31]
```

## Step through it 👣

Tap **Next**.

```walk
fn main() {
    let flights = vec![12, 24, 31];
    let long: Vec<u32> = flights.iter().filter(|m| **m >= 20).cloned().collect();
    println!("{:?}", long);
}
===
2 | A Vec of three flight times. | flights = [12, 24, 31] |
3 | `iter()` lends each item in turn. | flights = [12, 24, 31] |
3 | `filter` asks the closure about each one: 12 >= 20? no. 24? yes. 31? yes. (`**m` reaches the number through two layers of lending.) | flights = [12, 24, 31] |
3 | `cloned()` copies the kept numbers, and `collect()` gathers them into a new Vec. | long = [24, 31] |
4 | `{:?}` prints a whole Vec in square brackets. | long = [24, 31] | [24, 31]
```

---

## 🎯 Your turn, step 1: sum and max ✍️

```write
Show the total and the fastest speed: `Total: 52`, then `Fastest: 18`.

1. `let total: u32 = speeds.iter().sum();`
2. `println!("Total: {total}");`
3. `println!("Fastest: {}", speeds.iter().max().unwrap());`
=== starter
fn main() {
    let speeds = vec![14, 9, 11, 18];
}
=== expected
Total: 52
Fastest: 18
=== solution
fn main() {
    let speeds = vec![14, 9, 11, 18];
    let total: u32 = speeds.iter().sum();
    println!("Total: {total}");
    println!("Fastest: {}", speeds.iter().max().unwrap());
}
```

(`max()` gives an `Option`, because an empty list has no biggest item. `unwrap()` takes the value out; it's safe here because the list isn't empty.)

---

## 🎯 Your turn, step 2: filter and count ✍️

```write
Count the speeds over 12 and show `Fast: 2`.

1. `let fast = speeds.iter().filter(|s| **s > 12).count();`
2. `println!("Fast: {fast}");`
=== starter
fn main() {
    let speeds = vec![14, 9, 11, 18];
}
=== expected
Fast: 2
=== solution
fn main() {
    let speeds = vec![14, 9, 11, 18];
    let fast = speeds.iter().filter(|s| **s > 12).count();
    println!("Fast: {fast}");
}
```

The challenge uses `sum` and `max` (step 1), `filter` with `collect` (the step-through) and with `count` (step 2), and finishes with an average.

---

## Fill in the blanks ✏️

Finish the program so it prints `Total: 60`.

```blanks
fn main() {
    let legs = vec![10, 20, 30];
    let total: i32 = legs.[[iter]]().[[sum]]();
    println!("Total: {total}");
}
```

---

## Find the bug 🐛

This won't compile: "cannot borrow `waypoints` as mutable, as it is not declared as mutable". Which line needs to change?

```bug
fn main() {
!    let waypoints = vec![1, 2, 3];
    waypoints.push(4);
    println!("{}", waypoints.len());
}
? push changes the Vec, so it has to be mutable: let mut waypoints = vec![1, 2, 3];
```

---

## Try it ▶

Change the samples, or add a filter for readings above 30 m.

```try
fn main() {
    let samples = vec![0.0, 4.8, 10.1, 15.2, 20.0, 24.9, 30.1, 30.0, 29.8];

    let peak = samples.iter().cloned().fold(0.0, f64::max);
    let climbs: Vec<f64> = samples.windows(2).map(|w| w[1] - w[0]).collect();

    println!("Peak altitude: {peak} m");
    for (i, c) in climbs.iter().enumerate() {
        println!("Second {}: {:+.1} m", i + 1, c);
    }
}
```

`windows(2)` gives each pair of neighbours, and `{:+.1}` shows the sign.

---

## Match them up 🧩

```match
vec![...] = Makes a Vec with values already in it
push = Adds an item to the end of a Vec
filter = Keeps only the items that pass a test
map = Changes each item into something new
collect = Gathers the results into a new Vec
```

---

## Exercise: flight log summary 🛩️

The minutes of each flight this week are in a `Vec`. Print exactly:

```expected
Flights: 6
Total: 112 minutes
Longest: 31 minutes
Long flights: [24, 31, 27]
Short flights: 1
Average: 18.7 minutes
```

**How:**

1. Use `len`, `sum` and `max`.
2. Long flights are 20 minutes or more. Collect them into a `Vec`.
3. Short flights are under 10 minutes. Count them.
4. The average is the total divided by the number of flights, printed with one decimal place.

Stuck? Press **💡 Hint** for the next line to type.
