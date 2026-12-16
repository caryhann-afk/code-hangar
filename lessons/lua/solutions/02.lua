local minute = 0
local lowest = 100

local reading = io.read("n")
while reading do
    minute = minute + 1
    local label
    if reading < 20 then
        label = "RTL"
    elseif reading < 50 then
        label = "LOW"
    else
        label = "OK"
    end
    print("Minute " .. minute .. ": " .. reading .. " percent " .. label)
    if reading < lowest then
        lowest = reading
    end
    reading = io.read("n")
end

print("Lowest: " .. lowest)
