-- Proof for the SSF section: a script works out craft odds from PoB's modifier weights, and they match Craft of Exile.
-- One Orb of Alteration on a magic item. Half of the results hold one modifier, drawn from all prefixes and suffixes together.
-- The other half hold one prefix and one suffix. So the chance of one prefix is 0.5 * w / (Wp + Ws) + 0.5 * w / Wp.
local aob = os.getenv("AOB")
local E = dofile(aob .. "/tools/engine/engine.lua")
E.load(aob .. "/builds/practice/level-36.xml")
local function alteration(base, ilvl, text)
  local p, s = E.pool(base, ilvl, "Prefix", text), E.pool(base, ilvl, "Suffix", "")
  local chance = 0.5 * p.weight / (p.total + s.total) + 0.5 * p.weight / p.total
  return { share = p.share, chance = chance * 100, tries = 1 / chance }
end
local bad = 0
-- tool is the chance that the Craft of Exile calculator gave on 23/12/2026. content/11.1.json holds both readings.
local function check(base, ilvl, text, tool, tries)
  local r = alteration(base, ilvl, text)
  local line = string.format("%-17s item level %2d: Type %% %.3f, chance %.3f%%, 1 in %.0f", base, ilvl, r.share, r.chance, r.tries)
  if tool then
    local off = (r.chance / tool - 1) * 100
    line = line .. string.format(" | Craft of Exile %.3f%%, the script differs by %+.1f%%", tool, off)
    if math.abs(off) > 15 then bad = bad + 1; line = "WRONG " .. line end
  end
  if tries and math.abs(r.tries / tries - 1) > 0.02 then bad = bad + 1; line = "WRONG " .. line .. " | expected 1 in " .. tries end
  print(line)
end
check("Shadow Sceptre", 36, "+1 to Level of all Lightning Spell Skill Gems", 0.435)
check("Driftwood Sceptre", 2, "+1 to Level of all Lightning Spell Skill Gems", 100 / 52)
-- The base type changes the odds: an Iron Circlet can also roll energy shield prefixes, so its list is longer than the list of an Iron Hat.
check("Iron Hat", 14, "+1 to Level of all Minion Skill Gems", nil, 53.9)
check("Iron Hat", 24, "+1 to Level of all Minion Skill Gems", nil, 91.8)
check("Iron Circlet", 14, "+1 to Level of all Minion Skill Gems", nil, 62.0)
check("Iron Circlet", 24, "+1 to Level of all Minion Skill Gems", nil, 107.6)
print(bad == 0 and "ODDS READY" or "ODDS NOT READY")
