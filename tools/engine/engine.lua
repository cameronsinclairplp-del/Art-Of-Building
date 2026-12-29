-- Runs Path of Building (PoB) without its window.
-- Start it with: bash tools/engine/run.sh your-script.lua
-- PoB uses many global names, so keep your own names local.
local M = {}
local root = os.getenv("POB_ROOT") or "/opt/aob"
package.cpath = root .. "/lib/?.so;" .. package.cpath
package.path = "../runtime/lua/?.lua;../runtime/lua/?/init.lua;" .. package.path
local say = print
print = function() end
dofile("HeadlessWrapper.lua")
print = say

local function refresh() build.buildFlag = true; runCallback("OnFrame") end
M.refresh = refresh

function M.load(path)
  local f = assert(io.open(path, "r"), "no file: " .. path)
  local xml = f:read("*a"); f:close()
  loadBuildFromXML(xml, "course"); refresh()
end

-- M.config{ enemyIsBoss = "Pinnacle", usePowerCharges = true }
function M.config(t)
  for k, v in pairs(t) do build.configTab.input[k] = v end
  build.configTab:BuildModList(); refresh()
end

local function each(fn)
  for i, group in ipairs(build.skillsTab.socketGroupList) do
    for _, gem in ipairs(group.gemList) do fn(gem, group, i) end
  end
end

-- Makes a gem the main skill. Part 1 of Lightning Tendrils is "Average DPS".
function M.main(name, part)
  local found
  each(function(gem, group, i) if gem.nameSpec == name then found = { gem, group, i } end end)
  assert(found, "no gem: " .. name)
  build.mainSocketGroup = found[3]; found[1].skillPart = part or 1
  build.skillsTab:ProcessSocketGroup(found[2]); refresh()
  -- A group can hold more than one skill. Choose this one in the second box of Main Skill.
  for i, skill in ipairs(found[2].displaySkillList or {}) do
    if skill.activeEffect.srcInstance == found[1] then found[2].mainActiveSkill = i; refresh(); break end
  end
end

local function data(name)
  for id, d in pairs(build.data.gems) do if d.name == name then return id, d end end
  error("PoB has no gem called " .. name)
end

-- Replaces a gem. Keeps its level and quality unless you give new ones.
function M.swapGem(old, new, level, quality)
  local id, d = data(new); local n = 0
  each(function(gem, group)
    if gem.nameSpec == old then
      gem.gemId, gem.nameSpec, gem.gemData, gem.skillId = id, new, d, d.grantedEffectId
      gem.level = math.min(level or gem.level, d.naturalMaxLevel or 20)
      gem.quality = quality or gem.quality; n = n + 1
      build.skillsTab:ProcessSocketGroup(group)
    end
  end)
  assert(n > 0, "no gem: " .. old); refresh()
end

-- Wears an item from its text, the same text that you copy in the game.
-- PoB raises a quality below 20 to 20 on an item that comes in, but not on an item that you change with "Edit...". edited says that it is a change.
function M.equip(slot, text, edited)
  local item = new("Item"):Item(text)
  assert(item.base, "PoB cannot read this item")
  if not edited then item:NormaliseQuality() end
  item:BuildModList()
  build.itemsTab:AddItem(item, true)
  build.itemsTab.slots[slot]:SetSelItemId(item.id)
  build.itemsTab:PopulateSlots(); refresh()
end

-- Changes a gem: M.gem("Frostblink", { level = 9 }), M.gem("Arcane Surge", { enabled = false }).
function M.gem(name, set)
  local n = 0
  each(function(gem, group)
    if gem.nameSpec == name then
      for k, v in pairs(set) do gem[k] = v end
      n = n + 1; build.skillsTab:ProcessSocketGroup(group)
    end
  end)
  assert(n > 0, "no gem: " .. name); refresh()
end

-- Changes the Skill Part of the skill that is the main skill now, whatever its name is: M.part(3).
function M.part(n)
  local group = build.skillsTab.socketGroupList[build.mainSocketGroup]
  group.displaySkillList[group.mainActiveSkill or 1].activeEffect.srcInstance.skillPart = n
  build.skillsTab:ProcessSocketGroup(group); refresh()
end

-- Removes the tick of a flask: M.flaskOff("Flask 1"). The flask stays in its slot.
function M.flaskOff(slot)
  local s = assert(build.itemsTab.slots[slot], "no slot: " .. slot); assert(s.selItemId and s.selItemId > 0, "no flask in " .. slot)
  s.active = false; build.itemsTab.activeItemSet[slot].active = false
  build.itemsTab:AddUndoState(); refresh()
end
-- Ticks the box of a flask, so that PoB counts it as in use: M.flaskOn("Flask 3"). The flasks of the SSF stage builds start without the tick.
function M.flaskOn(slot)
  local s = assert(build.itemsTab.slots[slot], "no slot: " .. slot); assert(s.selItemId and s.selItemId > 0, "no flask in " .. slot)
  s.active = true; build.itemsTab.activeItemSet[slot].active = true
  build.itemsTab:AddUndoState(); refresh()
end

-- The character level, the box at the top of PoB.
function M.level(n) build.characterLevel = n; build.configTab:BuildModList(); refresh() end

-- Wears a unique item from the list of PoB, by its name and base: M.unique("Ring 1", "Berek's Grip, Two-Stone Ring").
-- Each modifier takes the middle of its range, and the item takes its current form.
function M.unique(slot, name)
  local src = assert(main.uniqueDB.list[name], "PoB has no unique item called " .. tostring(name))
  M.equip(slot, src.raw)
end

