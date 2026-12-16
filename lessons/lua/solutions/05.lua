local function new_battery(pct)
    local b = { pct = pct }

    function b:use(amount)
        self.pct = self.pct - amount
        if self.pct < 0 then
            self.pct = 0
        end
    end

    function b:status()
        if self.pct >= 50 then
            return "GOOD"
        elseif self.pct >= 20 then
            return "LOW"
        end
        return "CRITICAL"
    end

    return b
end

local batt = new_battery(100)
for _, amount in ipairs({ 24, 35, 30, 20 }) do
    batt:use(amount)
    print(batt.pct .. " percent " .. batt:status())
end
