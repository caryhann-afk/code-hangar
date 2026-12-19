# Lesson 26: Flight Log Analyzer 📊

## 🎯 What you'll learn

Every drone keeps a **flight log**: a record of its altitude and battery, saved over and over during the flight. After landing, pilots read the log to spot problems. By the end of this lesson, you'll write an analyzer that reads a log and reports:

```text
Warning at 30 s: 124 m is above 121 m
Max altitude: 124 m
Battery used: 29 percent
```

This is the final C lesson, and it's mostly things you already know: structs (Lesson 20), arrays and "biggest so far" (Lesson 15), loops, `if`, and `#define`. The new part is putting them together.

The plan:

1. See what a log looks like.
2. Store it as an array of structs.
3. Step through scanning the log for problems.
4. Build each of the three reports, one at a time.
5. Put them together.

---

## The problem: too much data to read by eye

Real logs from PX4 and ArduPilot hold **thousands** of entries per minute. Nobody reads that by eye. You write code that reads it for you and reports only what matters.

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

And the whole log is an array of them: `Entry log[50];` has room for 50 entries, and a box `n` says how many are actually used.

To reach one value, give the index, then the dot: `log[2].altitude` → "entry 2's altitude."

```quiz
In the log above, what is `log[2].altitude`?
- 45
* 118
- 20
- 124
? Right! Counting starts at 0, so log[2] is the third line: 20 118 85. Its altitude is 118.
```

---

## Reading the log

The starter for the challenge already reads the log for you, but here's how it works. `scanf` can read straight into a field. It needs the **address** of the field, so put `&` in front:

```c
scanf("%d", &n);
for (int i = 0; i < n; i++) {
    scanf("%d %d %d", &log[i].time, &log[i].altitude, &log[i].battery);
}
```

→ "Read how many entries. Then for each entry, read three numbers into its time, altitude, and battery."

## Fill in the blanks ✏️

Read one entry. Each field needs its address.

```blanks
scanf("%d %d %d", [[&]]log[i].time, &log[i].[[altitude]], &log[i].battery);
```

---

## 🎯 Goal: three reports

The analyzer has three jobs. In plain English:

1. **Warnings:** **for** each entry, **if** its altitude is above the limit (121 m, about the 400-foot rule), show a warning.
2. **Max altitude:** find the highest altitude, the "biggest so far" trick from Lesson 15.
3. **Battery used:** the first entry's battery minus the last entry's battery.

Let's step through job 1 on a short, 3-entry log.

## Step through it 👣

Tap **Next**.

```walk
#define MAX_ALTITUDE 121

Entry log[3] = {{0, 0, 100}, {10, 130, 90}, {20, 50, 82}};
for (int i = 0; i < 3; i++) {
    if (log[i].altitude > MAX_ALTITUDE) {
        printf("Warning at %d s: %d m\n", log[i].time, log[i].altitude);
    }
}
===
1 | Name the limit: 121 meters. | |
3 | A 3-entry log. Entry 0: 0 s, 0 m. Entry 1: 10 s, 130 m. Entry 2: 20 s, 50 m. | |
4 | `i` is 0. | i = 0 |
5 | Is entry 0's altitude (0) above 121? No. Skip. | i = 0 |
4 | `i` is 1. | i = 1 |
5 | Is entry 1's altitude (130) above 121? **Yes!** | i = 1 |
6 | Show a warning with entry 1's time and altitude. | i = 1 | Warning at 10 s: 130 m
4 | `i` is 2. | i = 2 | Warning at 10 s: 130 m
5 | Is entry 2's altitude (50) above 121? No. Skip. | i = 2 | Warning at 10 s: 130 m
4 | `i` is 3. Is 3 < 3? No. The scan is done. Only the one problem was reported. | | Warning at 10 s: 130 m
```

---

## 🎯 Your turn, step 1: the warnings ✍️

