-- Loads the nine SSF stage builds from their codes in a new engine, and proves that each one is legal at its stage.
-- tools/builds/check.sh starts it. It must print STAGES READY.
-- WRITE=1 writes builds/ssf/numbers.lua and the SSF part of builds/README.md instead of comparing them. BUILD=ssf-36 checks one build.
local aob = os.getenv("AOB")
local L = dofile(aob .. "/tools/builds/lib.lua"); local E = L.E
dofile(aob .. "/tools/ssf/parts.lua")(L)
local defs, gemFrom, benchFrom = dofile(aob .. "/tools/ssf/defs.lua")(L)
local write, only = os.getenv("WRITE") == "1", os.getenv("BUILD")
local folder = os.getenv("CODES") or aob .. "/builds/ssf"
local numbersPath = aob .. "/builds/ssf/numbers.lua"
local numbers = write and {} or dofile(numbersPath)
local problems, list = 0, {}
local function problem(id, text) problems = problems + 1; print("PROBLEM " .. id .. ": " .. text) end
local function read(path) local f = assert(io.open(path)); local t = f:read("*a"); f:close(); return t end
local kinds = { drop = "Drop", vendor = "Vendor", recipe = "Vendor recipe", quest = "Quest", bench = "Crafting bench", craft = "Craft" }

-- The points of a character: the same list as tools/builds/check.lua.
local quests = { { 67, 23 }, { 64, 20 }, { 60, 18 }, { 54, 15 }, { 50, 12 }, { 44, 9 }, { 40, 7 }, { 32, 6 }, { 22, 4 }, { 12, 2 }, { 1, 0 } }
local function pointsAt(level) for _, q in ipairs(quests) do if level >= q[1] then return level - 1 + q[2] + 1 end end end
-- The sockets that an item can have, by its item level. Source: poedb, Item level.
local function socketsAt(itemLevel) return itemLevel >= 50 and 6 or itemLevel >= 35 and 5 or itemLevel >= 25 and 4 or itemLevel >= 2 and 3 or 2 end

