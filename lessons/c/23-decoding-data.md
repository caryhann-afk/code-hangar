# Lesson 23: Decoding Sensor Data 📡

A drone's radio doesn't send "Altitude: 20.0 m." It sends a short row of bytes, like `07 D0 40 74`. The ground station's code has to turn those bytes back into real numbers. That's called **decoding**, and you're about to write a decoder.

By the end of this lesson, you'll:

- store a message as an array of bytes
- join two bytes into one bigger number with `<<` and `|`
- turn whole-number readings into meters and volts

---

## One byte isn't enough

One byte only goes up to 255. A drone flying at 20 meters, measured in centimeters, is at 2,000 cm. That doesn't fit.

The fix: use **two bytes** for one number. Two bytes (16 bits) can hold 0 to 65,535.

The first byte is the **high byte** (the big part) and the second is the **low byte** (the small part). It's like writing 2,000 as "20 hundreds and 0": the high byte counts 256s, the low byte counts the rest.

---

## Shifting with <<

The **`<<`** operator slides bits to the left. Every slide doubles the number:

```c
// 1 slid 3 places: 1 -> 2 -> 4 -> 8
printf("%d\n", 1 << 3);
// sliding 8 places multiplies by 256
printf("%d\n", 7 << 8);
```

That prints `8`, then `1792`.

Sliding the high byte 8 places moves it into the "256s" spot. Then `|` drops the low byte into the empty spot underneath:

```c
// 0x07 is the high byte, 0xD0 is the low byte
int value = (0x07 << 8) | 0xD0;
// value is 0x07D0, which is 2000
```

---

## Quick check

```quiz
What is 1 << 4?
- 4
- 5
* 16
- 14
? Right! Each slide to the left doubles it: 1, 2, 4, 8, 16. Four slides gives 16.
```

---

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

When a message arrives over the radio, the code gets it as an array of `uint8_t`:

```c
uint8_t packet[4] = {0x07, 0xD0, 0x40, 0x74};
```

The two sides agree ahead of time on what each spot means. For this message:

| Bytes | Meaning | Unit |
| --- | --- | --- |
| `packet[0]`, `packet[1]` | altitude | centimeters |
| `packet[2]`, `packet[3]` | battery voltage | millivolts |

That agreement is called a **protocol**. MAVLink, the message format used by PX4 and ArduPilot, is a protocol like this, just with many more kinds of messages.

---

## Why whole numbers?

Why send altitude in centimeters instead of meters with a decimal?

Whole numbers are smaller to send, and simple chips handle them quickly and exactly. So drones send whole numbers in small units, and the receiving side divides:

```c
int alt_cm = (packet[0] << 8) | packet[1];
// 2000 cm becomes 20.0 m
printf("Altitude: %.1f m\n", alt_cm / 100.0);
```

Dividing by `100.0` (with the `.0`) keeps the decimal. Dividing by plain `100` would chop it off, like you saw in Lesson 7.

Real MAVLink does this too. Its position message sends latitude as a whole number: degrees times 10,000,000.

---

## Quick check

```quiz
A battery reading arrives as 15200 millivolts. Which line displays it as 15.20 V?
- printf("%.2f V\n", mv / 1000);
* printf("%.2f V\n", mv / 1000.0);
- printf("%d V\n", mv * 1000);
- printf("%.2f V\n", mv);
? Correct! There are 1,000 millivolts in a volt, and the .0 makes it decimal division, so you get 15.20 instead of a chopped-off 15.
```

---

## Find the bug 🐛

This decoder shows the wrong altitude. Which line is the problem?

```bug
uint8_t packet[2] = {0x07, 0xD0};
!int alt_cm = (packet[1] << 8) | packet[0];
printf("Altitude: %.1f m\n", alt_cm / 100.0);
? The bytes are flipped. packet[0] is the high byte, so it's the one that gets slid: (packet[0] << 8) | packet[1].
```

---

## Try it: your own packet ▶

Change the bytes in the packet and see what altitude comes out. Try `0x27, 0x10`.

```try
#include <stdio.h>
#include <stdint.h>

int main(void) {
    uint8_t packet[2] = {0x13, 0x88};
    int alt_cm = (packet[0] << 8) | packet[1];
    printf("Raw: %d cm\n", alt_cm);
    printf("Altitude: %.1f m\n", alt_cm / 100.0);
    return 0;
}
```

---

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

---

## Lesson 23 complete! 🎉

New words:

- **Decoding:** turning raw bytes back into real values.
- **High byte / low byte:** the big part and the small part of a two-byte number.
- **`<<`:** slides bits left. `<< 8` multiplies by 256.
- **Protocol:** the agreement about what each byte in a message means.

Match them up:

```match
decoding = Turning bytes back into real values
<< 8 = Multiplies by 256
high byte = The big part of a two-byte number
protocol = Agreement on what each byte means
MAVLink = The message protocol PX4 and ArduPilot use
```

**Next up:** catching messages that got scrambled on the way.
