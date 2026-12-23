-- Finds good points on the tree for a practice build. make.lua does not run this: it reads the finished list in trees.lua.
-- Start it with: BUILD=chaos-inoculation bash tools/engine/run.sh tools/builds/grow.lua
-- It adds the notable that gives the most for each point, drops the points that give the least, and repeats.
local aob = os.getenv("AOB")
local L = dofile(aob .. "/tools/builds/lib.lua")
local E = L.E
local calcs = build and build.calcsTab.calcs or nil
local def = assert(L.defs()[os.getenv("BUILD")], "set BUILD to a build in defs.lua")
local budget = def.points
L.make(def, true)
calcs = build.calcsTab.calcs

local function low(o) return math.min(o.PhysicalMaximumHitTaken * (def.physWeight or 1.8), o.FireMaximumHitTaken, o.ColdMaximumHitTaken, o.LightningMaximumHitTaken) end
local function score(o)
  local dps = math.max(o[def.stat] or 0, 1)
  -- Above its target a number still counts, but five times less.
  local function part(v, target) if target and v > target then return math.log(target) + 0.2 * math.log(v / target) end return math.log(math.max(v, 1)) end
  local s = part(dps, def.targetDamage) + part(low(o), def.targetLow) * (def.wLow or 1) + math.log(math.max(math.min(o.TotalEHP, 1e7), 1)) * 0.15
  for _, r in ipairs({ "Fire", "Cold", "Lightning" }) do s = s - math.max(0, 75 - o[r .. "Resist"]) * 0.03 end
  for _, a in ipairs({ "Str", "Dex", "Int" }) do s = s - math.max(0, (o["Req" .. a] or 0) - o[a]) * 0.02 end
  if not def.noMana then s = s - math.max(0, (o.ManaPerSecondCost or 0) * 1.03 - (o.ManaRegenRecovery or 0)) * 0.02 - math.max(0, (o.ManaPerCastCost or o.ManaCost or 0) * 3 - (o.ManaUnreserved or 0)) * 0.01 end
  if o.ActiveGolemLimit and def.golems then s = s - math.max(0, def.golems - o.ActiveGolemLimit) end
  if def.extra then s = s + def.extra(o) end
  return s
end
L.score = score

local locked = {}
for id in pairs(build.spec.allocNodes) do locked[id] = true end
-- The point that causes a Configuration tick stays, with the path to it.
local function lockCauses()
  for _, why in pairs(def.why or {}) do
    local kind, node = L.causes(why[1])
    assert(kind, "no cause in the build: " .. why[1])
    if kind == "tree" then for _, id in ipairs(L.pathTo(node.id)) do locked[id] = true end; locked[node.id] = true end
  end
end
local function used() return (build.spec:CountAllocNodes()) end

local function pickMastery()
  local again = true
  while again and used() < budget do
    again = false
    local best, bestGain
    local base = score(E.raw())
    local taken = {}
    for id, e in pairs(build.spec.masterySelections) do if build.spec.allocNodes[id] then taken[e] = true end end
    for id, node in pairs(build.spec.nodes) do
      if node.type == "Mastery" and not node.alloc and node.path and #node.path == 1 and node.masteryEffects then
        for _, eff in ipairs(node.masteryEffects) do
          if not taken[eff.effect] then
            local d = build.spec.tree.masteryEffects[eff.effect]
            local probe = setmetatable({ sd = d.sd }, { __index = node })
            build.spec.tree:ProcessStats(probe)
            local gain = score(L.calc({ addNodes = { [probe] = true } })) - base
            if not bestGain or gain > bestGain then best, bestGain = { node, eff.effect, d.sd[1] }, gain end
          end
        end
      end
    end
    if best and bestGain > 0.015 then
      build.spec.masterySelections[best[1].id] = best[2]
      build.spec:AllocNode(best[1]); E.refresh(); L.newCalc()
      print(string.format("  mastery %s +%.3f points %d", best[3], bestGain, used())); again = true
    end
  end
end

local function grow()
  while used() < budget do
    L.newCalc()
    local base, best, bestRate = score(E.raw())
    for id, node in pairs(build.spec.nodes) do
      if not node.alloc and node.path and not node.ascendancyName and node.type ~= "Mastery" and (node.type == "Notable" or node.type == "Normal" or (node.type == "Keystone" and def.keystones and def.keystones[node.dn])) then
        local n = #node.path
        if n <= (def.reach or 7) and used() + n <= budget and (node.type ~= "Normal" or n <= 3) then
          local add = {} for _, p in ipairs(node.path) do add[p] = true end
          local rate = (score(L.calc({ addNodes = add })) - base) / n
          if not bestRate or rate > bestRate then best, bestRate = node, rate end
        end
      end
    end
    if not best or bestRate <= 0.0005 then break end
    build.spec:AllocNode(best); E.refresh()
    print(string.format("  %-30s %+.4f a point, points %d", best.dn, bestRate, used()))
    L.newCalc(); pickMastery()
  end
end

local function shrink(count)
  local target = used() - count
  while used() > target do
    L.newCalc()
    local base, best, bestLoss = score(E.raw())
    for id, node in pairs(build.spec.allocNodes) do
      if not locked[id] and not node.ascendancyName and node.type ~= "ClassStart" and #node.depends <= 6 then
        local rem, n, ok = {}, 0, true
        for _, d in ipairs(node.depends) do if locked[d.id] then ok = false end; rem[d] = true; n = n + 1 end
        if ok and n > 0 then
          local loss = (base - score(L.calc({ removeNodes = rem }))) / n
          if not bestLoss or loss < bestLoss then best, bestLoss = node, loss end
        end
      end
    end
    if not best then break end
    build.spec:DeallocNode(best); E.refresh()
  end
end

local function dump()
  local n, m = {}, {}
  for id, node in pairs(build.spec.allocNodes) do if node.type ~= "ClassStart" and node.type ~= "AscendClassStart" and id < 65536 then n[#n + 1] = id end end
  table.sort(n)
  for id, e in pairs(build.spec.masterySelections) do if build.spec.allocNodes[id] then m[#m + 1] = id end end
  table.sort(m)
  local s = {} for _, id in ipairs(m) do s[#s + 1] = "[" .. id .. "]=" .. build.spec.masterySelections[id] end
  return "{ nodes = {" .. table.concat(n, ",") .. "}, masteries = {" .. table.concat(s, ",") .. "} }"
end

print(L.line(def.id .. " start"))
if def.freeTree then locked = {} for _, id in ipairs(def.freeTree) do locked[id] = true end end
lockCauses()
grow(); L.newCalc(); pickMastery()
local best, bestText = score(E.raw()), dump()
print(L.line("grown"))
for round = 1, tonumber(os.getenv("ROUNDS") or 6) do
  shrink(round % 2 == 1 and 8 or 14); L.newCalc(); grow(); L.newCalc(); pickMastery()
  local now = score(E.raw())
  print(L.line("round " .. round .. string.format(" score %.3f", now)))
  if now > best then best, bestText = now, dump() end
end
print("TREE\t" .. def.id .. "\t" .. bestText)
