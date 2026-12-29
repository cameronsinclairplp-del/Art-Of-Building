-- The side bar, row by row, as PoB draws it, with the top bar, the boxes under "Main Skill:" and the warnings. Every change gives this back.
-- Two tabs have boxes of PoB for the skill: the side bar and Calcs. H.box reads one, and H.choose uses it, through its own function.
function H.box(name, c, label)
  local e = { name = name, label = H.plain(label):gsub(":%s*$", ""), on = H.call(c.enabled, c) ~= false }
  if c.list then
    e.type, e.at, e.list, e.keys = "list", c.selIndex, {}, {}
    for k, l in ipairs(c.list) do
      e.list[k] = H.plain(type(l) == "table" and l.label or l); e.keys[k] = type(l) == "table" and l.buffMode or e.list[k]
      if name == "mainSocketGroup" then -- a group holds more than one skill: "|Arc|Frostblink|"
        local g, names = build.skillsTab.socketGroupList[k], "|"
        for _, s in ipairs(g and g.displaySkillList or {}) do names = names .. s.activeEffect.grantedEffect.name .. "|" end
        e.keys[k] = names
      end
    end
  elseif c.SetText then e.type, e.value = "number", tonumber(c.buf)
  else e.type, e.value = "check", c.state and true or false end
  return e
end
function H.choose(c, v)
  if c.list then assert(c.list[v], "PoB has no such choice"); c.selIndex = v; c.selFunc(v, c.list[v])
  elseif c.SetText then c:SetText(v and string.format("%d", v) or "", true)
  else c.state = v; c.changeFunc(v) end
end

-- The numbers at the top of the panel. At the import, first keeps every number of her and of her minion.
local first
local function numbers(o)
  local t = {}
  for k, v in pairs(o or {}) do
    if type(v) == "number" then t[k] = v
    elseif type(v) == "table" and (k == "MainHand" or k == "OffHand") then for c, n in pairs(v) do if type(n) == "number" then t[k .. "." .. c] = n end end end
  end
  return t
