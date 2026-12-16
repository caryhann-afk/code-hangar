# Rust Lesson 7: Errors and input 🛡️

Telemetry arrives as text, and text can be wrong: a missing field, a cut-off line, a letter where a number should be. Rust doesn't use exceptions. A step that can fail gives back a `Result`, and the compiler won't let you forget to handle it.

By the end of this lesson, you'll:

- read lines from the program's input
- turn text into numbers with `parse`, and handle the failure
- write your own functions that return `Result`, and pass errors on with `?`

---

## Reading input

```rust
use std::io::{self, BufRead};

fn main() {
    let stdin = io::stdin();
    for line in stdin.lock().lines() {
        let line = line.unwrap();
        println!("got: {line}");
    }
}
```

`use` brings names from the standard library into the program. On Code Hangar, the Program input box is what the program reads.

---

## Result

`"42".parse::<u32>()` gives a `Result<u32, ...>`: either `Ok(42)` or `Err(why it failed)`.

```rust
fn main() {
    for text in ["42", "4x2", "-3"] {
        match text.parse::<u32>() {
            Ok(n) => println!("{text} -> {n}"),
            Err(e) => println!("{text} -> error: {e}"),
        }
    }
}
```

prints

```
42 -> 42
4x2 -> error: invalid digit found in string
-3 -> error: invalid digit found in string
```

---

## Quick check

```quiz
Why does Rust use Result instead of throwing an exception?
- Results are faster to type
* The failure is part of the function's type, so callers can't forget to handle it
- Exceptions can't hold messages
- Result only works for numbers
? Right! A function that returns Result says so in its signature, and the compiler makes you deal with both Ok and Err.
```

---

## Your own errors, and ?

A function can return `Result<T, String>`, with a message as the error:

```rust
fn parse_battery(text: &str) -> Result<u32, String> {
    let pct: u32 = text.trim().parse().map_err(|_| format!("not a number: {text}"))?;
    if pct > 100 {
        return Err(format!("out of range: {pct}"));
    }
    Ok(pct)
}
```

The `?` at the end of a line means: if this is an `Err`, return it from my function right now; if it's `Ok`, give me the value. It keeps error handling short without hiding it.

`map_err` changes the error into your own message.

---

## Predict it 🔮

```predict
fn half(n: i32) -> Result<i32, String> {
    if n % 2 == 0 { Ok(n / 2) } else { Err(format!("{n} is odd")) }
}

fn quarter(n: i32) -> Result<i32, String> {
    let h = half(n)?;
    half(h)
}

fn main() {
    println!("{:?}", quarter(12));
    println!("{:?}", quarter(10));
}
===
Ok(3)
Err("5 is odd")
```

---

## Splitting a line

Telemetry lines are often fields separated by commas:

```rust
let line = "BATT,11.8,64";
let parts: Vec<&str> = line.split(',').collect();
// parts is ["BATT", "11.8", "64"]
```

`parts.get(2)` gives `Option<&&str>`, so a short line can be handled instead of crashing.

---

## Fill in the blanks ✏️

Finish the function so the program prints `Ok(30)`.

```blanks
fn read_alt(text: &str) -> Result<u32, String> {
    let alt: u32 = text.parse().map_err(|_| String::from("bad altitude"))[[?]];
    [[Ok]](alt)
}

fn main() {
    println!("{:?}", read_alt("30"));
}
```

---

## Find the bug 🐛

This won't compile: "the `?` operator can only be used in a function that returns `Result`". Which line is wrong?

```bug
fn first_number(text: &str) -> u32 {
!    let n: u32 = text.split(',').next().unwrap().parse().map_err(|_| "bad")?;
    n
}

fn main() {
    println!("{}", first_number("12,5"));
}
? ? can only pass an error up from a function that returns Result. Change the signature to fn first_number(text: &str) -> Result<u32, &'static str>, end with Ok(n), and handle the Result in main.
```

---

## Try it ▶

Each input line is `TYPE,value`. Add a broken line and see how it's reported.

```try input=BATT,64\nALT,30\nBATT,abc\nBATT,57\nALT
use std::io::{self, BufRead};

fn parse_line(line: &str) -> Result<(String, u32), String> {
    let parts: Vec<&str> = line.split(',').collect();
    let kind = parts[0].to_string();
    let text = parts.get(1).ok_or(format!("no value in '{line}'"))?;
    let value = text.parse::<u32>().map_err(|_| format!("'{text}' is not a number"))?;
    Ok((kind, value))
}

fn main() {
    for line in io::stdin().lock().lines() {
        let line = line.unwrap();
        match parse_line(&line) {
            Ok((kind, value)) => println!("{kind} = {value}"),
            Err(e) => println!("skipped: {e}"),
        }
    }
}
```

---

## Match them up 🧩

```match
Ok(x) = A Result that succeeded, holding the value
Err(e) = A Result that failed, holding the reason
? = Returns the error early, or unwraps the value
parse = Turns text into a number
map_err = Changes a Result's error into something else
```

---

## Exercise: battery log reader 🛩️

Each line of input is a battery reading: `minute,volts,percent`. Some lines are broken. Print exactly:

```expected
Minute 1: 12.6 V, 98%
Minute 2: 12.3 V, 87%
Line 3 skipped: missing percent
Minute 4: 11.9 V, 71%
Line 5 skipped: bad volts 'l1.7'
Minute 6: 11.5 V, 52%
Line 7 skipped: percent out of range: 140
Good readings: 4, skipped: 3
Average: 12.1 V
```

**How:**

1. Write `fn parse_reading(line: &str) -> Result<(u32, f64, u32), String>`. Use `?` for each field, with these errors: `missing percent` when there are fewer than 3 fields, `bad volts '...'` when the volts won't parse, and `percent out of range: N` above 100.
2. In `main`, read each line, and number the lines from 1.
3. Print the good ones, skip the bad ones with their reason, and print the totals. The average of the volts has one decimal place.