local last
for _, def in ipairs(defs) do
  if not only or only == def.id then
    local id = def.id
    local worn = def.wear and def.wear() or {}
    for node, s in pairs(def.jewels and def.jewels() or {}) do worn[node] = s end
    for slot, s in pairs(def.real or {}) do worn[slot] = { name = s[1], kind = s[2], area = s[3], text = s[4] } end
    local xml = read(folder .. "/" .. id .. ".xml")
    loadBuildFromXML(xml, "course"); E.refresh()
    local o, m, tab = E.raw(), E.minion(), build.configTab
    local stageArea = def.mapLevel or data.worldAreas[def.area].level
    -- "map" is a map of this stage.
    local function areaOf(key) if key == "map" then return stageArea, "maps of level " .. stageArea end local a = assert(data.worldAreas[key], "no area: " .. key); return a.level, (a.name:gsub(" %(Map%)", " (map)")) end

    -- The numbers
    local blood = (o.LifePerSecondCost or 0) > 0 and (o.ManaPerSecondCost or 0) == 0
    local now = { one = m.combinedDps, hit = m.hitDps, poison = m.poisonDps, limit = m.limit, all = m.all, poisonChance = m.poisonChance, minionLife = m.life,
      minionResist = math.min(m.resist.fire, m.resist.cold, m.resist.lightning), gemLevel = m.gemLevel, life = o.Life, energyShield = o.EnergyShield, hitPool = o.TotalEHP,
      lowestHit = math.min(o.PhysicalMaximumHitTaken, o.FireMaximumHitTaken, o.ColdMaximumHitTaken, o.LightningMaximumHitTaken),
      fire = o.FireResist, cold = o.ColdResist, lightning = o.LightningResist, chaos = o.ChaosResist,
      cost = blood and o.LifePerSecondCost or o.ManaPerSecondCost or 0, pays = blood and o.LifeRegenRecovery or o.ManaRegenRecovery or 0, blood = blood and 1 or 0 }
    if write then numbers[id] = now
    elseif not numbers[id] then problem(id, "it is not in numbers.lua")
    else
      for name, value in pairs(numbers[id]) do
        if math.abs(now[name] - value) > math.max(math.abs(value) * 0.001, 0.01) then problem(id, string.format("%s is %.2f, the list says %.2f", name, now[name], value)) end
      end
    end

    -- Custom modifiers and IDs
    for _, set in pairs(tab.configSets) do for _, block in ipairs(set.customModsList or {}) do if (block.text or ""):find("%S") then problem(id, "it has a custom modifier: " .. block.text) end end end
    if (tab.input.customMods or ""):find("%S") then problem(id, "it has a custom modifier") end
    for _, word in ipairs({ "accountName", "lastAccountHash", "lastCharacterHash", "importLink", "Unique ID", "Source: http", "{custom}" }) do if xml:find(word, 1, true) then problem(id, "it holds " .. word) end end

    -- The ticks: the boss and the penalty of the stage, and nothing without a cause
    for k, v in pairs(def.config) do local is = tab.input[k]; if is == nil then is = tab:GetDefaultState(k, type(v)) end if (k == "enemyIsBoss" or k == "resistancePenalty") and is ~= v then problem(id, k .. " is " .. tostring(is) .. ", not " .. tostring(v)) end end
    local ticks = {}
    for k, v in pairs(tab.input) do
      if k ~= "enemyIsBoss" and k ~= "resistancePenalty" and k ~= "customMods" and v ~= tab:GetDefaultState(k, type(v)) then
        local why = (def.why or {})[k]; ticks[k] = v
        if not why then problem(id, "no cause for the tick " .. k) elseif not L.causes(why[1]) then problem(id, "the cause of " .. k .. " is not in the build: " .. why[1]) end
      end
    end

    -- The character: points, attributes, resistance, what pays for her skills
    if build.characterLevel ~= def.level then problem(id, "its level is " .. build.characterLevel) end
    local used, asc = build.spec:CountAllocNodes()
    if used > pointsAt(def.level) then problem(id, used .. " points, but level " .. def.level .. " has " .. pointsAt(def.level)) end
    if asc > (stageArea >= 75 and 8 or stageArea >= 68 and 6 or stageArea >= 55 and 4 or stageArea >= 33 and 2 or 0) then problem(id, asc .. " ascendancy points") end
    for _, a in ipairs({ "Str", "Dex", "Int" }) do if (o["Req" .. a] or 0) > o[a] then problem(id, a .. " is " .. o[a] .. ", the items and gems need " .. o["Req" .. a]) end end
    if def.level >= 36 then for _, r in ipairs({ "Fire", "Cold", "Lightning" }) do if o[r .. "Resist"] < 75 then problem(id, r .. " resistance is " .. o[r .. "Resist"]) end end end
    if o.LifeUnreserved <= 0 then problem(id, "all of the life is reserved") end
    if not blood and o.ManaUnreserved < (o.ManaCost or 0) then problem(id, string.format("unreserved mana is %.0f, the skill costs %.0f", o.ManaUnreserved, o.ManaCost or 0)) end

    -- The gems: the level, the source and the sockets
    local inSlot, golems = {}, 0
    for _, g in ipairs(build.skillsTab.socketGroupList) do
      if not g.source then
        for _, gem in ipairs(g.gemList) do
          local d = gem.gemData
          if not d then problem(id, "PoB does not know the gem " .. tostring(gem.nameSpec))
          else
            if g.slot then inSlot[g.slot] = (inSlot[g.slot] or 0) + 1 end
            if d.tags and d.tags.golem and gem.enabled then golems = golems + 1 end
            if (d.grantedEffect.levels[gem.level].levelRequirement or 0) > def.level then problem(id, gem.nameSpec .. " needs a higher level") end
            local from = gemFrom[gem.nameSpec]
            if not from then problem(id, "no source for the gem " .. gem.nameSpec)
            elseif areaOf(from[1]) > stageArea then problem(id, gem.nameSpec .. " comes after " .. from[2]) end
          end
        end
      end
    end
    if golems > (o.ActiveGolemLimit or 0) then problem(id, golems .. " golems, the limit is " .. (o.ActiveGolemLimit or 0)) end

    -- The items: the source, the item level, the bench and the sockets
    local items = {}
    for name, slot in pairs(build.itemsTab.slots) do
      local item = slot.selItemId and slot.selItemId ~= 0 and build.itemsTab.items[slot.selItemId]
      if item and (not slot.nodeId or build.spec.allocNodes[slot.nodeId]) then
        local what = name .. " (" .. item.name .. ")"
        local s = worn[slot.nodeId or name]
        if not s then problem(id, "no source for " .. what)
        else
          local level, place = areaOf(s.area)
          if not kinds[s.kind] or not (s.text or ""):find("%S") then problem(id, "the source of " .. what .. " is not complete") end
          if s.name and not item.name:find(s.name, 1, true) then problem(id, what .. " is not " .. s.name) end
          if level > stageArea then problem(id, what .. " comes from " .. place .. ", which is after this stage") end
          if (item.itemLevel or 0) > level + 2 then problem(id, what .. " has item level " .. item.itemLevel .. ", and " .. place .. " gives " .. (level + 2) .. " at most") end
          if item.base.req and (item.base.req.level or 0) > (item.itemLevel or 0) and not def.real then problem(id, what .. " has a base type above its item level") end
          local crafted
          for _, l in ipairs(item.explicitModLines) do if l.crafted then crafted = true end end
          if s.kind == "bench" and not crafted then problem(id, what .. " has no line from the bench") end
          if s.item and s.item.benchLine then
            local from = benchFrom[s.item.benchLine]
            if not from then problem(id, "no source for the bench line " .. s.item.benchLine) elseif areaOf(from[1]) > stageArea then problem(id, "the bench has this line later: " .. s.item.benchLine) end
          end
          local need = item.requirements and item.requirements.level or 0
          if need > def.level then problem(id, what .. " needs level " .. need) end
          -- The first level at which she can have it: she reaches an area at about its own level.
          items[#items + 1] = { slot = slot.nodeId and "Jewel socket " .. slot.nodeId or name, item = item, s = s, place = place, kind = kinds[s.kind], first = math.min(def.level, math.max(need, level)), bench = s.item and s.item.benchLine }
        end
        if inSlot[name] then
          if inSlot[name] > #item.sockets then problem(id, what .. " has " .. inSlot[name] .. " gems and " .. #item.sockets .. " sockets") end
          if #item.sockets > socketsAt(item.itemLevel or 0) then problem(id, what .. " has " .. #item.sockets .. " sockets at item level " .. item.itemLevel) end
        end
      end
    end
    table.sort(items, function(a, b) return a.slot < b.slot end)

    -- The damage of all minions rises from each stage to the next
    if last and now.all <= last then problem(id, string.format("the damage of all minions is %.0f, and the stage before has %.0f", now.all, last)) end
    last = now.all
    list[#list + 1] = { def = def, now = now, ticks = ticks, items = items, minion = m, area = stageArea }
    print(string.format("%-7s level %2d  %-30s lvl %2d  %9.1f x %2d = %8.0f  hit pool %7.0f  lowest maximum hit %6.0f  %d items", id, def.level, m.skill, m.gemLevel, m.combinedDps, m.limit, m.all, now.hitPool, now.lowestHit, #items))
  end
end
if not only and #list ~= 9 then problem("all", #list .. " builds, not 9") end

if write then
  local names = L.sorted(list[1].now)
  local f = assert(io.open(numbersPath, "w"))
  f:write("-- What PoB v2.69.1 shows for each SSF stage build. tools/ssf/make.sh writes this file, and check.lua compares it.\nreturn {\n")
  for _, b in ipairs(list) do
    f:write('  ["' .. b.def.id .. '"] = { ')
    for i, n in ipairs(names) do f:write((i > 1 and ", " or "") .. n .. " = " .. string.format("%.2f", b.now[n] or 0)) end
    f:write(" },\n")
  end
  f:write("}\n"); f:close()
  dofile(aob .. "/tools/ssf/table.lua")(list, L, benchFrom)
end
print(problems == 0 and "STAGES READY" or problems .. " PROBLEMS")
