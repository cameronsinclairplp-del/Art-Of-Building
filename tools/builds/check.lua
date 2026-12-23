-- Loads the 14 practice builds from their codes in a new engine, and proves that they are legal.
-- Start it with: bash tools/builds/check.sh      It must print BUILDS READY.
-- With WRITE=1 it writes the numbers list and the table in builds/README.md instead of comparing them.
local aob = os.getenv("AOB")
local L = dofile(aob .. "/tools/builds/lib.lua")
local E = L.E
local problems = 0
local function problem(id, text) problems = problems + 1; print("PROBLEM " .. id .. ": " .. text) end
local function read(path) local f = assert(io.open(path)); local t = f:read("*a"); f:close(); return t end
local list, numbersPath = {}, aob .. "/builds/practice/numbers.lua"
local write = os.getenv("WRITE") == "1"
local numbers = write and {} or dofile(numbersPath)
local only = os.getenv("BUILD")

-- The points that a character has: one for each level, 23 from quests, and 1 for killing all three bandits.
local quests = { { 67, 23 }, { 64, 20 }, { 60, 18 }, { 54, 15 }, { 50, 12 }, { 44, 9 }, { 40, 7 }, { 32, 6 }, { 22, 4 }, { 12, 2 }, { 1, 0 } }
local function pointsAt(level) for _, q in ipairs(quests) do if level >= q[1] then return level - 1 + q[2] + 1 end end end

