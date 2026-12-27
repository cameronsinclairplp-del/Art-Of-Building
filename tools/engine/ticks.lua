-- Shows which Configuration options move the numbers of a case build or of an SSF stage build.
-- For a case build it clears one option at a time. An option in the list needs a cause in the build.
-- For a stage build it sets one option at a time, because a stage has no tick: every option that PoB offers for this build.
-- Start it with: CASE=01-penance-brand bash tools/engine/run.sh tools/engine/ticks.lua     or: BUILD=ssf-36 bash tools/engine/run.sh tools/engine/ticks.lua
-- or, for a case build of the SSF section: SSFCASE=01-early bash tools/engine/run.sh tools/engine/ticks.lua. Its damage is that of all minions.
local aob = os.getenv("AOB")
local E = dofile(aob .. "/tools/engine/engine.lua")
if os.getenv("BUILD") then return dofile(aob .. "/tools/ssf/options.lua")(E, os.getenv("BUILD")) end
local case
for _, c in ipairs(dofile(aob .. "/builds/cases/cases.lua")) do if c.id == os.getenv("CASE") then case = c end end
local ssfCase = os.getenv("SSFCASE")
if ssfCase then case = { id = ssfCase } end
assert(case, "set CASE to an id from builds/cases/cases.lua, or SSFCASE to an id from builds/ssf-cases/cases.lua")
local path = aob .. (ssfCase and "/builds/ssf-cases/" or "/builds/cases/") .. case.id .. ".xml"
local function read()
  local o = E.raw()
  local m = ssfCase and E.minion()
  return ssfCase and (m and m.all or 0) or o[case.stat] or 0, o.TotalEHP or 0, o.PhysicalMaximumHitTaken or 0
end

E.load(path)
local dmg, ehp, phys = read()
local names = {}
for name in pairs(build.configTab.input) do
  if name ~= "enemyIsBoss" and name ~= "resistancePenalty" then names[#names + 1] = name end
end
table.sort(names)
print(case.id)
for _, name in ipairs(names) do
  E.load(path)
  local value = build.configTab.input[name]
  build.configTab.input[name] = nil
  build.configTab:BuildModList(); E.refresh()
  local d, e, p = read()
  local a, b, c = (d / dmg - 1) * 100, (e / ehp - 1) * 100, (p / phys - 1) * 100
  if math.abs(a) + math.abs(b) + math.abs(c) > 0.2 then
    print(string.format("  %-40s = %-9s damage %+7.1f%%  hit pool %+7.1f%%  physical maximum hit %+7.1f%%", name, tostring(value), a, b, c))
  end
end
