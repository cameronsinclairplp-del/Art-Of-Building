-- The card of the gems of a socket group: ["card", "group", { "Minion Life" }]. The names are the gems that a control changes, and they are in at this point of the run.
-- now: the numbers with every gem in. Each entry of gems has one gem of the same group: its level, its lines as PoB writes them, and without: what is different with only that gem out.
-- supports: the skills that PoB links a support gem with. A support gem that does not help the main skill has own: what it gives to the first skill that it helps, with that skill as the main skill.
-- A support gem that only an item gives is no gem of the group, so the card leaves it out.
-- With one gem of PoB in place of the names, the answer is only the lines of that gem. The card "gem" asks for them.
-- swaps is a list of changes for one gem that goes in for another: { { "swapGem", "Vile Toxins", "Minion Damage", 20, 20 } }. Each one gives an entry of left: the gem that goes out, with now and without of its own.
return function(E)
  -- The gems of the list, and every group that holds one of them.
  local function find(names)
    local want, groups, seen = {}, {}, {}
    for _, n in ipairs(names) do want[n] = true end
    for _, group in ipairs(build.skillsTab.socketGroupList) do
      local has
      for _, gem in ipairs(group.gemList) do if want[gem.nameSpec] then has = true; seen[gem.nameSpec] = true end end
      if has then groups[#groups + 1] = group end
    end
    for _, n in ipairs(names) do assert(seen[n], "no gem: " .. n) end
    return want, groups
  end
  -- The lines that PoB writes for what a gem does. In the text of PoB they stand in a block of their own, in the colour of a magic item, or in red when PoB does not count them.
  -- PoB cuts a long sentence into two lines, and the second one has no colour. Here it is one line again.
  local function lines(gem)
    local tip = new("Tooltip"):Tooltip(); LoadModule("Classes/GemTooltip").AddGemTooltip(tip, build, gem)
    local out, head = {}, true
    for _, l in ipairs(tip.lines) do
      if not l.text then head = false
      elseif l.text:find("Level: ", 1, true) then head = true
      elseif not head then
        if l.text:sub(1, #colorCodes.MAGIC) == colorCodes.MAGIC or l.text:sub(1, #colorCodes.UNSUPPORTED) == colorCodes.UNSUPPORTED then out[#out + 1] = StripEscapes(l.text)
        elseif #out > 0 and not l.text:find("^^") then out[#out] = out[#out] .. " " .. StripEscapes(l.text) end
      end
    end
    return out
  end
  -- Which skills a gem helps, by the names of PoB. effectList has only the support gems that PoB lets work: supportList also has the ones that cannot help the skill.
  local function helps(group, gem)
    local out = {}
    for _, skill in ipairs(group.displaySkillList or {}) do
      for _, s in ipairs(skill.effectList or {}) do if s.srcInstance == gem then out[#out + 1] = skill.activeEffect.grantedEffect.name; break end end
    end
    return out
  end
  -- One gem out or in, and not another gem with the same name: she can have Faster Attacks in two items.
  local function put(group, gem, on) gem.enabled = on; build.skillsTab:ProcessSocketGroup(group); E.refresh() end
  -- What is different with only this gem out.
  local function without(now, group, gem) put(group, gem, false); local d = E.differs(now, E.reading()) or false; put(group, gem, true); return d end
  local function entry(group, gem)
    local d = gem.gemData.grantedEffect
    local level = d.levels[(gem.displayEffect or gem).level] or {}
    return { name = gem.nameSpec, level = gem.level, quality = gem.quality, support = d.support and true or false, slot = group.slot,
      cost = level.manaMultiplier and level.manaMultiplier + 100 or nil, lines = lines(gem), supports = d.support and helps(group, gem) or nil }
  end
  local function has(list, name) for _, x in ipairs(list or {}) do if x == name then return true end end return false end
  return function(names, swaps)
    if names.nameSpec then return lines(names) end
    -- came: the gem that a swap brings. Another gem with that name is not a part of the change.
    local left, came = {}, {}
    for _, step in ipairs(swaps or {}) do
      local _, groups = find({ step[2] })
      for _, gem in ipairs(groups[1].gemList) do
        if gem.nameSpec == step[2] then local e = entry(groups[1], gem); e.now = E.reading(); put(groups[1], gem, false); e.without = E.reading(); put(groups[1], gem, true); left[#left + 1] = e; came[gem] = true end
      end
      E.change(step)
    end
    local now = E.reading()
    local want, groups = find(names)
    local new = {}; for gem in pairs(came) do new[gem.nameSpec] = true end
    local function changes(gem) return want[gem.nameSpec] and (not new[gem.nameSpec] or came[gem]) or false end
    local out = { now = now, main = now.skill, gems = {} }
    local at = {}
    for _, l in ipairs(left) do l.without = E.differs(now, l.without) or false; l.now = E.differs(now, l.now) or false end
    if #left > 0 then out.left = left end
    for _, group in ipairs(groups) do
      local skills, changed = {}, false
      for _, gem in ipairs(group.gemList) do
        if changes(gem) and gem.gemData.grantedEffect.support then changed = true elseif changes(gem) then skills[#skills + 1] = gem.nameSpec end
      end
      for _, gem in ipairs(group.gemList) do
        if gem.enabled and gem.gemData then
          local e = entry(group, gem)
          -- With a support gem of the list, every support gem of the group has its place. With a skill gem alone, only the support gems that help it.
          local mine = changes(gem)
          if e.support and not mine then mine = changed; for _, s in ipairs(skills) do mine = mine or has(e.supports, s) end end
          if mine then
            e.without = without(now, group, gem); e.changed = changes(gem) or nil
            out.gems[#out.gems + 1] = e; at[#at + 1] = { group, gem }
          elseif not e.support and changed then out.skills = out.skills or {}; out.skills[#out.skills + 1] = e.name end
        end
      end
    end
    -- What a support gem gives to a skill that is not the main skill: only the numbers that differ, from (with the gem) and to (without it).
    -- These readings come last, because each one makes that skill the main skill.
    local function only(a, d)
      local t = {}
      for k, v in pairs(d) do if type(v) == "table" then t[k] = only(a[k] or {}, v) else t[k] = a[k] end end
      return t
    end
    local function own()
      local r = E.reading(); local m = r.minion or {}
      return { minion = { life = m.life, hitDps = m.hitDps, combinedDps = m.combinedDps, limit = m.limit, poisonChance = m.poisonChance }, hitDps = r.hitDps, side = r.side, minionSide = r.minionSide }, m.name
    end
    for i, e in ipairs(out.gems) do
      if e.support and not has(e.supports, now.skill) then
        for _, skill in ipairs(e.supports) do
          E.main(skill)
          local a, name = own(); put(at[i][1], at[i][2], false); local d = E.differs(a, (own())); put(at[i][1], at[i][2], true)
          if d then e.own = { skill = skill, minion = name, from = only(a, d), to = d }; break end
        end
      end
    end
    return out
  end
end