for _, def in ipairs(L.defs()) do
  if not only or only == def.id then
    local xml = read((os.getenv("CODES") or aob .. "/builds/practice") .. "/" .. def.id .. ".xml")
    loadBuildFromXML(xml, "course"); E.refresh()
    local o = E.raw()
    local id = def.id

    -- The numbers
    local lowest = math.min(o.PhysicalMaximumHitTaken, o.FireMaximumHitTaken, o.ColdMaximumHitTaken, o.LightningMaximumHitTaken)
    local elemental = math.min(o.FireMaximumHitTaken, o.ColdMaximumHitTaken, o.LightningMaximumHitTaken)
    local now = { damage = o[def.stat], rate = o.Speed or 0, crit = o.CritChance or 0, life = o.Life, energyShield = o.EnergyShield, hitPool = o.TotalEHP, lowestHit = lowest, lowestElemental = elemental,
      fire = o.FireResist, cold = o.ColdResist, lightning = o.LightningResist, chaos = o.ChaosResist, manaCost = o.ManaPerSecondCost or 0, manaRegen = o.ManaRegenRecovery or 0, manaLeft = o.ManaUnreserved, fireHit = o.FireMaximumHitTaken }
    if write then numbers[id] = now
    elseif not numbers[id] then problem(id, "it is not in numbers.lua")
    else
      for name, value in pairs(numbers[id]) do
        if math.abs(now[name] - value) > math.max(math.abs(value) * 0.001, 0.01) then problem(id, string.format("%s is %.2f, the list says %.2f", name, now[name], value)) end
      end
    end

    -- Custom modifiers and IDs
    for _, set in pairs(build.configTab.configSets) do
      for _, block in ipairs(set.customModsList or {}) do if (block.text or ""):find("%S") then problem(id, "it has a custom modifier: " .. block.text) end end
    end
    if (build.configTab.input.customMods or ""):find("%S") then problem(id, "it has a custom modifier") end
    for _, word in ipairs({ "accountName", "lastAccountHash", "lastCharacterHash", "importLink", "Unique ID", "Source: http", "{custom}" }) do if xml:find(word, 1, true) then problem(id, "it holds " .. word) end end

    -- Every tick has a cause in the build
    local tab = build.configTab
    for k, v in pairs(tab.input) do
      if k ~= "enemyIsBoss" and k ~= "resistancePenalty" and k ~= "customMods" and v ~= tab:GetDefaultState(k, type(v)) then
        local why = def.why[k]
        if not why then problem(id, "no cause for the tick " .. k)
        elseif not L.causes(why[1]) then problem(id, "the cause of " .. k .. " is not in the build: " .. why[1]) end
      end
    end

    -- Points, attributes, golems, curses, reservation
    local used, asc = build.spec:CountAllocNodes()
    if used > pointsAt(def.level) then problem(id, used .. " points, but level " .. def.level .. " has " .. pointsAt(def.level)) end
    if asc > 8 then problem(id, asc .. " ascendancy points") end
    for _, a in ipairs({ "Str", "Dex", "Int" }) do if (o["Req" .. a] or 0) > o[a] then problem(id, a .. " is " .. o[a] .. ", the items and gems need " .. o["Req" .. a]) end end
    local golems, curses = 0, 0
    for _, g in ipairs(build.skillsTab.socketGroupList) do
      for _, gem in ipairs(g.gemList) do
        local data = gem.gemData
        if data and data.tags and data.tags.golem and gem.enabled then golems = golems + 1 end
        if data and data.grantedEffect.levels[gem.level] and (data.grantedEffect.levels[gem.level].levelRequirement or 0) > def.level then problem(id, gem.nameSpec .. " needs a higher level") end
      end
    end
    if golems > (o.ActiveGolemLimit or 0) then problem(id, golems .. " golems, the limit is " .. (o.ActiveGolemLimit or 0)) end
    if o.LifeUnreserved <= 0 and not (o.Life == 1) then problem(id, "all of the life is reserved") end
    if def.fault ~= "mana" and o.ManaUnreserved < (o.ManaCost or 0) then problem(id, string.format("unreserved mana is %.0f, the skill costs %.0f", o.ManaUnreserved, o.ManaCost or 0)) end
    if def.fault == "mana" and o.ManaUnreserved >= 0 then problem(id, "its fault is gone") end
    local inSlot = {}
    for _, g in ipairs(build.skillsTab.socketGroupList) do if g.slot and not g.source then for _, gem in ipairs(g.gemList) do if gem.gemData then inSlot[g.slot] = (inSlot[g.slot] or 0) + 1 end end end end
    for name, count in pairs(inSlot) do
      local item = build.itemsTab.items[build.itemsTab.slots[name].selItemId]
      if not item or count > #item.sockets then problem(id, name .. " has " .. count .. " gems and " .. (item and #item.sockets or 0) .. " sockets") end
    end
    for name, slot in pairs(build.itemsTab.slots) do
      local item = slot.selItemId and slot.selItemId ~= 0 and build.itemsTab.items[slot.selItemId]
      if item and item.requirements and (item.requirements.level or 0) > def.level then problem(id, item.name .. " needs level " .. item.requirements.level) end
    end
    if def.level >= 70 and def.fault ~= "defence" then for _, r in ipairs({ "Fire", "Cold", "Lightning" }) do if o[r .. "Resist"] < 75 then problem(id, r .. " resistance is " .. o[r .. "Resist"]) end end end
    if def.id == "righteous-fire" and (o.TotalNetRegen or 0) < 0 then problem(id, "he burns himself to death: " .. o.TotalNetRegen) end
    local ticks = {}
    for k in pairs(def.why) do ticks[k] = tab.input[k] end
    list[#list + 1] = { def = def, now = now, ticks = ticks }
    print(string.format("%-20s level %2d  %-13s %11.0f  hit pool %8.0f  lowest maximum hit %6.0f", id, build.characterLevel, def.stat, now.damage or 0, now.hitPool, lowest))
  end
end
if not only and #list ~= 14 then problem("all", #list .. " builds, not 14") end

if write then
  local names = { "damage", "rate", "crit", "life", "energyShield", "hitPool", "lowestHit", "lowestElemental", "fire", "cold", "lightning", "chaos", "manaCost", "manaRegen", "manaLeft", "fireHit" }
  local f = assert(io.open(numbersPath, "w"))
  f:write("-- What PoB v2.69.1 shows for each practice build. tools/builds/make.sh writes this file, and check.lua compares it.\nreturn {\n")
  for _, b in ipairs(list) do
    f:write('  ["' .. b.def.id .. '"] = { ')
    for i, n in ipairs(names) do f:write((i > 1 and ", " or "") .. n .. " = " .. string.format("%.2f", b.now[n] or 0)) end
    f:write(" },\n")
  end
  f:write("}\n"); f:close()
  dofile(aob .. "/tools/builds/table.lua")(list, L)
end
print(problems == 0 and "BUILDS READY" or problems .. " PROBLEMS")
