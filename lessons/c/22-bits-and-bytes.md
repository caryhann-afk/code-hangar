# Lesson 22: Bits and Bytes 💡

Deep down, everything in a computer is just **on** and **off**. Sensors and radios send their numbers as tiny on/off patterns, and flight code reads those patterns directly. This lesson shows you how.

By the end of this lesson, you'll:

- know what a **bit** and a **byte** are
- read numbers written in **hexadecimal**
- pack eight yes/no answers into one byte with **bit flags**

---

## Bits: the tiniest piece

A **bit** is a single on/off switch: `1` for on, `0` for off.

One bit can only answer a yes/no question. Is the drone armed? `1` or `0`. That's it.

Line up 8 bits and you get a **byte**. With 8 switches there are 256 different on/off patterns, so one byte can hold any whole number from **0 to 255**.

```text
bits:    0 0 0 0 0 1 0 1
value:   5
```

Each switch is worth double the one to its right: 1, 2, 4, 8, 16, 32, 64, 128 (reading right to left). Add up the ones that are on. Above, the 4 and the 1 are on, so the value is 5.

---

## Quick check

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

---

## A type that's exactly one byte

An `int` is usually 4 bytes. When flight code means "exactly one byte," it uses **`uint8_t`** from `<stdint.h>`:

```c
#include <stdint.h>

// a whole number from 0 to 255
uint8_t throttle = 200;
```

Read the name like this: **u**nsigned (no negative numbers), **int**, **8** bits, **_t** for "type." You'll also see `uint16_t` (2 bytes, 0 to 65,535) and `int32_t` (4 bytes, can be negative).

Display a `uint8_t` with `%d`, like any small number.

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

Every byte fits in exactly two hex digits, from `0x00` to `0xFF`. That's why drone radio messages are almost always shown in hex. Display hex with **`%X`**, or **`%02X`** to always show two digits.

---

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

## Bit flags: 8 answers in one byte

A drone constantly reports its **status**: Is it armed? Does the GPS have a fix? Is the battery low? Each answer is just yes or no, so each one gets its own bit in a single status byte:

```c
#define ARMED     1    // bit 0
#define GPS_FIX   2    // bit 1
#define LOW_BATT  4    // bit 2
```

Each flag is a number with exactly **one** bit on (1, 2, 4, 8, and so on). A status of `5` means bits 0 and 2 are on: armed, and low battery. Packing flags like this keeps radio messages tiny.

---

## Checking a flag with &

The **`&`** operator (one ampersand, not two) compares two numbers bit by bit. A result bit is on only if it's on in **both**:

```text
status     0 0 0 0 0 1 0 1   (5)
GPS_FIX    0 0 0 0 0 0 1 0   (2)
& result   0 0 0 0 0 0 0 0   (0, so no GPS fix)
```

If the result isn't 0, the flag is on:

```c
if (status & GPS_FIX) {
    printf("GPS fix: yes\n");
}
```

Careful: `&&` means "and" for conditions. A single `&` works on bits. (And yes, `&` also means "address of" before a variable. C reuses symbols a lot.)

---

## Turning a flag on with |

The **`|`** operator turns a bit on wherever **either** number has it on:

```c
uint8_t status = 0;
// arm the drone: status is now 1
status = status | ARMED;
// GPS locks on: status is now 3
status = status | GPS_FIX;
```

You can also write it shorter: `status |= ARMED;`

---

## Quick check

```quiz
status is 6 (binary 110). Is the ARMED flag (1, binary 001) on?
- Yes, because 6 is bigger than 1
* No, because 6 & 1 is 0
- Yes, because 6 | 1 is 7
- It can't be checked
? Exactly. 110 & 001 = 000. Bit 0 is off, so the drone isn't armed. (6 means GPS fix and low battery.)
```

---

## Try it: flip some flags ▶

Change the starting `status`, or add another `|=` line, and watch the answers change.

```try
#include <stdio.h>
#include <stdint.h>

#define ARMED    1
#define GPS_FIX  2
#define LOW_BATT 4

int main(void) {
    uint8_t status = 0;
    status |= ARMED;
    status |= GPS_FIX;
    printf("Status byte: %d (hex %02X)\n", status, status);
    if (status & LOW_BATT) {
        printf("Low battery!\n");
    } else {
        printf("Battery fine\n");
    }
    return 0;
}
```

---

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

---

## Lesson 22 complete! 🎉

New words:

- **Bit:** one on/off switch. **Byte:** 8 bits, holding 0 to 255.
- **`uint8_t`:** a type that's exactly one byte, from `<stdint.h>`.
- **Hexadecimal:** base 16, written like `0xFF`. Two digits per byte.
- **Bit flag:** one bit in a byte that answers a yes/no question.
- **`&` and `|`:** check a bit, and turn a bit on.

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
