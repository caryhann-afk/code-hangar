# Lesson 24: Catching Radio Errors ✅❌

## 🎯 What you'll learn

Two packets arrive over the radio. One of them got scrambled on the way. By the end of this lesson, you'll write code that tells which is which:

```text
Packet 1: OK
Packet 2: damaged
```

The trick is a **checksum**: a tiny "proof" number sent along with every message.

The plan:

1. See why scrambled messages are dangerous.
2. Learn the checksum idea: do the math, compare, keep or drop.
3. Meet **XOR** (`^`), the math behind the simplest checksum.
4. Step through a checksum function.
5. Work out and compare checksums yourself, then the challenge.

---

## The problem: radio signals get messy

A motor, a power line, or just distance can flip a switch (a bit) in a message as it flies through the air. If the wrong bit of an altitude reading flips, 20 meters could suddenly read as 348 meters. A drone acting on a scrambled message could do something dangerous.

The receiver needs a way to ask: "did this message arrive exactly as it was sent?"

---

## The idea: a checksum

Before sending, the sender works out a small summary number from all the bytes, and tacks it on the end. That's the **checksum**.

The receiver does the **exact same math** on the bytes it got. Then it compares:

- **Same answer?** The message is almost certainly fine. Use it.
- **Different?** Something got scrambled. Throw the message away.

It's like a friend texting you a list of numbers, then texting "they add up to 47." If your numbers don't add up to 47, you know something went wrong.

```quiz
The receiver's checksum doesn't match the one in the message. What should it do?
- Use the message anyway
- Change the checksum so it matches
* Throw the message away
- Turn off the radio
? Right! A mismatch means the message got damaged. It's safer to drop it and wait for the next one, which usually arrives a split second later.
```

---

## 🆕 Meet the symbol: `^` (XOR)

- **What it means:** **XOR**, short for "e**x**clusive **or**." Say it "ex-or."
- **What it does:** compares two numbers switch by switch. A switch in the answer is on only when the two switches are **different**.
- **Why it exists:** if any single switch in a message flips, the XOR of all the bytes changes too. That makes it a simple, fast error catcher.
- **Careful:** in C, `^` is **not** "to the power of."

| switch A | switch B | A ^ B |
| --- | --- | --- |
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

Example: 6 is `0110` and 3 is `0011`. They differ in the 4 spot and the 1 spot, so the answer has those on: `0101`, which is **5**.

Two handy facts: anything `^` itself is **0**, and anything `^ 0` stays the **same**.

## Predict it 🔮

XOR the switches: on only where they're different.

```predict
#include <stdio.h>

int main(void) {
    printf("%d\n", 6 ^ 3);
    printf("%d\n", 5 ^ 5);
    printf("%d\n", 8 ^ 0);
    return 0;
}
===
5
0
8
```

---

## 🎯 Goal: a checksum for a whole packet

To get one checksum for a whole packet, XOR all the bytes together, one at a time. It's the **running total** pattern from Lesson 12, but with `^` instead of `+`.

The plan in plain English:

1. Start a box `sum` at 0.
2. **For** each byte in the packet: XOR it into `sum` (`sum ^= data[i];`, short for `sum = sum ^ data[i];`).
3. Hand back `sum`.

As a function, it takes the packet and how many bytes are in it:

```c
uint8_t checksum(uint8_t data[], int n)
```

→ "A function named `checksum` that's given an array of bytes called `data` and a count `n`, and hands back one byte."

`uint8_t data[]` with empty brackets means "an array of bytes, any length." That's why it also needs `n`: an array doesn't know its own length.

## Step through it 👣

Small numbers, so you can follow the switches. Tap **Next**.

```walk
uint8_t checksum(uint8_t data[], int n) {
    uint8_t sum = 0;
    for (int i = 0; i < n; i++) {
        sum ^= data[i];
    }
    return sum;
}

uint8_t packet[3] = {6, 3, 1};
uint8_t got = checksum(packet, 3);
===
9 | A 3-byte packet: 6, 3, 1. | |
10 | Call `checksum` with the packet and its length, 3. Jump in: `data` is the packet, `n` is 3. | n = 3 |
2 | Start the running result at 0. | sum = 0 |
4 | `i` is 0: `sum ^= 6`. 0000 ^ 0110 = 0110. Anything `^ 0` stays the same. | sum = 6, i = 0 |
4 | `i` is 1: `sum ^= 3`. 0110 ^ 0011 = 0101. | sum = 5, i = 1 |
4 | `i` is 2: `sum ^= 1`. 0101 ^ 0001 = 0100. | sum = 4, i = 2 |
3 | `i` is 3. Is 3 < 3? No. Loop over. | sum = 4 |
6 | Hand back 4. | sum = 4 |
10 | Back in `main`, `got` is 4. If the sender also said 4, the packet is OK. | got = 4 |
```

If the 3 had been scrambled into a 2 on the way, the answer would have been 5 instead of 4, and the mismatch would catch it.

---

