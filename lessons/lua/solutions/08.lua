sim.duration = 30

local MODE_RTL = 6
param:set("SCR_USER1", 25)   -- the fence distance; on a real drone you'd set this in Mission Planner

local fence_hit = false

local function update()
    if not arming:is_armed() then
        return update, 1000
    end

    local limit = param:get("SCR_USER1")
    local loc = ahrs:get_location()
    local home = ahrs:get_home()
    if not (loc and home and limit) then
        return update, 1000
    end

    local dist = loc:get_distance(home)
    if dist > limit and not fence_hit then
        vehicle:set_mode(MODE_RTL)
        gcs:send_text(4, string.format("Fence: %.0f m from home, returning", dist))
        fence_hit = true
    elseif fence_hit and dist == 0 then
        gcs:send_text(6, "Back over home, landing")
        return
    end
    return update, 1000
end

gcs:send_text(6, string.format("Fence script loaded, limit %d m", param:get("SCR_USER1")))
return update, 1000
