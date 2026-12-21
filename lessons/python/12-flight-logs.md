# Python Lesson 12: Reading Flight Logs 📊

After every flight, PX4 and ArduPilot drones leave a log file packed with readings. Engineers analyze those logs with Python: PX4 has a Python tool called **pyulog**, and ArduPilot logs can be read with **pymavlink**. Both can export a log as a **CSV** file, which is just a table written as text. That's what you'll learn to read in this lesson.

## 🎯 What you'll learn

By the end of this lesson, you'll read a whole flight log and report on it, the same flight as C Lesson 26:

```text
Warning at 30 s: 124 m is above 121 m
Max altitude: 124 m
Battery used: 29 percent
Flight time: 40 s
```

The plan:

1. Learn what a **CSV** file looks like.
2. Meet `csv.DictReader`, which turns each row into a dictionary.
3. Save all the rows in a list, so you can look at them more than once.
4. Step through scanning a log.
5. Build each report, then put them together.

---

## What a CSV looks like

**CSV** stands for comma-separated values. The first line is the **header**, naming each column. Every line after that is one row:

```text
time,alt,battery
0,0,100
10,45,92
20,118,85
```

Spreadsheets can open CSVs too, so they're a common way to share data.

---

## Quick check

```quiz
In the CSV above, what's the battery at time 10?
- 10
- 45
* 92
- 85
? Right! The header says the columns are time, alt, battery, so the row 10,45,92 means time 10, altitude 45, battery 92.
```

---

## Reading every line

`input()` reads one line. To read **all** the lines, loop over `sys.stdin`:

```python
import sys

for line in sys.stdin:
    line = line.strip()
    print(f"Got: {line}")
```

Each `line` still has its newline on the end, which is why `.strip()` comes first.

---

## 🆕 Meet the word: `csv.DictReader`

- **What it means:** a **reader** for CSV files that hands you each row as a **dict**ionary.
- **Kind of word:** a tool from Python's `csv` toolbox, so you need `import csv`.
- **Why it exists:** instead of splitting every line and remembering that altitude is column 1, you write `row["alt"]` and it reads like English.
- **Read it out loud:** `for row in csv.DictReader(sys.stdin):` → "for each row of the CSV in the input..." (`sys.stdin` is "everything in the input box"; it needs `import sys`.)

---

## The csv module

You *could* split each line at commas yourself. But Python's `csv` module does it for you, and handles tricky cases like commas inside quotes.

**`csv.DictReader`** reads the header, then hands you each row as a **dictionary** keyed by the column names:

```python
import csv
import sys

for row in csv.DictReader(sys.stdin):
    print(row["time"], row["alt"])
```

Remember: the values are still **text**. Use `int(row["alt"])` before doing math.

---

## Try it: print the log ▶

Edit the log in the input box: change an altitude or add a row. Then run it.

```try input=time,alt,battery\n0,0,100\n10,45,92\n20,118,85
import csv
import sys

for row in csv.DictReader(sys.stdin):
    alt = int(row["alt"])
    print(f"{row['time']} s: {alt} m, {row['battery']} percent")
```

---

## Collecting the rows

To look at the log more than once (find the max, compare first and last), save the rows in a list first:

```python
rows = list(csv.DictReader(sys.stdin))
first = rows[0]
last = rows[-1]
```

---

## Predict it 🔮

This version has the log built in, so you can see the idea without the input box. `[int(r["alt"]) for r in rows]` is a **list comprehension**: a one-line way to build a new list from an old one.

```predict
rows = [
    {"time": "0", "alt": "0"},
    {"time": "10", "alt": "80"},
    {"time": "20", "alt": "65"},
]
alts = [int(r["alt"]) for r in rows]
print(alts)
print(max(alts))
print(rows[-1]["time"])
===
[0, 80, 65]
80
20
```

---

## 🎯 Goal: scan a log for problems

With a 3-row log, we want only the row above 121 m flagged:

```text
Warning at 10 s: 130 m
```

The plan in plain English:

1. Read all the rows into a list.
2. **For** each row: **if** its altitude (as a number) is above 121, show a warning with its time and altitude.

## Step through it 👣

The input box holds a log with rows at 0 s (0 m), 10 s (130 m), and 20 s (50 m). Tap **Next**.

