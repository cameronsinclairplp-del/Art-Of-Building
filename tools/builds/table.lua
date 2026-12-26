-- Writes builds/README.md from defs.lua and from the numbers that PoB shows. check.lua calls it.
return function(list, L)
  local prices = dofile(L.aob .. "/tools/builds/prices.lua")
  local out = {}
  local function add(...) out[#out + 1] = string.format(...) end
  local function big(v) local s = string.format("%.0f", v); while true do local n; s, n = s:gsub("^(-?%d+)(%d%d%d)", "%1,%2"); if n == 0 then return s end end end
  local names = { TotalDPS = "Hit DPS", TotalDotDPS = "Total DoT DPS" }
  add("# Practice builds")
  add("")
  add("`bash tools/builds/make.sh` makes all 14 builds, their numbers and this page. Do not write here by hand: change tools/builds/defs.lua.")
  add("`bash tools/builds/check.sh` loads the 14 codes in a new engine and compares them with this page. It must print BUILDS READY.")
  add("")
  add("Folders: builds/practice/ holds the 14 builds, builds/cases/ the ten real characters, builds/ssf/ the nine stages of the SSF course character, and builds/source/ the start points.")
  add("")
  add("## What each build is for")
  add("")
  add("| Build | Level | Class | What it is for | Cost level | Unique items, in divine |")
  add("|---|---|---|---|---|---|")
  for _, b in ipairs(list) do
    local total, none = 0, {}
    local function read(xml) xml = xml:gsub("&apos;", "'"); for name in xml:gmatch("Rarity: UNIQUE\n([^\n]+)") do if prices[name] then total = total + prices[name] else none[#none + 1] = name end end end
    local f = io.open(L.aob .. "/builds/practice/" .. b.def.id .. ".xml"); read(f:read("*a")); f:close()
    local price = total == 0 and "none" or string.format("%.1f", total)
    if #none > 0 then price = price .. " (no price for " .. table.concat(none, ", ") .. ")" end
    add("| %s | %d | %s | %s | %s | %s |", b.def.id, b.def.level, b.def.class or "Elementalist", b.def.purpose, b.def.cost, price)
  end
  add("")
  add("The price of the unique items is from poe.ninja, league Covens, 23/12/2026. The price of a rare item is not in any list, so the cost level is a judgement. Price the rare items on the trade site before an exam.")
  add("")
  add("## The eight numbers")
  add("")
  add("The damage is against a Pinnacle boss, but at level 1 it is against a normal enemy. The lowest maximum hit leaves out chaos. The last column is the lowest elemental maximum hit, which the exams use.")
  add("")
  add("| Build | Damage | Hits per second | Critical strike chance | Life and energy shield | Effective hit pool | Lowest maximum hit | Fire, cold, lightning, chaos | Mana cost and regeneration, each second | Lowest elemental maximum hit |")
  add("|---|---|---|---|---|---|---|---|---|---|")
  for _, b in ipairs(list) do
    local n = b.now
    add("| %s | %s %s | %.2f | %.1f%% | %s and %s | %s | %s | %d, %d, %d, %d | %.1f and %.1f | %s |", b.def.id, big(n.damage), names[b.def.stat], n.rate, n.crit, big(n.life), big(n.energyShield), big(n.hitPool), big(n.lowestHit),
      n.fire, n.cold, n.lightning, n.chaos, n.manaCost, n.manaRegen, big(n.lowestElemental))
  end
  add("")
  add("## One good choice")
  add("")
  for _, b in ipairs(list) do if b.def.choice then add("- **%s**: %s", b.def.id, b.def.choice) end end
  add("")
  add("## The cause of each Configuration tick")
  add("")
  add("Every build also sets the boss and the resistance penalty. A build that is not here has no tick.")
  local labels = {}
  for _, v in pairs(build.configTab.varControls or {}) do end
  for _, o in ipairs(LoadModule("Modules/ConfigOptions")) do if o.var and o.label then labels[o.var] = o.label:gsub("%^x%x%x%x%x%x%x", ""):gsub("%^%d", ""):gsub("[:?]%s*$", "") end end
  for _, b in ipairs(list) do
    local keys = {}
    for k in pairs(b.def.config) do if b.def.why[k] then keys[#keys + 1] = k end end
    table.sort(keys)
    if #keys > 0 then
      add(""); add("### %s", b.def.id); add(""); add("| Option | Value | Cause |"); add("|---|---|---|")
      for _, k in ipairs(keys) do
        local v = b.ticks[k]
        add("| %s | %s | %s |", labels[k] or k, v == true and "on" or tostring(v), b.def.why[k][2])
      end
    end
  end
  -- tools/ssf/table.lua writes the part after this line, so keep it.
  local f = assert(io.open(L.aob .. "/builds/README.md")); local before = f:read("*a"); f:close()
  local ssf = before:find("\n# SSF stage builds\n", 1, true)
  f = assert(io.open(L.aob .. "/builds/README.md", "w")); f:write(table.concat(out, "\n") .. "\n" .. (ssf and before:sub(ssf) or "")); f:close()

  -- marking/repairs.md: the fault and the repair of the three broken builds. The learner does not see it before he answers.
  out = {}
  local now = {}
  for _, b in ipairs(list) do now[b.def.id] = b.now end
  local good = now["level-92"]
  add("# The three builds to repair")
  add("")
  add("For the marker only. tools/builds/make.sh writes this page. Each build is level-92 with one fault. After the repair it has the numbers of level-92 again.")
  local function row(name, key, id) add("| %s | %s | %s |", name, big(now[id][key]), big(good[key])) end
  local function part(id, fault, signs, repair, rows)
    add(""); add("## %s", id); add(""); add("- Fault: %s", fault); add("- How he can see it: %s", signs); add("- Repair: %s", repair); add("")
    add("| Number | With the fault | After the repair |"); add("|---|---|---|")
    for _, r in ipairs(rows) do row(r[1], r[2], id) end
  end
  part("repair-damage", "Controlled Destruction Support is in the main link of a critical strike build. It takes away most of the critical strike chance.",
    "The critical strike chance is low, but the tree and the items are full of critical strike modifiers.",
    "Put Increased Critical Damage Support in place of Controlled Destruction Support.",
    { { "Hit DPS", "damage" }, { "Critical strike chance, %", "crit" } })
  part("repair-mana", "Zealotry is on beside Wrath. Each of them reserves half of the mana, so the unreserved mana is below 0 and she cannot use Lightning Tendrils.",
    "PoB shows unreserved mana below 0. The regeneration is still larger than the cost, and Hit DPS is higher than before, so those two numbers hide the fault.",
    "Put Arctic Armour in place of Zealotry. To switch Zealotry off also lets her pay, but then she has less defence than level-92.",
    { { "Unreserved mana", "manaLeft" }, { "Hit DPS", "damage" } })
  part("repair-defence", "The boots have Strength in place of fire resistance, so fire resistance is under the maximum.",
    "The fire maximum hit is much lower than cold and lightning. The Strength does nothing, because she already has enough.",
    "Put fire resistance on the boots in place of Strength.",
    { { "Fire resistance, %", "fire" }, { "Fire maximum hit", "fireHit" }, { "Lowest elemental maximum hit", "lowestElemental" } })
  f = assert(io.open(L.aob .. "/marking/repairs.md", "w")); f:write(table.concat(out, "\n") .. "\n"); f:close()
end
