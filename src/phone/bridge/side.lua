-- The side bar, row by row, as PoB draws it. Every change gives this back.
local first
H.onLoad[#H.onLoad + 1] = function() first = nil end
-- The numbers that stay at the top of the panel, by PoB's own names for them.
local STRIP = { "TotalDPS", "TotalEHP", "Life" }
-- The texts of the question. The numbers that they name stand at the top.
local asks = {}
local function strip()
  local o, out = build.calcsTab.mainOutput, {}
  for i, stat in ipairs(STRIP) do
    for _, d in ipairs(build.displayStats) do
      if d.stat == stat and not d.childStat and d.label then
        local v = type(o[stat]) == "number" and o[stat] or 0
        out[i] = { label = d.label, text = H.plain(build:FormatStat(d, v)), now = v }; break
      end
    end
  end
  if not first then first = {}; for i, s in ipairs(out) do first[i] = { s.now, s.text } end end
  for i, s in ipairs(out) do s.was, s.wasText = first[i][1], first[i][2] end
  return out
end
function B.side()
  H.forget()
  local rows = {}
  -- { label, value, the number of the row when it opens }. A row with one text is a line of its own, and an empty one is a gap.
  for i, r in ipairs(build.controls.statBox.list) do
    if r[1] then rows[#rows + 1] = (r.align or not r[2]) and { r[1] } or { r[1], r[2], r.breakdown and i or nil } else rows[#rows + 1] = {} end
  end
  local g = build.skillsTab.socketGroupList[build.mainSocketGroup]
  return { rows = rows, strip = strip(), level = build.characterLevel, class = build.spec.curAscendClassName, skill = g and H.plain(g.displayLabel) or "" }
end
function H.open.side(i)
  local l = build.controls.statBox.list[i]; local bd = build.controls.breakdown
  bd:SetBreakdownData(); bd:SetBreakdownData(build:GetSidebarBreakdown(l.breakdown, l.modNames, l.ignoredSections, l.actorName), true, l.actorName)
  return bd
end
-- Gives the texts of the question. It changes nothing in the build.
function B.watch(texts) asks = texts or {}; return B.side() end
