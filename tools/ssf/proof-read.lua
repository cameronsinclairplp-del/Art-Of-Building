-- Proof for the SSF section: a new engine loads a build and reads the numbers of a minion build.
-- It uses the reading "minion" of tools/engine/engine.lua, the same one that a lesson uses.
local aob = os.getenv("AOB")
local E = dofile(aob .. "/tools/engine/engine.lua")
local minion = E.minion
local bad = 0
local function near(what, got, want) if math.abs(got / want - 1) > 0.02 then bad = bad + 1; print("WRONG " .. what .. ": " .. tostring(got) .. ", expected " .. want) else print(string.format("pass  %-58s %10.1f", what, got)) end end

E.load(os.getenv("STAGE") or "/tmp/ssf-level-24.xml")
local s, m = E.stats(), minion()
near("Level 24: life", s.life, 922); near("Level 24: lowest resistance", math.min(s.resist.fire, s.resist.cold, s.resist.lightning), 73)
near("Level 24: Sentinel of Absolution, gem level", m.gemLevel, 5); near("Level 24: Sentinel of Absolution, Hit DPS of one", m.hitDps, 302.5); near("Level 24: sentinels at one time", m.limit, 3)
E.takeOff("Helmet"); E.main("Absolution"); m = minion()
near("Level 24, helmet off: gem level", m.gemLevel, 4); near("Level 24, helmet off: Hit DPS of one", m.hitDps, 236.8)

E.load(aob .. "/builds/source/ssf-level95.xml")
s, m = E.stats(), minion()
near("Level 95: life", s.life, 6830); near("Level 95: her own Hit DPS, plus 1", (s.hitDps or 0) + 1, 1)
near("Level 95: Animated Weapons at one time", m.limit, 18); near("Level 95: Hit DPS of one", m.hitDps, 16086.6); near("Level 95: poison DPS of one", m.poisonDps, 8937.0)
near("Level 95: Combined DPS of one", m.combinedDps, 25023.6); near("Level 95: chance to poison", m.poisonChance, 100); near("Level 95: life of one weapon", m.life, 14362)
E.gem("Animate Weapon of Ranged Arms", { level = 1 }); m = minion()
near("Level 95, gem level 1: weapons at one time", m.limit, 8); near("Level 95, gem level 1: Combined DPS of one", m.combinedDps, 8221)
print(bad == 0 and "READ READY" or "READ NOT READY")
