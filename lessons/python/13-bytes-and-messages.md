# Python Lesson 13: Bytes and Messages 📡

In C Lessons 22 to 24, you decoded radio packets by hand: joining bytes, scaling numbers, checking checksums. Python can do all of that too, in fewer lines. And this is exactly what **pymavlink**, the Python MAVLink library, does behind the scenes every time a message arrives from a drone.

## 🎯 What you'll learn

By the end of this lesson, you'll take a radio packet written as hex (`07D0407474`), check its checksum, and decode it:

```text
Checksum OK
Altitude: 20.0 m
Battery: 16.50 V
```

The plan:

1. Meet Python's `bytes` type, and turn hex text into bytes.
2. Join bytes into numbers, then meet `struct.unpack`, which decodes several at once.
3. Check a packet with an XOR checksum.
4. Step through checking and decoding a packet.
5. Practice each half, then do the challenge.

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

## 🆕 Meet the word: `struct.unpack`

- **What it means:** "**unpack**" raw bytes into numbers, following a **struct**ure you describe.
- **Kind of word:** a tool from Python's `struct` toolbox, so you need `import struct`.
- **Why it exists:** in C you joined each number by hand with `<<` and `|`. `struct.unpack` does all of them in one line, from a short code like `">HH"` (big-endian, two 2-byte numbers).
- **Read it out loud:** `alt_cm, mv = struct.unpack(">HH", data)` → "Unpack two 2-byte numbers from data, into alt_cm and mv."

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

## 🎯 Goal: check, then decode

Here's the challenge's logic with a 2-byte packet: one data byte (`0x05`), then its checksum. We want:

```text
Checksum OK
Status: 5
```

The plan in plain English:

1. Turn the hex text into bytes.
2. Split it: everything but the last byte is data; the last byte is the checksum that was sent.
3. **If** the XOR of the data matches what was sent, show OK and decode. **Otherwise**, say it failed.

## Step through it 👣

Tap **Next**.

```walk
packet = bytes.fromhex("0505")
data = packet[0:1]
sent = packet[1]
if checksum(data) == sent:
    print("Checksum OK")
    print(f"Status: {data[0]}")
else:
    print("Checksum failed")
===
1 | Hex `05 05` becomes 2 bytes: 5 and 5. | packet = b"\x05\x05" |
2 | A slice: from index 0 up to (not including) 1. Just the data byte. | data = [5] |
3 | Indexing one byte gives a plain number: the checksum that was sent. | data = [5], sent = 5 |
4 | XOR of the data: 0 ^ 5 = 5. Does 5 equal 5? **Yes.** | data = [5], sent = 5 |
5 | Show OK. | data = [5], sent = 5 | Checksum OK
6 | Decode: here it's just one byte. | data = [5], sent = 5 | Checksum OK\nStatus: 5
7 | A branch already ran, so `else` is skipped. | data = [5], sent = 5 | Checksum OK\nStatus: 5
```

---

## 🎯 Your turn, step 1: check it ✍️

```write
The packet is 3 bytes: 2 data bytes, then the checksum. Check it, and show `Checksum OK` or `Checksum failed`. (It's good, so it should say OK.)

1. `data = packet[0:2]` and `sent = packet[2]`
2. `if checksum(data) == sent:` then, indented, `print("Checksum OK")`
3. `else:` then, indented, `print("Checksum failed")`
=== starter
def checksum(data):
    total = 0
    for b in data:
        total ^= b
    return total

packet = bytes.fromhex("123426")
=== expected
Checksum OK
=== solution
def checksum(data):
    total = 0
    for b in data:
        total ^= b
    return total

packet = bytes.fromhex("123426")
data = packet[0:2]
sent = packet[2]
if checksum(data) == sent:
    print("Checksum OK")
else:
    print("Checksum failed")
```

---

## 🎯 Your turn, step 2: unpack it ✍️

```write
These 2 bytes hold one big-endian 2-byte number: a battery reading in millivolts. Unpack it and show it in volts: `Battery: 12.60 V`.

1. `mv, = struct.unpack(">H", data)` (the comma after `mv` matters: unpack always hands back a group)
2. `print(f"Battery: {mv / 1000:.2f} V")`
=== starter
import struct

data = bytes.fromhex("3138")
=== expected
Battery: 12.60 V
=== solution
import struct

data = bytes.fromhex("3138")
mv, = struct.unpack(">H", data)
print(f"Battery: {mv / 1000:.2f} V")
```

The challenge checks first (like step 1), then unpacks **two** numbers with `">HH"` (like step 2).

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

Stuck? Press **💡 Hint** for the next line to type.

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
