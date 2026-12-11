import struct


def checksum(data):
    total = 0
    for b in data:
        total ^= b
    return total


packet = bytes.fromhex(input().strip())
data = packet[0:4]
sent = packet[4]
if checksum(data) == sent:
    print("Checksum OK")
    alt_cm, mv = struct.unpack(">HH", data)
    print(f"Altitude: {alt_cm / 100:.1f} m")
    print(f"Battery: {mv / 1000:.2f} V")
else:
    print("Checksum failed")
