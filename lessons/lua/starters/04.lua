local fleet = {
    { name = "Hawk", battery = 82 },
    { name = "Bolt", battery = 25 },
    { name = "Kite", battery = 18 },
    { name = "Wasp", battery = 91 },
}

local low = 0
local total = 0

-- Loop over the fleet here

print("Need charging: " .. low)
print("Average battery: " .. total // #fleet)
