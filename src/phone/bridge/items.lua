-- The Items tab: what stands in each slot, the item list, the lists of uniques and templates, the item sets, and the items of another build.
-- Every change goes through PoB's own controls or does the same as they do, and it makes one step for Ctrl+Z.
-- A page names an item in one of three ways: its number in the build, { db = 1, name = "..." } for an item of PoB's lists, or { text = "..." }.
local LISTS = { "uniqueDB", "rareDB", "visceraDB" } -- in the order of the box "Import from:"
local function word(c) return (H.plain(H.call(c.label, c)):gsub(":%s*$", "")) end
local function done() H.frame(); return B.side() end
-- PoB finds the sockets of the tree when it draws the tab. The page has no drawing, so they are found here.
local function tab() build.itemsTab:UpdateSockets(); return build.itemsTab end
-- A cluster jewel takes its points with it, and PoB does not give them back when the same jewel comes back. They are kept here, one list for each set of cluster jewels.
local kept = {}
local function clusters()
  local t, o = build.itemsTab, { tostring(build.spec) }
  for id, s in pairs(t.sockets) do local it = t.items[s.selItemId]; if it and it.jewelData and it.jewelData.clusterJewelValid then o[#o + 1] = id .. "=" .. s.selItemId end end
  table.sort(o); return table.concat(o, " ")
end
local function keeping(f)
  local own = {}; for _, g in pairs(build.spec.subGraphs) do for _, n in ipairs(g.nodes) do if n.id and build.spec.allocNodes[n.id] then own[#own + 1] = n.id end end end
  kept[clusters()] = own; f()
  local spec = build.spec; for _, id in ipairs(kept[clusters()] or {}) do if not spec.allocNodes[id] then table.insert(spec.allocSubgraphNodes, id) end end
  spec:BuildClusterJewelGraphs() -- also needed after Ctrl+Z and after another tree, or a jewel that changes points near it does nothing
end
local function slot(t, n) return assert(t.slots[n], "PoB has no slot " .. tostring(n)) end
local function shown(s) return s:IsShown() and not s.inactive end
local function raw(t, ref)
  if type(ref) == "number" then return assert(t.items[ref], "PoB has no item " .. ref):BuildRaw() end
  return ref.text or assert(main[LISTS[ref.db]].list[ref.name], "PoB has no item " .. tostring(ref.name)).raw
end
local function item(t, ref)
  if type(ref) == "number" then return (assert(t.items[ref], "PoB has no item " .. ref)) end
  local it = new("Item"):Item(raw(t, ref)); assert(it.base, "PoB cannot read this item.")
  it:NormaliseQuality(); it:BuildModList(); return it
end
-- An item as a tile or a row shows it. title is the short name, and base is its base type when the name does not have it.
local function face(it) return { name = it.name, title = it.title or it.name, base = it.title and it.baseName or nil, type = it.base.weapon and "Weapon" or it.type, kind = it.type, baseName = it.baseName, rarity = it.rarity, label = colorCodes[it.rarity] .. (it.title or it.name) } end

function B.items()
  local t = tab(); local c, set = t.controls, t.activeItemSet
  local out = { slots = {}, bag = {}, sets = {}, undo = t.undo[2] ~= nil, second = set.useSecondWeaponSet and true or false, trees = build.treeTab:GetSpecList(), tree = build.treeTab.activeSpec,
    words = { set = word(c.setLabel), manage = word(c.setManage), weapons = word(c.weaponSwapLabel), one = word(c.weaponSwap1), two = word(c.weaponSwap2), worn = word(c.slotHeader), more = word(c.wickermanHeader), tree = word(c.specLabel), craft = word(c.craftDisplayItem), from = word(c.selectDBLabel), lists = c.selectDB.list } }
  for i, id in ipairs(t.itemSetOrderList) do out.sets[i] = t.itemSets[id].title or "Default"; if id == t.activeItemSetId then out.set = i end end
  local on = {}
  for _, s in ipairs(t.orderedSlots) do
    if shown(s) then
      local it = t.items[s.selItemId]; local e = it and face(it) or {}
      e.slot, e.what, e.id, e.fits = s.slotName, s.label, it and it.id or 0, #s.items - 1
      e.group = s.controls.activate and "flask" or s.nodeId and "tree" or s.parentSlot and "abyss" or s.shown == c.wickermanHeader.shown and "more" or "worn"
      e.of = s.parentSlot and s.parentSlot.slotName or nil
      if s.controls.activate then e.on = s.active and true or false end
      if it then on[it.id] = true end; out.slots[#out.slots + 1] = e
    end
  end
  for _, id in ipairs(t.itemOrderList) do local it = t.items[id]; if not on[id] then out.bag[#out.bag + 1] = { id = id, title = it.title or it.name, name = it.name } end end
  return out
end

-- What PoB shows when the pointer is over an item. n is its slot, or false. In a list of PoB the text says where the item comes from, too.
function B.itemText(n, ref)
  local t = tab(); local tip, db = new("Tooltip"):Tooltip(), type(ref) == "table" and ref.db
  if ref ~= 0 then t:AddItemTooltip(tip, db and main[LISTS[db]].list[ref.name] or item(t, ref), n and slot(t, n) or nil, db and true or nil) end
  return H.lines(tip)
end
-- The text of an item, as Ctrl+C gives it.
function B.itemRaw(ref) local t = tab(); local it = item(t, ref); local e = face(it); e.text = raw(t, ref); return e end
-- The slots that can take an item now, in PoB's order, with what each one holds. first is the slot of Ctrl+click.
function B.fits(ref)
  local t = tab(); local it, out = item(t, ref), {}
  local first = it:GetPrimarySlot(); if t.slots[first] and t.slots[first].weaponSet == 1 and t.activeItemSet.useSecondWeaponSet then first = first .. " Swap" end
  for _, s in ipairs(t.orderedSlots) do
    if shown(s) and t:IsItemValidForSlot(it, s.slotName) then
      local own = t.items[s.selItemId]
      out[#out + 1] = { slot = s.slotName, what = s.label, first = s.slotName == first, id = own and own.id or 0, label = own and colorCodes[own.rarity] .. own.name or nil, on = own ~= nil and own.id == it.id }
    end
  end
  return out
end
-- PoB's own box of one slot: "None", and each item of the build that fits.
function B.choices(n)
  local t = tab(); local s = slot(t, n); s:Populate(); s:UpdateEquippedDetails(); local out = { what = s.label, id = s.selItemId, list = {} }
  for i, x in ipairs(s.list) do out.list[i] = { id = s.items[i], label = type(x) == "table" and x.label or x, note = type(x) == "table" and x.detail and H.plain(x.detail) or nil } end
  return out
end

-- Puts an item in a slot. 0 takes it off. An item of the build goes in as from the box of the slot, and any other one as when he drags it there.
-- more: { ["Belt Abyssal Socket 1"] = 12 }, the jewels that left with the item before, so that they come back with it.
function B.wear(n, ref, more)
  local t = tab(); local s = slot(t, n)
  if type(ref) == "number" then
    assert(ref == 0 or t:IsItemValidForSlot(item(t, ref), n), "This item does not fit in " .. s.label .. ".")
    if ref == s.selItemId and not more then return B.side() end
    keeping(function()
      s:SetSelItemId(ref); t:PopulateSlots()
      for k, id in pairs(more or {}) do if t.items[id] and not t.slots[k].inactive then t.slots[k]:SetSelItemId(id) end end
      if more then t:PopulateSlots() end
    end)
    t:AddUndoState()
  else
    assert(t:IsItemValidForSlot(item(t, ref), n), "This item does not fit in " .. s.label .. ".")
    keeping(function() s:ReceiveDrag("Item", { raw = raw(t, ref) }) end)
  end
  return done()
end
-- Puts an item in the item list of the build, and no slot changes.
function B.addItem(ref) local t = tab(); item(t, ref); t.controls.itemList:ReceiveDrag("Item", { raw = raw(t, ref) }); return done() end
-- The tick of a flask.
function B.flask(n, on) local s = slot(tab(), n); s.controls.activate.state = on; s.controls.activate.changeFunc(on); return done() end
function B.weaponSet(two) build.itemsTab.controls[two and "weaponSwap2" or "weaponSwap1"].onClick(); return done() end
-- After another tree, PoB's first count still uses a part of the old one. The second count is right, and gives the numbers of a fresh import.
function B.itemTree(i) keeping(function() build.itemsTab.controls.specSelect.selFunc(i) end); H.frame(); build.buildFlag = true; return done() end
-- PoB keeps the first state for Ctrl+Z before it has read the jewels of the tree, and then Ctrl+Z can lose points. So it is kept once more here.
H.onLoad[#H.onLoad + 1] = function() kept = {}; build.itemsTab:ResetUndo() end
-- Ctrl+Z. PoB keeps the tick of a flask in two places and brings only one back, so the other one follows here.
function B.undoItems()
  local t = build.itemsTab; keeping(function() t:Undo() end)
  for n, s in pairs(t.slots) do if s.controls.activate then s.active = t.activeItemSet[n].active; s.controls.activate.state = s.active end end
  return done()
end

-- One item beside the one in a slot: the lines of both with no change, and then PoB's change for this slot alone.
-- PoB compares no two flasks. It says what each flask does when it is in use, so these lines stay with each one.
function B.versus(n, ref)
  local t = tab(); local s, it = slot(t, n), item(t, ref); local own, flask = t.items[s.selItemId], it.base.flask or it.base.tincture
  local function lines(x) local tip, keep = new("Tooltip"):Tooltip(), t.showStatDifferences; t.showStatDifferences = flask and true or false; local ok, e = pcall(t.AddItemTooltip, t, tip, x, s); t.showStatDifferences = keep; assert(ok, e); return H.lines(tip) end
  local out = { what = s.label, own = own and lines(own) or {}, new = lines(it), change = {} }
  if not flask then
    local tip, keep = new("Tooltip"):Tooltip(), main.slotOnlyTooltips; main.slotOnlyTooltips = true
    local ok, e = pcall(t.AddItemStatDifferences, t, tip, it, it.base, s); main.slotOnlyTooltips = keep; assert(ok, e); out.change = H.lines(tip)
  end
  return out
end

-- The item list, with PoB's note for each item, and its box that shows only a part of them.
function B.itemList(only)
  local t = tab(); local l = t.controls.itemList; l:UpdateLoadoutList(); l.controls.loadoutFilter.selIndex = only or 1; l:UpdateList()
  local out = { list = {}, only = {}, at = l.controls.loadoutFilter.selIndex, sort = word(l.controls.sort), unused = word(l.controls.deleteUnused), all = word(l.controls.deleteAll), delete = word(l.controls.delete) }
  for i, x in ipairs(l.controls.loadoutFilter.list) do out.only[i] = H.plain(x) end
  for i, id in ipairs(l.list) do
    local it = t.items[id]; local full = l:GetRowValue(1, i, id)
    out.list[i] = { id = id, label = colorCodes[it.rarity] .. it.name, note = H.plain(full:sub(#colorCodes[it.rarity] + #it.name + 1)):gsub("^%s*%(", ""):gsub("%)$", "") }
  end
  return out
end
function B.sortItems() tab().controls.itemList.controls.sort.onClick(); return done() end

-- Some buttons of PoB open a small window first. ask gives its words, and yes presses its button. name is what he typed there.
local function window(open, yes, name)
  open(); local p = main.popups[1]; if not p then return {} end
  local c, out = p.controls, { title = p.title, lines = {} }
  for _, l in ipairs(c) do if l._className == "LabelControl" then out.lines[#out.lines + 1] = H.call(l.label) end end
  if c.edit then out.lines[1] = H.call(c.label.label); out.name = c.edit.buf end
  local b = c.confirm or c.save; out.button = H.call(b.label)
  if not yes then main:ClosePopup(); return out end
  if c.edit then c.edit:SetText(name or "", true) end
  if H.call(b.enabled, b) == false or c.edit and not (name or ""):match("%S") then main:ClosePopup(); error("Type a name first.") end
  b.onClick(); return out
end
-- what is the number of an item, "unused" or "all".
local function drop(what)
  local l = tab().controls.itemList
  return function() if what == "unused" then l.controls.deleteUnused.onClick() elseif what == "all" then l.controls.deleteAll.onClick() else l:OnSelDelete(nil, what) end end
end
-- What PoB asks before it deletes something. It is empty when PoB asks nothing.
function B.askDelete(what)
  if what == "unused" then return {} end -- PoB does this one at once
  local t = tab(); local l = t.controls.itemList
  if what ~= "all" and not (t:GetEquippedSlotForItem(t.items[what]) or l:FindEquippedAbyssJewel(what, true) or l:FindSocketedJewel(what, true)) then return {} end
  return window(drop(what))
end
function B.deleteItem(what) keeping(function() window(drop(what), true) end); return done() end

-- "Manage...": the item sets. what is "new", "copy", "rename" or "delete", and i the place of the set in the list.
local function manage(what, i)
  local t = tab(); local l = new("ItemSetListControl"):ItemSetListControl(nil, { 0, 0, 300, 200 }, t); local id = t.itemSetOrderList[i]
  return l, function() if what == "new" then l:CreateItemSet() elseif what == "copy" then l:CopyItemSet(id) elseif what == "rename" then l:RenameItemSet(id) else l:OnSelDelete(i, id) end end
end
function B.itemSets()
  local t = tab(); local l = manage(); local out = { list = {}, new = word(l.controls.new), copy = word(l.controls.copy), rename = word(l.controls.rename), delete = word(l.controls.delete) }
  for i, id in ipairs(t.itemSetOrderList) do local n = 0; for k, x in pairs(t.itemSets[id]) do if type(x) == "table" and (x.selItemId or 0) > 0 then n = n + 1 end end; out.list[i] = { name = t.itemSets[id].title or "Default", at = id == t.activeItemSetId, items = n } end
  return out
end
function B.itemSetText(i) local t = tab(); local tip = new("Tooltip"):Tooltip(); t:AddItemSetTooltip(tip, t.itemSets[t.itemSetOrderList[i]]); return H.lines(tip) end
function B.askItemSet(what, i) local _, f = manage(what, i); return window(f) end
function B.itemSet(what, i, name)
  if what == "use" then build.itemsTab.controls.setSelect.selFunc(i) else local _, f = manage(what, i); window(f, true, name) end
  return done()
end

-- PoB's lists of items. q has the list, the words, and the place of each box that he changed: { db = 1, words = "", slot = 9, sort = 3 }.
local BOXES, FEW = { "slot", "type", "league", "requirement", "obtainable", "searchMode" }, 50
local function database(q)
  local c = tab().controls[LISTS[q.db or 1]]; if not c.leaguesAndTypesLoaded then c:LoadLeaguesAndTypes() end
  c.controls.search.buf = ((q.words or ""):gsub("’", "'"):gsub("%c", ""):sub(1, 100))
  local key = { build.outputRevision, c.controls.search.buf }
  for _, k in ipairs(BOXES) do if c.controls[k] then c.controls[k].selIndex = q[k] or 1; key[#key + 1] = q[k] or 1 end end
  if c.controls.sort then
    local at = q.sort or 1; key[#key + 1] = at
    if c.controls.sort.selIndex ~= at or c.sortMode == "NAME" then c:SetSortMode(c.sortDropList[at].sortMode) end
  end
  return c, table.concat(key, "\1")
end
function B.dbBoxes(n)
  local c = database({ db = n }); local out = { boxes = {} }
  for _, k in ipairs(BOXES) do if c.controls[k] then out.boxes[#out.boxes + 1] = { name = k, list = c.controls[k].list } end end
  if c.controls.sort then out.sort = {}; for i, x in ipairs(c.sortDropList) do out.sort[i] = x.label end end
  return out
end
function B.db(q, more)
  local c, key = database(q); local by = c.sortDetail; local wait = by and by.stat and c.sorted ~= key
  if by and by.stat then
    if wait then c.sortDetail = nil; local o = c.sortOrder; c.sortOrder = { c.sortControl.NAME }; c:ListBuilder(); c.sortDetail, c.sortOrder = by, o end -- by name until PoB has tried each item
  else c:ListBuilder() end
  if wait then c.sorted = nil end
  local out = { list = {}, wait = wait or false, more = #c.list > FEW * (more or 1), all = #c.list }
  for i = 1, math.min(#c.list, FEW * (more or 1)) do local it = c.list[i]; out.list[i] = { name = it.name, title = it.title or it.name, base = it.title and it.baseName or nil, label = colorCodes[it.rarity] .. (it.title or it.name) } end
  return out
end
-- "Sort by": PoB puts each item in each slot that takes it. Each call works for half a second and says how far it is, from 0 to 100.
function B.sortDb(q)
  local c, key = database(q); if c.sorted == key or not (c.sortDetail and c.sortDetail.stat) then return 100 end
  if c.trying ~= key then c.trying, c.run = key, coroutine.create(c.ListBuilder) end
  -- Without a screen, PoB's clock stands still. It needs one here, to stop now and then.
  local still, t = GetTime, os.clock(); GetTime = function() return os.clock() * 1000 end
  local ok, e; repeat ok, e = coroutine.resume(c.run, c) until not ok or coroutine.status(c.run) == "dead" or os.clock() - t > .5
  GetTime = still; collectgarbage(); if not ok then c.trying = nil; error(e) end -- each half second leaves some 50 MB behind
  if coroutine.status(c.run) == "dead" then c.sorted, c.trying, c.run = key, nil, nil; return 100 end
  return math.min(99, tonumber(c.defaultText:match("%((%d+)%%%)")) or 0) -- PoB says 100% a moment before the list is ready
end
-- The name of every unique item, so that a step can name one.
function B.uniqueNames() local o = {}; for _, it in pairs(main.uniqueDB.list) do o[#o + 1] = it.title end; table.sort(o); return o end

-- The items of another build. The open build stays. PoB's own loader reads them, into a small list instead of the tab.
function B.other(path)
  local f = assert(io.open(path)); local x = f:read("*a"); f:close()
  local xml = assert(common.xml.ParseXML(x), "This is not a build code of PoB.")[1]; local t = tab()
  local part = {}; for _, e in ipairs(xml) do if type(e) == "table" then part[e.elem] = part[e.elem] or e end end
  local o = setmetatable({ items = {}, itemOrderList = {}, slots = {}, tradeQuery = {}, ResetUndo = function() end, SetActiveItemSet = function(me, id) me.activeItemSet = me.itemSets[id] or me.itemSets[me.itemSetOrderList[1]] or me.activeItemSet end }, { __index = t })
  function o:CreateItemSet(id, title) local s = setmetatable({ id = id, title = title }, { __index = function(me, k) local v = { selItemId = 0 }; rawset(me, k, v); return v end }); self.itemSets[id] = s; return s end
  if part.Items then t.Load(o, part.Items) end
  local out, on = { worn = {}, rest = {} }, {}
  local function add(l, id, n, what) local it = o.items[id]; if it then local e = face(it); e.slot, e.what, e.text, e.id = n, what, it:BuildRaw(), id; l[#l + 1] = e; on[id] = true end end
  for _, s in ipairs(t.orderedSlots) do if not s.nodeId and o.activeItemSet then add(out.worn, o.activeItemSet[s.slotName].selItemId, s.slotName, s.parentSlot and s.slotName or s.label) end end
  -- The sockets of its tree have the numbers that PoB gives them: only the ones that she took, in the order of their number in the tree.
  local spec, n = nil, 0; for _, e in ipairs(part.Tree or {}) do if type(e) == "table" and e.elem == "Spec" then n = n + 1; if n == (tonumber(part.Tree.attrib.activeSpec) or 1) then spec = e end end end
  if spec then
    local took, jewel, own = {}, {}, {}; for id in (spec.attrib.nodes or ""):gmatch("%d+") do took[tonumber(id)] = true end
    for _, e in ipairs(spec) do if type(e) == "table" and e.elem == "Sockets" then for _, s in ipairs(e) do if type(s) == "table" then jewel[tonumber(s.attrib.nodeId)] = tonumber(s.attrib.itemId) end end end end
    for id in pairs(t.sockets) do if took[id] then own[#own + 1] = id end end; table.sort(own)
    for i, id in ipairs(own) do add(out.worn, jewel[id], "Jewel " .. id, "Socket #" .. i) end
  end
  for _, id in ipairs(o.itemOrderList) do if not on[id] then add(out.rest, id) end end
  return out
end
