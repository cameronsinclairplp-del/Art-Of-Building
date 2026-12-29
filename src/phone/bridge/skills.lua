-- The Skills tab: the groups of linked gems.
local gemTip = require("Classes.GemTooltip")
function B.skills()
  local out = { main = build.mainSocketGroup, groups = {} }
  for i, g in ipairs(build.skillsTab.socketGroupList) do
    local e = { label = H.plain(g.displayLabel), slot = g.slot, on = g.enabled and true or false, gems = {} }
    for k, m in ipairs(g.gemList) do e.gems[k] = { name = m.nameSpec, level = m.level, quality = m.quality, on = m.enabled and true or false, support = (m.gemData and m.gemData.grantedEffect.support) and true or false } end
    out.groups[i] = e
  end
  return out
end
-- field is "enabled", "level" or "quality".
function B.gem(i, k, field, value)
  local g = build.skillsTab.socketGroupList[i]; g.gemList[k][field] = value
  build.skillsTab:ProcessSocketGroup(g); H.frame(); return B.side()
end
function B.gemText(i, k)
  local tab = build.skillsTab; local g = tab.socketGroupList[i]; local m = g.gemList[k]
  if m.gemData then local tip = new("Tooltip"):Tooltip(); gemTip.AddGemTooltip(tip, build, m); return H.lines(tip) end
  -- A skill of an item or a point has no gem. PoB writes where it comes from above the group.
  local o, was = { (m.color or "") .. (m.grantedEffect and m.grantedEffect.name or m.nameSpec), "-" }, tab.displayGroup
  if g.source then
    tab.displayGroup = g; local note = H.call(tab.controls.sourceNote.label); tab.displayGroup = was
    for l in (note:gsub("([^\n])\n([^\n])", "%1 %2") .. "\n"):gmatch("([^\n]*)\n") do o[#o + 1] = l == "" and "-" or l end
  end
  return o
end
