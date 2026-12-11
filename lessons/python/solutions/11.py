import math


def distance(p, q):
    return math.hypot(q[0] - p[0], q[1] - p[1])


route = [(0, 0), (30, 40), (30, 100), (0, 100)]

total = 0
for i in range(len(route) - 1):
    d = distance(route[i], route[i + 1])
    total += d
    print(f"Leg {i + 1}: {d:.1f} m")
print(f"Total route: {total:.1f} m")
