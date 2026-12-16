sim.duration = 30

local MODE_RTL = 6
param:set("SCR_USER1", 25)   -- the fence distance; on a real drone you'd set this in Mission Planner

local fence_hit = false

local function update()
    if not arming:is_armed() then
        return update, 1000
    end

    -- 1. Read the limit, location, and home (check none are nil)
    -- 2. Over the limit for the first time: RTL and a WARNING
    -- 3. Back over home after the fence was hit: send the message and stop

    return update, 1000
end

-- Send the "Fence script loaded" message here

return update, 1000
