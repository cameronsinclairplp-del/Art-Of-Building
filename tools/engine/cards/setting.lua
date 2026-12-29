-- The card of one box of the Configuration tab: ["card", "setting", "enemyChaosResist", [the changes of this position], [the changes of the other position]].
-- The changes hold a ["config", box, value] when that position sets the box. Without one, the box keeps what the build has.
-- now: the numbers with the box of this position. off: what is different with the box of the other position. to and from are the two values, in PoB's own words.
-- label, section and help are the texts of PoB. empty is the number that PoB takes when the box is empty: the boss setting fills some boxes.
local varList = require("Modules.ConfigOptions")

return function(E)
  return function(box, own, other)
    local section, data
    for _, v in ipairs(varList) do if v.section then if not data then section = v.section end elseif v.var == box then data = data or v end end
    assert(data, "the Configuration tab has no box " .. tostring(box))
    local tab = build.configTab
    local built, set = tab.input[box], tab.configSets[tab.activeConfigSetId]
    local function plain(t) return (StripEscapes(t):gsub("%s+$", "")) end
    local function valueOf(steps) for i = #steps, 1, -1 do local s = steps[i]; if s[1] == "config" and s[2] == box then return s[3], true end end return built end
    -- The value as he sees it in PoB: a name of a list, a tick, a number, or an empty box.
    local function words(v)
      if data.type == "check" then return v and "ticked" or "not ticked" end
      if data.type == "list" then for i, x in ipairs(data.list) do if x.val == v or v == nil and i == (data.defaultIndex or 1) then return plain(x.label) end end end
      if v == nil or v == 0 and data.type == "count" then return "empty" end
      return tostring(v)
    end
    local function put(v) tab.input[box] = v; tab:BuildModList(); E.refresh() end
    local to, from = valueOf(own), valueOf(other)
    put(from); local offReading = E.reading(); local fill = set.placeholder[box]
    put(to); local now = E.reading()
    local help = {}
    if type(data.tooltip) == "string" then for l in plain(data.tooltip):gmatch("[^\n]+") do help[#help + 1] = (l:gsub("^%s+", ""):gsub("%s+$", "")) end end
    return { label = (plain(data.label):gsub(":$", "")), section = section, kind = data.type, help = #help > 0 and help or nil, to = words(to), from = words(from),
      empty = type(fill) == "number" and (to == nil or from == nil) and fill or nil, now = now, off = E.differs(now, offReading) or false }
  end
end
