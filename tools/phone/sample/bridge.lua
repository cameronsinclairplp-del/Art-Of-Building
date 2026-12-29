-- The bridge between the phone page and Path of Building's own code. The page never works out a number: it asks PoB.
local json = require("dkjson")
local gemTip = require("Classes.GemTooltip")
B = {}
local base
local function frame() build.buildFlag = true; runCallback("OnFrame") end
local function plain(s) return (tostring(s or ""):gsub("%^%d", ""):gsub("%^x%x%x%x%x%x%x", "")) end
local function call(f, ...) if type(f) == "function" then return f(...) end return f end

function B.load(path, name)
  local f = assert(io.open(path)); local x = f:read("*a"); f:close()
  collectgarbage(); loadBuildFromXML(x, name); frame(); base = nil
  collectgarbage(); return B.side()
end
-- The side bar, row by row, as PoB draws it.
function B.side()
  local rows = {}
  for i, r in ipairs(build.controls.statBox.list) do
    if r[1] then rows[#rows + 1] = r.align and { r[1] } or { r[1], r[2], r.breakdown and i or nil } else rows[#rows + 1] = {} end
  end
  local o = build.calcsTab.mainOutput
  local now = { dps = o.TotalDPS or 0, ehp = o.TotalEHP or 0, life = o.Life or 0, crit = o.CritChance or 0 }
  base = base or now
  local g = build.skillsTab.socketGroupList[build.mainSocketGroup]
  return { rows = rows, now = now, base = base, level = build.characterLevel, class = build.spec.curAscendClassName, skill = g and plain(g.displayLabel), sets = B.tick }
end
-- The Configuration tab: PoB's own sections, labels, choices, and which ones it shows for this build.
function B.config()
  local tab, out = build.configTab, {}
  tab:UpdateControls()
  local cur
  for _, v in ipairs(LoadModule("Modules/ConfigOptions")) do
    if v.section then cur = { name = v.section, list = {} }; out[#out + 1] = cur
    elseif v.var and v.type ~= "text" and not v.var:match('^MapPrefix') and not v.var:match('^MapSuffix') then
      local c = tab.varControls[v.var]
      local ok, shown = pcall(call, c.shown, c)
      if ok and shown then
        local label = plain(call(v.label)):gsub(":%s*$", "")
        local e = { var = v.var, label = label, type = v.type == "check" and "check" or v.list and "list" or "number", value = tab.input[v.var], hold = tab.placeholder[v.var], tip = type(v.tooltip) == "string" and v.tooltip or nil }
        if v.list then e.list = {}; for _, l in ipairs(v.list) do e.list[#e.list + 1] = { v = l.val, t = plain(l.label) } end
          if e.value == nil then e.value = v.list[v.defaultIndex or 1].val end end
        cur.list[#cur.list + 1] = e
      end
    end
    if v.section == "Custom Modifiers" then
      for i, m in ipairs(tab.configSets[tab.activeConfigSetId].customModsList or {}) do cur.list[#cur.list + 1] = { type = "mods", at = i, label = m.title, value = m.enabled and true or false, text = m.text or "" } end
    end
  end
  return out
end
function B.set(var, value) build.configTab.input[var] = value; build.configTab:BuildModList(); frame(); return B.side() end
function B.mods(i, on) local t = build.configTab; t.configSets[t.activeConfigSetId].customModsList[i].enabled = on; t:BuildModList(); frame(); return B.side() end
-- The Skills tab.
function B.skills()
  local out = { main = build.mainSocketGroup, groups = {} }
  for i, g in ipairs(build.skillsTab.socketGroupList) do
    local e = { label = plain(g.displayLabel), slot = g.slot, on = g.enabled and true or false, gems = {} }
    for k, m in ipairs(g.gemList) do e.gems[k] = { name = m.nameSpec, level = m.level, quality = m.quality, on = m.enabled and true or false, support = (m.gemData and m.gemData.grantedEffect.support) and true or false } end
    out.groups[i] = e
  end
  return out
end
function B.gem(i, k, field, value)
  local g = build.skillsTab.socketGroupList[i]; g.gemList[k][field] = value
  build.skillsTab:ProcessSocketGroup(g); frame(); return B.side()
end
local function lines(tip) local o = {}; for _, l in ipairs(tip.lines) do if l.text then o[#o + 1] = l.text else o[#o + 1] = "-" end end return o end
function B.gemText(i, k)
  local tip = new("Tooltip"):Tooltip(); gemTip.AddGemTooltip(tip, build, build.skillsTab.socketGroupList[i].gemList[k]); return lines(tip)
end
-- The Items tab.
local order = { "Weapon 1", "Weapon 2", "Helmet", "Body Armour", "Gloves", "Boots", "Amulet", "Ring 1", "Ring 2", "Belt", "Flask 1", "Flask 2", "Flask 3", "Flask 4", "Flask 5" }
function B.items()
  local out = {}
  for _, n in ipairs(order) do
    local s = build.itemsTab.slots[n]; local e = { slot = n, id = s.selItemId, list = {} }
    for k, id in ipairs(s.items) do local it = build.itemsTab.items[id]; e.list[k] = { id = id, name = it and plain(it.name) or "None", rarity = it and it.rarity } end
    out[#out + 1] = e
  end
  return out
end
function B.itemText(n, id)
  local tip = new("Tooltip"):Tooltip(); local s = build.itemsTab.slots[n]; local it = build.itemsTab.items[id]
  if it then build.itemsTab:AddItemTooltip(tip, it, s) end
  return lines(tip)
end
function B.wear(n, id) build.itemsTab.slots[n]:SetSelItemId(id); build.itemsTab:PopulateSlots(); frame(); return B.side() end

-- The Calcs tab: PoB's own sections, rows and boxes, with the ones that PoB hides for this skill left out.
local function actor() local t = build.calcsTab; return t.input.showMinion and t.calcsEnv.minion or t.calcsEnv.player end
function B.calcs()
  local tab, out = build.calcsTab, { sections = {}, pick = {} }
  for i, s in ipairs(tab.sectionList) do
    if s.id == "SkillSelect" then
      s.enabled = true; if s.updateFunc then s:updateFunc() end
      for _, row in ipairs(s.subSection[1].data) do
        local c = row[1]
        if c and c.control and c.control.list and tab:CheckFlag(row) and #c.control.list > 0 then
          local e = { name = c.controlName, label = row.label, at = c.control.selIndex, list = {} }
          for k, l in ipairs(c.control.list) do e.list[k] = plain(type(l) == "table" and l.label or l) end
          out.pick[#out.pick + 1] = e
        end
      end
    end
    if tab:CheckFlag(s) then
      local sec = { id = s.id, group = s.group, colour = s.colour, subs = {} }
      for j, sub in ipairs(s.subSection) do
        local e = { label = sub.label, extra = sub.data.extra and formatCalcStr(sub.data.extra, actor()) or nil, rows = {} }
        for k, row in ipairs(sub.data) do
          if tab:CheckFlag(row) then
            local r = { label = row.label or "", cells = {} }; local any
            for m, c in ipairs(row) do
              local t = ""
              if c.format and tab:CheckFlag(c) then t = formatCalcStr(c.format, actor(), c); any = true end
              r.cells[m] = { t = t, why = (c[1] and t ~= "") and { i, j, k, m } or nil }
            end
            if any then e.rows[#e.rows + 1] = r end
          end
        end
        if #e.rows > 0 then sec.subs[#sec.subs + 1] = e end
      end
      if #sec.subs > 0 then out.sections[#out.sections + 1] = sec end
    end
  end
  return out
end
function B.pick(name, at)
  for _, s in ipairs(build.calcsTab.sectionList) do local c = s.controls[name]; if c and c.list then c.selIndex = at; c.selFunc(at, c.list[at]) end end
  frame(); return B.calcs()
end
-- What PoB shows when the pointer is over a box: the sum, line by line, and each modifier with its source.
local shown
local function popup(bd)
  local o = {}
  shown = {}
  if bd.shown then for i, s in ipairs(bd.sectionList) do shown[i] = s end end
  bd:SetBreakdownData() -- PoB would try to draw the open box at the next frame, and here it has no place on a screen
  for i, s in ipairs(shown) do
    if s.type == "TEXT" then
      local l = {}; for k, t in ipairs(s.lines) do l[k] = (formatNumSep(tostring(t))) end
      o[#o + 1] = { type = "text", lines = l }
    elseif s.type == "TABLE" then
      local e = { type = "table", label = s.label, footer = s.footer, cols = {}, rows = {} }
      local cols = {}
      for _, c in ipairs(s.colList) do
        for _, r in pairs(s.rowList) do if r[c.key] and tostring(r[c.key]) ~= "" then cols[#cols + 1] = c; e.cols[#e.cols + 1] = { c.label, c.key }; break end end
      end
      for k, r in ipairs(s.rowList) do
        local row = {}
        for m, c in ipairs(cols) do
          local v = r[c.key]
          row[m] = { v ~= nil and (formatNumSep(tostring(v))) or "", (r[c.key .. "Tooltip"] or r[c.key .. "Node"]) and { i, k, c.key } or nil }
        end
        e.rows[k] = row
      end
      o[#o + 1] = e
    end
  end
  return o
end
function B.why(i, j, k, m)
  local bd = build.calcsTab.controls.breakdown
  bd:SetBreakdownData(); bd:SetBreakdownData(build.calcsTab.sectionList[i].subSection[j].data[k][m], true)
  return popup(bd)
end
function B.whySide(i)
  local l = build.controls.statBox.list[i]; local bd = build.controls.breakdown
  bd:SetBreakdownData(); bd:SetBreakdownData(build:GetSidebarBreakdown(l.breakdown, l.modNames, l.ignoredSections, l.actorName), true, l.actorName)
  return popup(bd)
end
-- The item, tree point or total behind one cell of that box.
function B.source(i, k, key)
  local r = shown[i].rowList[k]; local f, n = r[key .. "Tooltip"], r[key .. "Node"]
  if f then local tip = new("Tooltip"):Tooltip(); f(tip); local o = {}; for _, l in ipairs(tip.lines) do o[#o + 1] = l.text or "-" end; return o end
  local o = { "^7" .. (n.dn or "Passive point"), "-" }
  for _, l in ipairs(n.sd or {}) do o[#o + 1] = "^x8888FF" .. l end
  return o
end

function CALL(name, args)
  local a = json.decode(args) or {}
  local ok, r = xpcall(function() return B[name](unpack(a, 1, 6)) end, debug.traceback)
  if ok and launch and launch.promptMsg then ok, r = false, launch.promptMsg end
  return json.encode(ok and { ok = r } or { error = tostring(r) })
end
