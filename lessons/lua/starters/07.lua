sim.duration = 14

local function update()
    -- 1. If not armed, send "Waiting to arm" and come back in 2 seconds

    -- 2. Read the location, home, and battery, and send the report

    return update, 2000
end

return update()