```walk
rows = list(csv.DictReader(sys.stdin))
for row in rows:
    if int(row["alt"]) > 121:
        print(f"Warning at {row['time']} s: {row['alt']} m")
===
1 | Read the header, then every row, into a list of dictionaries. | rows = 3 rows |
2 | First row: time 0, alt 0. | row = {time: "0", alt: "0"} |
3 | `int("0")` is 0. Is 0 > 121? No. | row = {time: "0", alt: "0"} |
2 | Next row: time 10, alt 130. | row = {time: "10", alt: "130"} |
3 | Is 130 > 121? **Yes.** | row = {time: "10", alt: "130"} |
4 | Show the warning. (Showing text needs no `int()`.) | row = {time: "10", alt: "130"} | Warning at 10 s: 130 m
2 | Last row: time 20, alt 50. Is 50 > 121? No. The loop is over. | row = {time: "20", alt: "50"} | Warning at 10 s: 130 m
```

---

## 🎯 Your turn, step 1: the warnings ✍️

The input box has a short log.

```write input=time,alt,battery\n0,0,100\n10,130,90\n20,50,82
Show a warning for every row above 121 m: `Warning at 10 s: 130 m is above 121 m`.

1. `for row in rows:`
2. Indented: `if int(row["alt"]) > 121:`
3. Indented again: `print(f"Warning at {row['time']} s: {row['alt']} m is above 121 m")`
=== starter
import csv
import sys

rows = list(csv.DictReader(sys.stdin))
=== expected
Warning at 10 s: 130 m is above 121 m
=== solution
import csv
import sys

rows = list(csv.DictReader(sys.stdin))
for row in rows:
    if int(row["alt"]) > 121:
        print(f"Warning at {row['time']} s: {row['alt']} m is above 121 m")
```

---

## 🎯 Your turn, step 2: first and last ✍️

```write input=time,alt,battery\n0,0,100\n10,130,90\n20,50,82
Show how much battery the flight used: `Battery used: 18 percent`.

1. `used = int(rows[0]["battery"]) - int(rows[-1]["battery"])` (`rows[-1]` is the last row)
2. `print(f"Battery used: {used} percent")`
=== starter
import csv
import sys

rows = list(csv.DictReader(sys.stdin))
=== expected
Battery used: 18 percent
=== solution
import csv
import sys

rows = list(csv.DictReader(sys.stdin))
used = int(rows[0]["battery"]) - int(rows[-1]["battery"])
print(f"Battery used: {used} percent")
```

The challenge also needs the max altitude, and the flight time, which works just like battery used, with `time`.

---

## Find the bug 🐛

This crashes with a `TypeError` about comparing text and a number. Which line?

```bug
for row in csv.DictReader(sys.stdin):
!    if row["alt"] > 121:
        print("Too high!")
? row["alt"] is text like "124". Convert it before comparing: if int(row["alt"]) > 121:
```

---

## Fill in the blanks ✏️

```blanks
import [[csv]]
import sys
rows = list(csv.[[DictReader]](sys.stdin))
used = int(rows[0]["battery"]) [[-]] int(rows[-1]["battery"])
```

---

## Match them up 🧩

```match
CSV = A table written as comma-separated text
header = The first line, naming the columns
sys.stdin = All the input, one line at a time
csv.DictReader = Turns each row into a dictionary
rows[-1] = The last row of the log
```

---

## Exercise: analyze the flight 🛬

The input box has a CSV flight log. It's the same flight as C Lesson 26. Read it and display exactly:

```expected
Warning at 30 s: 124 m is above 121 m
Max altitude: 124 m
Battery used: 29 percent
Flight time: 40 s
```

**How:**

1. Read all rows: `rows = list(csv.DictReader(sys.stdin))`.
2. Loop over the rows. If `int(row["alt"]) > 121`, print the warning with the time and altitude.
3. Find the max altitude. A list comprehension makes it easy: `max(int(r["alt"]) for r in rows)`.
4. Battery used is the first row's battery minus the last row's.
5. Flight time is the last row's time minus the first row's.

Compare your finished code to the C version. Same job, about half the lines.

Stuck? Press **💡 Hint** for the next line to type.

---

## Python Lesson 12 complete! 🎉

**Next up:** raw bytes and messages, the way pymavlink sees the drone's radio.
