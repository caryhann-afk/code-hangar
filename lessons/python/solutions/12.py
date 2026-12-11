import csv
import sys

rows = list(csv.DictReader(sys.stdin))

for row in rows:
    if int(row["alt"]) > 121:
        print(f"Warning at {row['time']} s: {row['alt']} m is above 121 m")

print(f"Max altitude: {max(int(r['alt']) for r in rows)} m")

used = int(rows[0]["battery"]) - int(rows[-1]["battery"])
print(f"Battery used: {used} percent")

flight = int(rows[-1]["time"]) - int(rows[0]["time"])
print(f"Flight time: {flight} s")
