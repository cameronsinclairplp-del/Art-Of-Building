-- The card of the lines that a control puts on an item, or takes off: ["card", "line", "Weapon 1", others, own, ref, first].
-- others, own, ref and first are lists of changes: those of the other controls, those of this position, those of the position to compare with, and those of the start position.
-- item: the reading of the kind "item", with every line that the item has at this position. mine marks each line that the item does not have at the position ref.
-- absent: the lines that the item has in the build file or at the position ref, and not here.
-- fresh: the item itself is not there at the position ref, so its base type is new too.
-- was: the numbers at the start position, when they are not the numbers here. A line that comes on then shows a gain from there.
return function(E)
  return function(slot, others, own, ref, first)
    local function name() local ok, item = pcall(E.worn, slot); return ok and item.name or nil end
    local function lines() return name() and E.card("item", slot, "lines") or {} end
    -- Looks at another position of this control, and puts the item back. Only changes of this item count, because only the item comes back.
    local function at(steps, look)
      local back = name() and E.card("item", slot, "keep")
      for _, s in ipairs(steps) do if s[2] == slot then E.change(s) end end
      local out = look()
      if back then back() else E.takeOff(slot) end
      return out
    end
    local whole, called = lines(), name()
    for _, s in ipairs(others) do E.change(s) end
    if name() ~= called then whole = lines() end
    local then_, was = at(ref, lines), at(first, E.reading)
    local fresh = not at(ref, name)
    for _, s in ipairs(own) do E.change(s) end
    local out = { item = E.card("item", slot), absent = {}, fresh = fresh or nil }
    out.was = E.differs(out.item.now, was)
    local here, there, seen = {}, {}, {}
    for _, l in ipairs(then_) do there[l.text] = true end
    for _, l in ipairs(out.item.lines) do here[l.text] = true; if not there[l.text] then l.mine = true end end
    for _, list in ipairs({ whole, then_ }) do for _, l in ipairs(list) do if not here[l.text] and not seen[l.text] then seen[l.text] = true; out.absent[#out.absent + 1] = l end end end
    return out
  end
end
