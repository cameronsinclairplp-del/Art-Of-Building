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
          for k, l in ipairs(c.control.list) do e.list[k] = H.plain(type(l) == "table" and l.label or l) end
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
-- Socket Group, Active Skill, Skill Part, Calculation Mode: PoB's own lists at the top left of the tab.
function B.pick(name, at)
  for _, s in ipairs(build.calcsTab.sectionList) do local c = s.controls[name]; if c and c.list then c.selIndex = at; c.selFunc(at, c.list[at]) end end
  H.frame(); return B.side()
end
function H.open.calcs(i, j, k, m)
  local bd = build.calcsTab.controls.breakdown
  bd:SetBreakdownData(); bd:SetBreakdownData(build.calcsTab.sectionList[i].subSection[j].data[k][m], true)
  return bd
end