-- Gives the Animate Guardian its own item set: M.guardian("Leer Cast, Festival Mask", "Dying Breath, Iron Staff"). M.guardian() gives it an empty set.
-- In PoB: Items, "Manage..." makes an item set, and the gem Animate Guardian has a box for its item set, under the gem list.
-- Each name is a unique item from the list of PoB, in its current form. Before this, the guardian of a stage build wears her own items.
function M.guardian(...)
  local tab = build.itemsTab
  local set = tab:NewItemSet(nil, "Guardian")
  tab.itemSets[set.id] = set
  for _, name in ipairs({ ... }) do
    local src = assert(main.uniqueDB.list[name], "PoB has no unique item called " .. tostring(name))
    local item = new("Item"):Item(src.raw); item:NormaliseQuality(); item:BuildModList(); tab:AddItem(item, true)
    set[item:GetPrimarySlot()] = { selItemId = item.id }
  end
  local n = 0
  each(function(gem) if gem.nameSpec == "Animate Guardian" then gem.skillMinionItemSet = set.id; gem.skillMinionItemSetCalcs = set.id; n = n + 1 end end)
  assert(n > 0, "no gem: Animate Guardian"); refresh()
end

-- Chooses the item set whose weapon the Animated Weapons use: M.minionItems("Animate Weapon of Ranged Arms", "Default").
-- In PoB: the list below the main skill, on the left side. It shows "Item Set: ..." for a minion that wears items.
function M.minionItems(gemName, title)
  local id
  for _, n in ipairs(build.itemsTab.itemSetOrderList) do if (build.itemsTab.itemSets[n].title or "Default") == title then id = n end end
  assert(id, "no item set called " .. tostring(title))
  local n = 0
  each(function(gem) if gem.nameSpec == gemName then gem.skillMinionItemSet = id; gem.skillMinionItemSetCalcs = id; n = n + 1 end end)
  assert(n > 0, "no gem: " .. tostring(gemName)); refresh()
end

-- Switches off every block of the Custom Modifiers box.
function M.customOff()
  for _, set in pairs(build.configTab.configSets) do
    for _, block in ipairs(set.customModsList or {}) do block.enabled = false end
  end
  build.configTab:BuildModList(); refresh()
end

-- A cluster jewel has no list of modifiers without its enchantment. Then influence is the type of its small passive skills, as PoB names it: "affliction_armour" is "15% increased Armour".
-- Data/ClusterJewels.lua of PoB has the names. The count of passive skills is the smallest of the base, and it does not change a weight.
local CLUSTER_COUNT = { ["Small Cluster Jewel"] = 2, ["Medium Cluster Jewel"] = 4, ["Large Cluster Jewel"] = 8 }
local function plain(base, itemLevel, influence)
  local extra = ""
  if influence and influence:find("^affliction_") then
    extra = "Cluster Jewel Skill: " .. influence .. "\nCluster Jewel Node Count: " .. assert(CLUSTER_COUNT[base], base .. " is no cluster jewel") .. "\n"
  elseif influence and influence ~= "" then extra = influence .. " Item\n" end
  local item = new("Item"):Item("Rarity: MAGIC\nUntitled\n" .. base .. "\nItem Level: " .. itemLevel .. "\n" .. extra)
  assert(item.base, "PoB has no item base called " .. tostring(base))
  return item
