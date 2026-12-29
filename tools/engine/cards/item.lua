-- The card of one item: ["card", "item", "Helmet"].
-- now: the numbers with the item. Each entry of lines has the text of one modifier, its kind, and without: what is different with only that modifier off.
-- bare: what is different with no modifier at all. off: what is different with the empty slot. So "off against bare" is what the base type gives: its defences and its sockets.
-- bareDefence: the defences in the text of the item with no modifier, so they are the numbers of the base type. defence has them with its own modifiers.
return function(E)
  local function defences(it) local d = {}; for _, k in ipairs({ "Armour", "Evasion", "EnergyShield", "Ward", "BlockChance" }) do local v = it.armourData and it.armourData[k]; if v and v > 0 then d[k] = v end end; return d end
  return function(slot)
    local item, now = E.worn(slot), E.reading()
    local raw, list = item:BuildRaw(), {}
    local out = { name = item.title or item.name, base = item.baseName, rarity = item.rarity, type = item.type, itemLevel = item.itemLevel, quality = item.quality or 0,
      levelNeeded = item.requirements.level or 0, strNeeded = item.requirements.str or 0, dexNeeded = item.requirements.dex or 0, intNeeded = item.requirements.int or 0,
      sockets = #item.sockets > 0 and E.socketText(slot) or nil, defence = defences(item), lines = {}, now = now }
    local function differs() return E.differs(now, E.reading()) or false end
    for _, l in ipairs(item.enchantModLines or {}) do list[#list + 1] = { l, "enchant" } end
    for _, l in ipairs(item.implicitModLines) do list[#list + 1] = { l, "implicit" } end
    for _, l in ipairs(item.explicitModLines) do list[#list + 1] = { l, l.crafted and "bench" or l.prefix and "prefix" or l.suffix and "suffix" or "modifier" } end
    -- PoB writes an enchantment and an implicit modifier under the same count, "Implicits: 2".
    local function without(x) E.setLine(slot, x[1].line, "", (x[2] == "implicit" or x[2] == "enchant") and "implicit" or nil) end
    for _, x in ipairs(list) do
      without(x)
      -- The text as PoB shows it on the item: "+(21-28)%" in the middle of its range is "+25%".
      out.lines[#out.lines + 1] = { text = itemLib.applyRange(x[1].line, x[1].range or 0.5, x[1].valueScalar), kind = x[2], without = differs() }
      E.equip(slot, raw, true)
    end
    for _, x in ipairs(list) do without(x) end
    out.bare = differs(); out.bareDefence = defences(E.worn(slot))
    E.takeOff(slot); out.off = differs()
    return out
  end
end
