-- The card of a flask in use: ["card", "flask", "Flask 4"].
-- It is the reading of the kind "item" with the tick on. buff has the lines of the base type, such as "+1500 to Armour". was: what is different with no tick, so with the flask not in use.
return function(E)
  return function(slot)
    E.flaskOff(slot); local was = E.reading(); E.flaskOn(slot)
    local buff = {}; for i, l in ipairs(E.worn(slot).buffModLines or {}) do buff[i] = l.line end
    local out = E.card("item", slot)
    out.buff, out.was = buff, E.differs(out.now, was) or false
    return out
  end
end
