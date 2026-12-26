-- Proof for the SSF section: a script works out craft odds from PoB's modifier weights, and they match Craft of Exile.
-- It uses the reading "odds" of tools/engine/engine.lua, the same one that a lesson uses. The formula and the simulation stand there.
local aob = os.getenv("AOB")
local E = dofile(aob .. "/tools/engine/engine.lua")
E.load(aob .. "/builds/practice/level-36.xml")
local bad = 0
-- tool is the chance that the Craft of Exile calculator gave on 23/12/2026. content/11.1.json holds both readings.
local function check(base, ilvl, text, tool, tries)
  local r = E.odds("Orb of Alteration", base, ilvl, "Prefix", text)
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
-- Methods that make a rare item, against a reading of the Craft of Exile calculator. It read 0.947% on 24/12/2026 and again on 26/12/2026.
local function rare(what, r, tool)
  local off = (r.chance / tool - 1) * 100
  local ok = math.abs(off) <= 15
  if not ok then bad = bad + 1 end
  print(string.format("%s%-58s chance %.3f%%, 1 in %.1f | expected %.3f%%, the script differs by %+.1f%%", ok and "" or "WRONG ", what, r.chance, r.tries, tool, off))
end
local spell = "+1 to Level of all Lightning Spell Skill Gems"
local chaos = E.odds("Chaos Orb", "Prophecy Wand", 84, "Prefix", spell)
rare("Chaos Orb, Prophecy Wand, item level 84", chaos, 0.947)
-- The same call twice gives the same number, because the seed is fixed.
local function same(what, a, b) if a ~= b then bad = bad + 1; print("WRONG " .. what .. ": " .. a .. " and " .. b) else print("pass  " .. what) end end
same("two runs of the simulation give one number", chaos.chance, E.odds("Chaos Orb", "Prophecy Wand", 84, "Prefix", spell).chance)
same("an Orb of Alchemy has the odds of a Chaos Orb", chaos.chance, E.odds("Orb of Alchemy", "Prophecy Wand", 84, "Prefix", spell).chance)
-- An essence always gives its own modifier. That modifier takes one of the places, so another prefix gets rarer.
same("an essence always gives its modifier", E.odds("Weeping Essence of Greed", "Iron Hat", 24, "Prefix", "+(31-45) to maximum Life").chance, 100)
print(bad == 0 and "ODDS READY" or "ODDS NOT READY")
