# Rust Lesson 7: Errors and input 🛡️

Telemetry arrives as text, and text can be wrong: a missing field, a cut-off line, a letter where a number should be. Rust doesn't use exceptions. A step that can fail gives back a `Result`, and the compiler won't let you forget to handle it.

## 🎯 What you'll learn

By the end of this lesson, you'll read a battery log where some lines are broken, keep the good readings, and say exactly why each bad one was skipped:

```text
Minute 1: 12.6 V, 98%
...
Line 3 skipped: missing percent
...
Good readings: 4, skipped: 3
Average: 12.1 V
```

The plan:

1. Read lines from the program's input.
2. Meet `Result`: either `Ok(value)` or `Err(why)`.
3. Write your own functions that return `Result`, and pass errors on with `?`.
4. Step through `?` stopping at the first problem.
5. Practice, then write the log reader.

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

## 🆕 Meet the words: `Result` and `?`

- **`Result`** is the answer from a step that can fail: either **`Ok(value)`** or **`Err(reason)`**.
- **`?`** after a step means "if this is an `Err`, stop and hand that error back right now. If it's `Ok`, give me the value."
- **Kind of word:** `Result` is a standard Rust type; `?` is Rust syntax.
- **Why they exist:** Rust has no exceptions. A step that can fail says so in its type, and the compiler won't let you ignore it.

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

## 🎯 Goal: stop at the first problem

We want each piece of text checked, with a clear reason when it fails:

```text
42 -> Ok(42)
140 -> Err("out of range: 140")
```

## Step through it 👣

The function is called with `"140"`. Tap **Next**.

```walk
fn parse_battery(text: &str) -> Result<u32, String> {
    let pct: u32 = text.trim().parse().map_err(|_| format!("not a number: {text}"))?;
    if pct > 100 {
        return Err(format!("out of range: {pct}"));
    }
    Ok(pct)
}
===
1 | Called with the text "140". | text = "140" |
2 | `parse` tries to read a number. It works: `Ok(140)`. (If it had failed, `map_err` would set the message and `?` would hand back the `Err` right here.) | text = "140" |
2 | `?` sees `Ok`, so it unwraps the value. | pct = 140 |
3 | Is 140 > 100? Yes. | pct = 140 |
4 | Hand back an `Err` with the reason, and leave. | pct = 140 |
```

The caller gets `Err("out of range: 140")`, and decides what to do with it. With `"42"`, the function would reach the last line and hand back `Ok(42)`.

---

## 🎯 Your turn, step 1: handle a Result ✍️

```write
Parse each text with `match`, showing `n` for numbers and `bad` otherwise. It should show `42`, `bad`, `7`.

1. `match text.parse::<u32>() {`
2. `Ok(n) => println!("{n}"),`
3. `Err(_) => println!("bad"),` then `}`
=== starter
fn main() {
    for text in ["42", "4x2", "7"] {
    }
}
=== expected
42
bad
7
=== solution
fn main() {
    for text in ["42", "4x2", "7"] {
        match text.parse::<u32>() {
            Ok(n) => println!("{n}"),
            Err(_) => println!("bad"),
        }
    }
}
```

---

## 🎯 Your turn, step 2: return a Result ✍️

```write
Finish `check_sats` so it returns `Err("too few: N")` when `n` is under 6, and `Ok(n)` otherwise. `main` shows `Ok(9)`, then `Err("too few: 4")`.

1. `if n < 6 { return Err(format!("too few: {n}")); }`
2. `Ok(n)`
=== starter
fn check_sats(n: u32) -> Result<u32, String> {
    Ok(n)
}

fn main() {
    println!("{:?}", check_sats(9));
    println!("{:?}", check_sats(4));
}
=== expected
Ok(9)
Err("too few: 4")
=== solution
fn check_sats(n: u32) -> Result<u32, String> {
    if n < 6 { return Err(format!("too few: {n}")); }
    Ok(n)
}

fn main() {
    println!("{:?}", check_sats(9));
    println!("{:?}", check_sats(4));
}
```

The challenge's `parse_reading` checks three fields this way, using `?` to stop at the first bad one, and `main` uses a `match` like step 1.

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

Stuck? Press **💡 Hint** for the next line to type.
