local fleet = {
    { name = "Hawk", battery = 82 },
    { name = "Bolt", battery = 25 },
    { name = "Kite", battery = 18 },
    { name = "Wasp", battery = 91 },
}

local low = 0
local total = 0

for _, d in ipairs(fleet) do
    if d.battery < 30 then
        print(d.name .. ": " .. d.battery .. " percent, charge it")
        low = low + 1
    else
        print(d.name .. ": " .. d.battery .. " percent")
    end
    total = total + d.battery
end

print("Need charging: " .. low)
print("Average battery: " .. total // #fleet)
