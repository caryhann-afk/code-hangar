sim.duration = 8

local function update()
    local seconds = millis():toint() // 1000
    gcs:send_text(6, string.format("Flight time: %d s", seconds))
    return update, 2000
end

gcs:send_text(6, "Flight timer started")

return update, 2000
