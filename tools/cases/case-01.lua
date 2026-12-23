-- Works out every answer of case study 1 (Penance Brand) and prints them as JSON.
-- Start it with: bash tools/engine/run.sh tools/cases/case-01.lua
local aob = os.getenv("AOB")
local E = dofile(aob .. "/tools/engine/engine.lua")
local path = aob .. "/builds/cases/01-penance-brand.xml"

-- How much of one damage type the average explosion puts into the ignite.
local function part(o, t)
  local lo, hi = o["Ignite" .. t .. "Min"] or 0, o["Ignite" .. t .. "Max"] or 0
  return lo + (hi - lo) * (o.IgniteRollAverage or 0) / 100
end
local function read()
  local o = E.raw()
  return { fireInHit = part(o, "Fire"), hit = o.TotalDPS or 0, ignite = o.IgniteDPS or 0, ground = o.BurningGroundDPS or 0, poison = o.TotalPoisonDPS or 0,
    dot = o.TotalDotDPS or 0, combined = o.CombinedDPS or 0, hitsPerSecond = o.Speed, igniteChance = o.IgniteChance or 0,
    igniteDuration = o.IgniteDuration or 0, ehp = o.TotalEHP, phys = o.PhysicalMaximumHitTaken, fire = o.FireMaximumHitTaken,
    cold = o.ColdMaximumHitTaken, lightning = o.LightningMaximumHitTaken, chaos = o.ChaosMaximumHitTaken, armour = o.Armour,
    es = o.EnergyShield, life = o.Life, block = o.EffectiveBlockChance, spellBlock = o.EffectiveSpellBlockChance,
    esOnBlock = o.EnergyShieldOnBlock or 0, golemLimit = o.ActiveGolemLimit or 0 }
end
-- The changes, done the way the learner does them in PoB.
local function click(name)
  for _, n in pairs(build.spec.allocNodes) do if n.dn == name then build.spec:DeallocNode(n); return E.refresh() end end
  error("not allocated: " .. name)
end
local function untick(...)
  for _, name in ipairs({ ... }) do
    local n = 0
    for _, group in ipairs(build.skillsTab.socketGroupList) do
      for _, gem in ipairs(group.gemList) do if gem.nameSpec == name then gem.enabled = false; n = n + 1 end end
      build.skillsTab:ProcessSocketGroup(group)
    end
    assert(n > 0, "no gem: " .. name)
  end
  E.refresh()
end
local function takeOff(slot) assert(build.itemsTab.slots[slot], slot):SetSelItemId(0); E.refresh() end
local function jewel(name)
  for slot, s in pairs(build.itemsTab.slots) do
    local item = s.selItemId and s.selItemId ~= 0 and build.itemsTab.items[s.selItemId]
    if item and (item.title or item.name):find(name, 1, true) then return takeOff(slot) end
  end
  error("no jewel: " .. name)
end
local function typeModifier(text) E.config{ customMods = text } end

local out = {}
local function test(key, change) E.load(path); if change then change() end; out[key] = read() end
local function shaper(text) return function() click("Shaper of Flames"); if text then typeModifier(text) end end end

test("base")
do -- the damage types inside the explosion that ignites
  local o = E.raw(); local mix, sum = {}, 0
  for _, t in ipairs({ "Fire", "Lightning", "Cold", "Physical" }) do mix[t] = part(o, t); sum = sum + mix[t] end
  for t, v in pairs(mix) do out.base["share" .. t] = v / sum * 100 end
end
test("noAsh", function() untick("Herald of Ash") end); test("noAnger", function() untick("Anger") end)
test("noShaper", shaper()); test("shaperAlways", shaper("Hits always Ignite")); test("shaperAllDamage", shaper("All Damage can Ignite"))
test("noShield", function() takeOff("Weapon 2") end); test("noBody", function() takeOff("Body Armour") end)
test("noHelmet", function() takeOff("Helmet") end); test("noBelt", function() takeOff("Belt") end)
test("noHeralds", function() untick("Herald of Thunder", "Herald of Ash", "Herald of Purity", "Herald of Ice", "Herald of Agony") end)
test("noGolems", function() untick("Summon Chaos Golem", "Summon Lightning Golem", "Summon Stone Golem", "Summon Flame Golem") end)
test("noWand", function() takeOff("Weapon 1") end); test("noCurse", function() untick("Flammability") end)
test("noLight", function() jewel("The Light of Meaning") end)
for key, gem in pairs({ swift = "Swift Affliction", focus = "Elemental Focus", concentrated = "Concentrated Effect" }) do
  test(key, function() E.swapGem("Ignite Proliferation", gem, 20, 20) end)
end
test("noShell", function() untick("Vaal Molten Shell") end)
test("blockCounted", function() E.config{ DisableEHPGainOnBlock = false } end)
test("noHelm", function() takeOff("Head") end); test("noFrenzy", function() E.config{ useFrenzyCharges = false } end)
for key, name in pairs({ noBringer = "Bringer of Ruin", noMastermind = "Mastermind of Discord", noLiege = "Liege of the Primordial" }) do
  test(key, function() click(name) end)
end
test("noElementalist", function() for _, n in ipairs({ "Shaper of Flames", "Bringer of Ruin", "Mastermind of Discord", "Liege of the Primordial" }) do click(n) end end)
test("endurance", function() E.config{ useEnduranceCharges = true } end)
out.skills = {}
for _, name in ipairs({ "Reap", "Flameblast of Contraction", "Flameblast", "Exsanguinate", "Ethereal Knives", "Hexblast",
  "Ethereal Knives of the Massacre", "Fireball", "Bladefall", "Arc", "Lightning Tendrils of Eccentricity", "Vortex", "Essence Drain" }) do
  E.load(path); E.swapGem("Penance Brand", name, 20, 20); out.skills[name] = read()
end

local function json(v, pad)
  if type(v) ~= "table" then return string.format("%.4f", v):gsub("%.?0+$", "") .. "" end
  local keys, rows = {}, {}
  for k in pairs(v) do keys[#keys + 1] = k end
  table.sort(keys)
  for _, k in ipairs(keys) do rows[#rows + 1] = pad .. '  "' .. k .. '": ' .. (json(v[k], pad .. "  ")) end
  return "{\n" .. table.concat(rows, ",\n") .. "\n" .. pad .. "}"
end
print("JSON " .. json(out, ""))
