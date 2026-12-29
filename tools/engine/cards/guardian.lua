-- The card of the items that the Animate Guardian wears: ["card", "guardian", { "Leer Cast, Festival Mask", "Dying Breath, Iron Staff" }].
-- The changes of the start position come before it, so now is the build at the start. none: what is different when the guardian wears nothing.
-- items: each item alone on the guardian. with is what is different from none with the whole item, and bare with the item that has no line.
-- Each entry of lines has the text of one line, and without: what is different from "with" when only that line is off. unread: PoB cannot read this line.
-- own has the numbers of the guardian itself, with the item. A line that only makes the guardian stronger moves those. PoB shows them when Animate Guardian is the main skill.
return function(E)
  local tab = build.itemsTab
  -- Wears one item. take: the lines to leave out, by their place in the list of PoB.
  local function wear(raw, take)
    E.guardian()
    local item = new("Item"):Item(raw); item:NormaliseQuality(); item:BuildModList()
    if take then
      local keep = { implicitModLines = {}, explicitModLines = {} }
      for list, kept in pairs(keep) do for _, l in ipairs(item[list]) do if not take(l) then kept[#kept + 1] = l end end; item[list] = kept end
      item:BuildAndParseRaw(); item:BuildModList()
    end
    tab:AddItem(item, true)
    tab.itemSets[tab.itemSetOrderList[#tab.itemSetOrderList]][item:GetPrimarySlot()] = { selItemId = item.id }
    E.refresh(); return item
  end
  local function own()
    local group = build.mainSocketGroup; E.main("Animate Guardian")
    local m, o = E.minion(), build.calcsTab.mainOutput.Minion; build.mainSocketGroup = group; E.refresh()
    return { life = m.life, energyShield = m.energyShield, hitDps = m.hitDps, hitsPerSecond = m.hitsPerSecond, resist = m.resist, armour = o.Armour or 0, movementSpeed = math.floor(((o.MovementSpeedMod or 1) - 1) * 100 + 0.5),
      overCap = { fire = o.FireResistOverCap or 0, cold = o.ColdResistOverCap or 0, lightning = o.LightningResistOverCap or 0, chaos = o.ChaosResistOverCap or 0 } }
  end
  return function(names)
    local now = E.reading()
    E.guardian(); local empty, none = E.reading(), own()
    local out = { now = now, none = E.differs(now, empty) or false, own = none, items = {} }
    for _, name in ipairs(names) do
      local raw = assert(main.uniqueDB.list[name], "PoB has no unique item called " .. tostring(name)).raw
      local item = wear(raw)
      local with, mine = E.reading(), own()
      local one = { name = item.title, base = item.baseName, rarity = item.rarity, with = E.differs(empty, with) or false, own = E.differs(none, mine) or false, lines = {} }
      for _, k in ipairs({ "implicit", "explicit" }) do
        for i, l in ipairs(item[k .. "ModLines"]) do
          if item:CheckModLineVariant(l) then
            local text = l.line; wear(raw, function(x) return x.line == text and item:CheckModLineVariant(x) end)
            one.lines[#one.lines + 1] = { text = (itemLib.applyRange(text, l.range or 0.5, l.valueScalar):gsub("\n", " ")), kind = k == "implicit" and k or "modifier", unread = l.extra and true or nil,
              without = E.differs(with, E.reading()) or false, own = E.differs(mine, own()) or false }
          end
        end
      end
      wear(raw, function() return true end); one.bare, one.bareOwn = E.differs(empty, E.reading()) or false, E.differs(none, own()) or false
      out.items[#out.items + 1] = one
    end
    return out
  end
end
