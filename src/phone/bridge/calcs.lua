-- The Calcs tab: PoB's own sections, rows and boxes, with the ones that PoB hides for this skill left out.
local function actor() local t = build.calcsTab; return t.input.showMinion and t.calcsEnv.minion or t.calcsEnv.player end
function B.calcs()
  local tab, out = build.calcsTab, { sections = {}, pick = {}, minion = false }
  out.minion = tab.input.showMinion and tab.calcsEnv.minion and true or false
  for i, s in ipairs(tab.sectionList) do
    -- The boxes at the top left of the tab. H.box is in side.lua. PoB hides a box in two ways: with a flag of its row, and with "shown".
    if s.id == "SkillSelect" then
      s.enabled = true; if s.updateFunc then s:updateFunc() end
      for _, row in ipairs(s.subSection[1].data) do
        local c = row[1].control
        if c and tab:CheckFlag(row) and c.shown ~= false and (c.list and #c.list > 0 or c.SetText or c.changeFunc) then out.pick[#out.pick + 1] = H.box(row[1].controlName, c, row.label) end
      end
    end
    if tab:CheckFlag(s) then
      local sec = { id = s.id, label = s.subSection[1].label, group = s.group, colour = s.colour, subs = {} }
      for j, sub in ipairs(s.subSection) do
        local e = { label = sub.label, extra = sub.data.extra and formatCalcStr(sub.data.extra, actor()) or nil, rows = {} }
        for k, row in ipairs(sub.data) do
          if tab:CheckFlag(row) then
            local r, any = { label = row.label or "", cells = {} }, false
            for m, c in ipairs(row) do
              local t = ""
              if c.format and tab:CheckFlag(c) then t = formatCalcStr(c.format, actor(), c); any = true end
              r.cells[m] = { t = t, why = (c[1] and t ~= "") and { "calcs", i, j, k, m } or nil }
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
-- Uses one of those boxes: the number of a choice, a number, or true and false for "Show Minion Stats".
function B.pick(name, value)
  for _, s in ipairs(build.calcsTab.sectionList) do local c = s.controls[name]; if c then H.choose(c, value) end end
  H.frame(); return B.side()
end
function H.open.calcs(i, j, k, m)
  local bd = build.calcsTab.controls.breakdown
  bd:SetBreakdownData(); bd:SetBreakdownData(build.calcsTab.sectionList[i].subSection[j].data[k][m], true)
  return bd
end
