-- The Configuration tab: PoB's own sections, labels, choices, and which ones it shows for this build.
local options = LoadModule("Modules/ConfigOptions")
function B.config()
  local tab, out, cur = build.configTab, {}, nil
  tab:UpdateControls()
  for _, v in ipairs(options) do
    if v.section then cur = { name = v.section, list = {} }; out[#out + 1] = cur
    elseif v.var and v.type ~= "text" and not v.var:match("^MapPrefix") and not v.var:match("^MapSuffix") then
      local c = tab.varControls[v.var]
      local ok, shown = pcall(H.call, c.shown, c)
      if ok and shown then
        local label = H.plain(H.call(v.label)):gsub(":%s*$", "")
        local e = { var = v.var, label = label, type = v.type == "check" and "check" or v.list and "list" or "number", value = tab.input[v.var], hold = tab.placeholder[v.var], tip = type(v.tooltip) == "string" and v.tooltip or nil }
        if v.list then
          e.list = {}; for _, l in ipairs(v.list) do e.list[#e.list + 1] = { v = l.val, t = H.plain(l.label) } end
          if e.value == nil then e.value = v.list[v.defaultIndex or 1].val end
        end
        cur.list[#cur.list + 1] = e
      end
    end
    if v.section == "Custom Modifiers" then
      for i, m in ipairs(tab.configSets[tab.activeConfigSetId].customModsList or {}) do cur.list[#cur.list + 1] = { type = "mods", at = i, label = m.title, value = m.enabled and true or false, text = m.text or "" } end
    end
  end
  return out
end
-- PoB reads some drop-downs themselves and not the saved value (the kind of boss, the tier of a map), so they must show the new choice first.
function B.set(var, value) local t = build.configTab; t.input[var] = value; t:UpdateControls(); t:BuildModList(); H.frame(); return B.side() end
-- The tick of one block of Custom Modifiers.
function B.mods(i, on) local t = build.configTab; t.configSets[t.activeConfigSetId].customModsList[i].enabled = on; t:BuildModList(); H.frame(); return B.side() end
