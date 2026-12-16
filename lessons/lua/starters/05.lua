local function new_battery(pct)
    local b = { pct = pct }

    function b:use(amount)
        -- Take amount off self.pct, but never below 0
    end

    function b:status()
        -- Return "GOOD", "LOW", or "CRITICAL"
        return "GOOD"
    end

    return b
end

local batt = new_battery(100)
for _, amount in ipairs({ 24, 35, 30, 20 }) do
    batt:use(amount)
    print(batt.pct .. " percent " .. batt:status())
end
