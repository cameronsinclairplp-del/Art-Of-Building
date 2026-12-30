-- The item window of PoB (the "display item") and the boxes that it opens: Craft item, Edit, Corrupt, Add modifier, Add implicit, Anoint, Enchant.
-- Every box is one of PoB's own controls. The page names it by its name in PoB (k), and a choice by its text, so that a new worker can make the change again.
-- PoB draws an open box at its next frame, and here it has no place on a screen. So the open boxes wait in pops, and main.popups has them only while PoB's own code works.
local pops = {}
local function with(boxes, f, ...)
  local had = main.popups; main.popups = boxes
  local r = { xpcall(f, function(e) return debug.traceback(tostring(e), 2) end, ...) }
  local now = main.popups; main.popups = had
  if not r[1] then error(r[2], 0) end
  return r[2], now
end
local function shut() pops = {}; build.itemsTab:SetDisplayItem() end
H.onLoad[#H.onLoad + 1] = function() pops = {} end

local function shown(c) return c and c:IsShown() and true or false end
local function text(l) return (H.plain(type(l) == "table" and (l.label or l.dn) or l):gsub("^%s+", "")) end
local function word(s) return (H.plain(s):gsub(":%s*$", "")) end
-- The control with this name, and true when it stands in an open box.
local function find(k)
  local box = pops[1]
  if box then
    local db = box.controls.notableDB
    local c = box.controls[k] or db and db.controls[k]
    if c then return c, true end
  end
  return assert(build.itemsTab.controls[k], "PoB has no box " .. tostring(k)), false
end
-- What PoB shows when the pointer is over a box. For a list, n is a choice, and for a slider it is a place from 0 to 1.
local function tip(k, n)
  local c, inBox = find(k); local t = new("Tooltip"):Tooltip()
  with(inBox and { pops[1] } or {}, function()
    if k == "notableDB" then c:AddValueTooltip(t, n, c.list[n])
    elseif c.list and c.tooltipFunc then c.tooltipFunc(t, "DROP", n or c.selIndex, c.list[n or c.selIndex])
    elseif c.tooltipFunc then c.tooltipFunc(t, n or c.val)
    elseif c.tooltipText then t:AddLine(14, H.call(c.tooltipText)) end
  end)
  return t
end
-- The same without the change of the numbers, which takes PoB some time.
local function quick(k, n)
  local t = build.itemsTab; t.AddModComparisonTooltip, t.AppendAddedNotableTooltip = function() end, function() end
  local ok, r = pcall(tip, k, n); t.AddModComparisonTooltip, t.AppendAddedNotableTooltip = nil, nil
  return ok and H.lines(r) or {}
end
local function level(l) for _, s in ipairs(l) do if s:match("^Level: ") then return s end end end

-- A slider has a place from 0 to 1. Its stops are the places where PoB shows another text, so that a finger can take each number.
local function steps(line, text, most)
  local n = 0
  text = text or function(r) return itemLib.applyRange(line, r) end
  for a, b in line:gmatch("%((%-?[%d%.]+)%-(%-?[%d%.]+)%)") do
    local d = math.max(#(a:match("%.(%d+)") or ""), #(b:match("%.(%d+)") or ""))
    n = math.max(n, math.floor(math.abs(tonumber(b) - tonumber(a)) * 10 ^ d + .5))
  end
  -- PoB writes some lines finer than their range: "(2-3)% of Damage Leeched" also has 2.5%.
  for _ = 1, 4 do
    local more = false
    for j = 0, math.min(n, 12) - 1 do local t = text((j + .5) / n); if t ~= text(j / n) and t ~= text((j + 1) / n) then more = true; break end end
    if not more then break end; n = n * 2
  end
  return math.min(n, most or 400)
end
local function join(l) local o = {}; for _, s in ipairs(l) do if s == "-" then break end; o[#o + 1] = H.plain(s) end; return table.concat(o, " / ") end
local known = {}
local function add(o, val, t, more) if not o[#o] or o[#o].text ~= t or o[#o].tier ~= more then o[#o + 1] = { val = val, text = t, tier = more } end end
local function affixStops(k, i)
  local drop = build.itemsTab.controls["displayItemAffix" .. i]; local mods = drop.list[drop.selIndex].modList or {}
  local id = build.itemsTab.displayItem.baseName .. table.concat(mods, " "); if known[id] then return known[id] end
  local o = {}
  for t, m in ipairs(mods) do
    local n = 0; for _, l in ipairs(build.itemsTab.displayItem.affixes[m]) do n = math.max(n, steps(l)) end
    for j = 0, n do
      -- The edge between two tiers belongs to the lower one, so a stop stands a little inside its own tier.
      local r = n == 0 and .5 or j / n; if #mods > 1 then r = math.max(1e-4, math.min(1 - 1e-6, r)) end
      local val = (t - 1 + r) / #mods; local l = quick(k, val)
      local at; for x, s in ipairs(l) do if s:match("^%^7Affix: ") then at = x end end
      add(o, val, join(l), at and H.plain(l[at]) .. (level(l) and ", " .. level(l) or "") or nil)
    end
  end
  known[id] = o; return o
end
local function rangeText(m, r)
  local t = {}; for a, b in pairs(m) do t[a] = b end; t.range, t.disabled = r, nil
  return H.plain(itemLib.applyRange(t.line, r, t.valueScalar, t.corruptedRange))
end
function B.craftRoll(k)
  if not build.itemsTab.displayItem then return {} end -- a second tap came after "Save"
  local o, item, i = {}, build.itemsTab.displayItem, k:match("^displayItemAffixRange(%d+)$")
  if i then return affixStops(k, i) end
  local n = k:match("^line:(%d+)$")
  if n then
    local m = assert(item.rangeLineList[tonumber(n)], "PoB has no such line"); local all = math.max(1, steps(m.line, function(r) return rangeText(m, r) end, 2000))
    for j = 0, all do add(o, j / all, rangeText(m, j / all)) end
    return o
  end
  if k == "displayItemClusterJewelNodeCount" then
    local c = item.clusterJewel; for x = c.minNodes, c.maxNodes do add(o, (x - c.minNodes) / math.max(1, c.maxNodes - c.minNodes), tostring(x)) end
    return o
  end
  -- "Roll Ranges" of a corrupted unique: PoB writes the line beside its slider.
  local c, was = find(k); was = c.val; local id = k:match("%d+$"); local box = pops[1].controls
  for j = 0, 44 do c.changeFunc(j / 44); add(o, j / 44, H.plain(box["rollRangeLabel" .. id].label):gsub("\n", " ") .. "", H.plain(box["rollRangeValue" .. id].label)) end
  c.changeFunc(was); return o
end

-- The names of the page for the boxes of the window, in PoB's order. {n} is a number in the name.
local NAMES = { { "Version", "version" }, { "Variant", "variant" }, { "AltVariant", "variant:2" }, { "AltVariant2", "variant:3" }, { "AltVariant3", "variant:4" }, { "AltVariant4", "variant:5" }, { "AltVariant5", "variant:6" } }
for i = 1, 6 do NAMES[#NAMES + 1] = { "Socket" .. i, "socket:" .. i }; NAMES[#NAMES + 1] = { "Link" .. i, "link:" .. i } end
for _, n in ipairs({ { "AddSocket", "socket:add" }, { "Enchant", "enchant" }, { "Enchant2", "enchant:2" }, { "Anoint", "anoint" }, { "Anoint2", "anoint:2" }, { "Anoint3", "anoint:3" }, { "Anoint4", "anoint:4" }, { "Corrupt", "corrupt" }, { "AddImplicit", "implicit" },
  { "Influence", "influence" }, { "Influence2", "influence:2" }, { "QualityEdit", "quality" }, { "Catalyst", "catalyst" }, { "CatalystQualityEdit", "catalyst:quality" }, { "ClusterJewelSkill", "cluster" }, { "ClusterJewelNodeCount", "passives" } }) do NAMES[#NAMES + 1] = n end
-- A short list is a box on the page. A long one opens a page of its own, with a search.
local SHORT = { displayItemInfluence = 1, displayItemInfluence2 = 1, displayItemCatalyst = 1, craftingSorting = 1, rarity = 1, source = 1, enchantmentSource = 1, sort = 1 }
for i = 1, 6 do SHORT["displayItemSocket" .. i] = 1 end

local function box(k, c, at, label)
  local e = { k = k, at = at, label = label or word(H.call(c.label, c)), on = c:IsEnabled() and true or false }
  if c.list and k == "notableDB" then e.type, e.label, e.value = "list", "Notable", c.selValue and c.selValue.dn or ""
  elseif c.list then
    e.type, e.value, e.count = "list", text(c.list[c.selIndex]), #c.list
    if SHORT[k] then e.sel, e.list = c.selIndex, {}; for i, l in ipairs(c.list) do e.list[i] = text(l) end end
  elseif c.SetText then e.type = c.isNumeric and "number" or c.lineHeight and "text" or "word"; if c.isNumeric then e.value = tonumber(c.buf) else e.value = c.buf end
  elseif c.GetDivVal then e.type, e.val = "slider", c.val
  elseif c.onClick then e.type = "button"
  elseif c.changeFunc or c.state ~= nil then e.type, e.value = "check", c.state and true or false
  else e.type = "label" end
  return e
end
local function popup()
  local p = pops[1]; if not p then return nil end
  local all, o = {}, { title = H.call(p.title, p), boxes = {} }
  with({ p }, function()
    local function take(controls)
      for k, c in pairs(controls) do
        if shown(c) and not k:match("Label%d*$") and not k:match("^rollRangeValue") and not k:match("^button") and not k:match("^scrollBar") and not k:match("^search") then -- the page has its own search
          local x, y = c:GetPos(); all[#all + 1] = { k = k, c = c, x = x, y = y, l = controls[k .. "Label"] }
        elseif shown(c) and k == "implicitCannotBeChangedLabel" then all[#all + 1] = { k = k, c = c, x = 0, y = 0 } end
      end
    end
    take(p.controls); if p.controls.notableDB then take(p.controls.notableDB.controls) end
    local function row(z) return (z.k == "save" or z.k == "remove") and 1 or (z.k == "close" or z.k == "cancel") and 2 or z.k == "sort" and .5 or 0 end
    table.sort(all, function(a, b)
      if row(a) ~= row(b) then return row(a) < row(b) elseif math.abs(a.y - b.y) > 4 then return a.y < b.y elseif a.x ~= b.x then return a.x < b.x end
      return a.k < b.k
    end)
    for i, z in ipairs(all) do
      local at = z.k == "base" and "craft:base" or z.k == "edit" and "craft:text" or "craft:pop:" .. z.k
      o.boxes[i] = box(z.k, z.c, at, z.l and word(H.call(z.l.label, z.l)) or z.c.prompt and word(z.c.prompt) or z.c.label == nil and z.k:gsub("^%l", string.upper) or nil)
      local id = z.k:match("^rollRangeSlider(%d+)$"); if id then o.boxes[i].value, o.boxes[i].tier = H.plain(p.controls["rollRangeLabel" .. id].label):gsub("\n", " ") .. "", H.plain(p.controls["rollRangeValue" .. id].label) end
    end
  end)
  -- PoB says at the button why it cannot read the text of an item.
  local s = p.controls.save; if s and not s:IsEnabled() then o.wrong = H.lines(tip("save")) end
  o.reads = s and s.tooltipFunc and not o.wrong and true or false
  return o
end
-- The slots that a new item can stand in, and the one that PoB takes for it: the first empty one.
local function slots(item)
  local t, o, free = build.itemsTab, {}, nil; t:UpdateSockets() -- PoB finds the sockets of the tree when it draws the tab
  for _, s in ipairs(t.orderedSlots) do
    if s:IsShown() and not s.inactive and t:IsItemValidForSlot(item, s.slotName) then
      o[#o + 1] = { slot = s.slotName, label = word(H.call(s.label, s)), has = t.items[s.selItemId] and H.plain(t.items[s.selItemId].name) or nil }
      if not free and not s.nodeId and s.selItemId == 0 then free = s.slotName end
    end
  end
  return o, free
end
local revision
function B.craft()
  local t = build.itemsTab; local item, c = t.displayItem, t.controls
  local o = { open = item and true or false, box = popup() }
  if not item then return o end
  if revision ~= build.outputRevision then revision = build.outputRevision; t:UpdateDisplayItemTooltip() end -- another tab changed the build
  o.id, o.name, o.rarity, o.text = item.id, H.plain(item.name), item.rarity, H.lines(t.displayItemTooltip)
  o.save, o.edit, o.cancel = H.call(c.addDisplayItem.label), c.editDisplayItem.label, c.removeDisplayItem.label
  local own = t.items[item.id]; o.changed = not own or own:BuildRaw() ~= item:BuildRaw()
  if not own then o.slots, o.free = slots(item) end
  o.boxes, o.affixes, o.custom, o.lines = {}, {}, {}, {}
  for _, n in ipairs(NAMES) do
    local k = "displayItem" .. n[1]
    if shown(c[k]) then
      -- PoB writes no label beside some boxes. Then the first line of the list says what the box is, or the name of the control.
      local name, nth = n[2]:match("^(%l+):?(%d*)$"); local l = k == "displayItemQualityEdit" and c.displayItemQuality or c[k .. "Label"]; local b = box(k, c[k], "craft:" .. n[2], l and word(H.call(l.label)) or nil)
      if n[2] == "catalyst:quality" then b.label = word(c.displayItemCatalyst.list[1]) .. " " .. word(c.displayItemQuality.label):lower()
      elseif c[k].list and not l then b.label = ((name == "catalyst" or name == "influence") and word(c[k].list[1]) or name:gsub("^%l", string.upper)) .. (nth ~= "" and name ~= "socket" and " " .. nth or "") end
      o.boxes[#o.boxes + 1] = b
    end
  end
  if o.boxes[1] and shown(c.displayItemClusterJewelNodeCount) then for i, b in ipairs(o.boxes) do if b.at == "craft:passives" then
    if not item.crafted or not item.clusterJewel then table.remove(o.boxes, i) else b.value = tostring(item.clusterJewelNodeCount) end; break end end
  end
  if item.crafted then
    if shown(c.craftingSortingLabel) then o.sort = box("craftingSorting", c.craftingSorting, "craft:sort", word(c.craftingSortingLabel.label)) end
    for i = 1, item.affixLimit do
      local d, s = c["displayItemAffix" .. i], c["displayItemAffixRange" .. i]
      if shown(d) then
        local name = word(H.call(c["displayItemAffixLabel" .. i].label)); local at = name:lower() .. ":" .. d.outputIndex
        local e = box("displayItemAffix" .. i, d, "craft:" .. at, name); e.n = d.outputIndex; e.level = level(quick(e.k))
        if shown(s) and d.selIndex > 1 then
          local l = quick("displayItemAffixRange" .. i); e.roll = box("displayItemAffixRange" .. i, s, "craft:roll:" .. at, word(H.call(c["displayItemAffixRangeLabel" .. i].label)))
          e.roll.value = join(l); for _, x in ipairs(l) do if x:match("^%^7Affix: ") then e.roll.tier = H.plain(x) end end
          if e.roll.tier and level(l) then e.roll.tier = e.roll.tier .. ", " .. level(l) end
        end
        o.affixes[#o.affixes + 1] = e
      end
    end
  end
  if shown(c.displayItemAddCustom) then o.add = box("displayItemAddCustom", c.displayItemAddCustom, "craft:add") end
  -- PoB cuts these lines to the width of its window, so the page takes them from the item, in the same order.
  local whole = {}; for _, l in ipairs({ item.explicitModLines, item.crucibleModLines or {} }) do for _, m in ipairs(l) do local x = (m.custom or m.crafted or m.crucible) and itemLib.formatModLine(m); if x then whole[#whole + 1] = x end end end
  for i = 1, item.customCount or 0 do
    local k = "displayItemCustomModifierRemove" .. i
    o.custom[i] = { k = k, at = "craft:remove:" .. i, label = word(c[k].label), kind = word(c["displayItemCustomModifierLabel" .. i].label):gsub("^%s+", ""), value = whole[i] }
  end
  if shown(c.displayItemClusterJewelPositions) then
    o.notables = { c.displayItemClusterJewelPositions.label }
    for i = 1, 4 do local l = c["displayItemClusterJewelPosition" .. i]; if shown(l) then o.notables[#o.notables + 1] = H.call(l.label) end end
  end
  for i, m in ipairs(item.rangeLineList) do
    local e = { k = "line:" .. i, at = "craft:line:" .. i, on = true, type = "slider", label = m.line, val = type(m.range) == "table" and m.range[1] or m.range or 0.5 }
    e.value = m.showSlider and rangeText(m, m.range) or m.line
    if not m.showSlider then e.type = "label" end
    if m.modId and m.newModId then e.other = m.mutated and true or false end
    o.lines[i] = e
  end
  return o
end

-- The choices of a long list, fifty at a time, with PoB's own search. words can be empty.
local PAGE = 50
function B.craftList(k, words, more)
  local c = find(k); local o, last = { list = {}, more = false, at = 0 }, (more or 1) * PAGE
  if k == "notableDB" then
    c.controls.search:SetText(words or "")
    local job = coroutine.create(c.ListBuilder); while coroutine.status(job) ~= "dead" do local ok, e = coroutine.resume(job, c); if not ok then error(e, 0) end end
  else c.searchTerm = words or ""; c:UpdateSearch() end
  local n = 0
  for i, l in ipairs(c.list) do
    local hit = k == "notableDB" or not c:IsSearchActive() or c.searchInfos[i] and c.searchInfos[i].matches
    if hit then
      n = n + 1; if n > last then o.more = true; break end
      local e = { n = i, text = text(l), sel = (k == "notableDB" and c.selValue == l) or (k ~= "notableDB" and c.selIndex == i) }
      if k == "notableDB" then e.sub = table.concat(l.sd or {}, " / ") elseif type(l) == "table" and l.modList and k:match("^displayItemAffix") then local g = quick(k, i); e.sub = level(g); if #l.modList > 1 then e.sub = H.plain(g[1]) .. (e.sub and ", " .. e.sub or "") end end
      o.list[n] = e
    end
  end
  if k ~= "notableDB" then c:ResetSearch() end
  o.reads = k == "notableDB" or c.tooltipFunc and true or false
  return o
end
-- PoB's own words about a box, or about one choice of it.
function B.craftTip(k, n)
  local o = H.lines(tip(k, n))
  if o[1] and k:match("^displayItemAffix%d") and n then table.insert(o, 1, "^7" .. text(find(k).list[n])); table.insert(o, 2, "-") end
  return o
end

-- What opens a page of the window.
function B.openItem(id)
  local t = build.itemsTab; local item = assert(t.items[id], "PoB has no item " .. tostring(id)); pops = {}
  local new_ = new("Item"):Item(item:BuildRaw()); new_.id = item.id; t:SetDisplayItem(new_)
  return B.side()
end
function B.openUnique(name)
  local item = main.uniqueDB.list[name]
  if not item then for k, u in pairsSortByKey(main.uniqueDB.list) do if not item and (u.title == name or H.plain(u.name) == name) then item = u end end end
  pops = {}; build.itemsTab:CreateDisplayItemFromRaw(assert(item, "PoB has no unique item " .. tostring(name)).raw, true)
  return B.side()
end
function B.openText(s)
  assert(new("Item"):Item(s).base, "The item is invalid."); pops = {}
  build.itemsTab:CreateDisplayItemFromRaw(s, true)
  return B.side()
end
-- "Craft item...", or "Create custom..." with text true.
function B.newItem(custom)
  shut(); local _, now = with({}, function() if custom then build.itemsTab:EditDisplayItemText() else build.itemsTab:CraftItem() end end); pops = now
  return B.side()
end
function B.shutItem() shut(); return B.side() end

-- Uses one box, as a click or a key does. A choice of a list comes as its text, with its number in the list for two of the same text.
-- "line:3" is the slider of the third line with a range, and "foulborn:3" the tick beside it. PoB has one slider for these lines and a list to choose the line.
function B.editItem(k, v, n)
  local t = build.itemsTab; assert(t.displayItem or pops[1], "PoB has no open item")
  if k == "shut" then pops = {}; return B.side() end -- he left an open box with the back button
  local what, i = k:match("^(%a+):(%d+)$")
  if what then
    local c = t.controls; pops = {}; i = tonumber(i)
    assert(t.displayItem.rangeLineList[i], "PoB has no such line"); c.displayItemRangeLine.selIndex = i
    if what == "foulborn" then c.displayItemMutatedCheckbox.changeFunc(v) else c.displayItemRangeSlider.val = v; c.displayItemRangeSlider.changeFunc(v) end
    return B.side()
  end
  local c, inBox = find(k); if not inBox then pops = {} end
  assert(c:IsShown() and c:IsEnabled(), "PoB does not show this box now")
  local _, now = with(pops, function()
    if k == "notableDB" then for _, l in pairs(c.db) do if l.dn == v and l.recipe and #l.recipe > 0 then c.selValue = l end end
    elseif c.list then
      local at = n and c.list[n] and text(c.list[n]) == v and n
      for i, l in ipairs(c.list) do if not at and text(l) == v then at = i end end
      assert(at, "PoB has no choice " .. tostring(v)); c:ResetSearch(); c:SetSel(at)
    elseif c.SetText then
      if c.isNumeric then v = (v and string.format("%d", v) or ""):gsub("%D", ""):sub(1, c.limit) else v = sanitiseText(v or "") end
      c:SetText(v, true)
    elseif c.GetDivVal then c.val = v; c.changeFunc(v)
    elseif c.onClick then c.onClick()
    else c.state = v and true or false; if c.changeFunc then c.changeFunc(c.state) end end
  end)
  pops = now
  return B.side()
end

-- "Save" or "Add to build". slot is where a new item goes, and with no slot PoB puts it in the first empty one.
function B.saveItem(slot)
  local t = build.itemsTab; local item = assert(t.displayItem, "PoB has no open item"); pops = {}
  if slot and not t.items[item.id] then
    assert(t:IsItemValidForSlot(item, slot), "PoB does not put this item in " .. slot)
    t:AddItem(item, true); t.slots[slot]:SetSelItemId(item.id); t:AddDisplayItem(true)
  else t:AddDisplayItem() end
  H.frame(); return B.side()
end
