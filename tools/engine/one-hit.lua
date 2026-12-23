-- Follows one hit of the level 92 build through the PoB code, and writes docs/pob-map/one-hit.md.
-- Every number is worked out again here from its parts. When the result is not the same as Hit DPS in PoB, the script stops.
-- Start it with: bash tools/engine/run.sh tools/engine/one-hit.lua      It must print ONE HIT READY.
local aob = os.getenv("AOB")
local E = dofile(aob .. "/tools/engine/engine.lua")
E.load(aob .. "/builds/practice/level-92.xml")
local env = build.calcsTab.calcsEnv
local skill, o = env.player.mainSkill, env.player.output
local mods, cfg, enemy = skill.skillModList, skill.skillCfg, env.enemyDB
local function line(file, text)
  local n = 0
  for l in io.lines(file .. ".lua") do n = n + 1; if l:find(text, 1, true) then return "src/" .. file .. ".lua:" .. n end end
  error("PoB changed: no line with " .. text .. " in " .. file)
end
local off = "Modules/CalcOffence"

local names = { "Damage", "LightningDamage", "ElementalDamage" }
local inc = 1 + mods:Sum("INC", cfg, unpack(names)) / 100
local more = mods:More(cfg, unpack(names))
local baseMin, baseMax = o.LightningMinBase, o.LightningMaxBase
local lowest = mods:More(cfg, "MinDamage") * mods:More(cfg, "MinLightningDamage") * (1 + mods:Sum("INC", cfg, "MinLightningDamage") / 100)
local highest = mods:More(cfg, "MaxDamage") * mods:More(cfg, "MaxLightningDamage") * (1 + mods:Sum("INC", cfg, "MaxLightningDamage") / 100)
local min, max = baseMin * inc * more * lowest, baseMax * inc * more * highest
local eff = o.LightningEffMult
local double = o.ScaledDamageEffect
local lucky = o.CritDamageRolls or 0
local hit = (min + max) / 2 * double * eff
local crit = hit * o.CritMultiplier
local chance = o.CritChance / 100
local other = 0
for _, t in ipairs({ "Physical", "Cold", "Fire", "Chaos" }) do other = other + (o[t .. "HitAverage"] or 0) * (1 - chance) + (o[t .. "CritAverage"] or 0) * chance end
local average = hit * (1 - chance) + crit * chance + other
local speed = o.HitSpeed or o.Speed
local dps = average * o.HitChance / 100 * speed * (skill.skillData.dpsMultiplier or 1)
print(string.format("base %.1f-%.1f inc %.3f more %.3f eff %.3f double %.3f rolls %s crit %.4f x%.3f other %.1f average %.1f (PoB %.1f) dps %.1f (PoB %.1f)", baseMin, baseMax, inc, more, eff, double, tostring(lucky), chance, o.CritMultiplier, other, average, o.AverageHit, dps, o.TotalDPS))
print("PoB lightning", o.LightningHitAverage, "ours", hit, "min-max", min, max)
assert(math.abs(dps / o.TotalDPS - 1) < 0.001, "the parts do not give Hit DPS")

