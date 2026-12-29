-- The card of an item that takes the place of another one: ["card", "swap", "Belt", others, own].
-- others has the changes of the other controls, and own the changes of this position: the swap, and what comes with it, such as the jewels of a belt.
-- now: the numbers before the swap. old: the reading of the kind "item" for the item that leaves, in the build before the swap. It is not there when the slot was empty.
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
    out.new = E.card("item", slot); out.new.now = E.differs(now, out.new.now) or false
    return out
  end
end
