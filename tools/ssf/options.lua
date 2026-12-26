-- Lists every Configuration option that moves a number of a stage build by 1% or more. tools/engine/ticks.lua starts it with BUILD=ssf-36.
-- It asks PoB which options it shows for this build, sets each one alone, and reads four numbers: the damage of all minions, the effective hit pool,
-- the lowest maximum hit without chaos, and the recovery that pays for the main skill.
return function(E, id)
  local aob = os.getenv("AOB")
  E.load(aob .. "/builds/ssf/" .. id .. ".xml")
  local tab = build.configTab
  local function read()
    local o, m = E.raw(), E.minion()
    local blood = (o.LifePerSecondCost or 0) > 0 and (o.ManaPerSecondCost or 0) == 0
    return { m and m.all or 0, o.TotalEHP or 0, math.min(o.PhysicalMaximumHitTaken, o.FireMaximumHitTaken, o.ColdMaximumHitTaken, o.LightningMaximumHitTaken), blood and o.LifeRegenRecovery or o.ManaRegenRecovery or 0 }
  end
  local base = read()
  print(string.format("%s: damage of all minions %.0f, effective hit pool %.0f, lowest maximum hit %.0f, recovery %.1f a second", id, base[1], base[2], base[3], base[4]))
  local rows = {}
  local function try(option, value, text)
    local old = tab.input[option.var]
    tab.input[option.var] = value
    tab:BuildModList(); E.refresh()
    local now, most, change = read(), 0, {}
    for i = 1, 4 do change[i] = base[i] == 0 and 0 or (now[i] / base[i] - 1) * 100; most = math.max(most, math.abs(change[i])) end
    tab.input[option.var] = old
    if most < 1 then return false end
    rows[#rows + 1] = { most = most, line = string.format("  %-46s = %-12s damage %+7.1f%%  hit pool %+7.1f%%  lowest maximum hit %+7.1f%%  recovery %+7.1f%%   [%s]", (option.label or option.var):gsub("%^x%x%x%x%x%x%x", ""):gsub("%^%d", ""), text, change[1], change[2], change[3], change[4], option.var) }
    return true
  end
  -- The four map prefixes share one list, and so do the four suffixes. One of each is enough.
  local same = { MapPrefix2 = true, MapPrefix3 = true, MapPrefix4 = true, MapSuffix2 = true, MapSuffix3 = true, MapSuffix4 = true }
  -- The size that a count can have in a fight. An option that is not here gets 1.
  local counts = { multiplierWitheredStackCount = 15, multiplierWitheredStackCountSelf = 0, multiplierPoisonOnEnemy = 8, multiplierNearbyCorpse = 5, multiplierNearbyEnemies = 5, overrideEnduranceCharges = 3 }
  local seen = 0
  for _, option in ipairs(LoadModule("Modules/ConfigOptions")) do
    local control = option.var and tab.varControls[option.var]
    if control and option.var ~= "customMods" and not same[option.var] then
      local ok, shown = pcall(function() return type(control.shown) == "function" and control.shown() or control.shown ~= false and type(control.shown) ~= "function" end)
      if ok and shown then
        seen = seen + 1
        local is = tab.input[option.var]; if is == nil then is = option.defaultState end
        if option.type == "check" then try(option, not is, is and "off" or "on")
        elseif option.type == "list" then 
          -- One value that moves a number is enough for a list.
          for _, v in ipairs(option.list) do if v.val ~= is and v.val ~= "" and try(option, v.val, tostring(v.val)) then break end end
        elseif option.type:find("count") or option.type == "integer" then local n = counts[option.var] or 1; if n ~= is then try(option, n, tostring(n)) end end
      end
    end
  end
  tab:BuildModList(); E.refresh()
  local again = read()
  for i = 1, 4 do assert(math.abs(again[i] - base[i]) <= math.abs(base[i]) * 0.0001, "an option stayed on") end
  table.sort(rows, function(a, b) return a.most > b.most end)
  for _, r in ipairs(rows) do print(r.line) end
  print(string.format("  %d options tried, %d of them move a number by 1%% or more", seen, #rows))
end