local each = {}
for _, m in ipairs(mods:Tabulate("MORE", cfg, unpack(names))) do each[#each + 1] = m.value .. "% " .. m.mod.source:gsub("^Skill:Support", ""):gsub("^Skill:", ""):gsub("(%l)(%u)", "%1 %2") end
local function big(v) local s = string.format("%.0f", v); while true do local n; s, n = s:gsub("^(-?%d+)(%d%d%d)", "%1,%2"); if n == 0 then return s end end end
local rows = {
  { "1. Base damage", "The gem gives a range. Added damage is multiplied by the damage effectiveness of the gem, and then it joins the range.", big(baseMin) .. " to " .. big(baseMax), line(off, 'output[damageTypeMin.."Base"] = baseMin') },
  { "2. Increased", "PoB adds every \"increased\" and \"reduced\" together, one time.", string.format("x %.2f", inc), line(off, 'local inc = 1 + skillModList:Sum("INC", cfg, unpack(modNames)) / 100') },
  { "3. More", "Each \"more\" multiplies on its own: " .. table.concat(each, ", ") .. ".", string.format("x %.2f", more), line(off, 'local more = skillModList:More(cfg, unpack(modNames))') },
  { "4. The hit before the enemy", "Base, increased and more, with the modifiers for minimum or maximum damage only.", big(min) .. " to " .. big(max), line(off, "local min = ((baseMin * inc * more)") },
  { "5. Double and triple damage", "The chance for double or triple damage becomes one multiplier.", string.format("x %.2f", double), line(off, "output.ScaledDamageEffect = output.ScaledDamageEffect * (1 + output.DoubleDamageEffect") },
  { "6. The enemy", "Resistance after curse, exposure and penetration, times the damage that the enemy takes: shock, for example.", string.format("x %.2f", eff), line(off, "local effMult = (1 + takenInc / 100) * takenMore") },
  { "7. The average hit without a critical strike", "The middle of the range, times steps 5 and 6.", big(hit), line(off, "damageTypeHitAvg = damageTypeHitAvg * effMult") },
  { "8. The average critical strike", "PoB does the loop two times: first for a critical strike, then for a normal hit.", string.format("x %.2f = %s", o.CritMultiplier, big(crit)), line(off, "allMult = allMult * output.CritMultiplier") },
  { "9. The average hit", string.format("Normal and critical, in proportion to the critical strike chance of %.1f%%. The skill part \"Average DPS\" makes every third pulse a critical strike, and this chance includes it. The other damage types join here: %s.", chance * 100, big(other)), big(average), line(off, "output.AverageHit = totalHitAvg") },
  { "10. Chance to hit", "A spell always hits. An attack uses accuracy.", string.format("x %.2f", o.HitChance / 100), line(off, "output.AverageDamage = output.AverageHit * output.HitChance / 100") },
  { "11. Hits per second", "One use of Lightning Tendrils is one hit, so this is the cast speed. A skill with its own hit time uses HitSpeed here.", string.format("x %.2f", speed), line(off, "output.TotalDPS = output.AverageDamage *") },
  { "12. The skill part", "Some skills and skill parts multiply only the damage per second. The skill part \"Average DPS\" does not.", string.format("x %.2f", skill.skillData.dpsMultiplier or 1), line(off, "output.TotalDPS = output.AverageDamage *") },
}
local before = {
  { "CalcsTabClass:BuildOutput", "Classes/CalcsTab", "function CalcsTabClass:BuildOutput()", "Every change in PoB ends here. It works the build out two times: MAIN for the side bar, CALCS for the Calcs tab." },
  { "calcs.buildOutput", "Modules/Calcs", "function calcs.buildOutput(", "The order of the work: initEnv, perform, then Full DPS." },
  { "calcs.initEnv", "Modules/CalcSetup", "function calcs.initEnv(", "Collects every modifier: class, Configuration tab, tree, items, gems." },
  { "ConfigTabClass:BuildModList", "Classes/ConfigTab", "function ConfigTabClass:BuildModList()", "Turns each Configuration option into modifiers. The options are in Modules/ConfigOptions.lua." },
  { "parseMod", "Modules/ModParser", "local function parseMod(", "Turns the text of an item line into a modifier. A line that it cannot read does nothing." },
  { "calcs.buildActiveSkillModList", "Modules/CalcActiveSkill", "function calcs.buildActiveSkillModList(", "Gives one skill its own list: the build, the gem and its support gems." },
  { "calcs.perform", "Modules/CalcPerform", "function calcs.perform(", "Attributes, charges, buffs, auras, curses and exposure. Then defence, then offence." },
  { "calcs.offence", "Modules/CalcOffence", "function calcs.offence(", "The hit, the critical strike, the ailments, the cost and the damage per second." },
  { "calcDamage", "Modules/CalcOffence", "local function calcDamage(", "One damage type of one hit, with conversion." },
}
local out = {}
local function add(t) out[#out + 1] = t end
add("# How PoB works out one hit"); add("")
add("PoB v2.69.1, builds/practice/level-92.xml, against a Pinnacle boss. `bash tools/engine/run.sh tools/engine/one-hit.lua` writes this page. It works out Hit DPS from the parts, and it stops when its result is not the result of PoB."); add("")
add("## The way to the hit"); add(""); add("| Function | Where | What it does |"); add("|---|---|---|")
for _, b in ipairs(before) do add("| " .. b[1] .. " | " .. line(b[2], b[3]) .. " | " .. b[4] .. " |") end
add(""); add("## The hit, in order"); add("")
add("The numbers are for lightning damage. Every damage type does the same steps on its own."); add("")
add("| Step | What PoB does | Here | Where |"); add("|---|---|---|---|")
for _, r in ipairs(rows) do add("| " .. table.concat(r, " | ") .. " |") end
add(""); add("Result: " .. big(o.TotalDPS) .. " Hit DPS."); add("")
add("## What this shows a learner"); add("")
add("- \"Increased\" is one sum, so each new line of it is worth less than the last. \"More\" is a new multiplier each time.")
add("- Shock, exposure and curses are in step 6, so they multiply everything before them.")
add("- Critical strike chance and multiplier work together in step 9. One without the other is worth little.")
add("- The Configuration tab is read before the hit. A wrong tick can change any step from 2 to 11, and nothing on the screen says so.")
add(""); add("## Read a modifier"); add("")
add("A skill asks its list for a modifier by name, in src/Classes/ModStore.lua: Sum(\"BASE\") for added numbers, Sum(\"INC\") for increased and reduced, More for more and less, Flag for yes or no, Override for a fixed value.")
local f = assert(io.open(aob .. "/docs/pob-map/one-hit.md", "w")); f:write(table.concat(out, "\n") .. "\n"); f:close()
print("ONE HIT READY")
