-- The reference build for exam 1: it proves that the marks can be reached with items that a player can make for less than 20 divine.
-- Make it again:  WRITE=1 bash tools/engine/run.sh tools/builds/exam.lua
-- Prove it:       bash tools/engine/run.sh tools/builds/exam.lua      It must print EXAM READY.
local aob = os.getenv("AOB")
local L = dofile(aob .. "/tools/builds/lib.lua")
local E = L.E
local price = dofile(aob .. "/tools/builds/exam-prices.lua")
local b92 = L.defs()["level-92"]
local path, write = aob .. "/builds/exams/exam-1", os.getenv("WRITE") == "1"
local marks = { level = 92, divine = 20 }

-- Each rare item: one Deafening Essence gives the first line, and "need" is what the other lines must have, at this strength or better.
local rares = {
  { slot = "Weapon 1", name = "Storm Reed", base = "Prophecy Wand", ilvl = 84, essence = "Misery", first = "IncreasedCastSpeed7", need = { "SpellDamageOnWeapon4", "SpellCriticalStrikeChance3" } },
  { slot = "Body Armour", name = "Grey Coat", base = "Saintly Chainmail", ilvl = 84, essence = "Greed", first = "IncreasedLife11", need = { "LocalIncreasedArmourAndEnergyShield5" }, bench = "+(29-35)% to Fire Resistance", exarch = "SpellCriticalStrikeMultiplierEldritchImplicit1", eater = "WrathAuraEffectEldritchImplicit1" },
  { slot = "Helmet", name = "Low Crown", base = "Faithful Helmet", ilvl = 84, essence = "Greed", first = "IncreasedLifeEssenceBootsGloves1", need = { "ColdResist4" }, bench = "+(29-35)% to Fire Resistance", exarch = "IncreasedDamagePerPowerChargeEldritchImplicit1", eater = "PhysicalDamageTakenAsLightningUberEldritchImplicit1" },
  { slot = "Gloves", name = "Work Grip", base = "Crusader Gloves", ilvl = 84, essence = "Greed", first = "IncreasedLifeEssenceBootsGloves1", need = { "Dexterity5" }, bench = "+(29-35)% to Lightning Resistance", exarch = "ChanceToUnnerveOnHitEldritchImplicit1", eater = "LightningExposureEffectOnHitEldritchImplicit1" },
  { slot = "Boots", name = "Long Stride", base = "Crusader Boots", ilvl = 84, essence = "Greed", first = "IncreasedLifeEssenceBootsGloves1", need = { "MovementVelocity3" }, bench = "+(29-35)% to Cold Resistance", exarch = "ActionSpeedImplicitEldritchImplicit1" },
  { slot = "Belt", name = "Iron Loop", base = "Heavy Belt", ilvl = 84, essence = "Wrath", first = "LightningResist8", need = { "IncreasedLife7" }, bench = "+(29-35)% to Fire Resistance" },
  { slot = "Ring 2", name = "Twin Loop", base = "Two-Stone Ring", ilvl = 84, essence = "Sorrow", first = "DexterityEssence7", need = { "IncreasedLife7" } },
}
local uniques = { { "Weapon 2", "Saffell's Frame" }, { "Amulet", "Marylene's Fallacy", { anoint = "Ash, Frost and Storm" } }, { "Ring 1", "Doedre's Damning" } }
local flasks = { { "Flask 1", "Diamond Flask", "FlaskBuffCriticalChanceWhileHealing4__" }, { "Flask 2", "Granite Flask", "FlaskBuffArmourWhileHealing3" }, { "Flask 3", "Quicksilver Flask", "FlaskBuffMovementSpeedWhileHealing2" }, { "Flask 4", "Divine Life Flask", "FlaskPartialInstantRecovery3" } }
local sockets, jewelMod = { 26725, 61419, 26196 }, "PercentIncreasedLifeJewel"

