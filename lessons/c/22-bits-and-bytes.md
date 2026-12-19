# Lesson 22: Bits and Bytes 💡

## 🎯 What you'll learn

A drone constantly radios back a tiny **status byte** that answers several yes/no questions at once. By the end of this lesson, you'll decode one:

```text
Armed: yes
GPS fix: no
Low battery: yes
```

All three answers come from **one number**: `0x05`. To read it, you'll learn how computers store numbers as on/off switches, and how to check one switch at a time.

The plan:

1. Learn what **bits** and **bytes** are.
2. Read numbers written in **hexadecimal**, like `0x05`.
3. Learn **bit flags**: one yes/no answer per switch.
4. Step through checking flags with `&`.
5. Check flags yourself, then decode the status byte.

---

## The problem: radio messages must be tiny

A drone's radio link is slow, and it sends status updates many times a second. Sending the words "armed: yes, GPS: no, battery low: yes" every time would waste most of the link.

Each answer is just **yes or no**. What's the smallest thing that can hold a yes or no? A single on/off switch. Flight code packs many of those switches into one number.

---

## Bits and bytes

A **bit** is a single on/off switch: `1` for on, `0` for off. One bit answers one yes/no question.

Line up 8 bits and you get a **byte**. With 8 switches there are 256 different on/off patterns, so one byte can hold any whole number from **0 to 255**.

Each switch is worth double the one to its right: 1, 2, 4, 8, 16, 32, 64, 128 (reading right to left). Add up the ones that are on:

| Switch worth | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| On/off | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 |

The 4 and the 1 are on, so this byte is **5**.

```quiz
What's the biggest number one byte can hold?
- 8
- 100
* 255
- 256
? Right! 8 bits give 256 patterns, and counting starts at 0, so the range is 0 to 255.
```

---

## 🆕 Meet the word: `uint8_t`

- **What it means:** **u**nsigned (no negative numbers) **int**eger, **8** bits, **_t** for "type." In short: a whole number from 0 to 255 that takes exactly one byte.
- **Kind of word:** a type name from the library toolbox `stdint.h`, so you borrow it with `#include <stdint.h>`.
- **Why it exists:** a plain `int` can be different sizes on different chips. Flight code talks to hardware that sends exactly one byte at a time, so it needs a type that's exactly one byte everywhere.

```c
uint8_t status = 5;
```

