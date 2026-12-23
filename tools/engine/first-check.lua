-- Proves that the engine gives the same numbers as the PoB program, v2.69.1.
local E = dofile(os.getenv("AOB") .. "/tools/engine/engine.lua")
local bad = 0
local function same(what, got, want)
  local ok = math.abs(got - want) <= math.abs(want) * 0.001
  if not ok then bad = bad + 1 end
  print(string.format("%s  %-46s %12.1f  (expected %.1f)", ok and "pass" or "FAIL", what, got, want))
end
E.load(os.getenv("AOB") .. "/builds/source/level36.xml")
E.main("Lightning Tendrils of Eccentricity", 1)
local s = E.stats()
same("Level 36: Hit DPS", s.hitDps, 16174.3)
same("Level 36: pulses each second", s.hitsPerSecond, 9.3)
same("Level 36: mana each second", s.manaCostPerSecond, 46.5)
same("Level 36: effective hit pool", s.effectiveHitPool, 2312.2)
E.config{ infusedChannellingInfusion = true }
same("Level 36: effective hit pool, Infusion active", E.stats().effectiveHitPool, 2627.2)
E.swapGem("Infused Channelling", "Faster Casting")
same("Level 36: Hit DPS with Faster Casting", E.stats().hitDps, 14965.0)
print(bad == 0 and "ENGINE READY" or "ENGINE NOT READY: " .. bad .. " wrong"); os.exit(bad == 0 and 0 or 1)
