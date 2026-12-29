-- The card of one passive point: ["card", "point", "Commander of Darkness", [the clicks of this position], [the clicks of the other position]].
-- The point is on in one of the two positions, and the card reads that one. which says it: 1 is this position, 2 is the other one.
-- now: the numbers with the point. off: what is different in the other position. points: how many points the two positions differ by, with the small points before it.
-- Each entry of lines has the text of one modifier, its point (of, and small for a point on the way), and without: what is different with only that line off.
-- count: PoB cannot read the line, or it needs a box of the Configuration tab first. box is the label of that box.
local varList = require("Modules.ConfigOptions")

-- The box that a line waits for. "With at least one corpse within 6 metres" has the variable NearbyCorpse, and the box "# of Nearby Corpses" sets it.
local function boxOf(mods)
  local wanted, input = {}, build.configTab.input
  local function look(mod)
    if type(mod) ~= "table" then return end
    for _, tag in ipairs(mod) do for _, v in ipairs(tag.varList or { tag.var }) do wanted[v] = true end end
    if type(mod.value) == "table" then look(mod.value.mod) end
  end
  for _, mod in ipairs(mods) do look(mod) end
  for _, v in ipairs(varList) do for _, key in ipairs({ "ifMult", "ifCond" }) do
    for _, name in ipairs(type(v[key]) == "table" and v[key] or { v[key] }) do
      if wanted[name] and v.label and not input[v.var] then return (StripEscapes(v.label):gsub(":$", "")) end
    end
  end end
end

return function(E)
  return function(which, own, other)
    local spec, start = build.spec, build.spec:CreateUndoState()
    local function taken(steps)
      for _, s in ipairs(steps) do assert(s[1] == "click", "a point card follows clicks on the tree only, and not " .. tostring(s[1])); E.change(s) end
      local set, on = {}, nil
      for id, node in pairs(spec.allocNodes) do set[id] = true; if id == which or node.dn == which then on = node end end
      return set, on
    end
    local function back() spec:RestoreUndoState(start); spec:BuildAllDependsAndPaths(); E.refresh() end
    local with, point = taken(own); local at = 1
    local without
    if point then back(); without = taken(other) else without = with; back(); with, point = taken(other); at = 2 end
    assert(point, "neither position has the point " .. tostring(which)); assert(not without[point.id], "the point " .. tostring(which) .. " is there in both positions")
    for id in pairs(without) do assert(with[id], "the position without " .. point.dn .. " has a point more, so one card cannot explain it: " .. spec.nodes[id].dn) end
    -- Read the other position first, and then the one with the point: the build stays there for the lines.
    back(); taken(at == 1 and other or own); local offReading = E.reading()
    back(); taken(at == 1 and own or other)
    local now, nodes = E.reading(), {}
    for id in pairs(with) do if not without[id] then nodes[#nodes + 1] = spec.nodes[id] end end
    table.sort(nodes, function(a, b) if (a == point) ~= (b == point) then return a == point end return a.id < b.id end)
    local out = { name = point.dn, type = point.type, ascendancy = point.ascendancyName, points = #nodes, which = at, lines = {}, now = now, off = E.differs(now, offReading) or false }
    for _, node in ipairs(nodes) do
      local full, keystone = node.modList, node.keystoneMod
      local function read(text, leaves)
        local list, mods = new("ModList"):ModList(), {}
        for i, m in ipairs(node.mods or {}) do if m.list and not m.extra then for _, mod in ipairs(m.list) do
          if leaves[i] then mods[#mods + 1] = mod else list:AddMod(modLib.setSource(mod, "Tree:" .. node.id)) end end end end
        node.modList = list; if node.type == "Keystone" then node.keystoneMod = nil end
        E.refresh(); local d = E.differs(now, E.reading()) or false
        node.modList, node.keystoneMod = full, keystone
        out.lines[#out.lines + 1] = { text = text, of = node.dn, small = node ~= point or nil, without = d, unread = #mods == 0 and node.type ~= "Keystone" or nil, box = not d and boxOf(mods) or nil }
      end
      -- PoB can write one modifier on two lines. The second one then says "combined", and the two are one part. A keystone is one part, because PoB takes it as a whole.
      local i, sd = 1, node.sd or {}
      while sd[i] do
        local text, leaves, k = sd[i], { [i] = true }, i + 1
        while sd[k] and (node.type == "Keystone" or node.mods[k] and node.mods[k].combined) do text = text .. (node.type == "Keystone" and ". " or " ") .. sd[k]; leaves[k] = true; k = k + 1 end
        read(text, leaves); i = k
      end
    end
    return out
  end
end
