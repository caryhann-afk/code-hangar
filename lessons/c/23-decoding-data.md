# Lesson 23: Decoding Sensor Data 📡

## 🎯 What you'll learn

A drone's radio doesn't send "Altitude: 20.0 m." It sends a short row of bytes, like `07 D0 40 74`. By the end of this lesson, you'll write the code that turns those four bytes back into real readings:

```text
Altitude: 20.0 m
Battery: 16.50 V
```

That's called **decoding**. Every ground station app (the screen a pilot watches) does it many times a second.

The plan:

1. See why one byte isn't big enough for most readings.
2. Learn to **join two bytes** into one number with `<<` and `|`.
3. Learn how a message is laid out (a **protocol**).
4. Step through decoding one reading.
5. Decode readings yourself, then the full packet.

---

## The problem: one byte isn't enough

One byte only goes up to 255 (Lesson 22). A drone flying at 20 meters, measured in centimeters, is at **2,000 cm**. That doesn't fit.

The fix: use **two bytes** for one number. Two bytes (16 bits) can hold 0 to 65,535.

- The first byte is the **high byte**: the big part.
- The second is the **low byte**: the small part.

It's like writing 2,000 as "7 big chunks of 256, plus 208": the high byte counts 256s, and the low byte counts the rest. (7 × 256 = 1,792, and 1,792 + 208 = 2,000.)

So the drone sends `0x07` (7) and `0xD0` (208). Your code has to put them back together.

---

## Joining two bytes: `<<` and `|`

**`<<`** slides the switches to the left. Every slide doubles the number:

- `1 << 3` is 8 (1 → 2 → 4 → 8).
- `7 << 8` slides 8 places, which multiplies by 256: **1,792**.

Sliding the high byte 8 places moves it into the "256s" spot, leaving the bottom 8 switches empty. Then **`|`** (Lesson 22) drops the low byte into that empty spot:

```c
int value = (0x07 << 8) | 0xD0;
```

→ "Slide 7 up into the 256s spot (1,792), then drop 208 in underneath." That gives **2,000**.

```quiz
What is `1 << 4`?
- 4
- 5
* 16
- 14
? Right! Each slide to the left doubles it: 1, 2, 4, 8, 16. Four slides gives 16.
```

## Predict it 🔮

Join two bytes into one number.

```predict
#include <stdio.h>

int main(void) {
    int high = 0x01;
    int low = 0x2C;
    int value = (high << 8) | low;
    printf("%d\n", value);
    return 0;
}
===
300
```

(`0x01` slid 8 places is 256. `0x2C` is 44. 256 + 44 = 300.)

---

## A message is an array of bytes

When a message arrives over the radio, the code gets it as an array of `uint8_t` (one-byte boxes):

```c
uint8_t packet[4] = {0x07, 0xD0, 0x40, 0x74};
```

The drone and the ground station agree ahead of time on what each spot means:

| Bytes | Meaning | Unit |
| --- | --- | --- |
| `packet[0]`, `packet[1]` | altitude | centimeters |
| `packet[2]`, `packet[3]` | battery voltage | millivolts |

That agreement is called a **protocol**. MAVLink, the message format used by PX4 and ArduPilot, is a protocol like this, just with many more kinds of messages.

---

## Why send whole numbers?

Why send altitude in centimeters instead of meters with a decimal? Whole numbers are smaller to send, and simple chips handle them quickly and exactly. So drones send whole numbers in small units, and the receiving side divides:

- centimeters ÷ **100.0** = meters
- millivolts ÷ **1000.0** = volts

The `.0` matters! Dividing by plain `100` would chop off the decimal, like you saw in Lesson 7. `100.0` keeps it.

```quiz
A battery reading `mv` is 15200 millivolts. Which line shows it as 15.20 V?
- `printf("%.2f V\n", mv / 1000);`
* `printf("%.2f V\n", mv / 1000.0);`
- `printf("%d V\n", mv * 1000);`
- `printf("%.2f V\n", mv);`
? Correct! There are 1,000 millivolts in a volt, and the .0 makes it decimal division, so you get 15.20 instead of a chopped-off 15.
```

---

## 🎯 Goal: decode the altitude

Let's decode the first reading in the packet. We want:

```text
Altitude: 20.0 m
```

The plan in plain English:

1. Join `packet[0]` (high) and `packet[1]` (low) into one number of centimeters.
2. Divide by 100.0 to get meters, and show it with one decimal place.

## Step through it 👣

Tap **Next**.