end
-- All lines of a modifier. Some modifiers have two.
local function whole(mod) return table.concat(mod, " / ") end
-- The modifiers that can roll on an item, in a fixed order: { id, w, text, whole, group, kind }. w is the weight. The Fossil modifiers are left out.
local function rolls(item, itemLevel)
  local list = {}
  -- The type of a cluster jewel is a tag of its own. PoB's craft window gives it to the weight function in the same way.
  local skill = item.clusterJewel and item.clusterJewelSkill and item.clusterJewel.skills[item.clusterJewelSkill]
  local include = skill and { [skill.tag] = true }
  for id, mod in pairs(item.affixes) do
    if (mod.type == "Prefix" or mod.type == "Suffix") and (mod.level or 1) <= itemLevel and not id:find("^Delve") then
      local w = item:GetModSpawnWeight(mod, include)
      if w > 0 then list[#list + 1] = { id = id, w = w, text = mod[1], whole = whole(mod), group = mod.group, kind = mod.type, tags = mod.modTags or {} } end
    end
  end
  table.sort(list, function(a, b) if a.w ~= b.w then return a.w > b.w end return a.id < b.id end)
  return list
end
-- The modifiers that basic currency can give to an item base at one item level. kind is "Prefix" or "Suffix".
-- PoB also lists the modifiers that only a fossil gives. Their names start with "Delve", and this leaves them out.
-- want is the text of one modifier, or "" for the whole list alone. The answer holds its weight and its share of the total, in per cent.
-- influence is one of "Shaper", "Elder", "Crusader", "Redeemer", "Hunter", "Warlord". tag counts only the modifiers with that tag.
function M.pool(base, itemLevel, kind, want, influence, tag)
  local list, total, mine, groups, seen, at = {}, 0, nil, 0, {}, 0
  for _, mod in ipairs(rolls(plain(base, itemLevel, influence), itemLevel)) do
    local tagged = not tag
    for _, t in ipairs(tag and mod.tags or {}) do if t == tag then tagged = true end end
    if mod.kind == kind and tagged then
      total = total + mod.w; list[#list + 1] = mod.w
      if not seen[mod.group] then seen[mod.group] = true; groups = groups + 1 end
      if mod.text == want then mine = mod.w; at = #list end
    end
  end
  assert(mine or want == "", "no modifier with the text: " .. tostring(want))
  return { count = #list, groups = groups, total = total, weight = mine, share = mine and mine / total * 100, weights = list, at = at }
end

-- The odds of one modifier from one try of a craft: M.odds("Orb of Alteration", "Iron Hat", 14, "Prefix", "+1 to Level of all Minion Skill Gems").
-- want is the text of a modifier, or a list of texts. Any modifier of the list is a hit, so a list of tiers gives "this tier or better".
-- A modifier with two lines needs both of them, with " / " between them.
-- on is a list of the modifiers that the magic item already has. Only the Regal Orb needs it. extra is an influence, as in M.pool.
-- It gives chance (in percent), tries (the average count of the currency), weight and share (the weight as a percent of its kind).
-- A magic item: half of the results hold one modifier, drawn from all prefixes and suffixes together. The other half hold one of each.
-- A rare item: a simulation with a fixed seed, so two computers give the same number. It draws the count of modifiers, then each modifier by weight.
-- The counts are the ones of the Craft of Exile calculator: 4, 5 or 6 modifiers in the ratio 8 to 3 to 1. A jewel has 3 or 4, and two of each kind at most.
local COUNTS = { [6] = { { 4, 8 / 12 }, { 5, 3 / 12 }, { 6, 1 / 12 } }, [4] = { { 3, 0.65 }, { 4, 0.35 } } }
-- A low essence also limits the other modifiers of the result to a level. Source: poedb, Essence.
local ESSENCE_LEVEL = { Whispering = 35, Muttering = 45, Weeping = 60, Wailing = 75 }
local TRIES = 20000
local function essence(name, item)
  for _, e in pairs(build.data.essences) do
    if e.name == name then
      local id = assert(e.mods[item.base.type], name .. " gives no modifier on " .. tostring(item.base.type))
      local mod = build.data.itemMods.Item[id]
      return { whole = whole(mod), group = mod.group, kind = mod.type }
    end
  end
end
-- given is the modifier that an essence always gives.
local function rare(list, hit, limit, given)
  local seed = 20261226
  local function random() seed = seed * 16807 % 2147483647; return seed / 2147483647 end
  local all, inGroup = { Prefix = 0, Suffix = 0 }, { Prefix = {}, Suffix = {} }
  for _, m in ipairs(list) do all[m.kind] = all[m.kind] + m.w; inGroup[m.kind][m.group] = (inGroup[m.kind][m.group] or 0) + m.w end
  local sum = 0
  for _ = 1, TRIES do
    local r, count = random(), nil
    for _, c in ipairs(COUNTS[limit]) do count = c[1]; r = r - c[2]; if r <= 0 then break end end
    local left, used, taken, miss = { Prefix = all.Prefix, Suffix = all.Suffix }, { Prefix = 0, Suffix = 0 }, {}, 1
    local function take(m)
      used[m.kind] = used[m.kind] + 1; taken[m.group] = true
      for kind, w in pairs(left) do left[kind] = used[kind] >= limit / 2 and 0 or w - (inGroup[kind][m.group] or 0) end
    end
    if given then take(given) end
    for _ = given and 2 or 1, count do
      -- The hits do not need luck: each draw adds its own chance of a hit, and the simulation goes on with a modifier that is no hit.
      local total, mine = left.Prefix + left.Suffix, 0
      for _, m in ipairs(hit) do if not taken[m.group] and left[m.kind] > 0 then mine = mine + m.w end end
      if total <= 0 or mine >= total then miss = total > 0 and 0 or miss; break end
      miss = miss * (1 - mine / total)
      local at, pick = random() * (total - mine), nil
      for _, m in ipairs(list) do
        if not m.hit and not taken[m.group] and left[m.kind] > 0 then pick = m; at = at - m.w; if at <= 0 then break end end
      end
      take(pick)
    end
    sum = sum + 1 - miss
  end
  return sum / TRIES
end
function M.odds(method, base, itemLevel, kind, want, on, extra)
  local item = plain(base, itemLevel, extra)
  local limit = item.base.type == "Jewel" and 4 or 6
  local given = method:find("Essence of ") and assert(essence(method, item), "PoB has no essence called " .. method)
  local list = rolls(item, math.min(itemLevel, given and ESSENCE_LEVEL[method:match("^%S+")] or itemLevel))
  local wanted, hit, weight, total = {}, {}, 0, { Prefix = 0, Suffix = 0 }
  for _, text in ipairs(type(want) == "table" and want or { want }) do wanted[text] = "open" end
  for _, m in ipairs(list) do
    total[m.kind] = total[m.kind] + m.w
    if m.kind == kind and wanted[m.whole] then m.hit = true; hit[#hit + 1] = m; weight = weight + m.w; wanted[m.whole] = "found" end
  end
  local sure = given and given.kind == kind and wanted[given.whole]
  for text, state in pairs(wanted) do assert(state == "found" or sure and text == given.whole, "no " .. kind .. " with the text: " .. text) end
  local chance
  if sure then chance = 1
  elseif method == "Orb of Alteration" or method == "Orb of Transmutation" then chance = 0.5 * weight / (total.Prefix + total.Suffix) + 0.5 * weight / total[kind]
  elseif method == "Orb of Augmentation" then chance = weight / total[kind]
  elseif method == "Regal Orb" then
    local taken, open, mine = {}, 0, 0
    for _, text in ipairs(on or {}) do
      local found
      for _, m in ipairs(list) do if m.whole == text then found = true; taken[m.group] = true end end
      assert(found, "no modifier with the text: " .. text)
    end
    for _, m in ipairs(list) do if not taken[m.group] then open = open + m.w; if m.hit then mine = mine + m.w end end end
    chance = mine / open
  elseif method == "Chaos Orb" or method == "Orb of Alchemy" or given then
    assert(not item.base.flask, "a flask cannot be rare")
    chance = rare(list, hit, limit, given)
  else error("no odds for: " .. method) end
  assert(chance > 0, "this craft cannot give the modifier")
  return { chance = chance * 100, tries = 1 / chance, weight = weight, share = weight / total[kind] * 100 }
end

-- The numbers of one minion of the main skill, and limit: how many she can have at one time. It gives nil when the main skill is no minion skill.
-- all is the Combined DPS of one minion times limit, for a sum or a bar. A text must say both numbers. See docs/SSF.md.
function M.minion()
  local o = build.calcsTab.mainOutput
  local skill, m = build.calcsTab.mainEnv.player.mainSkill, o.Minion
  if not m then return nil end
  local limit = o.ActiveMinionLimit or 0
  return {
    name = skill.minion and skill.minion.minionData and skill.minion.minionData.name, skill = skill.activeEffect.grantedEffect.name, gemLevel = skill.activeEffect.level,
    limit = limit, hitDps = m.TotalDPS, poisonDps = m.TotalPoisonDPS or 0, combinedDps = m.CombinedDPS, all = (m.CombinedDPS or 0) * limit, hitsPerSecond = m.Speed,
    poisonChance = m.PoisonChance or 0, poisonStacks = m.PoisonStacks or 0, poisonDuration = m.PoisonDuration or 0, life = m.Life, energyShield = m.EnergyShield or 0,
    resist = { fire = m.FireResist, cold = m.ColdResist, lightning = m.LightningResist, chaos = m.ChaosResist },
    -- With Blood Magic her life pays for the skill. M.stats has the same two numbers for mana.
    lifeCostPerSecond = o.LifePerSecondCost or 0, lifeRegenPerSecond = o.LifeRegenRecovery or 0,
  }
end

-- Chooses the skill that the minions of the main skill use: M.minionSkill("Absolution"). It is the second list under Main Skill, on the left side of PoB.
-- PoB starts on the first skill of a minion. For a Sentinel of Absolution that is its weapon attack, Default Attack.
function M.minionSkill(name)
  local minion = assert(build.calcsTab.mainEnv.minion, "the main skill has no minion")
  for i, s in ipairs(minion.activeSkillList) do
    if s.activeEffect.grantedEffect.name == name then
      local gem = build.calcsTab.mainEnv.player.mainSkill.activeEffect.srcInstance
      gem.skillMinionSkill = i; gem.skillMinionSkillCalcs = i; return refresh()
    end
  end
  error("the minion has no skill called " .. name)
end

function M.takeOff(slot) assert(build.itemsTab.slots[slot], "no slot: " .. slot):SetSelItemId(0); refresh() end
-- Takes a jewel out of its socket on the tree, by a part of its name.
function M.takeOffJewel(name)
  for slot, s in pairs(build.itemsTab.slots) do
    local item = s.selItemId and s.selItemId ~= 0 and build.itemsTab.items[s.selItemId]
    if item and (item.title or item.name):find(name, 1, true) then return M.takeOff(slot) end
  end
  error("no jewel: " .. name)
end

-- Reads the first number of one modifier on the item in a slot. text is a part of its line.
function M.line(slot, text)
  local item = assert(build.itemsTab.items[build.itemsTab.slots[slot].selItemId], "no item in " .. slot)
  for _, list in ipairs({ item.enchantModLines, item.implicitModLines, item.explicitModLines }) do
    for _, l in ipairs(list or {}) do if l.line:find(text, 1, true) then return assert(tonumber(l.line:match("%d+%.?%d*")), "no number in " .. l.line) end end
  end
  error("no modifier on " .. slot .. " with: " .. text)
end

-- Sets the colours and links of the sockets of an item: M.sockets("Body Armour", "B-R-B-B-B W"). A space cuts the link. W is a white socket.
function M.sockets(slot, text)
  local item = assert(build.itemsTab.items[build.itemsTab.slots[slot].selItemId], "no item in " .. slot)
  local list, group = {}, 0
  for colour, sep in text:gmatch("(%a)([- ]?)") do list[#list + 1] = { color = colour, group = group }; if sep ~= "-" then group = group + 1 end end
  assert(#list > 0, "no sockets: " .. text); item.sockets = list; item:BuildAndParseRaw(); refresh()
end
-- The sockets of an item, as text: "B-R-B-B-B-B".
function M.socketText(slot)
  local item, t = assert(build.itemsTab.items[build.itemsTab.slots[slot].selItemId], "no item in " .. slot), ""
  for i, s in ipairs(item.sockets) do t = t .. s.color .. (item.sockets[i + 1] and (item.sockets[i + 1].group == s.group and "-" or " ") or "") end
  return t
end

-- Every line that PoB shows when the pointer is over a gem: its tags, cost, times, requirements and texts.
function M.gemText(name)
  local found
  each(function(gem) if gem.nameSpec == name then found = found or gem end end)
  assert(found, "no gem: " .. name)
  local tip = new("Tooltip"):Tooltip(); LoadModule("Classes/GemTooltip").AddGemTooltip(tip, build, found)
  local out = {}
  for _, l in ipairs(tip.lines) do if l.text then for part in StripEscapes(l.text):gmatch("[^\n]+") do out[#out + 1] = part end end end
  return out
end

-- Reads one number of a line on a gem: M.gemLine("Added Lightning Damage", "Lightning Damage", 2) reads its second number.
function M.gemLine(name, text, n)
  for _, l in ipairs(M.gemText(name)) do
    if l:find(text, 1, true) then
      local at = 0
      for x in l:gmatch("%d+%.?%d*") do at = at + 1; if at == (n or 1) then return tonumber(x) end end
    end
  end
  error("no number " .. (n or 1) .. " on " .. name .. " with: " .. text)
end

-- Gives the gems in a slot one more support gem at level 1, the box "Imbued Support" in the Skills tab: M.imbued("Body Armour", "Concentrated Effect").
function M.imbued(slot, name)
  local tab = build.skillsTab
  local gem = assert(tab:FindImbuedSupport(name), "no support gem: " .. name)
  for _, group in ipairs(tab.socketGroupList) do if group.slot == slot then group.imbuedSupport = gem.name end end
  tab.imbuedSupportBySlot[slot] = gem.grantedEffect; refresh()
end

-- Clicks one point on the tree, by its name or its number. PoB also takes the path to it, or drops what is behind it.
function M.click(which)
  local found
  for id, node in pairs(build.spec.nodes) do
    if id == which or node.dn == which then
      assert(not found, "more than one point is called " .. tostring(which) .. ", so use its number"); found = node
    end
  end
  assert(found, "no point: " .. tostring(which))
  if found.alloc then build.spec:DeallocNode(found)
  else assert(found.path, "no path to " .. tostring(which)); build.spec:AllocNode(found) end
  refresh()
end

-- The highest character level that a worn item asks for. PoB counts an item that she cannot wear yet.
function M.itemLevelNeeded()
  local most = 0
  for name, slot in pairs(build.itemsTab.slots) do
    local item = not name:find("Swap") and slot.selItemId and build.itemsTab.items[slot.selItemId]
    if item and not slot.inactive then most = math.max(most, item.requirements and item.requirements.level or 0) end
  end
  return most
end

-- The eight numbers that matter, plus a few that checks need.
function M.stats()
  local o = build.calcsTab.mainOutput
  return {
    hitDps = o.TotalDPS, combinedDps = o.CombinedDPS, hitsPerSecond = o.Speed,
    critChance = o.CritChance, critMultiplier = o.CritMultiplier,
    life = o.Life, energyShield = o.EnergyShield, effectiveHitPool = o.TotalEHP,
    maxHit = { physical = o.PhysicalMaximumHitTaken, fire = o.FireMaximumHitTaken, cold = o.ColdMaximumHitTaken,
      lightning = o.LightningMaximumHitTaken, chaos = o.ChaosMaximumHitTaken },
    resist = { fire = o.FireResist, cold = o.ColdResist, lightning = o.LightningResist, chaos = o.ChaosResist },
    manaCostPerSecond = o.ManaPerSecondCost, manaRegenPerSecond = o.ManaRegenRecovery,
    attributes = { str = { o.Str, o.ReqStr }, dex = { o.Dex, o.ReqDex }, int = { o.Int, o.ReqInt } },
    customModifiers = build.configTab.modList and #(build.configTab.input.customMods or "") or 0,
    lowestMaxHit = math.min(o.PhysicalMaximumHitTaken, o.FireMaximumHitTaken, o.ColdMaximumHitTaken, o.LightningMaximumHitTaken),
    lowestElementalMaxHit = math.min(o.FireMaximumHitTaken, o.ColdMaximumHitTaken, o.LightningMaximumHitTaken),
    -- PoB keeps no maximum in its output. A resistance plus what it still misses is that maximum.
    resistCap = { fire = o.FireResist + (o.MissingFireResist or 0), cold = o.ColdResist + (o.MissingColdResist or 0),
      lightning = o.LightningResist + (o.MissingLightningResist or 0), chaos = o.ChaosResist + (o.MissingChaosResist or 0) },
    str = o.Str, strNeeded = o.ReqStr, dex = o.Dex, dexNeeded = o.ReqDex, int = o.Int, intNeeded = o.ReqInt,
    manaUnreserved = o.ManaUnreserved, lifeUnreserved = o.LifeUnreserved, increased = M.increased(),
    level = build.characterLevel, itemLevelNeeded = M.itemLevelNeeded(),
  }
end

-- The sum of "increased" damage that reaches each damage type of the main skill. Calcs shows it as "Total Increased".
function M.increased()
  local skill = build.calcsTab.mainEnv and build.calcsTab.mainEnv.player.mainSkill
  local out, own = {}, {}
  if not (skill and skill.skillModList) then return out end
  for name, mods in pairs({ physical = { "PhysicalDamage" }, lightning = { "LightningDamage", "ElementalDamage" }, cold = { "ColdDamage", "ElementalDamage" },
    fire = { "FireDamage", "ElementalDamage" }, chaos = { "ChaosDamage" } }) do
    out[name] = skill.skillModList:Sum("INC", skill.skillCfg, "Damage", unpack(mods))
    -- The Calcs tab shows the sum in two parts: "All Types" and the column of the damage type.
    own[name] = skill.skillModList:Sum("INC", skill.skillCfg, unpack(mods))
  end
  out.all = skill.skillModList:Sum("INC", skill.skillCfg, "Damage"); out.own = own
  return out
end

-- The sum of "increased" damage of one minion of the main skill, for every damage type: the row "Total Increased" of Calcs, with "Show Minion Stats".
function M.minionIncreased()
  local skill = assert(build.calcsTab.mainEnv.minion, "the main skill has no minion").mainSkill
  return skill.skillModList:Sum("INC", skill.skillCfg, "Damage")
end

-- The passive points that she used, without the ascendancy points. PoB shows this number above the tree.
function M.points() return (build.spec:CountAllocNodes()) end

-- Compares the tree with the tree of another build file: M.treeDiff("builds/ssf/ssf-70.xml").
-- new is the count of passive points that only this build has, and gone is the count that only the other build has. A respec needs one refund point for each point in gone.
-- newAscendancy and goneAscendancy count the ascendancy points in the same way. newNotables and goneNotables are the notables and keystones of both kinds, in the order of their names.
function M.treeDiff(file)
  local f = assert(io.open(os.getenv("AOB") .. "/" .. file, "r"), "no file: " .. file); local xml = f:read("*a"); f:close()
  local active = xml:match('<Tree[^>]-activeSpec="(%d+)"') or "1"
  local n, list = 0
  for nodes in xml:gmatch('<Spec [^>]-nodes="([^"]*)"') do n = n + 1; if tostring(n) == active or not list then list = nodes end end
  local other = {}
  for id in assert(list, "no tree in " .. file):gmatch("%d+") do other[tonumber(id)] = true end
  local function counts(node) return node.type ~= "ClassStart" and node.type ~= "AscendClassStart" end
  local out = { new = 0, gone = 0, same = 0, newAscendancy = 0, goneAscendancy = 0, newNotables = {}, goneNotables = {} }
  local function add(node, kind)
    local key = node and node.ascendancyName and kind .. "Ascendancy" or kind
    out[key] = out[key] + 1
    if node and (node.type == "Notable" or node.type == "Keystone") then table.insert(out[kind .. "Notables"], node.dn) end
  end
  for id, node in pairs(build.spec.allocNodes) do
    if counts(node) then if other[id] then out.same = out.same + 1 else add(node, "new") end end
  end
  for id in pairs(other) do
    local node = build.spec.nodes[id]
    if not build.spec.allocNodes[id] and (not node or counts(node)) then add(node, "gone") end
  end
  table.sort(out.newNotables); table.sort(out.goneNotables)
  return out
end

-- What the main skill gem says, and the average damage that goes into one hit, before "increased" and "more".
-- "own" comes from the gem. "added" comes from items and other gems, after the damage effectiveness.
function M.gemHit()
  local skill = build.calcsTab.mainEnv and build.calcsTab.mainEnv.player.mainSkill
  if not (skill and skill.activeEffect and skill.skillModList) then return nil end
  local o, at, source = build.calcsTab.mainOutput, skill.activeEffect.grantedEffectLevel or {}, skill.skillData
  local effect = at.damageEffectiveness or source.damageEffectiveness or 1
  local own, all = 0, 0
  for _, t in ipairs({ "Physical", "Lightning", "Cold", "Fire", "Chaos" }) do
    own = own + ((source[t .. "Min"] or 0) + (source[t .. "BonusMin"] or 0) + (source[t .. "Max"] or 0) + (source[t .. "BonusMax"] or 0)) / 2 * (at.baseMultiplier or source.baseMultiplier or 1)
    all = all + ((o[t .. "MinBase"] or 0) + (o[t .. "MaxBase"] or 0)) / 2
  end
  local gem = skill.activeEffect.srcInstance
  return { level = skill.activeEffect.level, set = gem and gem.level, effectiveness = effect * 100, castTime = skill.activeEffect.grantedEffect.castTime, own = own, added = all - own }
end

-- The links of one hit of the main skill, for one damage type, the way the Calcs tab shows them. one-hit.lua explains each link.
-- "resist" is the enemy resistance after curses and exposure, and "left" is what is left after penetration.
-- "arrives" is what comes through the resistance from 100 damage. "taken" is the multiplier from shock and other effects on the enemy.
-- "moreAll" and "moreOwn" are the two cells of the row "Total More". The Calcs tab must stand on the main socket group for this.
function M.chain(kind)
  kind = kind or "Lightning"
  build.calcsTab.input.skill_number = build.mainSocketGroup; refresh()
  local player = build.calcsTab.calcsEnv.player
  local skill, o = player.mainSkill, build.calcsTab.calcsOutput
  local mods, cfg = skill.skillModList, skill.skillCfg
  local own = { kind .. "Damage", kind ~= "Physical" and kind ~= "Chaos" and "ElementalDamage" or nil }
  local moreAll, moreOwn = mods:More(cfg, "Damage"), mods:More(cfg, unpack(own))
  local t = { base = ((o[kind .. "MinBase"] or 0) + (o[kind .. "MaxBase"] or 0)) / 2, increased = 1 + mods:Sum("INC", cfg, "Damage", unpack(own)) / 100,
    moreAll = (moreAll - 1) * 100, moreOwn = (moreOwn - 1) * 100, more = moreAll * moreOwn,
    enemy = o[kind .. "EffMult"] or 1, resist = 0, pen = 0, taken = 1, critMultiplier = o.CritMultiplier, critChance = o.CritChance, speed = o.Speed }
  -- PoB prints these in the breakdown of the row "Effective DPS Mod". It leaves a line out when it changes nothing.
  for _, l in ipairs(player.breakdown[kind .. "EffMult"] or {}) do
    if type(l) == "string" then
      t.resist = tonumber(l:match("^Enemy resistance: (-?%d+)%%")) or t.resist
      t.pen = tonumber(l:match("^%- (%d+)%% .*%(penetration%)")) or t.pen
      t.taken = tonumber(l:match("(%d+%.%d+) .*%(increased/reduced damage taken%)")) or t.taken
    end
  end
  t.left = t.resist - t.pen; t.arrives = 100 - t.left
  -- Roiling Tempest and lines like it change only the smallest or the largest damage. The row "Total More" leaves them out.
  -- "range" is what they do to the middle, and "moreWhole" is the whole link "more". With it, the links make the average hit.
  local low, high = o[kind .. "MinBase"] or 0, o[kind .. "MaxBase"] or 0
  t.range = low + high > 0 and (low * mods:More(cfg, "Min" .. kind .. "Damage") + high * mods:More(cfg, "Max" .. kind .. "Damage")) / (low + high) or 1
  t.moreWhole = t.more * t.range
  return t
end

function M.raw() return build.calcsTab.mainOutput end
function M.xml() return build:SaveDB("code") end
-- Changes for topics 6 to 14.

-- The item in a slot. A jewel socket has the name "Jewel 61419", with the number of its place on the tree.
local function worn(slot)
  local s = assert(build.itemsTab.slots[slot], "no slot: " .. tostring(slot))
  return assert(s.selItemId and s.selItemId ~= 0 and build.itemsTab.items[s.selItemId], "no item in " .. slot)
end

-- Changes one line of an item. part is a part of the old line, and new is the whole new line.
-- An empty part adds a line. An empty new line takes the line away. "implicit" as where adds an implicit modifier.
function M.setLine(slot, part, new, where)
  local item, n, out, seen = worn(slot), 0, {}, false
  for line in (item:BuildRaw() .. "\n"):gmatch("(.-)\n") do
    local bare = line:gsub("{.-}", "")
    if part ~= "" and n == 0 and seen and bare:find(part, 1, true) then
      n = 1; if new ~= "" then out[#out + 1] = (line:match("^{crafted}") or line:match("^{fractured}") or "") .. new end
      if new == "" and where == "implicit" then for i, l in ipairs(out) do local k = l:match("^Implicits: (%d+)"); if k then out[i] = "Implicits: " .. (tonumber(k) - 1) end end end
    elseif line:match("^Implicits: ") then
      seen = true
      if part == "" and where == "implicit" then
        out[#out + 1] = "Implicits: " .. (tonumber(line:match("%d+")) + 1); out[#out + 1] = new; n = 1
      else out[#out + 1] = line end
    else out[#out + 1] = line end
  end
  if part == "" and where ~= "implicit" then out[#out + 1] = new; n = 1 end
  assert(n > 0, "no line on " .. slot .. " with: " .. part)
  M.equip(slot, table.concat(out, "\n"), true)
end

-- What the side bar of PoB shows: every row, for her (side) and for the minion (minionSide), under the label that PoB writes. A percentage is a number of points: 75 is 75%.
-- So a card can name each of these rows without a change of the engine.
local function rows(list, actor)
  local out = {}
  if not actor or not actor.mainSkill then return out end
  local flags, o = actor.mainSkill.skillFlags, actor.output
  local function match(want, not_)
    for _, f in ipairs(type(want) == "string" and { want } or want or {}) do if not flags[f] then return false end end
    for _, f in ipairs(type(not_) == "string" and { not_ } or not_ or {}) do if flags[f] then return false end end
    return true
  end
  for _, d in ipairs(list) do
    if d.stat and d.label and not d.hideStat and match(d.flag, d.notFlag) then
      local v = o[d.stat]; if type(v) == "table" and d.childStat then v = v[d.childStat] end
      if type(v) == "number" and (d.condFunc and d.condFunc(v, o) or not d.condFunc and v ~= 0) then out[d.label] = d.mod and v * 100 - 100 or d.pc and v * 100 or v end
    end
  end
  return out
end

-- Every number that a card can compare: all of M.stats and M.minion, and what a grey row of a card can name.
-- M.want has the names of PoB's own output that the lesson asks for as raw.Name.
function M.reading()
  local o, s, m = build.calcsTab.mainOutput, M.stats(), M.minion()
  local env = build.calcsTab.mainEnv
  local skill = env.player.mainSkill
  s.minion = m
  -- The main skill gem: its name, and its quality. A socket of the colour of the gem gives it quality.
  s.skill, s.gemQuality, s.gemLevel = skill.activeEffect.grantedEffect.name, skill.activeEffect.quality or 0, skill.activeEffect.level
  -- The side bar of PoB shows these three as "Block Chance", "Spell Block Chance" and "Spell Suppression Chance". A shield gives most of the first one.
  s.block, s.spellBlock, s.spellSuppression = o.EffectiveBlockChance or 0, o.EffectiveSpellBlockChance or 0, o.EffectiveSpellSuppressionChance or 0
  -- The points of a resistance above its cap. They do nothing until something lowers the resistance.
  s.overCap = { fire = o.FireResistOverCap or 0, cold = o.ColdResistOverCap or 0, lightning = o.LightningResistOverCap or 0, chaos = o.ChaosResistOverCap or 0 }
  s.mana, s.averageHit, s.armour, s.evasion = o.Mana, o.AverageHit, o.Armour or 0, o.Evasion or 0
  -- PoB shows this as "Movement Speed Modifier": +20% is 20.
  s.movementSpeed = ((o.EffectiveMovementSpeedMod or 1) - 1) * 100
  if m and env.minion then s.minionIncreased = M.minionIncreased() end
  s.side, s.minionSide = rows(build.displayStats, env.player), rows(build.minionDisplayStats, env.minion)
  s.raw = {}; for _, name in ipairs(M.want or {}) do s.raw[name] = o[name] end
  return s
end

-- The numbers of b that are not the numbers of a, in the same shape, so that marking/ stays small. A number that b does not have is false.
-- Two numbers are the same when they differ by less than one part in a million: that is a rounding of the computer.
function M.differs(a, b)
  local out
  for k, v in pairs(b) do
    local was = a[k]
    if type(v) == "table" then
      if type(was) ~= "table" then out = out or {}; out[k] = v
      else local d = M.differs(was, v); if d then out = out or {}; out[k] = d end end
    elseif v == math.huge then if was ~= v then out = out or {}; out[k] = false end -- PoB's "without end" is no number in marking/.
    elseif type(v) == "number" and type(was) == "number" then
      if v ~= was and not (math.abs(v - was) <= 1e-6 * math.max(math.abs(v), math.abs(was))) then out = out or {}; out[k] = v end
    elseif v ~= was then out = out or {}; out[k] = v end
  end
  for k in pairs(a) do if b[k] == nil then out = out or {}; out[k] = false end end
  return out
end

-- The cards of a diagram (docs/PATTERNS.md, "A cause card"). Each kind has a file of its own, tools/engine/cards/<kind>.lua, that gives one function.
-- ["card", "item", "Helmet"] in a run calls it as the last thing of that run, because a card takes the build apart.
M.worn = worn
function M.card(kind, ...) return dofile(os.getenv("AOB") .. "/tools/engine/cards/" .. kind .. ".lua")(M)(...) end

-- Puts the lines of an item on another base type. The new base type brings its own implicit modifiers and its own defences.
-- The implicit modifiers that did not come from the old base type stay, such as those of the Searing Exarch.
function M.base(slot, name)
  local item = worn(slot); local base = assert(build.data.itemBases[name], "PoB has no base type " .. tostring(name))
  local function shape(l) return (l:gsub("{.-}", ""):gsub("%b()", "#"):gsub("%d+%.?%d*", "#")) end
  local own, out, left, implicits, at = {}, {}, 0, {}, nil
  for l in ((item.base.implicit or "") .. "\n"):gmatch("(.-)\n") do own[shape(l)] = true end
  for l in (base.implicit or ""):gmatch("[^\n]+") do implicits[#implicits + 1] = l end
  for line in (item:BuildRaw() .. "\n"):gmatch("(.-)\n") do
    if left > 0 then left = left - 1; if not own[shape(line)] then implicits[#implicits + 1] = line end
    elseif line == item.baseName then out[#out + 1] = name
    elseif line:match("^Implicits: ") then left = tonumber(line:match("%d+")); out[#out + 1] = line; at = #out
    elseif not line:match("^Armour") and not line:match("^Evasion") and not line:match("^Energy ?Shield") and not line:match("^Ward") then out[#out + 1] = line end
  end
  if at then out[at] = "Implicits: " .. #implicits; for i, l in ipairs(implicits) do table.insert(out, at + i, l) end end
  M.equip(slot, table.concat(out, "\n"), true)
end

-- A catalyst: M.catalyst("Ring 2", "Prismatic", 20).
function M.catalyst(slot, kind, quality)
  local raw = worn(slot):BuildRaw():gsub("\nCatalyst: [^\n]*", ""):gsub("\nCatalystQuality: [^\n]*", "")
  M.equip(slot, (raw:gsub("\nImplicits: ", "\nCatalyst: " .. kind .. "\nCatalystQuality: " .. (quality or 20) .. "\nImplicits: ", 1)), true)
end

-- Wears an item of another build file: M.borrow("Ring 2", "builds/practice/level-97.xml", "Ring 1").
function M.borrow(slot, file, from)
  local f = assert(io.open(os.getenv("AOB") .. "/" .. file, "r"), "no file: " .. file); local xml = f:read("*a"); f:close()
  local set = xml:match('activeItemSet="(%d+)"')
  local block = set and xml:match('<ItemSet[^>]-id="' .. set .. '".-</ItemSet>') or xml
  local id
  if (from or slot):find("^Jewel ") then
    id = xml:match('<Socket[^>]-nodeId="' .. (from or slot):match("%d+") .. '"[^>]-itemId="(%d+)"') or xml:match('<Socket[^>]-itemId="(%d+)"[^>]-nodeId="' .. (from or slot):match("%d+") .. '"')
  else
    for tag in block:gmatch("<Slot [^>]->") do if tag:find('name="' .. (from or slot) .. '"', 1, true) then id = tag:match('itemId="(%d+)"') end end
  end
  assert(id and id ~= "0", "no item in " .. (from or slot) .. " of " .. file)
  local text = assert(xml:match('<Item id="' .. id .. '"[^>]*>(.-)</Item>') or xml:match('<Item [^>]-id="' .. id .. '"[^>]*>(.-)</Item>'), "no item " .. id)
  text = text:gsub("<ModRange[^>]*>", ""):gsub("&quot;", '"'):gsub("&apos;", "'"):gsub("&lt;", "<"):gsub("&gt;", ">"):gsub("&#10;", "\n"):gsub("&amp;", "&")
  M.equip(slot, text)
end

-- Wears a unique item in one of its forms: M.variant("Amulet", "Marylene's Fallacy, Lapis Amulet", "Pre 2.2.0").
function M.variant(slot, name, form)
  local src = assert(main.uniqueDB.list[name], "PoB has no unique item called " .. tostring(name))
  for i, v in ipairs(src.variantList or {}) do
    if v == form then
      local raw = src.raw:gsub("\nSelected Variant: %d+", "")
      local item = new("Item"):Item(raw); item.variant = i; item:BuildAndParseRaw(); item:BuildModList()
      build.itemsTab:AddItem(item, true); build.itemsTab.slots[slot]:SetSelItemId(item.id); build.itemsTab:PopulateSlots(); return refresh()
    end
  end
  error(name .. " has no form " .. tostring(form))
end

-- Chooses a tree, an item set, a skill set or a set of Configuration by its title or its place: M.set("tree", 3).
function M.set(kind, which)
  local t = build.treeTab
  local function find(list, title) if type(which) == "number" then return which end for i, x in ipairs(list) do if title(x) == which then return i end end error("no " .. kind .. " called " .. which) end
  if kind == "tree" then t:SetActiveSpec(find(t.specList, function(x) return x.title end))
  elseif kind == "items" then local o = build.itemsTab; o:SetActiveItemSet(o.itemSetOrderList[find(o.itemSetOrderList, function(id) return o.itemSets[id].title end)])
  elseif kind == "skills" then local o = build.skillsTab; o:SetActiveSkillSet(o.skillSetOrderList[find(o.skillSetOrderList, function(id) return o.skillSets[id].title end)])
  elseif kind == "config" then local o = build.configTab; o:SetActiveConfigSet(o.configSetOrderList[find(o.configSetOrderList, function(id) return o.configSets[id].title end)])
  else error("no kind of set: " .. tostring(kind)) end
  refresh()
end

-- Puts the main group of gems in another item: M.move("Helmet"). The supports that the item brings then reach the skill.
function M.move(slot)
  local group = build.skillsTab.socketGroupList[build.mainSocketGroup]
  group.slot = slot; build.skillsTab:ProcessSocketGroup(group); refresh()
end

-- The box "Include in Full DPS" of the group that holds a gem.
function M.fullDps(name, on)
  local n = 0
  each(function(gem, group) if gem.nameSpec == name then group.includeInFullDPS = on ~= false; n = n + 1 end end)
  assert(n > 0, "no gem: " .. name); refresh()
end

-- The enemy as a boss, with one boss skill: M.boss("Uber", "Shaper Slam"). Without a skill, only the kind of boss changes.
function M.boss(kind, skill)
  local c = build.configTab
  c.input.enemyIsBoss = kind; c.varControls.enemyIsBoss:SelByValue(kind, "val")
  if skill then c.input.presetBossSkills = skill; c.varControls.presetBossSkills:SelByValue(skill, "val") end
  c:BuildModList(); refresh(); c:BuildModList(); refresh()
end
-- The numbers that a boss skill fills into the empty boxes of the Configuration tab.
function M.filled()
  local t = {}
  for name, control in pairs(build.configTab.varControls) do local v = tonumber(control.placeholder); if v then t[name] = v end end
  return t
end

-- The stat weight of one modifier, the way PoB makes it for a trade search: an empty item in the slot, then the item with the line.
-- PoB counts the damage once and the effective hit pool half, if you give no other weights.
function M.weight(slot, text, damage, pool)
  local Q = new("TradeQueryGenerator"):TradeQueryGenerator({ itemsTab = build.itemsTab })
  local s = assert(build.itemsTab.slots[slot], "no slot: " .. slot); local old = build.itemsTab.items[s.selItemId]
  local item = new("Item"):Item("Rarity: RARE\nStat Tester\n" .. assert(old and old.baseName, "no item in " .. slot))
  local weights = { { stat = "FullDPS", weightMult = damage or 1 }, { stat = "TotalEHP", weightMult = pool or 0.5 } }
  local calc, base = build.calcsTab:GetMiscCalculator()
  local empty = Q.WeightedRatioOutputs(base, calc({ repSlotName = slot, repItem = item }), weights) * 1000
  item.explicitModLines[1] = { line = text, custom = true }; item:BuildAndParseRaw()
  return Q.WeightedRatioOutputs(base, calc({ repSlotName = slot, repItem = item }), weights) * 1000 - empty
end

-- The data of a gem, for a gem that nobody wears.
function M.gemData(name)
  local _, d = data(name); local g = d.grantedEffect; local l = g.levels[math.min(20, #g.levels)]
  return { castTime = g.castTime, critChance = l.critChance, effectiveness = l.damageEffectiveness and l.damageEffectiveness * 100, parts = g.parts and #g.parts or 1, levelNeeded = g.levels[1].levelRequirement }
end

return M
