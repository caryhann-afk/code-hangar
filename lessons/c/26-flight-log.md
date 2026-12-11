# Lesson 26: Flight Log Analyzer 📊

Every drone keeps a **flight log**: a record of its altitude, battery, and position, saved over and over during the flight. After landing, pilots and engineers read the log to spot problems. Did it fly too high? How much battery did it use?

This is the final C lesson. You'll write a log analyzer that uses almost everything you've learned: structs, arrays, loops, decisions, input, and `#define`.

By the end of this lesson, you'll:

- read a whole table of numbers into an array of structs
- scan the log for safety problems
- work out a flight summary

---

## What a log looks like

Our log is simple. The first number says how many entries there are. Then each line is one moment in the flight: **time** (seconds), **altitude** (meters), **battery** (percent).

```text
5
0 0 100
10 45 92
20 118 85
30 124 78
40 60 71
```

So at 30 seconds, the drone was at 124 meters with 78% battery.

Real logs from PX4 and ArduPilot hold thousands of entries per minute and dozens of values each, but they're read exactly the same way: one entry at a time, into a struct.

---

## One struct per entry

Each line has three related values, which is exactly what a struct is for:

```c
typedef struct {
    int time;
    int altitude;
    int battery;
} Entry;
```

And the whole log is an array of them:

```c
#define MAX_ENTRIES 50

Entry log[MAX_ENTRIES];
```

The array has room for 50 entries. `n` says how many we actually use.

---

## Quick check

```quiz
In the log above, what is log[2].altitude?
- 45
* 118
- 20
- 124
? Right! Counting starts at 0, so log[2] is the third line: 20 118 85. Its altitude is 118.
```

---

## Reading into a struct

`scanf` can read straight into a field. It needs the **address** of the field, so put `&` in front:

```c
int n;
scanf("%d", &n);

for (int i = 0; i < n; i++) {
    scanf("%d %d %d", &log[i].time, &log[i].altitude, &log[i].battery);
}
```

`%d %d %d` reads three numbers in a row. Spaces and line breaks between them don't matter.

---

## Fill in the blanks ✏️

Read one entry. Each field needs its address.

```blanks
scanf("%d %d %d", [[&]]log[i].time, &log[i].[[altitude]], &log[i].battery);
```

---

## Scanning for problems

In the US, most drones must stay at or below 400 feet, which is about 121 meters. A loop can check every entry:

```c
#define MAX_ALTITUDE 121

for (int i = 0; i < n; i++) {
    if (log[i].altitude > MAX_ALTITUDE) {
        printf("Warning at %d s: %d m is above %d m\n",
               log[i].time, log[i].altitude, MAX_ALTITUDE);
    }
}
```

A long `printf` can be split across lines like this. C doesn't care, as long as the commas are right.

---

## Predict it 🔮

Find the biggest value, the same pattern as the highest altitude in Lesson 15, but with structs.

```predict
#include <stdio.h>

typedef struct {
    int time;
    int altitude;
} Entry;

int main(void) {
    Entry log[4] = {{0, 5}, {10, 80}, {20, 65}, {30, 90}};
    int max = log[0].altitude;
    int when = log[0].time;
    for (int i = 1; i < 4; i++) {
        if (log[i].altitude > max) {
            max = log[i].altitude;
            when = log[i].time;
        }
    }
    printf("Highest: %d m at %d s\n", max, when);
    return 0;
}
===
Highest: 90 m at 30 s
```

---

## The first and the last

To find how much battery the flight used, you only need two entries: the first and the last.

- The first entry is `log[0]`.
- The last entry is `log[n - 1]`. (5 entries use indexes 0 through 4.)

```c
int used = log[0].battery - log[n - 1].battery;
```

---

## Quick check

```quiz
A log has n = 8 entries. Which one is the last?
- log[8]
* log[7]
- log[n]
- log[1]
? Correct! 8 entries use indexes 0 to 7, so the last is log[n - 1], which is log[7]. log[8] would be past the end.
```

---

## Find the bug 🐛

This line crashes or shows junk for "battery used." Why?

```bug
int n = 5;
!int used = log[0].battery - log[n].battery;
? log[n] is one past the end. With 5 entries, the last one is log[n - 1], which is log[4].
```

---

## Try it: your own flight ▶

The input box holds a short log. Change the numbers: make the drone climb higher, or land with less battery.

```try input=3 0 0 100 30 80 90 60 0 75
#include <stdio.h>

typedef struct {
    int time;
    int altitude;
    int battery;
} Entry;

int main(void) {
    Entry log[50];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d %d %d", &log[i].time, &log[i].altitude, &log[i].battery);
    }
    for (int i = 0; i < n; i++) {
        printf("%d s: %d m, %d percent\n", log[i].time, log[i].altitude, log[i].battery);
    }
    return 0;
}
```

---

## Exercise: analyze the flight 🛬

The input box holds the 5-entry log from the top of this lesson. The starter code already reads it into `log`. Analyze it so the output is exactly:

```expected
Warning at 30 s: 124 m is above 121 m
Max altitude: 124 m
Battery used: 29 percent
```

**How:**

1. Loop over every entry. If its altitude is more than `MAX_ALTITUDE`, display the warning with `"Warning at %d s: %d m is above %d m\n"`.
2. Find the highest altitude (start with `log[0].altitude`, then check the rest). Display it with `"Max altitude: %d m\n"`.
3. Work out `log[0].battery - log[n - 1].battery` and display it with `"Battery used: %d percent\n"`.

Then change the input so the drone stays below 121 m the whole time. The warning should disappear.

---

## C track complete! 🏆🚁

You finished the whole C track, including real drone code. Look what you can do now:

- programs, variables, input, math, decisions, and loops
- functions, arrays, strings, pointers, memory, and structs
- control loops and failsafes
- bits, bytes, hex, and bit flags
- decoding sensor packets and checking them with checksums
- a P controller, the heart of a stabilizer
- a flight-log analyzer

These are the same ideas inside PX4 and ArduPilot, the software flying real drones right now. 🎉

One last match:

```match
flight log = A record of the flight, saved over and over
Entry log[50] = An array of structs
log[n - 1] = The last entry
&log[i].time = The address scanf needs
MAX_ALTITUDE = A named limit, like 121 m
```

**Next up:** the Python track, where you'll plan missions and analyze flight logs the way drone engineers do on the ground.
