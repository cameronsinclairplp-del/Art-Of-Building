-- Shows what each part of a case build is worth.
-- It removes one part at a time (item, flask, jewel, gem, keystone or notable) and prints what is lost.
-- Start it with: CASE=01-penance-brand bash tools/engine/run.sh tools/engine/worth.lua     or: BUILD=ssf-36 bash tools/engine/run.sh tools/engine/worth.lua
-- or, for a case build of the SSF section: SSFCASE=01-early bash tools/engine/run.sh tools/engine/worth.lua
-- For an SSF stage build or SSF case build the damage is that of all minions: the Combined DPS of one, times the limit.
-- For a notable or keystone it removes only that node. In PoB, a click also removes the nodes behind it.
local aob = os.getenv("AOB")
local E = dofile(aob .. "/tools/engine/engine.lua")
local top = tonumber(os.getenv("TOP") or 14)
local case
for _, c in ipairs(dofile(aob .. "/builds/cases/cases.lua")) do if c.id == os.getenv("CASE") then case = c end end
local stage = os.getenv("BUILD")
local ssfCase = os.getenv("SSFCASE")
local minions = stage or ssfCase
if minions then case = { id = minions, stat = "damage of all minions" } end
assert(case, "set CASE to an id from builds/cases/cases.lua, BUILD to a stage build such as ssf-36, or SSFCASE to an id from builds/ssf-cases/cases.lua")
local path = aob .. (stage and "/builds/ssf/" or ssfCase and "/builds/ssf-cases/" or "/builds/cases/") .. case.id .. ".xml"

local function read()
  local o = E.raw()
  local low = math.min(o.PhysicalMaximumHitTaken, o.FireMaximumHitTaken, o.ColdMaximumHitTaken, o.LightningMaximumHitTaken)
  local m = minions and E.minion()
  return { dmg = minions and (m and m.all or 0) or o[case.stat] or 0, ehp = o.TotalEHP or 0, low = low }
end
-- A part can add its own skill group. Without it the list moves up, so find the main group again.
local function keyOf(group)
  local names = {}
  for _, gem in ipairs(group.gemList) do names[#names + 1] = gem.nameSpec or "?" end
  return (group.slot or "-") .. ":" .. table.concat(names, ",")
end
E.load(path)
local mainKey = keyOf(build.skillsTab.socketGroupList[build.mainSocketGroup])
local function findMain()
  for i, group in ipairs(build.skillsTab.socketGroupList) do
    if keyOf(group) == mainKey then
      if i ~= build.mainSocketGroup then build.mainSocketGroup = i; E.refresh() end
      return
    end
  end
end
local base = read()
print(string.format("%s: %s %.0f, effective hit pool %.0f, lowest maximum hit without chaos %.0f", case.id, case.stat, base.dmg, base.ehp, base.low))

local rows = {}
local function test(kind, name, change)
  E.load(path)
  if change() == false then return end
  E.refresh(); findMain()
  local now = read()
  rows[#rows + 1] = { name = kind .. ": " .. name, dmg = (now.dmg / base.dmg - 1) * 100, ehp = (now.ehp / base.ehp - 1) * 100, low = (now.low / base.low - 1) * 100 }
end

local slots, nodes, gems = {}, {}, {}
for slot, s in pairs(build.itemsTab.slots) do
  local item = s.selItemId and s.selItemId ~= 0 and build.itemsTab.items[s.selItemId]
  if item and not slot:find("Swap") then slots[#slots + 1] = { slot, (item.title or item.name) } end
end
for id, n in pairs(build.spec.allocNodes) do
  if n.type == "Keystone" or n.type == "Notable" then nodes[#nodes + 1] = { id, n.dn, n.type } end
end
for g, group in ipairs(build.skillsTab.socketGroupList) do
  if group.enabled and not group.source then
    for i, gem in ipairs(group.gemList) do
      if gem.enabled and not (g == build.mainSocketGroup and gem.gemData and not gem.gemData.grantedEffect.support) then
        gems[#gems + 1] = { g, i, gem.nameSpec }
      end
    end
  end
end
for _, s in ipairs(slots) do
  test("Item", s[2] .. " (" .. s[1] .. ")", function()
    if s[1]:find("^Flask") then
      build.itemsTab.slots[s[1]].active = false; build.itemsTab.activeItemSet[s[1]].active = false
    else build.itemsTab.slots[s[1]]:SetSelItemId(0) end
  end)
end
for _, n in ipairs(nodes) do
  test(n[3], n[2], function() build.spec.nodes[n[1]].alloc = false; build.spec.allocNodes[n[1]] = nil end)
end
for _, x in ipairs(gems) do
  test("Gem", x[3], function()
    local group = build.skillsTab.socketGroupList[x[1]]; group.gemList[x[2]].enabled = false
    build.skillsTab:ProcessSocketGroup(group)
  end)
end

local function show(title, key)
  table.sort(rows, function(a, b) return a[key] < b[key] end)
  print("\n" .. title)
  for i = 1, math.min(top, #rows) do
    local r = rows[i]
    if r[key] > -0.5 then break end
    print(string.format("  %-62s damage %+6.1f%%  hit pool %+6.1f%%  lowest maximum hit %+6.1f%%", r.name, r.dmg, r.ehp, r.low))
  end
end
show("Damage falls most without:", "dmg")
show("Effective hit pool falls most without:", "ehp")
local quiet = {}
for _, r in ipairs(rows) do if math.abs(r.dmg) + math.abs(r.ehp) + math.abs(r.low) < 0.05 then quiet[#quiet + 1] = r.name end end
table.sort(quiet)
print("\nNo change in these three numbers without: " .. table.concat(quiet, "; "))
