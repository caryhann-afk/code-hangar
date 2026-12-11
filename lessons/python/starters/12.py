import csv
import sys

# 1. rows = list(csv.DictReader(sys.stdin))

# 2. For each row: if int(row["alt"]) > 121, print a line like:
#      Warning at 30 s: 124 m is above 121 m

# 3. Print:  Max altitude: 124 m

# 4. Print:  Battery used: 29 percent     (first battery - last battery)

# 5. Print:  Flight time: 40 s            (last time - first time)
