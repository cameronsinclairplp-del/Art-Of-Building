-- The Skills tab: the groups of linked gems. Every change goes through PoB's own boxes, so that the new gem follows PoB's rules.
-- i is the number of the group and k the number of the gem, both counted from 1. k can be "imbued", for the box "Imbued Support".
local gemTip = require("Classes.GemTooltip")
local function word(c) return (H.plain(H.call(c.label, c)):gsub(":%s*$", "")) end
-- Selects a group, as a click in the list of PoB does.
local function show(i)
  local tab = build.skillsTab; local g = assert(tab.socketGroupList[i], "PoB has no group " .. tostring(i))
  tab:SetDisplayGroup(g); return tab, g, tab.controls
end
local function done() H.frame(); return B.side() end
local function name(m) return m.nameSpec ~= "" and m.nameSpec or m.grantedEffect and m.grantedEffect.name or "" end
-- PoB's own words about a group that an item, a point or a setting makes. It breaks its long lines for a wide window, and a list of sources is no long line.
local function note(tab, g)
  local o, l = {}, H.call(tab.controls.sourceNote.label)
  if not g.explodeSources then l = l:gsub("([^\n])\n([^\n])", "%1 %2") end
  for s in (l:gsub("\t", "") .. "\n"):gmatch("([^\n]*)\n") do o[#o + 1] = s == "" and "-" or s end
  return o
end

function B.skills()
  local tab = build.skillsTab; local c = tab.controls
  local out = { main = build.mainSocketGroup, groups = {}, sets = {}, set = 1,
    words = { set = word(c.setLabel), on = word(c.groupEnabled), full = word(c.includeInFullDPS), slot = word(c.groupSlotLabel), imbued = word(c.imbuedSupportLabel), level = word(c.gemLevelHeader), quality = word(c.gemQualityHeader), count = word(c.gemCountHeader), times = word(c.groupCountLabel), out = tab.gemSlots[1].delete.tooltipText, noimbued = c.imbuedSupportClear.tooltipText } }
  for n, id in ipairs(tab.skillSetOrderList) do out.sets[n] = tab.skillSets[id].title or "Default"; if id == tab.activeSkillSetId then out.set = n end end
  for i, g in ipairs(tab.socketGroupList) do
    local e = { label = H.plain(g.displayLabel), slot = g.slot, own = not g.source, on = (g.enabled and g.slotEnabled) and true or false, full = (g.includeInFullDPS and g.enabled) and true or false, gems = {} }
    for _, s in ipairs(c.groupSlot.list) do if s.slotName == g.slot and s.slotName then e.slot = s.label end end
    for k, m in ipairs(g.gemList) do e.gems[k] = { name = name(m), level = m.level, quality = m.quality, on = m.enabled and true or false, support = (m.gemData and m.gemData.grantedEffect.support) and true or false } end
    out.groups[i] = e
  end
  return out
end
-- One group, with each box that PoB shows for it.
function B.group(i)
  local tab, g, c = show(i)
  local e = { label = H.plain(g.displayLabel), main = i == build.mainSocketGroup, undo = tab.undo[2] ~= nil, gems = {}, on = g.enabled and true or false, full = c.includeInFullDPS.state and true or false,
    slot = { at = c.groupSlot.selIndex, list = {}, off = not c.groupSlot:IsEnabled() } }
  for n, s in ipairs(c.groupSlot.list) do e.slot.list[n] = s.label end
  if c.socketsLabel:IsShown() then e.sockets = { H.call(c.socketsLabel.label):match("^%^7(.-):%s*(.*)$") } end
  if c.imbuedSupportLabel:IsShown() then e.imbued = { name = g.imbuedSupport, off = not c.imbuedSupport:IsEnabled() } end
  if c.groupCount:IsShown() then e.times = g.groupCount or 1 end
  if c.sourceNote:GetProperty("shown") then e.note = note(tab, g) end
  for k, m in ipairs(g.gemList) do
    local s = tab.gemSlots[k]
    local x = { name = name(m), on = m.enabled and true or false, support = (m.gemData and m.gemData.grantedEffect.support) and true or false, level = m.level, quality = m.quality, err = m.errMsg }
    x.fixed = not s.level:IsShown() -- PoB shows no boxes for a gem of an item or a point
    if not x.fixed and s.count:IsShown() then x.count = m.count or 1 end
    for n, b in ipairs({ s.enableGlobal1, s.enableGlobal2 }) do if b:IsShown() then x.parts = x.parts or {}; x.parts[#x.parts + 1] = { label = word(b), v = m["enableGlobal" .. n] and true or false, n = n } end end
    e.gems[k] = x
  end
  e.add = tab.gemSlots[#g.gemList + 1].nameSpec:IsShown()
  return e
end
local function type_(box, v) box:SetText(((v and tostring(math.floor(v)) or ""):gsub("%D", ""):sub(1, box.limit)), true) end
-- field is "enabled", "full", "slot" (its number in the list), "times", "main" or "noimbued".
function B.setGroup(i, field, v)
  local tab, g, c = show(i)
  if field == "enabled" then c.groupEnabled.changeFunc(v)
  elseif field == "full" then c.includeInFullDPS.changeFunc(v)
  elseif field == "slot" then c.groupSlot:SetSel(v)
  elseif field == "times" then type_(c.groupCount, v)
  elseif field == "noimbued" then c.imbuedSupportClear.onClick()
  elseif field == "main" then build.mainSocketGroup = i; tab:AddUndoState()
  else error("a group has no " .. tostring(field)) end
  return done()
end
-- field is "enabled", "level", "quality", "count", "part" (n: 1 or 2, the two halves of a Vaal gem) or "delete".
function B.gem(i, k, field, v, n)
  local tab, g = show(i); local s = tab.gemSlots[k]; assert(g.gemList[k] and s.level:IsShown(), "PoB has no boxes for this gem.")
  if field == "enabled" then s.enabled.changeFunc(v)
  elseif field == "level" or field == "quality" or field == "count" then type_(s[field], v)
  elseif field == "part" then s["enableGlobal" .. n].changeFunc(v)
  elseif field == "delete" then s.delete.onClick()
  else error("a gem has no " .. tostring(field)) end
  return done()
end
function B.skillSet(n) local c = build.skillsTab.controls.setSelect; c.selFunc(n); return done() end
function B.undoSkills() build.skillsTab:Undo(); return done() end

-- PoB's list of gems for one socket. only is "support" or "grants_active_skill", the two small buttons of the box.
local FEW = 50
local function box(i, k, only)
  local tab, g, c = show(i)
  local b = c.imbuedSupport
  if k ~= "imbued" then tab:UpdateGemSlots(); b = tab.gemSlots[k].nameSpec end
  assert(b:IsShown() and b:IsEnabled(), "PoB has no list of gems here.")
  if k ~= "imbued" then b.sortGemsBy = only end
  b:UpdateSortCache(); b.dpsBuildFlag = false
  return b, tab
end
function B.gems(i, k, words, only, more)
  local b, tab = box(i, k, only); local s = b.sortCache
  b.mode = ""; b:BuildList(((words or ""):gsub("[^ %a':-]", "")))
  local out = { list = {}, more = false, fits = next(s.canSupport) ~= nil, sorted = not s.pendingGems, by = (H.plain(tab.controls.sortGemsByDPSFieldControl:GetSelValueByKey("label"))) }
  for _, id in ipairs(b.list) do
    local d = b.gems[id]
    if d then
      if #out.list >= FEW * (more or 1) then out.more = true; break end
      local e = { id = id, name = d.name, support = d.grantedEffect.support and true or false, can = s.canSupport[id] or false }
      -- PoB draws a tick beside a support and a plus beside an aura, green for more damage and red for less.
      if s.dpsColor[id] ~= "" and (e.can or not e.support) then
        local x = s.dps[id] - s.baseDPS
        e.change = s.dpsColor[id] .. (x == 0 and "0" or string.format("%s%s", x > 0 and "+" or "-", formatNumSep(string.format(math.abs(x) < 10 and "%.1f" or "%.0f", math.abs(x)))))
        if x ~= 0 and s.baseDPS > 0 then e.change = e.change .. string.format(" (%+.1f%%)", x / s.baseDPS * 100) end
      end
      out.list[#out.list + 1] = e
    end
  end
  return out
end
-- PoB tries each support gem in the socket, one after the other. Each call works for half a second and says how far it is, from 0 to 100.
function B.sortGems(i, k)
  local b = box(i, k, "support"); local s = b.sortCache
  if not s.pendingGems then return 100 end
  b.mode = ""; b:BuildList("") -- PoB sorts its open list as it goes
  if not s.run then s.run, s.part = coroutine.create(b.DPSBuilder), 0 end
  b.dpsBuilderCallback = function(p) s.part = p end
  -- Without a screen, PoB's clock stands still. It needs one here, to stop now and then.
  local still, t = GetTime, os.clock(); GetTime = function() return os.clock() * 1000 end
  local ok, e; repeat ok, e = coroutine.resume(s.run, b) until not ok or not s.pendingGems or os.clock() - t > .5
  GetTime = still; if not ok then s.pendingGems = nil; error(e) end
  return s.pendingGems and s.part or 100
end
-- What PoB shows when the pointer is over a gem of that list: its text, and what it does to this build.
function B.gemChoice(i, k, id)
  local b, tab = box(i, k); local d = assert(b.gems[id], "PoB has no gem " .. tostring(id))
  local f, base = build.calcsTab:GetMiscCalculator()
  local out = b:CalcOutputWithThisGem(f, d, tab.sortGemsByDPSField == "FullDPS")
  local tip = new("Tooltip"):Tooltip()
  gemTip.AddGemTooltip(tip, build, { level = tab:ProcessGemLevel(d, b.imbuedSelect), quality = tab.defaultGemQuality or 0, qualityId = "Default", count = 1, enabled = true, enableGlobal1 = true, enableGlobal2 = true, gemId = d.id, nameSpec = d.name, skillId = d.grantedEffectId, gemData = d })
  tip:AddSeparator(10); build:AddStatComparesToTooltip(tip, base, out, "^7Selecting this gem will give you:")
  return H.lines(tip)
end
-- A click on a gem of that list. id is its id in the list.
function B.putGem(i, k, id)
  local b = box(i, k); local d = assert(b.gems[id], "PoB has no gem " .. tostring(id))
  b.initialBuf = b.buf; b.dropped = false; b.list, b.selIndex = { id }, 1
  b:SetText(d.name); b:UpdateGem(false, true)
  return done()
end

function B.gemText(i, k)
  local tab, g = show(i); local m = g.gemList[k]
  if m.gemData then local tip = new("Tooltip"):Tooltip(); gemTip.AddGemTooltip(tip, build, m); return H.lines(tip) end
  -- A skill of an item or a point has no gem. PoB writes where it comes from above the group.
  local o = { (m.color or "") .. name(m), "-" }
  if g.source then for _, l in ipairs(note(tab, g)) do o[#o + 1] = l end end
  return o
end
