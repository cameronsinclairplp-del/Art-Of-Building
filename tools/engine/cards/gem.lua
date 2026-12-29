-- The card of one gem that changes its level, or of a new main skill: ["card", "gem", names, from, to].
-- names is a list of gems, and an empty list is the gem of the main skill. from and to are the changes of two positions of the control: where the numbers start, and where they go.
-- Each reading here is the start with one part changed. So a part shows what moves on the way from the start to the new position.
-- 1. One gem, another level (level): parts has one entry for each line that is different at the new level: from and to are the line at both levels, and with is what is different when only this line changes.
--    The engine does that with a copy of the row of the old level in PoB's table of the gem, with one number of the new level in it.
-- 2. Several gems, another level (levels): parts has one entry for each gem.
-- 3. Another main skill (main): old and new are the two skills. Each one has its gem, its minion, now (all its numbers), bare (its numbers with no support gem) and its support gems, each with without.
-- to is every number at the new position, as what differs from now.
return function(E)
  local function mainGem() return build.calcsTab.mainEnv.player.mainSkill.activeEffect.srcInstance end
  local function find(name)
    for _, group in ipairs(build.skillsTab.socketGroupList) do for _, gem in ipairs(group.gemList) do if gem.nameSpec == name then return gem, group end end end
    error("no gem: " .. tostring(name))
  end
  local function groupOf(gem) for _, group in ipairs(build.skillsTab.socketGroupList) do for _, g in ipairs(group.gemList) do if g == gem then return group end end end end
  local function change(steps) for _, step in ipairs(steps or {}) do E.change(step) end end
  local function setLevel(gem, level) gem.level = level; build.skillsTab:ProcessSocketGroup(groupOf(gem)); E.refresh() end
  -- The level that PoB uses: the level of the gem, and what items and the tree add to it.
  local function real(gem) return (gem.displayEffect or gem).level end

  -- The two levels of a gem, line by line.
  local function byLine(gem, from, to)
    local effect = gem.gemData.grantedEffect
    setLevel(gem, to); local high = real(gem); local goal = E.reading()
    setLevel(gem, from); local at = real(gem); local now = E.reading()
    local old, row = assert(effect.levels[at], "no level " .. at), assert(effect.levels[high], "no level " .. high)
    -- Every number of the two rows as the last number that PoB uses. Then one number can change without the others.
    local function plain(row, level)
      local fixed = {}; for _, c in ipairs(effect.constantStats or {}) do fixed[c[1]] = (fixed[c[1]] or 0) + c[2] end
      local all, out, kinds = calcLib.buildSkillInstanceStats({ level = level, quality = 0 }, effect), {}, {}
      for k, v in pairs(row) do out[k] = v end
      for i, stat in ipairs(effect.stats) do if type(row[i]) == "number" then out[i] = (all[stat] or 0) - (fixed[stat] or 0) end; kinds[i] = 1 end
      out.statInterpolation = kinds; return out
    end
    local a, b = plain(old, at), plain(row, high)
    -- The text of the gem with a row in place of the old one: its cost, cast time and critical strike chance, then its lines.
    local HEAD = { "Cost: ", "Reservation: ", "Cooldown Time: ", "Attack Speed: ", "Attack Time: ", "Attack Damage: ", "Critical Strike Chance: ", "Effectiveness of Added Damage: ", "Cost & Reservation Multiplier: " }
    local function text(row)
      effect.levels[at] = row
      local tip, out, said = new("Tooltip"):Tooltip(), {}, E.card("group", gem)
      LoadModule("Classes/GemTooltip").AddGemTooltip(tip, build, gem)
      for _, l in ipairs(tip.lines) do local t = l.text and StripEscapes(l.text) or ""; for _, h in ipairs(HEAD) do if t:sub(1, #h) == h then out[#out + 1] = t end end end
      for _, l in ipairs(said) do out[#out + 1] = l end
      effect.levels[at] = old; return out
    end
    local function with(row) effect.levels[at] = row; E.refresh(); local r = E.reading(); effect.levels[at] = old; return r end
    local function copy(changes) local mix = {}; for k, v in pairs(a) do mix[k] = v end; for _, k in ipairs(changes) do mix[k] = b[k] end; return mix end
    local was = text(a)
    -- The line of the old text that is gone with this row, and the line that is new. A line can also have no partner: "+0.2 metres to radius" does not exist at level 1.
    local function changed(is)
      local function first(x, y) for _, l in ipairs(x) do local there; for _, m in ipairs(y) do there = there or l == m end; if not there then return l end end end
      return first(was, is), first(is, was)
    end
    local units, byText, keys = {}, {}, {}
    for k in pairs(b) do if k ~= "statInterpolation" then keys[#keys + 1] = k end end
    table.sort(keys, function(x, y) if type(x) == type(y) then return x < y end return type(x) == "number" end)
    for _, k in ipairs(keys) do
      if type(b[k]) == "table" and E.differs(a[k] or {}, b[k]) or type(b[k]) ~= "table" and a[k] ~= b[k] then
        -- Which line of the text does this number change? Two numbers can stand in one line, such as "99 to 148".
        local x, y = changed(text(copy({ k })))
        local id = k == "levelRequirement" and "level" or x or y or tostring(k)
        if not byText[id] then byText[id] = { keys = {}, id = id, line = x or y }; units[#units + 1] = byText[id] end
        table.insert(byText[id].keys, k)
      end
    end
    local out = {}
    for _, u in ipairs(units) do
      local mix = copy(u.keys); local d = E.differs(now, with(mix)) or false
      if u.id == "level" then out[#out + 1] = { kind = "level", from = a.levelRequirement, to = b.levelRequirement, with = d }
      elseif u.line then local x, y = changed(text(mix)); out[#out + 1] = { from = x, to = y, with = d }
      -- A number with no line in the text of the gem has its place only when it moves something.
      elseif d then out[#out + 1] = { kind = tostring(effect.stats[u.keys[1]] or u.id), with = d } end
    end
    -- The proof that no part is missing: all of them together are the new level.
    effect.levels[at] = b; E.refresh(); local all = E.reading(); effect.levels[at] = old; E.refresh()
    return now, goal, out, all
  end

  -- The main skill as it stands: its numbers, its numbers without support gems, and each support gem alone.
  local function skill()
    local now, gem = E.reading(), mainGem()
    local group = groupOf(gem)
    local out = { name = now.skill, minion = now.minion and now.minion.name or nil, level = gem.level, quality = gem.quality, slot = group.slot, lines = E.card("group", gem), gems = {} }
    local names, helpers = {}, {}
    for _, s in ipairs(build.calcsTab.mainEnv.player.mainSkill.effectList) do if s.srcInstance and s.srcInstance ~= gem then helpers[#helpers + 1] = s.srcInstance; names[#names + 1] = s.srcInstance.nameSpec end end
    for _, g in ipairs(helpers) do g.enabled = false end; build.skillsTab:ProcessSocketGroup(group); E.refresh()
    local bare = E.reading()
    for _, g in ipairs(helpers) do g.enabled = true end; build.skillsTab:ProcessSocketGroup(group); E.refresh()
    if #names > 0 then
      for _, g in ipairs(E.card("group", names).gems) do
        local mine; for _, s in ipairs(g.supports or {}) do mine = mine or s == out.name end
        if mine and g.slot == out.slot then g.changed = nil; out.gems[#out.gems + 1] = g end
      end
    end
    return out, now, bare
  end

  return function(names, from, to)
    local isMain; for _, list in ipairs({ from or {}, to or {} }) do for _, step in ipairs(list) do isMain = isMain or step[1] == "main" end end
    if isMain then
      -- A position with no change has the main skill of the build.
      local own = E.reading().skill
      local function go(steps) if #(steps or {}) == 0 then E.main(own) else change(steps) end end
      go(from); local old, a, bareA = skill()
      go(to); local new, b, bareB = skill()
      old.bare, new.now, new.bare = E.differs(a, bareA) or false, E.differs(a, b) or false, E.differs(a, bareB) or false
      return { what = "main", now = a, to = new.now, old = old, new = new }
    end
    local gems = {}; for i, n in ipairs(names) do gems[i] = find(n) end
    if #gems == 0 then gems[1] = mainGem() end
    local first = {}; for i, g in ipairs(gems) do first[i] = g.level end
    change(from); local a = {}; for i, g in ipairs(gems) do a[i] = g.level end
    for i, g in ipairs(gems) do setLevel(g, first[i]) end
    change(to); local b = {}; for i, g in ipairs(gems) do b[i] = g.level end
    for i, g in ipairs(gems) do setLevel(g, a[i]) end
    -- The other gems that the control moves too stay at the new position, so that only the gems of this card differ.
    if #gems == 1 then
      local g = gems[1]; local group = groupOf(g)
      local now, goal, parts, all = byLine(g, a[1], b[1])
      return { what = "level", name = g.nameSpec, support = g.gemData.grantedEffect.support and true or false, slot = group.slot, from = a[1], level = b[1], now = now, to = E.differs(now, goal) or false, all = E.differs(now, all) or false, parts = parts, minion = now.minion and now.minion.name or nil }
    end
    local now, parts = E.reading(), {}
    for i, g in ipairs(gems) do
      local was = E.card("group", g); setLevel(g, b[i])
      parts[i] = { name = g.nameSpec, support = g.gemData.grantedEffect.support and true or false, slot = groupOf(g).slot, from = a[i], to = b[i], lines = was, linesTo = E.card("group", g), with = E.differs(now, E.reading()) or false }
      setLevel(g, a[i])
    end
    for i, g in ipairs(gems) do setLevel(g, b[i]) end
    return { what = "levels", now = now, to = E.differs(now, E.reading()) or false, parts = parts }
  end
end