```write
Scan the log and warn about any entry above `MAX_ALTITUDE`. The screen should show `Warning at 10 s: 130 m is above 121 m`.

1. `for (int i = 0; i < n; i++) {`
2. Inside: `if (log[i].altitude > MAX_ALTITUDE) {`
3. Inside that: `printf("Warning at %d s: %d m is above %d m\n", log[i].time, log[i].altitude, MAX_ALTITUDE);`
4. Close both with `}` and `}`
=== starter
#include <stdio.h>

#define MAX_ALTITUDE 121

typedef struct {
    int time;
    int altitude;
    int battery;
} Entry;

int main(void) {
    Entry log[3] = {{0, 0, 100}, {10, 130, 90}, {20, 50, 82}};
    int n = 3;

    return 0;
}
=== expected
Warning at 10 s: 130 m is above 121 m
=== solution
#include <stdio.h>

#define MAX_ALTITUDE 121

typedef struct {
    int time;
    int altitude;
    int battery;
} Entry;

int main(void) {
    Entry log[3] = {{0, 0, 100}, {10, 130, 90}, {20, 50, 82}};
    int n = 3;
    for (int i = 0; i < n; i++) {
        if (log[i].altitude > MAX_ALTITUDE) {
            printf("Warning at %d s: %d m is above %d m\n", log[i].time, log[i].altitude, MAX_ALTITUDE);
        }
    }

    return 0;
}
```

---

## 🎯 Your turn, step 2: the highest altitude ✍️

The "biggest so far" trick from Lesson 15, with structs.

```write
Find the highest altitude in the log and show `Max altitude: 130 m`.

1. `int max = log[0].altitude;`
2. `for (int i = 1; i < n; i++) {`
3. Inside: `if (log[i].altitude > max) {` then `max = log[i].altitude;` then `}`
4. Close the loop with `}`
5. `printf("Max altitude: %d m\n", max);`
=== starter
#include <stdio.h>

typedef struct {
    int time;
    int altitude;
    int battery;
} Entry;

int main(void) {
    Entry log[3] = {{0, 0, 100}, {10, 130, 90}, {20, 50, 82}};
    int n = 3;

    return 0;
}
=== expected
Max altitude: 130 m
=== solution
#include <stdio.h>

typedef struct {
    int time;
    int altitude;
    int battery;
} Entry;

int main(void) {
    Entry log[3] = {{0, 0, 100}, {10, 130, 90}, {20, 50, 82}};
    int n = 3;
    int max = log[0].altitude;
    for (int i = 1; i < n; i++) {
        if (log[i].altitude > max) {
            max = log[i].altitude;
        }
    }
    printf("Max altitude: %d m\n", max);

    return 0;
}
```

---

## The first and the last

To find how much battery the flight used, you only need two entries: the first and the last.

- The first entry is `log[0]`.
- The last entry is `log[n - 1]`. (3 entries use indexes 0, 1, 2. So the last is 3 − 1 = 2.)

```c
int used = log[0].battery - log[n - 1].battery;
```

```quiz
A log has `n = 8` entries. Which one is the last?
- `log[8]`
* `log[7]`
- `log[n]`
- `log[1]`
? Correct! 8 entries use indexes 0 to 7, so the last is log[n - 1], which is log[7]. log[8] would be past the end.
```

---

## 🎯 Your turn, step 3: battery used ✍️

```write
Work out how much battery the flight used and show `Battery used: 18 percent`. (It started at 100 and ended at 82.)

1. `int used = log[0].battery - log[n - 1].battery;`
2. `printf("Battery used: %d percent\n", used);`
=== starter
#include <stdio.h>

typedef struct {
    int time;
    int altitude;
    int battery;
} Entry;

int main(void) {
    Entry log[3] = {{0, 0, 100}, {10, 130, 90}, {20, 50, 82}};
    int n = 3;

    return 0;
}
=== expected
Battery used: 18 percent
=== solution
#include <stdio.h>

typedef struct {
    int time;
    int altitude;
    int battery;
} Entry;

int main(void) {
    Entry log[3] = {{0, 0, 100}, {10, 130, 90}, {20, 50, 82}};
    int n = 3;
    int used = log[0].battery - log[n - 1].battery;
    printf("Battery used: %d percent\n", used);

    return 0;
}
```

You've now written all three parts of the analyzer. The challenge puts them in one program, in this same order.

---

## Find the bug 🐛

This line shows junk for "battery used." Which line, and why?

```bug
int n = 5;
!int used = log[0].battery - log[n].battery;
? log[n] is one past the end. With 5 entries, the last one is log[n - 1], which is log[4].
```

## Predict it 🔮

"Biggest so far" again, but this time it remembers **when** it happened, too.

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

Stuck? Press **💡 Hint** for the next line to type.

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
