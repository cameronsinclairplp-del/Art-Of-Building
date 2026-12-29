-- The card of the difference between two builds: ["card", "build", "builds/ssf/ssf-60.xml"]. The open build is the later one, and the file is the one that it stands against.
-- now: the numbers of the open build. Each entry of parts is one difference, with without: what is different when only this part of the old build comes back.
-- kind is level, tree, gems, box or slot. rest: what is still different from the old build when every part is back. false says that the parts are all of the difference.
-- ["card", "build", file, "tree"] reads only the two passive trees: the points that came and the points that left, by their names.
local function parse(file)
  local f = assert(io.open(os.getenv("AOB") .. "/" .. file, "r"), "no file: " .. file); local text = f:read("*a"); f:close()
  return assert(common.xml.ParseXML(text), file .. " is no build")[1]
end
local function child(node, name, id) for _, n in ipairs(node or {}) do if type(n) == "table" and n.elem == name and (not id or n.attrib.id == id) then return n end end end
local function numbers(text) local out = {}; for n in (text or ""):gmatch("%d+") do out[#out + 1] = tonumber(n) end; return out end
local function sorted(set) local out = {}; for k in pairs(set) do out[#out + 1] = k end; table.sort(out); return out end

-- The points that came or left. Points with one name are one entry with a count.
local function points(xml)
  local spec, tree = build.spec, child(xml, "Tree")
  local active, n, node = tonumber(tree.attrib.activeSpec) or 1, 0
  for _, s in ipairs(tree) do if type(s) == "table" and s.elem == "Spec" then n = n + 1; if n == active then node = s end end end
  local old = {}; for _, id in ipairs(numbers(node.attrib.nodes)) do old[id] = true end
  local function group(ids)
    local by, out, count = {}, {}, 0
    for _, id in ipairs(ids) do
      local p = spec.nodes[id]
      if not p or p.type ~= "ClassStart" and p.type ~= "AscendClassStart" and not p.ascendancyName then
        count = count + 1
        local name, kind = p and p.dn or "a point of a cluster jewel", p and p.type or "Normal"
        local e = by[kind .. name]; if not e then e = { name = name, type = kind, count = 0 }; by[kind .. name] = e; out[#out + 1] = e end
        e.count = e.count + 1
      end
    end
    return { count = count, list = out }
  end
  local came, left = {}, {}
  for id in pairs(spec.allocNodes) do if not old[id] then came[id] = true end end
  for id in pairs(old) do if not spec.allocNodes[id] then left[id] = true end end
  -- The ascendancy points that came stand apart, because they are other points.
  local ascendancy = { count = 0, left = 0, notables = {} }
  for id in pairs(left) do local p = spec.nodes[id]; if p and p.ascendancyName and p.type ~= "AscendClassStart" then ascendancy.left = ascendancy.left + 1 end end
  for _, id in ipairs(sorted(came)) do local p = spec.nodes[id]; if p.ascendancyName and p.type ~= "AscendClassStart" then ascendancy.count = ascendancy.count + 1; if p.type == "Notable" then table.insert(ascendancy.notables, p.dn) end end end
  return { came = group(sorted(came)), left = group(sorted(left)), ascendancy = ascendancy }, node
end

return function(E)
  return function(file, only)
    local xml = parse(file)
    local info = child(xml, "Build").attrib
    local tree, specNode = points(xml)
    if only == "tree" then return { now = {}, level = build.characterLevel, oldLevel = tonumber(info.level), tree = tree } end
    local now, parts, all = E.reading(), {}, {}
    -- One part: put the old one in, read, and put the new one back. The numbers must then be the same as before.
    local function part(p, put, back)
      put(); E.refresh(); p.without = E.differs(now, E.reading()) or false; parts[#parts + 1] = p
      back(); E.refresh(); assert(not E.differs(now, E.reading()), "the build is not the same again after the part " .. (p.name or p.kind)); all[#all + 1] = put
    end

    local level, oldLevel = build.characterLevel, tonumber(info.level)
    if level ~= oldLevel then part({ kind = "level", from = oldLevel, to = level }, function() E.level(oldLevel) end, function() E.level(level) end) end

    local spec, skills, config, items = build.spec, build.skillsTab, build.configTab, build.itemsTab
    local points = spec:CreateUndoState()
    if tree.came.count + tree.left.count + tree.ascendancy.count + tree.ascendancy.left > 0 then
      local a, masteries = specNode.attrib, {}
      for m, e in (a.masteryEffects or ""):gmatch("{(%d+),(%d+)}") do masteries[tonumber(m)] = tonumber(e) end
      local function big(list) local out = {}; for _, p in ipairs(list) do if p.type == "Notable" or p.type == "Keystone" then out[#out + 1] = p.name end end; table.sort(out); return out end
      part({ kind = "tree", came = tree.came.count, left = tree.left.count, ascendancy = tree.ascendancy, cameNotables = big(tree.came.list), leftNotables = big(tree.left.list) },
        function() spec:ImportFromNodeList(nil, tonumber(a.classId), tonumber(a.ascendClassId), tonumber(a.secondaryAscendClassId) or 0, numbers(a.nodes), {}, masteries) end, function() spec:RestoreUndoState(points) end)
    end

    -- The gems, with their levels and links. PoB opens the list of the old build, as it does for a build code.
    local function gems() local t = {}; for _, g in ipairs(skills.socketGroupList) do for _, x in ipairs(g.gemList) do if x.enabled then t[x.nameSpec] = x.level end end end; return t end
    local state, main, mine = skills:CreateUndoState(), build.mainSocketGroup, gems()
    local function oldGems() skills:Load(child(xml, "Skills")); build.mainSocketGroup = tonumber(info.mainSocketGroup) or 1 end
    local function newGems() skills:RestoreUndoState(state); build.mainSocketGroup = main end
    oldGems(); E.refresh(); local old, oldMain = gems(), E.reading().skill; newGems(); E.refresh()
    local came, left, other = {}, {}, {}
    for n, l in pairs(mine) do if not old[n] then came[n] = true elseif old[n] ~= l then other[n] = true end end
    for n in pairs(old) do if not mine[n] then left[n] = true end end
    if next(came) or next(left) or next(other) then part({ kind = "gems", came = sorted(came), left = sorted(left), other = sorted(other), main = now.skill, oldMain = oldMain }, oldGems, newGems) end

    -- Each box of the Configuration tab with another value. The card of a setting has PoB's own words for it.
    -- A build code leaves out each box that has the value of a new build.
    local set, cfg = copyTable(config:CreateConfigSet(0, "new").input), child(xml, "Config"); config.configSets[0] = nil; cfg = child(cfg, "ConfigSet", cfg.attrib.activeConfigSet) or cfg
    for _, n in ipairs(cfg) do if type(n) == "table" and n.elem == "Input" then local a = n.attrib; if a.number then set[a.name] = tonumber(a.number) elseif a.boolean then set[a.name] = a.boolean == "true" else set[a.name] = a.string end end end
    local boxes = {}; for k, v in pairs(config.input) do if set[k] ~= v then boxes[k] = true end end; for k, v in pairs(set) do if config.input[k] ~= v then boxes[k] = true end end
    for _, box in ipairs(sorted(boxes)) do
      if box ~= "customMods" then
        local is, was = config.input[box], set[box]
        local s = E.card("setting", box, { { "config", box, is } }, { { "config", box, was } })
        part({ kind = "box", name = s.label, section = s.section, from = s.from, to = s.to }, function() config.input[box] = was; config:BuildModList() end, function() config.input[box] = is; config:BuildModList() end)
      end
    end

    -- Each slot with another item. A jewel in an abyssal socket goes with its item, and a jewel of the tree has a slot of its own.
    local texts, worn = {}, {}
    for _, n in ipairs(child(xml, "Items")) do if type(n) == "table" and n.elem == "Item" then for _, t in ipairs(n) do if type(t) == "string" then texts[n.attrib.id] = t; break end end end end
    local itemsNode = child(xml, "Items")
    for _, n in ipairs(child(itemsNode, "ItemSet", itemsNode.attrib.activeItemSet) or itemsNode) do if type(n) == "table" and n.elem == "Slot" and texts[n.attrib.itemId] then worn[n.attrib.name] = texts[n.attrib.itemId] end end
    for _, n in ipairs(child(specNode, "Sockets") or {}) do if type(n) == "table" and texts[n.attrib.itemId] then worn["Jewel " .. n.attrib.nodeId] = texts[n.attrib.itemId] end end
    local function made(text) local item = new("Item"):Item(text); item:BuildModList(); return item end
    local function lines(item)
      local out = {}
      for _, list in ipairs({ item.enchantModLines or {}, item.implicitModLines, item.explicitModLines }) do for _, l in ipairs(list) do out[#out + 1] = itemLib.applyRange(l.line, l.range or 0.5, l.valueScalar) end end
      return out
    end
    local function lacks(a, b) local has, out = {}, {}; for _, l in ipairs(b) do has[l] = true end; for _, l in ipairs(a) do if not has[l] then out[#out + 1] = l end end; return out end
    local slots = {}
    for name, slot in pairs(items.slots) do
      local is = slot.selItemId and slot.selItemId ~= 0 and items.items[slot.selItemId] or nil
      local was = worn[name] and made(worn[name]) or nil
      if not name:find("Swap") and ((is and is:BuildRaw()) ~= (was and was:BuildRaw())) then
        local whole = name:gsub(" Abyssal Socket %d+$", ""); slots[whole] = slots[whole] or {}
        table.insert(slots[whole], { name = name, id = slot.selItemId or 0, is = is, was = was, text = worn[name] })
      end
    end
    for _, name in ipairs(sorted(slots)) do
      local list = slots[name]; table.sort(list, function(a, b) return a.name < b.name end)
      local x = list[1]; for _, y in ipairs(list) do if y.name == name then x = y end end
      local a, b = x.is and lines(x.is) or {}, x.was and lines(x.was) or {}
      part({ kind = "slot", name = name, item = x.is and (x.is.title or x.is.name), base = x.is and x.is.baseName, oldItem = x.was and (x.was.title or x.was.name), oldBase = x.was and x.was.baseName, came = lacks(a, b), left = lacks(b, a), flask = x.is and x.is.base.flask and true or nil },
        function() for _, y in ipairs(list) do if y.text then E.equip(y.name, y.text, true) else E.takeOff(y.name) end end end,
        function()
          for _, y in ipairs(list) do items.slots[y.name]:SetSelItemId(y.id) end
          -- A cluster jewel brings points of its own, so the points come back with it.
          if name:find("^Jewel ") then spec:RestoreUndoState(points) end
          items:PopulateSlots()
        end)
    end

    -- The proof that no difference is missing: with every part back, the numbers are the ones of the old build.
    for _, put in ipairs(all) do put(); E.refresh() end
    local back = E.reading()
    E.load(os.getenv("AOB") .. "/" .. file)
    return { level = level, oldLevel = oldLevel, now = now, off = E.differs(now, E.reading()) or false, rest = E.differs(now, back) or false, parts = parts }
  end
end
