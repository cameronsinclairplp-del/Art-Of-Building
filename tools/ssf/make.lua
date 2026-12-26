-- Makes the stage builds in builds/ssf/ from tools/ssf/defs.lua. STAGES="ssf-12 ssf-24" makes only these.
local aob = os.getenv("AOB")
local L = dofile(aob .. "/tools/builds/lib.lua"); local E = L.E
dofile(aob .. "/tools/ssf/parts.lua")(L)
local want = os.getenv("STAGES")

-- PoB needs the name of the skill that the minions use. Without it PoB takes the first one: for a Sentinel of Absolution that is its weapon attack.
local function minionSkill(group, name)
  if not name then return end
  E.refresh()
  for i, s in ipairs(build.calcsTab.mainEnv.minion.activeSkillList) do
    if s.activeEffect.grantedEffect.name == name then group.gemList[1].skillMinionSkill = i; group.gemList[1].skillMinionSkillCalcs = i; return E.refresh() end
  end
  error("the minion has no skill called " .. name)
end
for _, def in ipairs((dofile(aob .. "/tools/ssf/defs.lua")(L))) do
  if not want or (" " .. want .. " "):find(" " .. def.id .. " ", 1, true) then
    if def.load then L.source(def)
    else
      L.blank(def.level)
      local nodes, masteries = L.sourceTree("ssf-guide", def.tree)
      L.tree("Necromancer", nodes, masteries)
      L.gems(def.gems)
      local wear = {}
      for slot, s in pairs(def.wear()) do wear[slot] = s.item end
      L.wear(wear); L.sockets(); E.refresh()
      if def.jewels then
        local set = {}
        for id, s in pairs(def.jewels()) do set[id] = s.item end
        L.jewels(set)
        -- The points of a cluster jewel exist only after its jewel is in, so the tree is read once more.
        if def.clusters then L.tree("Necromancer", nodes, masteries); build.spec:BuildClusterJewelGraphs() end
      end
      for i, g in ipairs(def.gems) do if g.main then minionSkill(build.skillsTab.socketGroupList[i], g.minionSkill) end end
      for _, id in ipairs(def.spectres or {}) do assert(data.minions[id], "no spectre: " .. id); table.insert(build.spectreList, id) end
      -- A flask works for a few seconds only, so every flask is off.
      for slot, s in pairs(build.itemsTab.slots) do if slot:find("^Flask") then s.active = false; if build.itemsTab.activeItemSet[slot] then build.itemsTab.activeItemSet[slot].active = false end end end
      L.config(def.config)
    end
    L.saveTo(aob .. "/builds/ssf/" .. def.id .. ".xml", "SSF course character, level " .. def.level .. ": " .. def.where .. ". Made by a script from PoB data.")
    local m = E.minion()
    print(L.line(def.id))
    print(string.format("   %s lvl %s: hit %.1f poison %.1f combined %.1f x %d = %.0f, speed %.2f, poison chance %.0f, life %d res %d/%d/%d/%d, cost life %.1f/%.1f", m.name, m.gemLevel, m.hitDps, m.poisonDps, m.combinedDps, m.limit, m.all, m.hitsPerSecond, m.poisonChance, m.life, m.resist.fire, m.resist.cold, m.resist.lightning, m.resist.chaos, m.lifeCostPerSecond, m.lifeRegenPerSecond))
  end
end
