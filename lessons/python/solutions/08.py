line = input()
parts = line.split(",")
alt = parts[0].split(":")[1]
bat = parts[1].split(":")[1]
sat = parts[2].split(":")[1]
print(f"Altitude: {alt} m")
print(f"Battery: {bat} percent")
print(f"Satellites: {sat}")
