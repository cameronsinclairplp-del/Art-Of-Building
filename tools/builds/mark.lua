-- The marks of the two exams, read from a build in the engine. mark.sh uses it for the learner's build, and exam.lua for the reference build.
-- It returns one line for each mark, and the lists that the marker needs: ticks, items and gems.
local M = {}
M.marks = {
  { level = 92, stat = "TotalDPS", damage = 5000000, name = "Hit DPS", hit = 55000 },
  { level = 80, stat = "CombinedDPS", damage = 1300000, name = "Combined DPS", hit = 40000 },
}
-- The points that a character has: one for each level, 23 from quests, and 1 for killing all three bandits.
local quests = { { 67, 23 }, { 64, 20 }, { 60, 18 }, { 54, 15 }, { 50, 12 }, { 44, 9 }, { 40, 7 }, { 32, 6 }, { 22, 4 }, { 12, 2 }, { 1, 0 } }
function M.points(level) for _, q in ipairs(quests) do if level >= q[1] then return level - 1 + q[2] + 1 end end end

function M.read(L, exam)
  local E, want, lines, bad = L.E, assert(M.marks[exam], "exam 1 or 2"), {}, 0
  local o, tab = E.raw(), build.configTab
  local function line(ok, name, text) if not ok then bad = bad + 1 end lines[#lines + 1] = (ok and "PASS  " or "FAIL  ") .. name .. ": " .. text end
  local n = function(x) return formatNumSep(string.format("%.0f", x)) end
  local skill = build.calcsTab.mainEnv.player.mainSkill
  local effect = skill.activeEffect
  local parts = effect.grantedEffect.parts
  local part = parts and #parts > 1 and parts[effect.srcInstance and effect.srcInstance.skillPart or skill.skillPart or 1]
  line(build.characterLevel <= want.level, "level", build.characterLevel .. ", at most " .. want.level)
  if exam == 1 then
    line(effect.grantedEffect.name:find("^Lightning Tendrils") ~= nil, "skill", effect.grantedEffect.name)
    line(part and part.name == "Average DPS", "skill part", part and part.name or "none")
  else lines[#lines + 1] = "LOOK  skill: " .. effect.grantedEffect.name .. (part and ", skill part " .. part.name or "") end
  line(tab.input.enemyIsBoss == "Pinnacle" or tab.input.enemyIsBoss == "Uber", "enemy", tostring(tab.input.enemyIsBoss))
  line((o[want.stat] or 0) >= want.damage, want.name, n(o[want.stat] or 0) .. ", the mark is " .. n(want.damage))
  local hit = math.min(o.FireMaximumHitTaken, o.ColdMaximumHitTaken, o.LightningMaximumHitTaken)
  line(hit >= want.hit, "lowest elemental maximum hit", n(hit) .. ", the mark is " .. n(want.hit))
  for _, r in ipairs({ "Fire", "Cold", "Lightning" }) do line(o[r .. "Resist"] >= 75, r .. " resistance", o[r .. "Resist"] .. "%") end
  for _, a in ipairs({ "Str", "Dex", "Int" }) do line(o[a] >= (o["Req" .. a] or 0), a, o[a] .. ", and it needs " .. (o["Req" .. a] or 0)) end
  -- A build can also pay with leech, so a cost above the regeneration is for the marker to judge.
  local pays = (o.ManaPerSecondCost or 0) <= (o.ManaRegenRecovery or 0)
  line(o.ManaUnreserved >= (o.ManaCost or 0), "mana for one use", string.format("%.0f unreserved, the skill costs %.0f", o.ManaUnreserved, o.ManaCost or 0))
  lines[#lines + 1] = string.format("%s  mana each second: the skill costs %.1f, and %.1f comes back", pays and "PASS" or "LOOK", o.ManaPerSecondCost or 0, o.ManaRegenRecovery or 0)
  if (o.LifePerSecondCost or 0) > 0 then lines[#lines + 1] = string.format("LOOK  life each second: the skill costs %.1f, and %.1f comes back", o.LifePerSecondCost, o.LifeRegenRecovery or 0) end
  local used, asc = build.spec:CountAllocNodes()
  line(used <= M.points(build.characterLevel) and asc <= 8, "passive points", used .. " of " .. M.points(build.characterLevel) .. ", and " .. asc .. " ascendancy points")
  local custom = (tab.input.customMods or ""):find("%S")
  for _, set in pairs(tab.configSets) do for _, block in ipairs(set.customModsList or {}) do custom = custom or (block.text or ""):find("%S") end end
  for _, item in pairs(build.itemsTab.items) do for _, list in ipairs({ item.implicitModLines or {}, item.explicitModLines or {} }) do for _, l in ipairs(list) do custom = custom or l.custom end end end
  line(not custom, "custom modifiers", custom and "there is one" or "none")
  local ticks, items, gems = {}, {}, {}
  for _, k in ipairs(L.sorted(tab.input)) do
    local v = tab.input[k]
    if k ~= "customMods" and v ~= tab:GetDefaultState(k, type(v)) then
      ticks[#ticks + 1] = k .. " = " .. tostring(v)
    end
  end
  for _, name in ipairs(L.sorted(build.itemsTab.slots)) do
    local slot = build.itemsTab.slots[name]; local item = slot.selItemId and slot.selItemId ~= 0 and build.itemsTab.items[slot.selItemId]
    if item and (not slot.nodeId or build.spec.allocNodes[slot.nodeId]) then
      local t = {} for _, list in ipairs({ item.enchantModLines or {}, item.implicitModLines, item.explicitModLines }) do for _, l in ipairs(list) do if item:CheckModLineVariant(l) then t[#t + 1] = l.line end end end
      items[#items + 1] = name .. ": " .. item.name .. " (" .. item.rarity:lower() .. "): " .. table.concat(t, " / ")
      if item.requirements and (item.requirements.level or 0) > build.characterLevel then line(false, "level for " .. item.name, item.requirements.level) end
    end
  end
  for _, g in ipairs(build.skillsTab.socketGroupList) do if g.enabled then
    local t = {} for _, gem in ipairs(g.gemList) do if gem.enabled then t[#t + 1] = gem.nameSpec .. " " .. gem.level .. "/" .. gem.quality end end
    gems[#gems + 1] = (g.slot or "no slot") .. ": " .. table.concat(t, ", ")
  end end
  return { lines = lines, bad = bad, ticks = ticks, items = items, gems = gems, hit = hit, damage = o[want.stat], out = o }
end

if os.getenv("EXAM") and os.getenv("CODES") then
  local L = dofile(os.getenv("AOB") .. "/tools/builds/lib.lua")
  local f = assert(io.open(os.getenv("CODES"))); local xml = f:read("*a"); f:close()
  loadBuildFromXML(xml, "exam"); L.E.refresh()
  local r = M.read(L, tonumber(os.getenv("EXAM")))
  print("\nTHE MARKS\n" .. table.concat(r.lines, "\n"))
  print("\nTICKS: each one needs a cause\n" .. table.concat(r.ticks, "\n"))
  print("\nITEMS\n" .. table.concat(r.items, "\n"))
  print("\nGEMS\n" .. table.concat(r.gems, "\n"))
  print(r.bad == 0 and "\nMARKS REACHED. Now look at the causes, the items and the prices." or "\n" .. r.bad .. " MARKS NOT REACHED")
end
return M