## 🎯 Your turn, step 1: XOR a packet ✍️

```write
XOR all 3 bytes of the packet together and show the answer in hex. The screen should show `Checksum: 70`.

1. `uint8_t sum = 0;`
2. `for (int i = 0; i < 3; i++) {`
3. Inside: `sum ^= data[i];`
4. Close the loop with `}`
5. `printf("Checksum: %02X\n", sum);`
=== starter
#include <stdio.h>
#include <stdint.h>

int main(void) {
    uint8_t data[3] = {0x12, 0x34, 0x56};

    return 0;
}
=== expected
Checksum: 70
=== solution
#include <stdio.h>
#include <stdint.h>

int main(void) {
    uint8_t data[3] = {0x12, 0x34, 0x56};
    uint8_t sum = 0;
    for (int i = 0; i < 3; i++) {
        sum ^= data[i];
    }
    printf("Checksum: %02X\n", sum);

    return 0;
}
```

---

## 🎯 Your turn, step 2: compare and decide ✍️

The `checksum` function is written for you this time. Your job is the compare-and-decide part.

```write
The packet arrived with the checksum `0x70`. Check whether it's OK.

1. `if (checksum(data, 3) == 0x70) {`
2. `printf("Packet OK\n");`
3. `} else {`
4. `printf("Packet damaged\n");`
5. `}`

Then try changing a byte in `data` and run it again.
=== starter
#include <stdio.h>
#include <stdint.h>

uint8_t checksum(uint8_t data[], int n) {
    uint8_t sum = 0;
    for (int i = 0; i < n; i++) {
        sum ^= data[i];
    }
    return sum;
}

int main(void) {
    uint8_t data[3] = {0x12, 0x34, 0x56};

    return 0;
}
=== expected
Packet OK
=== solution
#include <stdio.h>
#include <stdint.h>

uint8_t checksum(uint8_t data[], int n) {
    uint8_t sum = 0;
    for (int i = 0; i < n; i++) {
        sum ^= data[i];
    }
    return sum;
}

int main(void) {
    uint8_t data[3] = {0x12, 0x34, 0x56};
    if (checksum(data, 3) == 0x70) {
        printf("Packet OK\n");
    } else {
        printf("Packet damaged\n");
    }

    return 0;
}
```

In the challenge, you'll write the inside of `checksum` yourself (like step 1, but using `n`), then compare **two** packets (like this step, twice).

---

## Find the bug 🐛

This checksum function gives the wrong answer for every packet. Which line?

```bug
uint8_t checksum(uint8_t data[], int n) {
    uint8_t sum = 0;
    for (int i = 0; i < n; i++) {
!        sum = data[i];
    }
    return sum;
}
? sum = data[i] throws away everything before and just keeps the last byte. It needs to combine them: sum ^= data[i];
```

## Quick check

```quiz
What does `sum ^= data[i];` do?
- Raises sum to a power
* XORs `data[i]` into `sum`
- Adds `data[i]` to `sum`
- Compares `sum` and `data[i]`
? Correct! In C, ^ is XOR, not "to the power of." sum ^= x is short for sum = sum ^ x.
```

---

## Real drones do this

GPS receivers use exactly this XOR checksum on their messages. MAVLink uses a stronger one called a **CRC**, which catches even more kinds of damage, but the idea is the same: do the math, compare, keep or drop.

## Put it in order 🧩

Arrange the checksum function.

```order
uint8_t checksum(uint8_t data[], int n) {
    uint8_t sum = 0;
    for (int i = 0; i < n; i++) {
        sum ^= data[i];
    }
    return sum;
}
```

---

## Exercise: good packet, bad packet 📶

The starter code has two packets that each arrived with the checksum `0x70`. One of them got scrambled on the way. Finish the `checksum` function and check both, so the output is exactly:

```expected
Packet 1: OK
Packet 2: damaged
```

**How:**

1. In `checksum`, start `uint8_t sum = 0;`, XOR in every byte with a `for` loop, then `return sum;`.
2. In `main`, if `checksum(packet1, 3) == 0x70`, display `Packet 1: OK`. Otherwise display `Packet 1: damaged`.
3. Do the same for `packet2` (`Packet 2: OK` / `Packet 2: damaged`).

Can you spot which byte got scrambled in packet 2?

Stuck? Press **💡 Hint** for the next line to type.

---

## Lesson 24 complete! 🎉

What you learned:

- A **checksum** is a summary number sent with a message. The receiver works it out again and compares.
- **XOR (`^`)** turns a switch on only where the two switches differ.
- XOR-ing every byte is the running-total pattern with `^` instead of `+`.
- A function can take an array (`uint8_t data[]`), plus its length.

Match them up:

```match
checksum = A summary number used to catch errors
^ = XOR: on where the bits are different
5 ^ 5 = 0
mismatch = The message got damaged, so drop it
CRC = The stronger checksum MAVLink uses
```

**Next up:** a mini stabilizer, the math that actually keeps a drone steady.