end
local function actors() local e = build.calcsTab.mainEnv; return { player = e.player, minion = e.minion } end
local function keep() local a = actors(); first = { player = numbers(a.player.output), minion = a.minion and numbers(a.minion.output) } end
H.onLoad[#H.onLoad + 1] = keep

-- The words of a question for a number: PoB's own label, or the same words in full. PoB writes "Crit Chance", and a question can say "critical strike chance".
local SHORT = { { "[Mm]aximum [Hh]it", "Max Hit" }, { "[Cc]ritical [Ss]trike", "Crit" }, { "[Pp]hysical ([MmDd]a)", "Phys %1" }, { "[Rr]egeneration", "Regen" }, { "[Ee]ach [Ss]econd", "per second" } }
local ALSO = { ["the pool"] = "TotalEHP" }
local FILL = { "TotalDPS", "TotalEHP", "Life" } -- they stand there when the question names fewer than three
local names -- { text, the labels that it stands for }, the longest first
local dots = {}
local function learn()
  names = {}; local had = {}
  local function add(text, label, more) local k = text:lower(); if not had[k] then had[k] = true; names[#names + 1] = { k, label, more } end end
  local lists = { build.displayStats, build.minionDisplayStats }
  for _, l in ipairs(lists) do for _, d in ipairs(l) do if d.label then for w in d.label:gmatch("(%a+)%.") do dots[w] = true end end end end
  for _, l in ipairs(lists) do for _, d in ipairs(l) do if d.stat and d.label then add(d.label:gsub("(%a)%.", "%1"), d.label) end end end
  for _, l in ipairs(lists) do for _, d in ipairs(l) do if d.stat and d.label then
    local one = d.label:match("^Total (%a+)$"); if one then add(one, d.label) end -- "Read Life and Mana"
    for text, stat in pairs(ALSO) do if d.stat == stat then add(text, d.label) end end
  end end end
  -- Longer names of other things: a row of Calcs, a gem, a slot. "Skill Average Hit" is not Average Hit, and "Body Armour" is not Armour.
  for _, s in ipairs(build.calcsTab.sectionList) do for _, sub in ipairs(s.subSection) do for _, row in ipairs(sub.data) do if row.label then add(row.label:gsub("(%a)%.", "%1"), false) end end end end
  for _, g in pairs(build.data.gems) do if g.name:find(" ") then add(g.name, false) end end
  for name in pairs(build.itemsTab.slots) do add(name, false) end
  local by = {}; for _, n in ipairs(names) do by[#n[1]] = by[#n[1]] or {}; table.insert(by[#n[1]], n) end
  local sizes = {}; for k in pairs(by) do sizes[#sizes + 1] = k end; table.sort(sizes, function(a, b) return a > b end)
  names = {}; for _, k in ipairs(sizes) do for _, n in ipairs(by[k]) do names[#names + 1] = n end end
end
-- The numbers that the texts name, in their order: { label, whose number, in the question itself }.
local asks = {}
local function read(texts)
  if not names then learn() end
  local out, below, his, hers = {}, false, {}, {}
  for i, text in ipairs(texts) do
    local ask, t = i == #texts and i > 1, text:gsub("%b[]%b()", " ")
    for _, s in ipairs(SHORT) do t = t:gsub(s[1], s[2]) end
    for w in pairs(dots) do t = t:gsub(w .. "%.", w) end
    local low, taken, hit = t:lower(), {}, {}
    for _, n in ipairs(names) do
      local from = 1
      while true do
        local a, b = low:find(n[1], from, true); if not a then break end
        from = b + 1
        if not taken[a] and not taken[b] and not low:sub(a - 1, a - 1):match("%w") and not low:sub(b + 1, b + 1):match("%w") then
          for k = a, b do taken[k] = true end
          local one = not n[1]:find(" "); local before = low:sub(1, a - 1)
          -- Inside the quotes of an option or a modifier, the words are no number of the side bar.
          local open = before:match(".*()\226\128\156"); local shut = before:match(".*()\226\128\157")
          local inside = open and (not shut or shut < open) and not (open + 3 == a and low:sub(b + 1, b + 3) == "\226\128\157")
          local place = before:match("below $") or before:match("near $") -- "below Armour" says where to look
          if n[2] and not inside and not place and (ask or not one or t:sub(a, a):match("%u")) then hit[#hit + 1] = { at = a, stop = b, label = n[2] } end
        end
      end
    end
    table.sort(hit, function(x, y) return x.at < y.at end)
    -- Whose number: 'Hit DPS under "Minion:"', 'Under "Minion:", read ...', or 'Find the word "Minion:"' and then the numbers below it.
    local all, from = below, 1
    while true do
      local a, b = t:find("Minion:", from, true); if not a then break end
      from = b + 1
      local word = t:sub(1, a - 1):gsub("\226\128\156$", ""):match("(%a+) $")
      if word == "under" then local start = t:sub(1, a - 1):match(".*()[,.;] ") or 0; for _, h in ipairs(hit) do if h.at > start and h.stop < a then h.of = "minion" end end
      else for _, h in ipairs(hit) do if h.at > b then h.of = "minion" end end; if word ~= "Under" then below = true end end
    end
    for _, h in ipairs(hit) do
      if low:sub(1, h.at - 1):match("her own $") then h.of = "player" elseif not h.of and (all or his[h.label] and not hers[h.label]) then h.of = "minion" end
      if h.of == "minion" then his[h.label] = true elseif h.of == "player" then hers[h.label] = true end
      out[#out + 1] = { h.label, h.of, ask }
    end
  end
  return out
end

-- The row of PoB for a label. A label can stand in the list more than once, so the row that PoB shows now comes first.
local function value(d, out) local v = out[d.stat]; if d.childStat then v = type(v) == "table" and v[d.childStat] or nil end; return type(v) == "number" and v or nil end
local function row(label, who, by)
  local a = actors()[who]; if not a then return end
  local flags, best, rank = a.mainSkill.skillFlags, nil, 0
  for _, d in ipairs(who == "minion" and build.minionDisplayStats or build.displayStats) do
    if (by and d.stat == by and not d.childStat) or (not by and d.label == label) then
      local v = d.label and value(d, a.output)
      local fits = not d.hideStat
      for _, f in ipairs(type(d.flag) == "table" and d.flag or { d.flag }) do fits = fits and flags[f] end
      for _, f in ipairs(type(d.notFlag) == "table" and d.notFlag or { d.notFlag }) do fits = fits and not flags[f] end
      local shown = fits and v and ((d.condFunc and d.condFunc(v, a.output)) or (not d.condFunc and v ~= 0))
      local r = shown and 4 or fits and v and v ~= 0 and 3 or fits and 2 or 1
      if d.label and r > rank then best, rank = { d = d, v = v or 0, who = who }, r end
    end
  end
  if best and rank == 3 and not by then -- PoB can show the same number under another name: "Elemental Max Hit" becomes "Lightning Max Hit"
    local other, r = row(nil, who, best.d.stat); if r == 4 and not best.d.childStat then return other, 4 end
  end
  if rank > 1 then return best, rank end -- 1: PoB has this label for another kind of skill
end
local function find(label, who)
  if who then return (row(label, who)) end
  local a, r = row(label, "player"); if r == 4 then return a end
  local b, q = row(label, "minion"); if q == 4 then return b end
  return (r or 0) >= (q or 0) and a or b
end
-- The change since the import, as PoB writes a change: in per cent, or in the unit of the number.
local function change(d, now, was)
  local diff = now - was; if math.abs(diff) <= 0.001 or diff ~= diff or math.abs(diff) == math.huge then return end
  local s
  if d.compPercent and now ~= 0 and was ~= 0 and not d.fmt:find("%%", 1, true) then s = string.format("%+.1f%%", now / was * 100 - 100); if s:match("^[+-]0%.0%%$") then s = nil end end
  if not s then
    s = string.format("%+" .. d.fmt, diff * ((d.pc or d.mod) and 100 or 1))
    local n, rest = s:match("^([%+%-]?%d+%.%d+)(%D*)$"); if n then s = n:gsub("0+$", ""):gsub("%.$", "") .. rest end
    s = formatNumSep(s)
  end
  return s, ((d.lowerIsBetter and diff < 0) or (not d.lowerIsBetter and diff > 0)) and true or false
end
local function strip()
  if not first then keep() end
  local found, had = {}, {}
  local function add(r, ask)
    if not r then return end
    local key = r.who .. "/" .. r.d.stat .. "." .. (r.d.childStat or "")
    if had[key] then had[key].ask = had[key].ask or ask else r.ask, r.key = ask, r.d.stat .. (r.d.childStat and "." .. r.d.childStat or ""); had[key] = r; found[#found + 1] = r end
  end
  for _, m in ipairs(asks) do add(find(m[1], m[2]), m[3]) end
  -- Four at most: the numbers of the question itself, and then those of its steps.
  local room, out = 4, {}
  for _, r in ipairs(found) do if r.ask and room > 0 then r.stays, room = true, room - 1 end end
  for _, r in ipairs(found) do if not r.ask and room > 0 then r.stays, room = true, room - 1 end end
  local kept = {}; for _, r in ipairs(found) do if r.stays then kept[#kept + 1] = r end end
  for _, stat in ipairs(FILL) do
    if #kept >= 3 then break end
    local r, rank = row(nil, "player", stat)
    if rank ~= 4 then local m, q = row(nil, "minion", stat); if q == 4 then r = m end end -- a minion skill of hers has no Hit DPS of its own
    local n = #found; add(r); if #found > n then kept[#kept + 1] = r end
  end
  local head; for _, l in ipairs(build.controls.statBox.list) do if l[1] and not l[2] and l.height == 18 then head = H.plain(l[1]); break end end
  for i, r in ipairs(kept) do
    local d = r.d; local was = first[r.who] and (first[r.who][r.key] or 0)
    local e = { name = d.label, label = r.who == "minion" and head .. " " .. d.label or d.label, text = H.plain(build:FormatStat(d, r.v)), now = r.v, was = was, wasText = was and H.plain(build:FormatStat(d, was)) }
    if was then e.diff, e.better = change(d, r.v, was) end
    out[i] = e
  end
  return out
end

-- The boxes under "Main Skill:", each only when PoB shows it. The side bar writes no name beside most of them, so they have the names that PoB gives the same boxes in Calcs.
local BOXES = { "mainSocketGroup", "mainSkill", "mainSkillPart", "mainSkillStageCount", "mainSkillMineCount", "mainSkillMinion", "mainSkillMinionSkill" }
local LABEL = { mainSocketGroup = "mainSkillLabel", mainSkillStageCount = "mainSkillStageCountLabel", mainSkillMineCount = "mainSkillMineCountLabel" }
local function boxes()
  local out, calcs = {}, {}
  for _, s in ipairs(build.calcsTab.sectionList) do if s.id == "SkillSelect" then for _, r in ipairs(s.subSection[1].data) do if r[1].controlName then calcs[r[1].controlName] = r.label end end end end
  for _, name in ipairs(BOXES) do
    local c = build.controls[name]
    if H.call(c.shown, c) ~= false then out[#out + 1] = H.box(name, c, LABEL[name] and H.call(build.controls[LABEL[name]].label) or calcs[name]) end
  end
  return out
end
function B.main(name, value) H.choose(build.controls[name], value); H.frame(); return B.side() end
function B.level(n) H.choose(build.controls.characterLevel, n); H.frame(); return B.side() end

function B.side()
  H.forget()
  local rows = {}
  -- { label, value, the number of the row when it opens, "minion" for a row of the minion }. A row with one text is a line of its own, and an empty one is a gap.
  for i, r in ipairs(build.controls.statBox.list) do
    if r[1] then rows[#rows + 1] = (r.align or not r[2]) and { r[1] } or { r[1], r[2], r.breakdown and i or false, r.actorName } else rows[#rows + 1] = {} end
  end
  local g, spec = build.skillsTab.socketGroupList[build.mainSocketGroup], build.spec
  local second = build.controls.secondaryAscendDrop:GetSelValue()
  return {
    rows = rows, strip = strip(), level = build.characterLevel, class = spec.curClassName, ascendancy = spec.curAscendClassName, second = second and second.ascendClassId ~= 0 and H.plain(second.label) or nil,
    points = H.plain(build.controls.pointDisplay.str):gsub("^%s+", ""):gsub("%s*/%s*", " / "), skill = g and H.plain(g.displayLabel) or "", main = boxes(), warnings = build.controls.warnings.lines,
  }
end
function H.open.side(i)
  local l = build.controls.statBox.list[i]; local bd = build.controls.breakdown
  bd:SetBreakdownData(); bd:SetBreakdownData(build:GetSidebarBreakdown(l.breakdown, l.modNames, l.ignoredSections, l.actorName), true, l.actorName)
  return bd
end
-- Gives the texts of the question: its steps, and then the question with the name of its answer. The numbers that they name stand at the top. It changes nothing in the build.
function B.watch(texts) asks = read(texts or {}); return B.side() end
