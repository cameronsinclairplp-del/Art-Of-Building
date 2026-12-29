-- The card of one item: ["card", "item", "Helmet"].
-- now: the numbers with the item. Each entry of lines has the text of one modifier, its kind, and without: what is different with only that modifier off.
-- bare: what is different with no modifier at all. off: what is different with the empty slot. So "off against bare" is what the base type gives: its defences and its sockets.
-- bareDefence: the defences in the text of the item with no modifier, so they are the numbers of the base type. defence has them with its own modifiers.
-- with: only for a line that the item has two times. unread: PoB cannot read this line, so no number of PoB has it in it.
-- E.card("item", "Belt", "keep") gives the function that puts the item back as it is now, with the jewels in its Abyssal Sockets.
-- E.card("item", "Helmet", "lines") gives only the lines, with no reading. The item stays as it is.
return function(E)
  local function defences(it) local d = {}; for _, k in ipairs({ "Armour", "Evasion", "EnergyShield", "Ward", "BlockChance" }) do local v = it.armourData and it.armourData[k]; if v and v > 0 then d[k] = v end end; return d end
  -- The lines of an item: the line of PoB, and its kind. A unique item keeps the lines of its old forms, and they are no part of it now.
  local function shape(l) return (l:gsub("%b()", "#"):gsub("%d+%.?%d*", "#")) end
  local function linesOf(item)
    local list = {}
    local function add(mods, kind) for _, l in ipairs(mods or {}) do if item:CheckModLineVariant(l) then list[#list + 1] = { l, kind or l.crafted and "bench" or l.prefix and "prefix" or l.suffix and "suffix" or "modifier" } end end end
    add(item.enchantModLines, "enchant"); add(item.implicitModLines, "implicit"); add(item.explicitModLines)
    -- An implicit modifier that the base type does not have, such as one of the Searing Exarch.
    local own = {}; for l in ((item.base.implicit or "") .. "\n"):gmatch("(.-)\n") do own[shape(l)] = true end
    for _, x in ipairs(list) do if x[2] == "implicit" and not own[shape(x[1].line)] then x[2] = "added" end end
    return list
  end
  -- The text as PoB shows it on the item: "+(21-28)%" in the middle of its range is "+25%". Some lines of PoB have a line break in them.
  local function textOf(l) return (itemLib.applyRange(l.line, l.range or 0.5, l.valueScalar):gsub("\n", " ")) end
  -- PoB takes a jewel out of an Abyssal Socket for good when the socket goes away. So the way back puts the jewels in again.
  local function keep(slot)
    local raw, jewels = E.worn(slot):BuildRaw(), {}
    for name, s in pairs(build.itemsTab.slots) do if name:sub(1, #slot + 9) == slot .. " Abyssal " and s.selItemId and s.selItemId ~= 0 then jewels[name] = s.selItemId end end
    return function()
      E.equip(slot, raw, true)
      if next(jewels) then for name, id in pairs(jewels) do build.itemsTab.slots[name]:SetSelItemId(id) end; build.itemsTab:PopulateSlots(); E.refresh() end
    end
  end
  return function(slot, only)
    if only == "keep" then return keep(slot) end
    if only == "lines" then local out = {}; for i, x in ipairs(linesOf(E.worn(slot))) do out[i] = { text = textOf(x[1]), kind = x[2] } end; return out end
    local item, now = E.worn(slot), E.reading()
    local back, list = keep(slot), linesOf(item)
    local out = { name = item.title or item.name, base = item.baseName, rarity = item.rarity, type = item.type, itemLevel = item.itemLevel, quality = item.quality or 0,
      levelNeeded = item.requirements.level or 0, strNeeded = item.requirements.str or 0, dexNeeded = item.requirements.dex or 0, intNeeded = item.requirements.int or 0,
      sockets = #item.sockets > 0 and E.socketText(slot) or nil, defence = defences(item), lines = {}, now = now }
    local function differs() return E.differs(now, E.reading()) or false end
    -- PoB writes an enchantment and an implicit modifier under the same count, "Implicits: 2".
    local function without(x) E.setLine(slot, x[1].line, "", (x[2] == "implicit" or x[2] == "added" or x[2] == "enchant") and "implicit" or nil) end
    for i, x in ipairs(list) do
      -- An item can have the same line two times, such as "Has 1 Abyssal Socket". Each of them alone would change nothing when the second socket is empty.
      -- So the first of the two is read with the second one off, and "with" says what is different then. The two parts together give what both lines give.
      local with
      for k = i + 1, #list do if list[k][1].line == x[1].line then without(list[k]); with = true end end
      if with then with = differs() end
      without(x)
      out.lines[#out.lines + 1] = { text = textOf(x[1]), kind = x[2], unread = x[1].extra and true or nil, with = with, without = differs() }
      back()
    end
    for _, x in ipairs(list) do without(x) end
    out.bare = differs(); out.bareDefence = defences(E.worn(slot))
    E.takeOff(slot); out.off = differs()
    return out
  end
end
