-- Writes the SSF part of builds/README.md from tools/ssf/defs.lua and from the numbers that PoB shows. tools/ssf/check.lua calls it.
-- The part starts at the line MARK. tools/builds/table.lua keeps everything from that line on.
return function(list, L, benchFrom)
  local MARK = "# SSF stage builds"
  local out = {}
  local function add(...) out[#out + 1] = select("#", ...) == 1 and (...) or string.format(...) end
  local function big(v) local s = string.format("%.0f", v); while true do local n; s, n = s:gsub("^(-?%d+)(%d%d%d)", "%1,%2"); if n == 0 then return s end end end
  local boss = { None = "a normal enemy", Pinnacle = "a Pinnacle boss" }
  add(MARK); add("")
  add("`bash tools/ssf/make.sh` makes the nine builds in builds/ssf/, their numbers and this part. Do not write here by hand: change tools/ssf/defs.lua.")
  add("`bash tools/builds/check.sh` loads the nine codes in a new engine and compares them with this part. It must print STAGES READY, then BUILDS READY.")
  add("She is the SSF course character of docs/SSF.md: a Witch, and a Necromancer after the first Labyrinth. Each tree is a tree of builds/source/ssf-guide.xml, but ssf-95 is a real character.")
  add(""); add("## The stages"); add("")
  add("| Build | Level | Where she is | Level of the area | Resistance penalty | Enemy in PoB | Tree of the guide |"); add("|---|---|---|---|---|---|---|")
  for _, b in ipairs(list) do local d = b.def; add("| %s | %d | %s | %d | %d%% | %s | %s |", d.id, d.level, d.where, b.area, d.config.resistancePenalty, boss[d.config.enemyIsBoss], (d.tree:gsub("%^%d", ""))) end
  add(""); add("## The eight numbers of a minion build"); add("")
  add("The damage of all minions is the Combined DPS of one minion, times the minion limit. PoB shows these two numbers, and not the product.")
  add("For ssf-12 the limit is 20 spirits. She has fewer at one time in a fight, because each cast makes one and it lasts some seconds.")
  add("The lowest maximum hit leaves out chaos. The last column is the cost of the main skill each second, against what pays for it.")
  add("")
  add("| Build | Main skill, gem level | Combined DPS of one | Minion limit | Damage of all minions | Chance to poison | Life | Effective hit pool | Lowest maximum hit | Fire, cold, lightning, chaos | Cost and regeneration, each second |")
  add("|---|---|---|---|---|---|---|---|---|---|---|")
  for _, b in ipairs(list) do
    local n = b.now
    add("| %s | %s, %d | %s | %d | %s | %.0f%% | %s | %s | %s | %d, %d, %d, %d | %.1f and %.1f %s |", b.def.id, b.minion.skill, n.gemLevel, big(n.one), n.limit, big(n.all), n.poisonChance, big(n.life), big(n.hitPool), big(n.lowestHit),
      n.fire, n.cold, n.lightning, n.chaos, n.cost, n.pays, n.blood == 1 and "life" or "mana")
  end
  add(""); add("Two more rows for a swap sheet: the life of one minion and its lowest elemental resistance."); add("")
  add("| Build | Minion | Life of one minion | Lowest elemental resistance |"); add("|---|---|---|---|")
  for _, b in ipairs(list) do add("| %s | %s | %s | %d%% |", b.def.id, b.minion.name, big(b.now.minionLife), b.now.minionResist) end
  add(""); add("## The cause of each Configuration tick"); add("")
  add("Every stage sets two options. The enemy is a normal enemy in the story and a Pinnacle boss from level 70. The resistance penalty is that of her act: 0% before the end of Act 5, -30% after it, and -60% after Act 10.")
  local any
  for _, b in ipairs(list) do for _, k in ipairs(L.sorted(b.ticks)) do any = true; add("- %s: %s = %s. %s", b.def.id, k, tostring(b.ticks[k]), b.def.why[k][2]) end end
  if not any then add("No stage has another tick. The options that her build can cause are in docs/plan/ssf-README.md, and the lessons set them one at a time.") end
  add(""); add("## The items and their sources"); add("")
  add("\"First level\" is the first level at which she can have the item: the level of its area, or the level that the item needs. An item level is at most 2 above the area.")
  for _, b in ipairs(list) do
    add(""); add("### %s", b.def.id); add(""); add("| Slot | Item | Item level | Source | Area | First level | How she gets it |"); add("|---|---|---|---|---|---|---|")
    for _, i in ipairs(b.items) do
      local how = i.s.text
      if i.bench then how = how .. " Bench: \"" .. i.bench .. "\", " .. benchFrom[i.bench][2] .. "." end
      add("| %s | %s | %d | %s | %s | %d | %s |", i.slot, (i.item.name:gsub("|", "/")), i.item.itemLevel or 0, i.kind, i.place, i.first, how)
    end
  end
  local path = L.aob .. "/builds/README.md"
  local f = assert(io.open(path)); local page = f:read("*a"); f:close()
  local at = page:find("\n" .. MARK .. "\n", 1, true)
  page = (at and page:sub(1, at) or page .. "\n") .. table.concat(out, "\n") .. "\n"
  f = assert(io.open(path, "w")); f:write(page); f:close()
end
