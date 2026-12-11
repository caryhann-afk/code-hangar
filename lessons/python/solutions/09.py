fleet = {"Hawk": 82, "Bolt": 25, "Kite": 47, "Wren": 18}

for name, battery in fleet.items():
    if battery < 30:
        print(f"{name} needs charging ({battery} percent)")
print(f"Fleet size: {len(fleet)}")
