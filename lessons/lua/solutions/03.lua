local function preflight(battery, satellites)
    if battery < 30 then
        return false, string.format("battery %d%%", battery)
    elseif satellites < 8 then
        return false, "only " .. satellites .. " satellites"
    end
    return true, "all checks passed"
end

local function report(name, battery, satellites)
    local ok, reason = preflight(battery, satellites)
    if ok then
        print(name .. ": GO (" .. reason .. ")")
    else
        print(name .. ": NO GO (" .. reason .. ")")
    end
end

report("Hawk", 88, 14)
report("Bolt", 25, 12)
report("Kite", 70, 5)
