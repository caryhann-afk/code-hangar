-- Battery watchdog: warns, then brings the drone home, then lands it.
sim.duration = 60
sim.battery_start = 80

local MODE_RTL = 6
local MODE_LAND = 9
param:set("SCR_USER1", 60)   -- warn at this percent
param:set("SCR_USER2", 45)   -- return home at this percent
param:set("SCR_USER3", 30)   -- land wherever it is at this percent

local stage = 0              -- 0 normal, 1 warned, 2 returning, 3 landing
local was_armed = false

local function update()
    local armed = arming:is_armed()
    if armed and not was_armed then
        gcs:send_text(6, "Watchdog: armed, watching the battery")
    elseif was_armed and not armed then
        gcs:send_text(6, "Watchdog: landed, script finished")
        return
    end
    was_armed = armed
    if not armed then
        return update, 1000
    end

    local pct = battery:capacity_remaining_pct(0)
    if pct == nil then
        return update, 1000
    end

    if stage < 3 and pct <= param:get("SCR_USER3") then
        vehicle:set_mode(MODE_LAND)
        gcs:send_text(2, string.format("Battery %d%%: landing now", pct))
        stage = 3
    elseif stage < 2 and pct <= param:get("SCR_USER2") then
        vehicle:set_mode(MODE_RTL)
        gcs:send_text(4, string.format("Battery %d%%: returning home", pct))
        stage = 2
    elseif stage < 1 and pct <= param:get("SCR_USER1") then
        gcs:send_text(4, string.format("Battery %d%%: plan to head back", pct))
        stage = 1
    end
    return update, 1000
end

return update, 1000
