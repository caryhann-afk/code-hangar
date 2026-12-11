import struct


def checksum(data):
    total = 0
    for b in data:
        total ^= b
    return total


# 1. packet = bytes.fromhex(input().strip())
# 2. data = packet[0:4]    and    sent = packet[4]
# 3. If checksum(data) == sent:
#        print "Checksum OK"
#        alt_cm, mv = struct.unpack(">HH", data)
#        print:  Altitude: 20.0 m      (alt_cm / 100)
#        print:  Battery: 16.50 V      (mv / 1000)
#    Otherwise print "Checksum failed"
