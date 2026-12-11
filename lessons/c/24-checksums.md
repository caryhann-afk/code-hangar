# Lesson 24: Catching Radio Errors ✅❌

Radio signals get messy. A motor, a power line, or just distance can flip a bit in a message. If the wrong bit of an altitude reading flips, 20 meters could suddenly read as 348 meters. A drone acting on a scrambled message could do something dangerous.

So drones and ground stations add a tiny "proof" to every message, called a **checksum**.

By the end of this lesson, you'll:

- know how a checksum catches errors
- use the **XOR** operator, `^`
- write a function that checks whether a packet arrived safely

---

## The idea

Before sending, the sender works out a small summary number from all the bytes, and tacks it on the end. That's the **checksum**.

The receiver does the exact same math on the bytes it got. Then it compares:

- **Same answer?** The message is almost certainly fine. Use it.
- **Different?** Something got scrambled. Throw the message away.

It's like a friend texting you a list of numbers, then texting "they add up to 47." If your numbers don't add up to 47, you know something went wrong.

---

## Quick check

```quiz
The receiver's checksum doesn't match the one in the message. What should it do?
- Use the message anyway
- Change the checksum so it matches
* Throw the message away
- Turn off the radio
? Right! A mismatch means the message got damaged. It's safer to drop it and wait for the next one, which usually arrives a split second later.
```

---

## XOR: the "different?" operator

The simplest checksum uses **XOR**, written `^` in C. XOR compares two numbers bit by bit, and a result bit is on only when the two bits are **different**:

| bit A | bit B | A ^ B |
| --- | --- | --- |
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

Example:

```text
  0 1 1 0   (6)
^ 0 0 1 1   (3)
= 0 1 0 1   (5)
```

If any single bit in the message flips, the XOR of all the bytes changes too. That's what makes it a good error catcher.

---

## Predict it 🔮

XOR the bits: on only where they're different.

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

(Anything XOR itself is 0. Anything XOR 0 stays the same.)

---

## Checksum over a whole packet

Start at 0, then XOR in each byte, one at a time:

```c
uint8_t checksum(uint8_t data[], int n) {
    uint8_t sum = 0;
    for (int i = 0; i < n; i++) {
        sum ^= data[i];
    }
    return sum;
}
```

`sum ^= data[i];` is short for `sum = sum ^ data[i];`, the same shortcut as `+=`.

GPS receivers use exactly this XOR checksum on their messages. MAVLink uses a stronger one called a **CRC**, which catches even more kinds of damage, but the idea is the same: do the math, compare, keep or drop.

---

## Quick check

```quiz
What does sum ^= data[i]; do?
- Raises sum to a power
* XORs data[i] into sum
- Adds data[i] to sum
- Compares sum and data[i]
? Correct! In C, ^ is XOR, not "to the power of." sum ^= x is short for sum = sum ^ x.
```

---

## Try it: break a packet ▶

This packet arrives safely. Now change one byte, like `0x34` to `0x35`, and run it again. The checksum catches it.

```try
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
    uint8_t sent = 0x70;
    uint8_t got = checksum(data, 3);
    printf("Sent %02X, worked out %02X\n", sent, got);
    if (got == sent) {
        printf("Packet OK\n");
    } else {
        printf("Packet damaged\n");
    }
    return 0;
}
```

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

---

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

---

## Lesson 24 complete! 🎉

New words:

- **Checksum:** a summary number sent with a message, so the receiver can check it.
- **XOR (`^`):** a bit is on only where the two bits are different.
- **CRC:** a stronger kind of checksum. MAVLink uses one.

Match them up:

```match
checksum = A summary number used to catch errors
^ = XOR: on where the bits are different
5 ^ 5 = 0
mismatch = The message got damaged, so drop it
CRC = The stronger checksum MAVLink uses
```

**Next up:** a mini stabilizer, the math that actually keeps a drone steady.
