-- The Items tab: what stands in each slot.
local order = { "Weapon 1", "Weapon 2", "Helmet", "Body Armour", "Gloves", "Boots", "Amulet", "Ring 1", "Ring 2", "Belt", "Flask 1", "Flask 2", "Flask 3", "Flask 4", "Flask 5" }
function B.items()
  local out = {}
  for _, n in ipairs(order) do
    local s = build.itemsTab.slots[n]; local e = { slot = n, id = s.selItemId, list = {} }
    for k, id in ipairs(s.items) do local it = build.itemsTab.items[id]; e.list[k] = { id = id, name = it and H.plain(it.name) or "None", rarity = it and it.rarity } end
    out[#out + 1] = e
  end
  return out
end
function B.itemText(n, id)
  local tip = new("Tooltip"):Tooltip(); local s = build.itemsTab.slots[n]; local it = build.itemsTab.items[id]
  if it then build.itemsTab:AddItemTooltip(tip, it, s) end
  return H.lines(tip)
end
-- Puts an item of the build in a slot. 0 takes it off.
function B.wear(n, id) build.itemsTab.slots[n]:SetSelItemId(id); build.itemsTab:PopulateSlots(); H.frame(); return B.side() end
