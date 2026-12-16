sim.duration = 14

local function update()
    if not arming:is_armed() then
        gcs:send_text(6, "Waiting to arm")
        return update, 2000
    end

    local loc = ahrs:get_location()
    local home = ahrs:get_home()
    if loc and home then
        local alt = (loc:alt() - home:alt()) / 100
        local dist = loc:get_distance(home)
        local pct = battery:capacity_remaining_pct(0)
        gcs:send_text(6, string.format("Alt %.0f m, %.0f m from home, battery %d%%", alt, dist, pct))
    end
    return update, 2000
end

return update()
