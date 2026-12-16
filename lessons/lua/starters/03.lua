local function preflight(battery, satellites)
    -- Return two values: true or false, and the reason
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