```walk
uint8_t packet[4] = {0x07, 0xD0, 0x40, 0x74};
int alt_cm = (packet[0] << 8) | packet[1];
printf("Altitude: %.1f m\n", alt_cm / 100.0);
===
1 | The packet arrives: 4 bytes. Box 0 is 0x07 (7), box 1 is 0xD0 (208). | |
2 | First, `packet[0] << 8`: slide 7 up 8 places. 7 × 256 = 1,792. | |
2 | Then `| packet[1]`: drop 208 into the empty bottom spot. 1,792 + 208 = **2,000**. | alt_cm = 2000 |
3 | `alt_cm / 100.0` is 20.0 meters. `%.1f` shows one decimal place. | alt_cm = 2000 | Altitude: 20.0 m
```

The battery works exactly the same way, with boxes 2 and 3 and dividing by 1000.0.

---

## 🎯 Your turn, step 1: join two bytes ✍️

```write
Join the two bytes into `value` and show it. The screen should show `Raw: 5000`.

1. `int value = (packet[0] << 8) | packet[1];`
2. `printf("Raw: %d\n", value);`
=== starter
#include <stdio.h>
#include <stdint.h>

int main(void) {
    uint8_t packet[2] = {0x13, 0x88};

    return 0;
}
=== expected
Raw: 5000
=== solution
#include <stdio.h>
#include <stdint.h>

int main(void) {
    uint8_t packet[2] = {0x13, 0x88};
    int value = (packet[0] << 8) | packet[1];
    printf("Raw: %d\n", value);

    return 0;
}
```

---

## 🎯 Your turn, step 2: turn it into volts ✍️

This packet holds a battery reading in **millivolts**.

```write
Join the bytes into `int mv`, then show it in volts with two decimal places. The screen should show `Battery: 12.60 V`.

1. `int mv = (packet[0] << 8) | packet[1];`
2. `printf("Battery: %.2f V\n", mv / 1000.0);`
=== starter
#include <stdio.h>
#include <stdint.h>

int main(void) {
    uint8_t packet[2] = {0x31, 0x38};

    return 0;
}
=== expected
Battery: 12.60 V
=== solution
#include <stdio.h>
#include <stdint.h>

int main(void) {
    uint8_t packet[2] = {0x31, 0x38};
    int mv = (packet[0] << 8) | packet[1];
    printf("Battery: %.2f V\n", mv / 1000.0);

    return 0;
}
```

In the challenge, you'll do the altitude (like the step-through) and then the battery (like this step) from one 4-byte packet. The battery is in boxes **2 and 3**.

---

## Find the bug 🐛

This decoder shows the wrong altitude. Which line is the problem?

```bug
uint8_t packet[2] = {0x07, 0xD0};
!int alt_cm = (packet[1] << 8) | packet[0];
printf("Altitude: %.1f m\n", alt_cm / 100.0);
? The bytes are flipped. packet[0] is the high byte, so it's the one that gets slid: (packet[0] << 8) | packet[1].
```

## Fill in the blanks ✏️

Join the high byte and the low byte.

```blanks
int value = (packet[0] [[<<]] 8) [[|]] packet[1];
```

---

## Exercise: decode the telemetry 📡

The starter code has a 4-byte packet from the drone: altitude in centimeters, then battery in millivolts. Decode both and display exactly:

```expected
Altitude: 20.0 m
Battery: 16.50 V
```

**How:**

1. Join `packet[0]` and `packet[1]` into `int alt_cm`, using `(packet[0] << 8) | packet[1]`.
2. Display it in meters with `"Altitude: %.1f m\n"` and `alt_cm / 100.0`.
3. Join `packet[2]` and `packet[3]` into `int mv`.
4. Display it in volts with `"Battery: %.2f V\n"` and `mv / 1000.0`.

Stuck? Press **💡 Hint** for the next line to type.

---

## Lesson 23 complete! 🎉

What you learned:

- **Decoding:** turning raw bytes back into real values.
- Big readings use two bytes: a **high byte** (the 256s) and a **low byte** (the rest).
- **`(high << 8) | low`** joins them into one number.
- A **protocol** is the agreement about what each byte means.
- Drones send whole numbers in small units; divide by `100.0` or `1000.0` to get meters or volts.

Match them up:

```match
decoding = Turning bytes back into real values
<< 8 = Multiplies by 256
high byte = The big part of a two-byte number
protocol = Agreement on what each byte means
MAVLink = The message protocol PX4 and ArduPilot use
```

**Next up:** catching messages that got scrambled on the way.
