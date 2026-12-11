import math


def distance(p, q):
    return math.hypot(q[0] - p[0], q[1] - p[1])


route = [(0, 0), (30, 40), (30, 100), (0, 100)]

# 1. total = 0
# 2. for i in range(len(route) - 1):
# 3.     d = distance(route[i], route[i + 1])
#        add d to total, and print a line like:  Leg 1: 50.0 m
# 4. After the loop, print:  Total route: 140.0 m
