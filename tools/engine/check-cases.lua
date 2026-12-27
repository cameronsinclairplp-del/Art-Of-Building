-- Loads every case build and compares it with the numbers in builds/cases/cases.lua.
-- Then it does the same for the three case builds of the SSF section, with builds/ssf-cases/cases.lua.
-- Start it with: bash tools/engine/run.sh tools/engine/check-cases.lua
-- It must print CASES READY.
local aob = os.getenv("AOB")
local E = dofile(aob .. "/tools/engine/engine.lua")
local problems = 0
local function problem(id, text) problems = problems + 1; print("PROBLEM " .. id .. ": " .. text) end

for _, case in ipairs(dofile(aob .. "/builds/cases/cases.lua")) do
  E.load(aob .. "/builds/cases/" .. case.id .. ".xml")
  local o = E.raw()
  local now = { o[case.stat] or 0, o.TotalEHP or 0,
    math.min(o.PhysicalMaximumHitTaken, o.FireMaximumHitTaken, o.ColdMaximumHitTaken, o.LightningMaximumHitTaken) }
  for i, name in ipairs({ "damage", "effective hit pool", "lowest maximum hit" }) do
    if math.abs(now[i] - case.engine[i]) > case.engine[i] * 0.001 then
      problem(case.id, string.format("%s is %.0f, the list says %.0f", name, now[i], case.engine[i]))
    end
  end
  for _, set in pairs(build.configTab.configSets) do
    for _, block in ipairs(set.customModsList or {}) do
      if (block.text or ""):find("%S") then problem(case.id, "it has a custom modifier: " .. block.text) end
    end
  end
  print(string.format("%-24s level %d %-13s %-11s %10.0f  hit pool %8.0f  lowest maximum hit %6.0f  life %5d  energy shield %5d",
    case.id, build.characterLevel, build.spec.curAscendClassName, case.stat, now[1], now[2], now[3], o.Life, o.EnergyShield))
end
-- The case builds of the SSF section. Their damage is that of one minion, so the reading is E.minion().
for _, case in ipairs(dofile(aob .. "/builds/ssf-cases/cases.lua")) do
  local id = "ssf-cases/" .. case.id
  E.load(aob .. "/builds/ssf-cases/" .. case.id .. ".xml")
  local o, m = E.raw(), E.minion()
  if not m then problem(id, "the main skill has no minion")
  else
    local now = { m.combinedDps or 0, m.limit or 0, o.TotalEHP or 0,
      math.min(o.PhysicalMaximumHitTaken, o.FireMaximumHitTaken, o.ColdMaximumHitTaken, o.LightningMaximumHitTaken) }
    for i, name in ipairs({ "Total DPS inc. Poison of one minion", "the number of minions", "effective hit pool", "lowest maximum hit" }) do
      if math.abs(now[i] - case.engine[i]) > case.engine[i] * 0.001 then
        problem(id, string.format("%s is %.0f, the list says %.0f", name, now[i], case.engine[i]))
      end
    end
    if m.skill ~= "Animate Weapon of Ranged Arms" then problem(id, "the main skill is " .. tostring(m.skill)) end
    for _, set in pairs(build.configTab.configSets) do
      for _, block in ipairs(set.customModsList or {}) do
        if (block.text or ""):find("%S") then problem(id, "it has a custom modifier: " .. block.text) end
      end
    end
    print(string.format("%-24s level %d %-13s one minion %8.0f x %2d  hit pool %8.0f  lowest maximum hit %6.0f  life %5d  energy shield %5d",
      id, build.characterLevel, build.spec.curAscendClassName, now[1], now[2], now[3], now[4], o.Life, o.EnergyShield))
  end
end
-- A name or an ID of an account must not be in a file of this public repo.
for _, folder in ipairs({ "cases", "ssf-cases" }) do
  for _, case in ipairs(dofile(aob .. "/builds/" .. folder .. "/cases.lua")) do
    local f = assert(io.open(aob .. "/builds/" .. folder .. "/" .. case.id .. ".xml")); local text = f:read("*a"); f:close()
    if text:find("Unique ID:") then problem(folder .. "/" .. case.id, "an item still has its Unique ID") end
    if text:find("lastAccountHash") or text:find("lastCharacterHash") or text:find("accountName") then problem(folder .. "/" .. case.id, "it still has account data") end
  end
end
print(problems == 0 and "CASES READY" or problems .. " PROBLEMS")
