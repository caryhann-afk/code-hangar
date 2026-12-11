# Python Lesson 13: Bytes and Messages 📡

In C Lessons 22 to 24, you decoded radio packets by hand: joining bytes, scaling numbers, checking checksums. Python can do all of that too, in fewer lines. And this is exactly what **pymavlink**, the Python MAVLink library, does behind the scenes every time a message arrives from a drone.

By the end of this lesson, you'll:

- work with Python's `bytes` type
- turn hex text into bytes
- decode numbers with `int.from_bytes` and the `struct` module
- check a packet with an XOR checksum

---

## The bytes type

A `bytes` value is a row of bytes, each one a number from 0 to 255. Index it and you get a plain number:

```python
packet = bytes([0x07, 0xD0, 0x40, 0x74])
# 7
print(packet[0])
# 208
print(packet[1])
# 4
print(len(packet))
```

Packets are often written down as hex text, like `07D04074`. **`bytes.fromhex()`** turns that text into bytes:

```python
packet = bytes.fromhex("07D04074")
```

And `.hex()` goes the other way: `packet.hex()` gives `"07d04074"`.

---

## Quick check

```quiz
With packet = bytes.fromhex("0AFF"), what is packet[1]?
- 10
* 255
- "FF"
- 0
? Right! 0A is 10 and FF is 255. Indexing bytes always gives a number, not text.
```

---

## Joining two bytes, the C way

Python has the same `<<` and `|` operators as C:

```python
alt_cm = (packet[0] << 8) | packet[1]
# 2000
print(alt_cm)
```

---

## Joining bytes, the Python way

Python has a built-in shortcut, **`int.from_bytes`**:

```python
alt_cm = int.from_bytes(packet[0:2], "big")
```

`packet[0:2]` is a slice of the first two bytes. `"big"` means the big (high) byte comes first, like in our C lessons.

---

## Byte order: big vs little

Here's something real-world: **MAVLink puts the low byte first.** That's called **little-endian**. Our packets so far put the high byte first: **big-endian**. Get the order wrong and the numbers come out as junk.

```python
data = bytes.fromhex("D007")
# 2000, low byte first
print(int.from_bytes(data, "little"))
# 53255, wrong order!
print(int.from_bytes(data, "big"))
```

---

## Predict it 🔮

```predict
data = bytes.fromhex("012C")
print(int.from_bytes(data, "big"))
print(data[0] + data[1])
print(data.hex())
===
300
45
012c
```

---

## The struct module

When a message holds several numbers, **`struct.unpack`** decodes them all at once from a **format string**:

```python
import struct

packet = bytes.fromhex("07D04074")
alt_cm, mv = struct.unpack(">HH", packet)
# 2000 16500
print(alt_cm, mv)
```

Reading the format `">HH"`:

- `>` means big-endian. (`<` means little-endian, the order MAVLink uses.)
- `H` means a 2-byte unsigned number, like C's `uint16_t`. Two `H`s means two of them.
- Other codes: `B` is 1 byte (`uint8_t`), `i` is a 4-byte signed number (`int32_t`).

pymavlink uses exactly this kind of format string to decode every MAVLink message.

---

## Find the bug 🐛

The altitude comes out as 53255 instead of 2000. Which line is wrong?

```bug
import struct
data = bytes.fromhex("D007")
!alt_cm, = struct.unpack(">H", data)
print(alt_cm)
? The bytes are little-endian (low byte first), but > reads them as big-endian. Use "<H".
```

(The comma in `alt_cm,` is because `unpack` always gives back a tuple, even with one number.)

---

## XOR checksum

The XOR checksum from C Lesson 24 is just as short in Python:

```python
def checksum(data):
    total = 0
    for b in data:
        total ^= b
    return total
```

Real MAVLink uses a stronger CRC checksum, and pymavlink checks it for you. If a message fails the check, pymavlink throws it away.

---

## Try it: decode a packet ▶

Change the hex in the input box and run it. Try `13881F40`.

```try input=07D04074
import struct

packet = bytes.fromhex(input().strip())
alt_cm, mv = struct.unpack(">HH", packet)
print(f"Altitude: {alt_cm / 100:.1f} m")
print(f"Battery: {mv / 1000:.2f} V")
```

---

## What pymavlink looks like

With a real drone connected, you don't decode by hand. pymavlink does it and gives you named fields:

```python
from pymavlink import mavutil

master = mavutil.mavlink_connection("udpin:0.0.0.0:14550")
msg = master.recv_match(type="GLOBAL_POSITION_INT", blocking=True)
print(msg.relative_alt / 1000, "m")
```

`GLOBAL_POSITION_INT` is a real MAVLink message. Its `relative_alt` field is in **millimeters**, so dividing by 1000 gives meters. Same idea you just practiced: whole numbers in small units, scaled on arrival.

This one won't run here, since there's no drone connected to Code Hangar.

---

## Fill in the blanks ✏️

```blanks
import struct
packet = bytes.[[fromhex]]("07D04074")
alt_cm, mv = struct.[[unpack]](">HH", packet)
```

---

## Exercise: check and decode 📶

The input box has a 5-byte packet as hex: 4 bytes of data, then 1 XOR checksum byte. Check it, then decode it. The output must be exactly:

```expected
Checksum OK
Altitude: 20.0 m
Battery: 16.50 V
```

**How:**

1. Read the packet: `packet = bytes.fromhex(input().strip())`.
2. Split it: `data = packet[0:4]` and `sent = packet[4]`.
3. Work out the XOR of every byte in `data`, using the `checksum` function from the starter.
4. If it matches `sent`, print `Checksum OK`, then decode `data` with `struct.unpack(">HH", data)` and print the two lines. Otherwise print `Checksum failed`.

Then change one character in the input (like `07D04075E3`) and watch it fail.

---

## Python Lesson 13 complete! 🎉

```match
bytes.fromhex = Turns hex text into bytes
int.from_bytes = Joins bytes into one number
little-endian = Low byte first, like MAVLink
struct.unpack = Decodes several numbers using a format
H = A 2-byte unsigned number in a struct format
```

**Next up:** JSON, the format cloud drone services speak.
