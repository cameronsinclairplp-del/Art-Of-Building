-- The Configuration tab: PoB's own sections, labels, choices and help, and which settings it shows for this build.
local options = require("Modules.ConfigOptions")
local byVar = {}
for _, v in ipairs(options) do if v.var then byVar[v.var] = v end end
local NUMBER = { count = true, integer = true, countAllowZero = true, float = true }
-- The words of a control of PoB. Some come from a function, and some of these need a skill that the build does not have.
local function prop(c, name) local ok, x = pcall(H.call, c[name], c); if ok then return x end end
-- PoB's boxes and lists take the values of the build. UpdateControls adds new boxes for Custom Modifiers and keeps the old ones, so the old ones go.
local function sync()
  local tab, keep = build.configTab, {}
  tab:UpdateControls()
  for _, c in ipairs(tab.customModsBlockControls) do keep[c] = true end
  for i = #tab.controls, 1, -1 do local c = tab.controls[i]; if c._className == "CustomModBlockControl" and not keep[c] then table.remove(tab.controls, i) end end
end
-- PoB hides words for its own search behind the end of a choice, after a long gap. Its list cuts them off.
local function choice(l) return (H.plain(l.label):gsub("%s%s%s%s%s+.*$", ""):gsub(":%s*$", "")) end
local function setting(tab, v, c)
  local label, e = H.plain(H.call(v.label)):gsub(":%s*$", "")
  if not v.var then return { type = "head", label = label } end
  e = { var = v.var, label = label, type = v.type == "check" and "check" or v.type == "list" and "list" or NUMBER[v.type] and "number" or "text", value = tab.input[v.var] }
  if v.type == "list" then
    e.list = {}; for i, l in ipairs(v.list) do e.list[i] = { v = l.val, t = choice(l) } end
    e.value = v.list[c.selIndex or 1].val; e.each = v.tooltipFunc and true or nil -- each choice has its own help
  elseif e.type == "number" then e.hold = tonumber(c.placeholder) elseif e.type == "text" then e.hold = c.placeholder end
  e.tip = (v.tooltipFunc or (prop(c, "tooltipText") or "") ~= "") and true or nil
  e.off = c.enabled == false or nil -- PoB lets nobody change it now
  -- PoB draws the edge of a setting in blue when it is not at its start value, and in red when nothing in the build uses it.
  if c.borderFunc then
    local ok, r, g, b = pcall(c.borderFunc)
    if ok and r ~= g then
      e.edge = ("rgb(%d %d %d)"):format(r * 255, g * 255, b * 255)
      if r > g then local tip = new("Tooltip"):Tooltip(); if pcall(c.tooltipFunc, tip, "OUT", 1, v.list and v.list[1]) then local l = H.lines(tip); e.bad = H.plain(l[#l]) end end
    end
  end
  return e
end
function B.config()
  local tab, out, n = build.configTab, {}, 0
  sync()
  local cur, k
  for _, v in ipairs(options) do
    if v.section then n = n + 1; k = 0; cur = { name = v.section, list = {} }; out[n] = cur
    else k = k + 1; local c = tab.sectionList[n].varControlList[k]; if prop(c, "shown") then cur.list[#cur.list + 1] = setting(tab, v, c) end end
    if v.section == "Custom Modifiers" then
      for i, m in ipairs(tab.configSets[tab.activeConfigSetId].customModsList or {}) do
        -- PoB colours a line that it cannot read. PoB's own function says which one.
        local bad, all, text = {}, false, m.text or ""
        for l in (tab.customModsBlockControls[i].controls.textEdit.inactiveText(text)):gmatch("[^\n]+") do
          if H.plain(l):match("%S") then all = true; if l:sub(1, #colorCodes.UNSUPPORTED) == colorCodes.UNSUPPORTED then bad[#bad + 1] = l end end
        end
        cur.list[#cur.list + 1] = { type = "mods", at = i, label = m.title or "", value = m.enabled ~= false, text = text, bad = setmetatable(bad, { __jsontype = "array" }), any = all }
      end
    end
  end
  return out
end

-- What PoB shows when the pointer is over a setting. at: over one choice of its list, from 1. PoB then also says what this choice does to the numbers.
function B.help(var, at)
  local tab, v = build.configTab, byVar[var]; local c = tab.varControls[var]
  local tip, flag, had = new("Tooltip"):Tooltip(), build.buildFlag, copyTable(tab.input, true)
  if not c.tooltipFunc then tip:AddLine(14, prop(c, "tooltipText"))
  elseif v.type == "list" then local i = at or c.selIndex or 1; c.tooltipFunc(tip, at and "HOVER" or "BODY", i, v.list[i])
  else c.tooltipFunc(tip, c.state) end
  -- PoB tries the other value for this text. A boss skill also sets the damage type, so everything goes back.
  for k in pairs(tab.input) do if had[k] == nil then tab.input[k] = nil end end
  for k, x in pairs(had) do tab.input[k] = x end
  sync(); tab:BuildModList(); build.buildFlag = flag
  return H.lines(tip)
end
-- PoB's text for each choice of a list, so that he can read it before he takes one.
function B.choices(var)
  local v, out = byVar[var], {}
  for i, l in ipairs(v.list) do
    local tip = new("Tooltip"):Tooltip(); v.tooltipFunc(tip, "HOVER", i, l)
    out[i] = { t = choice(l), v = l.val, lines = setmetatable(H.lines(tip), { __jsontype = "array" }) }
  end
  return out
end

-- PoB reads some lists themselves and not the saved value (the kind of boss, the boss skill, the tier of a map), so they must show the new choice first.
function B.set(var, value)
  local tab, v = build.configTab, byVar[var]
  if NUMBER[v.type] and value ~= nil then -- a box of PoB takes only the letters of its own filter, 10 at most
    value = tonumber((((value % 1 == 0) and ("%.0f"):format(value) or tostring(value)):gsub(tab.varControls[var].filterPattern, "")):sub(1, 10))
  end
  tab.input[var] = value; sync(); tab:BuildModList()
  -- The boss fills the empty boxes, and a boss skill then reads them.
  if var == "enemyIsBoss" or var == "presetBossSkills" then H.frame(); tab:BuildModList() end
  H.frame(); return B.side()
end
local function block(i, key, x) local tab = build.configTab; tab.configSets[tab.activeConfigSetId].customModsList[i][key] = x; tab:BuildModList(); H.frame(); return B.side() end
-- The tick and the text of one block of Custom Modifiers.
function B.mods(i, on) return block(i, "enabled", on) end
function B.type(i, text) return block(i, "text", (text:gsub("\r", ""))) end
