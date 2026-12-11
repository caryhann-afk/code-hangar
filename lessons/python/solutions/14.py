import json
import sys

data = json.load(sys.stdin)
flights = data["flights"]

print(f"Flights: {len(flights)}")

total = 0
for f in flights:
    total += f["minutes"]
print(f"Total time: {total} minutes")

longest = flights[0]
for f in flights:
    if f["minutes"] > longest["minutes"]:
        longest = f
print(f"Longest: flight {longest['id']} ({longest['drone']}, {longest['minutes']} minutes)")