You show a `uint8_t` with `%d`, like any small number. (You'll also see `uint16_t`, 2 bytes, and `int32_t`, 4 bytes that can be negative.)

---

## Hexadecimal: a shorthand for bytes

Writing bytes as 8 bits is long. Programmers use **hexadecimal** (hex), which counts to 16 with one character: `0`–`9`, then `A`=10, `B`=11, `C`=12, `D`=13, `E`=14, `F`=15.

In C, hex numbers start with **`0x`**:

| Hex | Decimal |
| --- | --- |
| `0x05` | 5 |
| `0x0A` | 10 |
| `0x10` | 16 |
| `0xFF` | 255 |

Every byte fits in exactly two hex digits, from `0x00` to `0xFF`. That's why drone radio messages are almost always shown in hex. To show a number in hex, use **`%02X`** (always two digits).

So the status byte `0x05` from the challenge is just **5**.

## Predict it 🔮

Hex in, decimal out, and back again.

```predict
#include <stdio.h>

int main(void) {
    printf("%d\n", 0x0F);
    printf("%d\n", 0x20);
    printf("%02X\n", 255);
    printf("%02X\n", 10);
    return 0;
}
===
15
32
FF
0A
```

---

## Bit flags: one answer per switch

Now the trick. Give each yes/no question its own switch in the status byte, and a name with `#define`:

```c
#define ARMED     1
#define GPS_FIX   2
#define LOW_BATT  4
```

Each flag is a number with exactly **one** switch on: 1 is the first switch, 2 is the second, 4 is the third.

| Status | Switches on (4, 2, 1) | Means |
| --- | --- | --- |
| 1 | 0 0 1 | armed |
| 3 | 0 1 1 | armed, GPS fix |
| 5 | 1 0 1 | armed, low battery |

So `0x05` means "armed and low battery, no GPS fix," which is exactly the challenge's answer. Now you need code to check each switch.

---

## Checking a flag with `&`

The **`&`** symbol (one ampersand) compares two numbers **switch by switch**. A switch in the answer is on only if it's on in **both**:

| | 4 | 2 | 1 | |
| --- | --- | --- | --- | --- |
| status (5) | 1 | 0 | 1 | |
| GPS_FIX (2) | 0 | 1 | 0 | |
| status & GPS_FIX | 0 | 0 | 0 | = 0, so **no** GPS fix |

| | 4 | 2 | 1 | |
| --- | --- | --- | --- | --- |
| status (5) | 1 | 0 | 1 | |
| ARMED (1) | 0 | 0 | 1 | |
| status & ARMED | 0 | 0 | 1 | = 1, so **yes**, armed |

Remember from Lesson 12: in C, 0 is false and anything else is true. So you can drop `status & FLAG` straight into an `if`:

```c
if (status & ARMED) {
    printf("Armed: yes\n");
} else {
    printf("Armed: no\n");
}
```

Careful: `&&` (two) means "and" for questions. A single `&` works on switches. (And `&` before a variable means "address of." C reuses symbols a lot.)

```quiz
`status` is 6 (switches 1 1 0). Is the ARMED flag (1, switches 0 0 1) on?
- Yes, because 6 is bigger than 1
* No, because `6 & 1` is 0
- Yes, because 6 is an even number
- It can't be checked
? Exactly. 110 & 001 = 000. The first switch is off, so the drone isn't armed. (6 means GPS fix and low battery.)
```

---

## 🎯 Goal: decode two flags

Let's watch the checks run. The status is 5, and we'll check two flags:

```text
Armed: yes
GPS fix: no
```

The plan in plain English:

1. **If** the ARMED switch is on, say yes; **otherwise**, say no.
2. **If** the GPS_FIX switch is on, say yes; **otherwise**, say no.

## Step through it 👣

Tap **Next**.

```walk
uint8_t status = 0x05;
if (status & ARMED) {
    printf("Armed: yes\n");
} else {
    printf("Armed: no\n");
}
if (status & GPS_FIX) {
    printf("GPS fix: yes\n");
} else {
    printf("GPS fix: no\n");
}
===
1 | The status byte is `0x05`, which is 5: switches 1 0 1. | status = 5 |
2 | Work out `status & ARMED`: 101 & 001 = 001, which is **1**. Not 0, so it counts as true. | status = 5 |
3 | Take the "yes" path. | status = 5 | Armed: yes
7 | Work out `status & GPS_FIX`: 101 & 010 = 000, which is **0**. That counts as false. | status = 5 | Armed: yes
10 | Take the `else` path. | status = 5 | Armed: yes\nGPS fix: no
```

---

## 🎯 Your turn, step 1: check one flag ✍️

```write
The status is `0x02`. Check the `GPS_FIX` flag and show `GPS fix: yes` or `GPS fix: no`. (0x02 has the GPS switch on, so it should say yes.)

1. `if (status & GPS_FIX) {`
2. `printf("GPS fix: yes\n");`
3. `} else {`
4. `printf("GPS fix: no\n");`
5. `}`
=== starter
#include <stdio.h>
#include <stdint.h>

#define ARMED    1
#define GPS_FIX  2
#define LOW_BATT 4

int main(void) {
    uint8_t status = 0x02;

    return 0;
}
=== expected
GPS fix: yes
=== solution
#include <stdio.h>
#include <stdint.h>

#define ARMED    1
#define GPS_FIX  2
#define LOW_BATT 4

int main(void) {
    uint8_t status = 0x02;
    if (status & GPS_FIX) {
        printf("GPS fix: yes\n");
    } else {
        printf("GPS fix: no\n");
    }

    return 0;
}
```

---

## 🎯 Your turn, step 2: check two flags ✍️

```write
The status is `0x04` (only the low-battery switch is on). Check **two** flags, one after the other:

- `ARMED`: show `Armed: yes` or `Armed: no`
- `LOW_BATT`: show `Low battery: yes` or `Low battery: no`

The screen should show `Armed: no`, then `Low battery: yes`.
=== starter
#include <stdio.h>
#include <stdint.h>

#define ARMED    1
#define GPS_FIX  2
#define LOW_BATT 4

int main(void) {
    uint8_t status = 0x04;

    return 0;
}
=== expected
Armed: no
Low battery: yes
=== solution
#include <stdio.h>
#include <stdint.h>

#define ARMED    1
#define GPS_FIX  2
#define LOW_BATT 4

int main(void) {
    uint8_t status = 0x04;
    if (status & ARMED) {
        printf("Armed: yes\n");
    } else {
        printf("Armed: no\n");
    }
    if (status & LOW_BATT) {
        printf("Low battery: yes\n");
    } else {
        printf("Low battery: no\n");
    }

    return 0;
}
```

The challenge is the same, with three flags instead of two.

---

## Turning a flag on with `|`

One more symbol, for **setting** flags instead of checking them. The **`|`** symbol turns a switch on wherever **either** number has it on:

```c
uint8_t status = 0;
status |= ARMED;
status |= GPS_FIX;
```

After the first line, `status` is 1 (armed). After the second, it's 3 (armed and GPS fix). The drone's own code does this before sending the byte.

## Fill in the blanks ✏️

Turn on the GPS flag, then check the armed flag. Watch out: one `&` and one `|`.

```blanks
status [[|=]] GPS_FIX;
if (status [[&]] ARMED) {
    printf("Armed\n");
}
```

---

## Exercise: read the status byte 📟

The starter code has a status byte of `0x05` from a drone. Check each of the three flags and display exactly:

```expected
Armed: yes
GPS fix: no
Low battery: yes
```

**How:**

1. The starter already has the three `#define` flags and `uint8_t status = 0x05;`.
2. Write an `if`/`else` that checks `status & ARMED`. Display `Armed: yes` or `Armed: no`.
3. Do the same for `GPS_FIX` (`GPS fix: yes` / `GPS fix: no`).
4. Do the same for `LOW_BATT` (`Low battery: yes` / `Low battery: no`).

Then change the status to `0x03` and run it again. What changed?

Stuck? Press **💡 Hint** for the next line to type.

---

## Lesson 22 complete! 🎉

What you learned:

- A **bit** is one on/off switch. A **byte** is 8 bits, holding 0 to 255.
- **`uint8_t`** is a type that's exactly one byte, from `<stdint.h>`.
- **Hexadecimal** writes a byte in two digits, like `0x05` or `0xFF`.
- A **bit flag** is one switch that answers one yes/no question.
- **`status & FLAG`** checks a switch (not 0 means on). **`status |= FLAG`** turns one on.

Match them up:

```match
bit = One on/off switch
byte = 8 bits, holding 0 to 255
0xFF = 255 written in hex
& = Checks whether a bit is on
| = Turns a bit on
uint8_t = A type that's exactly one byte
```

**Next up:** decoding real sensor readings from a stream of bytes.