local function wear()
  local w = {}
  for _, t in ipairs(rares) do local mods = { t.first } for _, id in ipairs(t.need) do mods[#mods + 1] = id end w[t.slot] = L.rare{ name = t.name, base = t.base, ilvl = t.ilvl, mods = mods, essence = t.first, bench = t.bench, exarch = t.exarch, eater = t.eater } end
  for _, u in ipairs(uniques) do w[u[1]] = L.unique(u[2], u[3]) end
  for _, f in ipairs(flasks) do w[f[1]] = L.rare{ magic = true, base = f[2], ilvl = 80, mods = { f[3] } } end
  return w
end
local gems = {} for i, g in ipairs(b92.gems) do gems[i] = g end
gems[1] = { slot = "Body Armour", main = true, part = 1, "Lightning Tendrils of Eccentricity */20", "Inspiration */20", "Arcane Surge */20", "Increased Critical Damage */20", "Added Lightning Damage */20", "Infused Channelling */20" }
local def = { level = marks.level, class = "Elementalist", treeOf = "level-92", gems = gems, wear = wear, config = b92.config,
  -- Attack block does nothing with this Shield, so these points go to Constitution.
  after = function() for _, id in ipairs({ 19919, 55743, 6967, 45558, 53188 }) do L.dropNode(id) end; E.refresh(); L.take("Constitution"); E.refresh() end,
  jewels = function() local r = {} for _, id in ipairs(sockets) do r[id] = L.rare{ magic = true, base = "Cobalt Jewel", ilvl = 75, mods = { jewelMod } } end return r end }

-- What it costs to make the items ---------------------------------------------------------------------------------
local function blank(base, ilvl) return new("Item"):Item("Rarity: RARE\nX\n" .. base .. "\nCrafted: true\nItem Level: " .. ilvl .. "\nImplicits: 0") end
local function sameLine(a, b) return a.group == b.group and (a[1] or ""):gsub("[%d%.%-%(%)]+", "#") == (b[1] or ""):gsub("[%d%.%-%(%)]+", "#") end
local function essence(t, item)
  for _, e in pairs(build.data.essences) do if e.name == "Deafening Essence of " .. t.essence then
    local kind = item.type == "Weapon" and "Wand" or item.type
    local id = e.mods[kind] or e.mods["Wand"]; assert(id == t.first, t.essence .. " gives " .. tostring(id) .. " on " .. t.base); return item.affixes[id]
  end end
  error("no essence: " .. t.essence)
end
-- The part of the tries that gives the item. A rare item has 4, 5 or 6 lines, 8, 3 and 1 times in 12.
local function chance(t, tries)
  local item = blank(t.base, t.ilvl); local pool, first = { Prefix = L.pool(item, t.ilvl, "Prefix"), Suffix = L.pool(item, t.ilvl, "Suffix") }, essence(t, item)
  local list = {} for _, kind in ipairs({ "Prefix", "Suffix" }) do for _, id in ipairs(L.sorted(pool[kind])) do list[#list + 1] = { pool[kind][id], item:GetModSpawnWeight(pool[kind][id]) } end end
  local craft; for _, m in ipairs(build.data.masterMods) do if m[1] == t.bench and m.types[item.type] then craft = m end end
  assert(craft or not t.bench, "no bench modifier: " .. tostring(t.bench))
  local good = 0
  for _ = 1, tries do
    local roll, count = math.random(12), 4; if roll == 12 then count = 6 elseif roll > 8 then count = 5 end
    local got, groups, n = { first }, { [first.group] = true }, { Prefix = 0, Suffix = 0 }; n[first.type] = 1
    while #got < count do
      local sum = 0; for _, e in ipairs(list) do if n[e[1].type] < 3 and not groups[e[1].group] then sum = sum + e[2] end end
      local x = math.random() * sum
      for _, e in ipairs(list) do local m = e[1]; if n[m.type] < 3 and not groups[m.group] then x = x - e[2]; if x <= 0 then got[#got + 1] = m; groups[m.group] = true; n[m.type] = n[m.type] + 1; break end end end
    end
    local ok = not craft or (n[craft.type] < 3 and not groups[craft.group])
    for _, id in ipairs(t.need) do local m, f = item.affixes[id], false; for _, g in ipairs(got) do if g.level >= m.level and sameLine(g, m) then f = true end end; ok = ok and f end
    if ok then good = good + 1 end
  end
  return good / tries
end
-- A magic item has a prefix, a suffix or both. Half of them have both, so three out of four have the side that counts.
local function magic(base, id)
  local item = blank(base, 80); local m, sum = assert(item.affixes[id], id), 0
  for _, other in pairs(L.pool(item, 80, m.type)) do sum = sum + item:GetModSpawnWeight(other) end
  return 0.75 * item:GetModSpawnWeight(m) / sum
end
local function eldritch(base, id)
  local item = blank(base, 84); local m, sum, step = build.data.itemMods.Eldritch[id], 0, id:match("(%d)_*$")
  for other, x in pairs(build.data.itemMods.Eldritch) do if x.type == m.type and other:match("(%d)_*$") == step and not other:find("Presence") then sum = sum + math.max(0, item:GetModSpawnWeight(x)) end end
  return item:GetModSpawnWeight(m) / sum
end
local function costs()
  math.randomseed(92)
  local rows, sum = {}, 0
  local function row(what, how, chaos) rows[#rows + 1] = { what, how, chaos }; sum = sum + chaos end
  for _, t in ipairs(rares) do
    local tries = 1 / chance(t, 40000); local chaos, how = tries * price.essence[t.essence], string.format("%.0f times Deafening Essence of %s", tries, t.essence)
    if t.exarch then chaos = chaos + price.exarch / eldritch(t.base, t.exarch); how = how .. ", then Lesser Eldritch Embers" end
    if t.eater then chaos = chaos + price.eater / eldritch(t.base, t.eater); how = how .. " and Ichors" end
    row(t.slot .. ": " .. t.base, how, chaos)
  end
  for _, u in ipairs(uniques) do
    local chaos, how = price.unique[u[2]], "bought"
    if u[3] then how = "bought, and anointed"; for _, oil in ipairs(L.node(u[3].anoint).recipe) do chaos = chaos + price.oil[oil] end end
    row(u[1] .. ": " .. u[2], how, chaos)
  end
  local f = 0; for _, x in ipairs(flasks) do f = f + price.alteration / magic(x[2], x[3]) end; row("Four Flasks", "Orbs of Alteration", f)
  row("Three Cobalt Jewels", "Orbs of Alteration", 3 * price.alteration / magic("Cobalt Jewel", jewelMod))
  local g = 0; for _, v in pairs(price.gem) do g = g + v end; row("The six main gems, level 20 and quality 20", "bought", g)
  row("Six links in the Body Armour", "1,500 Orbs of Fusing at the bench", 1500 * price.fusing)
  return rows, sum / price.divine
end

-- Make it, or load it ----------------------------------------------------------------------------------------------
local bad = 0
local function need(ok, text) if not ok then bad = bad + 1; print("PROBLEM exam-1: " .. text) end end
if write then
  L.make(def)
  L.saveTo(path .. ".xml", "Reference build for exam 1. The marker uses it. It shows one way to the marks, and not the only way.")
end
local f = assert(io.open(path .. ".xml")); local xml = f:read("*a"); f:close()
loadBuildFromXML(xml, "exam"); E.refresh()
local result = dofile(aob .. "/tools/builds/mark.lua").read(L, 1)
local o, hit = result.out, result.hit
for _, line in ipairs(result.lines) do if line:find("^FAIL") then need(false, line) end end
need(build.characterLevel == marks.level, "the level is " .. build.characterLevel)
need(o.ManaRegenRecovery >= o.ManaPerSecondCost, "the skill costs more mana than comes back")
for k, v in pairs(build.configTab.input) do if k ~= "enemyIsBoss" and k ~= "resistancePenalty" and k ~= "customMods" and v ~= build.configTab:GetDefaultState(k, type(v)) then need(b92.why[k] and L.causes(b92.why[k][1]), "no cause for the tick " .. k) end end
local rows, divine = costs()
need(divine < marks.divine, string.format("the items cost %.1f divine", divine))

if write then
  local out = { "# The reference build of exam 1", "", "`tools/builds/exam.lua` makes this file and `exam-1.xml`. It is for the marker. It shows one way to the marks, and not the only way.", "",
    "| Mark | The build | The mark |", "|---|---|---|",
    string.format("| Level | %d | 92 |", build.characterLevel), "| Hit DPS, skill part “Average DPS”, Pinnacle boss | " .. formatNumSep(string.format("%.0f", o.TotalDPS)) .. " | 5,000,000 |",
    "| Lowest elemental maximum hit | " .. formatNumSep(string.format("%.0f", hit)) .. " | 55,000 |", string.format("| Fire, cold and lightning resistance | %d%%, %d%%, %d%% | 75%% |", o.FireResist, o.ColdResist, o.LightningResist),
    string.format("| Strength, Dexterity, Intelligence | %d, %d, %d | %d, %d, %d |", o.Str, o.Dex, o.Int, o.ReqStr, o.ReqDex, o.ReqInt), string.format("| Mana each second | %.1f comes back | the skill costs %.1f |", o.ManaRegenRecovery, o.ManaPerSecondCost),
    string.format("| Price | %.1f divine | under 20 |", divine), "", "## What it costs to make", "",
    "The trade site does not answer a script. So this list has the cost to make each item, with the modifier weights of PoB and the prices of poe.ninja from 24/12/2026 (league Covens, one Divine Orb is " .. price.divine .. " Chaos Orbs). It is the average: with bad luck it is more. The bases and the crafting bench cost little, and they are not in the list.", "",
    "| Item | How | Chaos Orbs |", "|---|---|---|" }
  for _, r in ipairs(rows) do out[#out + 1] = string.format("| %s | %s | %.0f |", r[1], r[2], r[3]) end
  out[#out + 1] = string.format("| All | | %.0f, or %.1f divine |", divine * price.divine, divine)
  for _, l in ipairs({ "", "## The core and the main choices", "", "- Core: Lightning Tendrils of Eccentricity, Elementalist, and the Amulet Marylene's Fallacy. The large pulses always critically strike, so the lower chance costs little.",
    "- Saffell's Frame raises each maximum elemental resistance by 4%. She cannot block attacks with it, so the points for block go to life.", "- Heart of Destruction gives Convergence once in 8 seconds. So Hit DPS is the best moment, and not the whole fight.",
    "- Weak place: chaos resistance is " .. o.ChaosResist .. "%, because no mark asks for it. A good answer to “why” names this.", "", "## The cause of each tick", "" }) do out[#out + 1] = l end
  for _, k in ipairs(L.sorted(b92.why)) do out[#out + 1] = "- `" .. k .. "`: " .. b92.why[k][2] end
  local m = assert(io.open(path .. ".md", "w")); m:write(table.concat(out, "\n") .. "\n"); m:close()
end
print(string.format("exam-1: %.0f Hit DPS, lowest elemental maximum hit %.0f, %.1f divine", o.TotalDPS, hit, divine))
print(bad == 0 and "EXAM READY" or bad .. " PROBLEMS")
