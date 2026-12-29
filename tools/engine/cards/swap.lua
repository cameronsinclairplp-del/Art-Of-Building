-- The card of an item that takes the place of another one: ["card", "swap", "Belt", others, own].
-- others has the changes of the other controls, and own the changes of this position: the swap, and what comes with it, such as the jewels of a belt.
-- now: the numbers before the swap. old: the reading of the kind "item" for the item that leaves, in the build before the swap. It is not there when the slot was empty.
-- same: only when both items have one base type. What is different on the new item with the sockets and the quality of the old one, against the new item as it is.
-- new: the same for the item that comes, in the build after every change of this position. Its "now" is written as what differs from the numbers before.
return function(E)
  return function(slot, others, own)
    for _, s in ipairs(others) do E.change(s) end
    local now = E.reading()
    local out = { now = now }
    if pcall(E.worn, slot) then
      local back = E.card("item", slot, "keep")
      out.old = E.card("item", slot); out.old.now = nil
      back()
      assert(not E.differs(now, E.reading()), "the build is not the same after the reading of the old item in " .. slot)
    end
    for _, s in ipairs(own) do E.change(s) end
    local putOn = E.card("item", slot, "keep")
    out.new = E.card("item", slot); local whole = out.new.now; out.new.now = E.differs(now, whole) or false
    if out.old and out.old.base == out.new.base then
      putOn(); local item = E.worn(slot); item.quality = out.old.quality; item:BuildAndParseRaw()
      if out.old.sockets then E.sockets(slot, out.old.sockets) else E.refresh() end
      out.same = E.differs(whole, E.reading()) or false
    end
    return out
  end
end
