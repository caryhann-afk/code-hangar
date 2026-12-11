# Python Lesson 12: Reading Flight Logs 📊

After every flight, PX4 and ArduPilot drones leave a log file packed with readings. Engineers analyze those logs with Python: PX4 has a Python tool called **pyulog**, and ArduPilot logs can be read with **pymavlink**. Both can export a log as a **CSV** file, which is just a table written as text. That's what you'll learn to read in this lesson.

By the end of this lesson, you'll:

- know what a CSV file is
- read every line of input with a loop
- use Python's `csv` module to turn rows into dictionaries
- scan a log for problems and build a summary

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

---

## Python Lesson 12 complete! 🎉

**Next up:** raw bytes and messages, the way pymavlink sees the drone's radio.
