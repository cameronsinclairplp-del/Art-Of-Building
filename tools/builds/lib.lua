-- The parts that make.lua uses to make a practice build.
-- Every item comes from PoB's own data: a rare item is a list of modifier names, and a unique item is read from PoB's list.
-- So an item that cannot exist stops the script.
local aob = os.getenv("AOB")
local E = dofile(aob .. "/tools/engine/engine.lua")
local L = { E = E, aob = aob }

local function sorted(t) local k = {} for n in pairs(t) do k[#k + 1] = n end table.sort(k, function(a, b) return tostring(a) < tostring(b) end) return k end
L.sorted = sorted

-- Items ----------------------------------------------------------------------------------------------------------

-- PoB writes a quality of 0 when it reads an item without one, and it raises a quality below 20 to 20 when it is asked again.
-- So an item with `quality = 0` keeps its 0 here: a story item has no quality.
local function settle(item)
  if item.noQuality then item.quality = 0 else item:NormaliseQuality() end
  item:BuildModList()
end

-- Only modifiers from normal drops and crafting: none from delve, mercenaries or older leagues.
local function normal(item, id)
  local from = build.data.itemMods
  return not id:find("^Delve") and not id:find("^Mercenary") and (item.type == "Jewel" or item.type == "AbyssJewel" or item.type == "Flask" or from.Explicit[id])
end

-- Every modifier that this base can have at this item level.
function L.pool(item, itemLevel, kind)
  local out = {}
  for id, mod in pairs(item.affixes) do
    if normal(item, id) and mod.type == kind and mod.level <= itemLevel and item:GetModSpawnWeight(mod) > 0 then out[id] = mod end
  end
  return out
end

local function bench(item, text)
  for _, mod in ipairs(build.data.masterMods) do
    if mod[1] == text and mod.types[item.type] then return mod end
  end
  error("the bench cannot make this on a " .. item.type .. ": " .. text)
end

local function eldritch(item, id, kind)
  local mod = assert(build.data.itemMods.Eldritch[id], "no eldritch modifier: " .. id)
  assert(mod.type == kind, id .. " is not " .. kind)
  assert(item:GetModSpawnWeight(mod) > 0, id .. " cannot be on " .. item.baseName)
  return mod
end

-- L.rare{ name = "Storm Needle", base = "Prophecy Wand", ilvl = 80, mods = { "SpellDamage5", { "IncreasedLife7", 1 } },
--         bench = "+(16-20)% to Fire Resistance", eater = id, exarch = id, anoint = "Heart of Thunder" }
-- essence is the name of a modifier that only an essence makes: exam.lua proves that the essence exists.
-- A number after a modifier name is its roll: 0 is the lowest, 1 is the highest. Without a number the roll is in the middle.
function L.rare(t)
  t.name = t.name or t.base
  local lines = { "Rarity: " .. (t.magic and "MAGIC" or "RARE") }
  if t.magic then lines[2] = t.base else lines[2], lines[3] = t.name, t.base end
  if t.radius then lines[#lines + 1] = "Radius: " .. t.radius end
  local item = new("Item"):Item(table.concat(lines, "\n") .. "\nCrafted: true\nItem Level: " .. t.ilvl .. "\nImplicits: 0")
  assert(item.base, "no base: " .. t.base)
  assert(item.affixes, "PoB has no modifiers for " .. t.base)
  local count, groups = { Prefix = 0, Suffix = 0 }, {}
  local limit = t.magic and 1 or item.type == "Jewel" and 2 or 3
  local pre, suf = {}, {}
  local function add(mod, id)
    count[mod.type] = count[mod.type] + 1
    assert(count[mod.type] <= limit, t.name .. ": more than " .. limit .. " of type " .. mod.type)
    assert(not groups[mod.group], (t.name or t.base) .. ": two modifiers from the group " .. mod.group .. " at " .. id)
    groups[mod.group] = true
  end
  for _, m in ipairs(t.mods or {}) do
    local id, roll = m, 0.5
    if type(m) == "table" then id, roll = m[1], m[2] end
    local mod = assert(item.affixes[id], "no modifier: " .. id)
    assert(mod.level <= t.ilvl, id .. " needs item level " .. mod.level .. " on " .. (t.name or t.base))
    assert(id == t.essence or normal(item, id) and item:GetModSpawnWeight(mod) > 0, id .. " cannot be on " .. t.base)
    add(mod, id)
    table.insert(mod.type == "Prefix" and pre or suf, { id = id, roll = roll })
  end
  local out = { lines[1], lines[2] }
  if lines[3] then out[3] = lines[3] end
  if t.exarch then out[#out + 1] = "Searing Exarch Item" end
  if t.eater then out[#out + 1] = "Eater of Worlds Item" end
  out[#out + 1] = "Crafted: true"
  for _, p in ipairs(pre) do out[#out + 1] = "Prefix: {range:" .. p.roll .. "}" .. p.id end
  for _, p in ipairs(suf) do out[#out + 1] = "Suffix: {range:" .. p.roll .. "}" .. p.id end
  if t.quality ~= 0 and not (item.type == "Jewel" or item.type == "Ring" or item.type == "Amulet" or item.type == "Belt") then
    out[#out + 1] = "Quality: " .. (t.quality or 20)
  end
  if t.sockets then out[#out + 1] = "Sockets: " .. t.sockets end
  out[#out + 1] = "Item Level: " .. t.ilvl
  local imp = {}
  if t.anoint then imp[#imp + 1] = "{enchant}Allocates " .. t.anoint end
  if t.exarch or t.eater then
    assert(t.ilvl >= 75, "eldritch implicits need item level 75")
    if t.exarch then for _, l in ipairs(eldritch(item, t.exarch, "Exarch")) do imp[#imp + 1] = "{exarch}" .. l end end
    if t.eater then for _, l in ipairs(eldritch(item, t.eater, "Eater")) do imp[#imp + 1] = "{eater}" .. l end end
  elseif item.base.implicit then
    for l in item.base.implicit:gmatch("[^\n]+") do imp[#imp + 1] = "{range:0.5}" .. l end
  end
  out[#out + 1] = "Implicits: " .. #imp
  for _, l in ipairs(imp) do out[#out + 1] = l end
  item = new("Item"):Item(table.concat(out, "\n"))
  item:Craft()
  if t.bench then
    local mod = bench(item, t.bench); add(mod, t.bench)
    assert(mod.level <= t.ilvl, "the bench modifier needs item level " .. mod.level)
    local raw = item:BuildRaw()
    for _, l in ipairs(mod) do raw = raw .. "\n{crafted}{range:0.5}" .. l end
    item = new("Item"):Item(raw)
  end
  item.noQuality = t.quality == 0
  settle(item)
  return item
end

-- A unique item from PoB's list. Each roll is in the middle, unless "roll" says another place.
function L.unique(title, t)
  t = t or {}
  local db
  for _, item in pairs(main.uniqueDB.list) do
    if item.title == title and (not t.base or item.baseName == t.base) then assert(not db, "two items are called " .. title); db = item end
  end
  assert(db, "no unique item: " .. title)
  local item = new("Item"):Item(db:BuildRaw())
  if item.variantList then item.variant = t.variant or #item.variantList end
  for _, list in ipairs({ item.implicitModLines, item.explicitModLines }) do
    for _, l in ipairs(list) do if l.range then l.range = t.roll or 0.5 end end
  end
  item:BuildAndParseRaw()
  -- A copy keeps only the lines of its own variant, as an item from the game does.
  local raw = { "Rarity: UNIQUE", item.title, item.baseName }
  if t.quality or item.base.armour or item.base.weapon then raw[#raw + 1] = "Quality: " .. (t.quality or 20) end
  if t.sockets then raw[#raw + 1] = "Sockets: " .. t.sockets end
  if item.jewelRadiusLabel then raw[#raw + 1] = "Radius: " .. item.jewelRadiusLabel end
  if item.limit then raw[#raw + 1] = "Limited to: " .. item.limit end
  raw[#raw + 1] = "Item Level: " .. (t.ilvl or 80)
  raw[#raw + 1] = "LevelReq: " .. (item.requirements.level or 0)
  local function keep(list)
    local out = {}
    for _, l in ipairs(list) do
      if item:CheckModLineVariant(l) then out[#out + 1] = (l.range and "{range:" .. l.range .. "}" or "") .. l.line end
    end
    return out
  end
  local imp, exp = keep(item.implicitModLines), keep(item.explicitModLines)
  if t.anoint then table.insert(imp, 1, "{enchant}Allocates " .. t.anoint) end
  raw[#raw + 1] = "Implicits: " .. #imp
  for _, l in ipairs(imp) do raw[#raw + 1] = l end
  for _, l in ipairs(exp) do raw[#raw + 1] = l end
  if t.corrupted then raw[#raw + 1] = "Corrupted" end
  item = new("Item"):Item(table.concat(raw, "\n"))
  item:NormaliseQuality(); item:BuildModList()
  return item
end

function L.normal(base, t)
  t = t or {}
  local db = assert(build.data.itemBases[base], "no base: " .. base)
  local raw = "Rarity: NORMAL\n" .. base .. "\nItem Level: " .. (t.ilvl or 1) .. (t.quality and "\nQuality: " .. t.quality or "")
  local n, lines = 0, ""
  for l in (db.implicit or ""):gmatch("[^\n]+") do n = n + 1; lines = lines .. "\n{range:0.5}" .. l end
  local item = new("Item"):Item(raw .. "\nImplicits: " .. n .. lines)
  item.noQuality = t.quality == 0
  settle(item)
  return item
end

-- The build -----------------------------------------------------------------------------------------------------

function L.blank(level)
  newBuild()
  build.characterLevelAutoMode = false
  build.characterLevel = level
  build.controls.characterLevel:SetText(level)
end

-- The highest level, up to 20, that a character of this level can use.
function L.gemLevel(gem, character)
  local best = 1
  for i, l in ipairs(gem.grantedEffect.levels) do if i <= math.min(20, gem.naturalMaxLevel or 20) and (l.levelRequirement or 0) <= character then best = i end end
  return best
end

-- A star is the highest level that the character can use: "Lightning Tendrils */20".
-- The gem groups. L.gems{ { slot = "Body Armour", main = true, "Lightning Tendrils 20/20", ... } }
function L.gems(groups)
  local tab = build.skillsTab
  for i = #tab.socketGroupList, 1, -1 do if not tab.socketGroupList[i].source then table.remove(tab.socketGroupList, i) end end
  local mainGroup
  for _, g in ipairs(groups) do
    local group = { label = g.label or "", enabled = true, slot = g.slot, gemList = {}, mainActiveSkill = g.skill or 1, mainActiveSkillCalcs = g.skill or 1 }
    for _, text in ipairs(g) do
      local name, level, quality = text:match("^(.-) ([%d*]+)/(%d+)$")
      local id, d
      for gid, gem in pairs(build.data.gems) do if gem.name == name or gem.nameSpec == name then id, d = gid, gem end end
      assert(d, "no gem: " .. text)
      if level == "*" then level = L.gemLevel(d, build.characterLevel) end
      group.gemList[#group.gemList + 1] = { nameSpec = name, gemId = id, skillId = d.grantedEffectId, gemData = d, level = tonumber(level), quality = tonumber(quality),
        enabled = true, enableGlobal1 = true, enableGlobal2 = true, count = 1, skillPart = g.part, skillPartCalcs = g.part, skillStageCount = g.stages, skillStageCountCalcs = g.stages }
    end
    tab:ProcessSocketGroup(group)
    table.insert(tab.socketGroupList, group)
    if g.main then mainGroup = #tab.socketGroupList end
  end
  build.mainSocketGroup = mainGroup or 1
  build.calcsTab.input.skill_number = build.mainSocketGroup
end

function L.wear(slots)
  for _, slot in ipairs(sorted(slots)) do
    local item = slots[slot]
    build.itemsTab:AddItem(item, true)
    assert(build.itemsTab.slots[slot], "no slot: " .. slot):SetSelItemId(item.id)
    if slot:match("^Flask") and not item.baseName:find("Life") and not item.baseName:find("Mana Flask") then build.itemsTab.slots[slot].active = true; build.itemsTab.activeItemSet[slot].active = true end
  end
  build.itemsTab:PopulateSlots()
end

-- Puts jewels into sockets on the tree. The key is the number of the socket.
function L.jewels(sockets)
  for _, id in ipairs(sorted(sockets)) do
    local item = sockets[id]
    build.itemsTab:AddItem(item, true)
    build.itemsTab.sockets[id]:SetSelItemId(item.id)
    build.spec.jewels[id] = item.id
  end
  build.itemsTab:PopulateSlots()
  build.spec:BuildClusterJewelGraphs()
end

-- Reads the points of one tree in builds/source/ and brings them to the current tree.
function L.sourceTree(file, title)
  local f = assert(io.open(aob .. "/builds/source/" .. file .. ".xml")); local xml = f:read("*a"); f:close()
  for tag in xml:gmatch("<Spec [^>]*>") do
    if not title or tag:find('title="' .. title .. '"', 1, true) then
      local nodes, masteries = {}, {}
      for n in tag:match('nodes="([^"]*)"'):gmatch("%d+") do nodes[#nodes + 1] = tonumber(n) end
      for a, b in tag:match('masteryEffects="([^"]*)"'):gmatch("{(%d+),(%d+)}") do masteries[tonumber(a)] = tonumber(b) end
      return nodes, masteries
    end
  end
  error("no tree called " .. tostring(title))
end

function L.tree(class, nodes, masteries)
  build.spec:ImportFromNodeList(class, nil, nil, 0, nodes, {}, masteries or {}, latestTreeVersion)
end

function L.node(which)
  if type(which) == "number" then return assert(build.spec.nodes[which], "no point: " .. which) end
  local found
  for _, node in pairs(build.spec.nodes) do
    if node.dn == which and (node.type == "Notable" or node.type == "Keystone" or node.type == "Socket") then
      assert(not found, "two points are called " .. which .. ", so use the number"); found = node
    end
  end
  return assert(found, "no point: " .. which)
end

function L.take(...) for _, w in ipairs({ ... }) do local n = L.node(w); if not n.alloc then assert(n.path, "no path to " .. w); build.spec:AllocNode(n) end end end
function L.drop(...) for _, w in ipairs({ ... }) do local n = L.node(w); if n.alloc then build.spec:DeallocNode(n) end end end

function L.dropNode(id) local n = build.spec.nodes[id]; if n and n.alloc then build.spec:DeallocNode(n) end end

-- Every point on the way from the start of the class to these points.
function L.pathTo(...)
  local out, seen = {}, {}
  for _, w in ipairs({ ... }) do
    local node = L.node(w)
    local queue, from = { node }, { [node] = node }
    local head = 1
    while queue[head] do
      local n = queue[head]; head = head + 1
      if n.type == "ClassStart" then
        while n do if not seen[n.id] then seen[n.id] = true; out[#out + 1] = n.id end n = from[n] ~= n and from[n] or nil end
        break
      end
      for _, m in ipairs(n.linked) do if (m.alloc or m.type == "ClassStart") and not from[m] and m.type ~= "Mastery" and not m.ascendancyName then from[m] = n; queue[#queue + 1] = m end end
    end
  end
  return out
end

-- Keeps the path to the point that causes a tick.
function L.protect(text)
  local kind, node = L.causes(text)
  assert(kind == "tree", "no point on the tree gives: " .. text)
  for _, id in ipairs(L.pathTo(node.id)) do build.spec.nodes[id].protected = true end
  return node.id
end

-- Drops loose ends that are not notables until this many points are left.
function L.trim(count)
  while (build.spec:CountAllocNodes()) > count do
    local pick
    for _, id in ipairs(sorted(build.spec.allocNodes)) do
      local n = build.spec.allocNodes[id]
      if not n.ascendancyName and n.type ~= "ClassStart" and n.type ~= "Socket" and n.type ~= "Mastery" and not n.protected and #n.depends == 1 and (not pick or (n.type == "Normal" and pick.type ~= "Normal")) then pick = n end
    end
    if not pick then return end
    build.spec:DeallocNode(pick)
  end
end

-- Sets the Configuration tab. Every option that is not in the list has the value that PoB gives a new build.
function L.config(t)
  local tab = build.configTab
  for k in pairs(tab.input) do tab.input[k] = tab:GetDefaultState(k, type(tab.input[k])) end
  for k, v in pairs(t) do if v ~= "real" then tab.input[k] = v end end
  tab:BuildModList(); E.refresh()
  if t.conditionShockEffect == "real" then
    tab.input.conditionShockEffect = L.shock()
    tab:BuildModList(); E.refresh()
  end
end

function L.save(id, notes) L.saveTo(aob .. "/builds/practice/" .. id .. ".xml", notes) end
function L.saveTo(path, notes)
  E.refresh()
  build.notesTab.controls.edit:SetText(notes or "")
  build.notesTab.lastContent = nil
  build.viewMode = "TREE"
  local xml = build:SaveDB("code")
  xml = xml:gsub(' lastUpdate="[^"]*"', "")
  local f = assert(io.open(path, "w")); f:write(xml); f:close()
end

-- Every text in the build that can be the cause of a tick: gems, points on the tree, and lines on the items that it wears.
function L.causes(text)
  local function has(t) return t and t:gsub("\n", " "):find(text, 1, true) end
  for _, g in ipairs(build.skillsTab.socketGroupList) do if g.enabled then for _, gem in ipairs(g.gemList) do if gem.enabled and has(gem.nameSpec) then return "gem" end end end end
  for id, node in pairs(build.spec.allocNodes) do
    if has(node.dn) and node.type ~= "Mastery" then return "tree", node end
    for _, l in ipairs(node.sd or {}) do if has(l) then return "tree", node end end
  end
  for _, slot in pairs(build.itemsTab.slots) do
    local item = slot.selItemId and slot.selItemId ~= 0 and build.itemsTab.items[slot.selItemId]
    if item and (not slot.nodeId or build.spec.allocNodes[slot.nodeId]) then
      for _, list in ipairs({ item.enchantModLines or {}, item.implicitModLines, item.explicitModLines }) do for _, l in ipairs(list) do if has(l.line) then return "item" end end end
      if has(item.name) then return "item" end
    end
  end
end

-- Making a build from its entry in defs.lua -----------------------------------------------------------------------

function L.defs() return dofile(aob .. "/tools/builds/defs.lua")(L) end

-- The size of shock that this build really gives to this enemy, from the game's formula: PoB asks you to type it.
function L.shock()
  local env, o = build.calcsTab.mainEnv, E.raw()
  local d, db, lvl = build.data, env.enemyDB, env.enemyLevel
  local boss = env.configInput.enemyIsBoss ~= "None"
  local mult = 1
  if lvl >= 66 then mult = (boss and d.mapLevelBossLifeMult or d.mapLevelLifeMult)[lvl] * (boss and d.mapLevelBossAilmentMult[lvl] or 1) end
  local threshold = d.monsterAilmentThresholdTable[lvl] * (boss and 7.68 or 1) * mult * db:More(nil, "Life") * db:More(nil, "AilmentThreshold")
  local hit = o.LightningStoredCritAvg or o.LightningCritAverage or 0
  return math.min(math.floor(50 * (hit / threshold) ^ 0.4 * (o.ShockEffectMod or 1)), o.MaximumShock or 50)
end

-- A build from builds/source/, without its other versions, its links and its notes, and with its own list of ticks.
function L.source(def)
  E.load(aob .. "/builds/source/" .. def.load .. ".xml")
  local function one(list, active) return { list[active] } end
  local tree, items, skills = build.treeTab, build.itemsTab, build.skillsTab
  tree.specList = one(tree.specList, tree.activeSpec); tree:SetActiveSpec(1)
  for i = #items.itemSetOrderList, 1, -1 do local id = items.itemSetOrderList[i]; if id ~= items.activeItemSetId then table.remove(items.itemSetOrderList, i); items.itemSets[id] = nil end end
  for i = #skills.skillSetOrderList, 1, -1 do local id = skills.skillSetOrderList[i]; if id ~= skills.activeSkillSetId then table.remove(skills.skillSetOrderList, i); skills.skillSets[id] = nil end end
  local worn = {}
  for _, slot in pairs(items.slots) do if slot.selItemId and slot.selItemId ~= 0 then worn[slot.selItemId] = true end end
  for _, id in ipairs(sorted(items.items)) do if not worn[id] then items:DeleteItem(items.items[id]) end end
  for i = #skills.socketGroupList, 1, -1 do
    local g = skills.socketGroupList[i]
    if #g.gemList == 0 or not g.gemList[1].nameSpec or g.gemList[1].nameSpec == "" then table.remove(skills.socketGroupList, i); if build.mainSocketGroup > i then build.mainSocketGroup = build.mainSocketGroup - 1 end end
  end
  for k in pairs(build.importTab) do if type(k) == "string" and k:find("^last") then build.importTab[k] = nil end end
  build.importTab.importLink = nil
  L.config(def.config)
  if def.after then def.after() end
end

local fn
function L.newCalc() fn = build.calcsTab.calcs.getMiscCalculator(build) end
function L.calc(change) return fn(change, false) end

-- Gives each item the sockets that its gems need: the colours of the gems, and a link through each gem group.
function L.sockets()
  local bySlot = {}
  for _, g in ipairs(build.skillsTab.socketGroupList) do if g.slot then bySlot[g.slot] = bySlot[g.slot] or {}; table.insert(bySlot[g.slot], g) end end
  for slot, groups in pairs(bySlot) do
    local item = assert(build.itemsTab.items[build.itemsTab.slots[slot].selItemId], "no item in " .. slot)
    local sockets = {}
    for i, g in ipairs(groups) do
      for _, gem in ipairs(g.gemList) do sockets[#sockets + 1] = { color = ({ "R", "G", "B", "W" })[gem.gemData.grantedEffect.color], group = i - 1 } end
    end
    local limit = item.base.socketLimit or item.baseName == "Unset Ring" and 1 or 0
    assert(#sockets <= limit, slot .. " has " .. #sockets .. " gems, and room for " .. limit)
    item.sockets = sockets
    item:BuildAndParseRaw(); settle(item)
  end
end

function L.make(def, growing)
  if def.load then return L.source(def) end
  L.blank(def.level)
  local tree = def.tree and def.tree() or dofile(aob .. "/tools/builds/trees.lua")[def.treeOf or def.id]
  if growing and def.grow then tree = def.grow() end
  tree = tree or { nodes = {} }
  L.tree(def.class, tree.nodes, tree.masteries)
  if growing and def.prep then def.freeTree = def.prep() end
  if growing and def.ascendancy then L.take((table.unpack or unpack)(def.ascendancy)) end
  L.gems(def.gems); L.wear(def.wear()); L.sockets(); E.refresh()
  if def.jewels then L.jewels(def.jewels()) end
  L.config(def.config)
  if def.after then def.after() end
end

function L.line(name)
  local o = E.raw()
  local used, asc = build.spec:CountAllocNodes()
  local n = function(v) return v == math.huge and "inf" or string.format("%.0f", v or 0) end
  return string.format("%s: level %d, points %d+%d, hit %s, combined %s, dot %s, rate %.2f, crit %.1f x%.2f, life %s, es %s, mana %s, ehp %s\n   max phys %s fire %s cold %s lightning %s chaos %s, resist %s(+%s) %s(+%s) %s(+%s) %s, mana %.1f/%.1f a second, unreserved %s, str %s/%s dex %s/%s int %s/%s\n   net life regen %s, life left %s%%, golems %s, curses %s, power %s, block %s/%s, armour %s, shock %s of %s",
    name, build.characterLevel, used, asc, n(o.TotalDPS), n(o.CombinedDPS), n(o.TotalDotDPS), o.Speed or 0, o.CritChance or 0, o.CritMultiplier or 0, n(o.Life), n(o.EnergyShield), n(o.Mana), n(o.TotalEHP),
    n(o.PhysicalMaximumHitTaken), n(o.FireMaximumHitTaken), n(o.ColdMaximumHitTaken), n(o.LightningMaximumHitTaken), n(o.ChaosMaximumHitTaken),
    n(o.FireResist), n(o.FireResistOverCap), n(o.ColdResist), n(o.ColdResistOverCap), n(o.LightningResist), n(o.LightningResistOverCap), n(o.ChaosResist),
    o.ManaPerSecondCost or 0, o.ManaRegenRecovery or 0, n(o.ManaUnreserved), n(o.Str), n(o.ReqStr), n(o.Dex), n(o.ReqDex), n(o.Int), n(o.ReqInt),
    n(o.TotalNetRegen or o.NetLifeRegen or 0), n(o.LifeUnreservedPercent), n(o.ActiveGolemLimit), n(o.EnemyCurseLimit), n(o.PowerChargesMax), n(o.BlockChance), n(o.SpellBlockChance), n(o.Armour), n(o.CurrentShock), n(L.shock()))
end

return L
