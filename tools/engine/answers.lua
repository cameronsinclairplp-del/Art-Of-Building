-- Works out runs. A run is a build file and a list of changes. npm run answers starts this script.
-- JOBS is a JSON file: [{ key, build, ["do"] = { { "gemLevel", "Frostblink", 9 } }, raw = { "Armour" } }]. OUT is the file for the result.
local aob = os.getenv("AOB")
local E = dofile(aob .. "/tools/engine/engine.lua")
local json = require("dkjson")
local changes = {
  main = E.main, part = E.part, flaskOff = E.flaskOff, flaskOn = E.flaskOn, swapGem = E.swapGem, level = E.level, equip = E.equip, takeOff = E.takeOff, click = E.click, unique = E.unique, sockets = E.sockets, imbued = E.imbued,
  custom = function(how) assert(how == "off", 'write ["custom", "off"]'); E.customOff() end,
  -- A case study lets the learner type one modifier in the Custom Modifiers box. A practice build has none.
  typeModifier = function(text) E.config({ customMods = text }) end,
  takeOffJewel = E.takeOffJewel,
  -- The skill that the minions use: ["minionSkill", "Absolution"]. A new minion gem starts on the first skill of its minion.
  minionSkill = E.minionSkill,
  -- The items of the Animate Guardian: ["guardian", "Leer Cast, Festival Mask", "Dying Breath, Iron Staff"]. ["guardian"] gives it nothing.
  guardian = E.guardian,
  -- The item set of a minion that wears items: ["minionItems", "Animate Weapon of Ranged Arms", "Default"].
  minionItems = E.minionItems,
  -- One line of an item: ["setLine", "Ring 2", "a part of the old line", "the new line"]. See engine.lua for each of these.
  setLine = E.setLine, base = E.base, catalyst = E.catalyst, borrow = E.borrow, variant = E.variant, set = E.set, move = E.move, fullDps = E.fullDps, boss = E.boss,
  config = function(name, value) E.config({ [name] = value }) end,
  gemLevel = function(name, n) E.gem(name, { level = n }) end,
  gemQuality = function(name, n) E.gem(name, { quality = n }) end,
  gemOff = function(name) E.gem(name, { enabled = false }) end,
  gemOn = function(name) E.gem(name, { enabled = true }) end,
}
-- A card can make a change of its own, with the same words as a lesson: E.change({ "borrow", "Belt", "builds/ssf/ssf-95.xml" }).
function E.change(step) return assert(changes[step[1]], "unknown change: " .. tostring(step[1]))(unpack(step, 2)) end
-- Six figures are enough, and they hide the last digits that differ between two computers.
local function tidy(v)
  if type(v) == "table" then local t = {}; for k, x in pairs(v) do t[k] = tidy(x) end; return t end
  if type(v) ~= "number" then return v end
  if v ~= v or v == math.huge or v == -math.huge then return nil end
  return tonumber(string.format("%.6g", v))
end
-- How much of each damage type one average hit puts into the ignite, and its share in percent.
local function inIgnite(o)
  local t, sum = { share = {} }, 0
  for _, k in ipairs({ "Fire", "Lightning", "Cold", "Physical" }) do
    local lo, hi = o["Ignite" .. k .. "Min"] or 0, o["Ignite" .. k .. "Max"] or 0
    t[k] = lo + (hi - lo) * (o.IgniteRollAverage or 0) / 100; sum = sum + t[k]
  end
  for _, k in ipairs({ "Fire", "Lightning", "Cold", "Physical" }) do t.share[k] = sum > 0 and t[k] / sum * 100 or 0 end
  return t
end
local f = assert(io.open(os.getenv("JOBS"), "r")); local jobs = json.decode(f:read("*a")); f:close()
local out = {}
-- One run. The build of the job is open, and nothing changed it yet.
local function work(job)
  local ok, err = pcall(function()
    local pool, line, ignite, chain, gemLine, weight, filled, gemData, odds, treeDiff, baseType, minionIncreased, card
    -- A diagram can have one control for the base type and one for the item level. Then the first one says ["baseType", "Iron Hat"],
    -- and the "pool" or "odds" that follows writes "" where the base type stands.
    local function named(args, at) if args[at] == "" then args[at] = assert(baseType, 'a reading with "" for the base type needs a "baseType" before it') end; return unpack(args) end
    for _, step in ipairs(job["do"] or {}) do
      -- "pool" changes nothing. It reads the modifiers of an item base: ["pool", "Shadow Sceptre", 36, "Prefix", "the text of one modifier"].
      -- "odds" changes nothing. It reads the odds of one craft: ["odds", "Orb of Alteration", "Iron Hat", 14, "Prefix", "the text of one modifier"].
      -- The run then has odds.chance in percent, and odds.tries, the average count of the currency. engine.lua says which methods it knows.
      -- "line" changes nothing. It reads the number of a modifier on an item: ["line", "Belt", "to Lightning Resistance"].
      -- "gemLine" changes nothing. It reads a number of a line on a gem: ["gemLine", "Added Lightning Damage", "Lightning Damage", 2] is the second number.
      -- "ignite" changes nothing. It reads what goes into the ignite: ["ignite"].
      -- "chain" changes nothing. It reads the links of one hit, and what is left of the enemy's resistance: ["chain"] or ["chain", "Fire"].
      if step[1] == "ignite" then ignite = true
      elseif step[1] == "chain" then chain = step[2] or "Lightning"
      elseif step[1] == "baseType" then baseType = step[2]
      elseif step[1] == "pool" then pool = E.pool(named({unpack(step, 2)}, 1))
      elseif step[1] == "odds" then odds = E.odds(named({unpack(step, 2)}, 2))
      elseif step[1] == "line" then line = E.line(unpack(step, 2))
      elseif step[1] == "gemLine" then gemLine = E.gemLine(unpack(step, 2))
      -- These three change nothing: ["weight", "Ring 1", "+70 to maximum Life"], ["filled"] and ["gemData", "Spark"].
      elseif step[1] == "weight" then weight = E.weight(unpack(step, 2))
      elseif step[1] == "filled" then filled = true
      elseif step[1] == "gemData" then gemData = E.gemData(step[2])
      -- "treeDiff" changes nothing. It compares the tree with the tree of another build: ["treeDiff", "builds/ssf/ssf-70.xml"].
      -- "minionIncreased" changes nothing. It reads the sum of "increased" damage of one minion: ["minionIncreased"].
      elseif step[1] == "minionIncreased" then minionIncreased = E.minionIncreased()
      elseif step[1] == "treeDiff" then treeDiff = E.treeDiff(step[2])
      -- "card" reads the cause of a number, for a card of a diagram: ["card", "item", "Helmet"]. The kind is a file in tools/engine/cards/.
      -- It is the last step of its run, because it takes the build apart. The run then holds only the card.
      elseif step[1] == "card" then card = { unpack(step, 2) }
      else
        E.change(step)
      end
    end
    if card then E.want = job.raw; out[job.key] = tidy({ card = E.card(unpack(card)) }); return end
    local s, o = E.stats(), E.raw()
    s.pool, s.line, s.inIgnite, s.gemLine = pool, line, ignite and inIgnite(o) or nil, gemLine
    s.chain = chain and E.chain(chain) or nil
    s.weight, s.filled, s.gemData = weight, filled and E.filled() or nil, gemData
    s.treeDiff, s.minionIncreased = treeDiff, minionIncreased
    -- odds is for a craft. minion is the reading of a minion skill, and every run of such a skill has it.
    s.odds, s.minion = odds, E.minion()
    -- The numbers in the boxes of the Configuration tab.
    s.config = {}
    for name, v in pairs(build.configTab.input) do if type(v) == "number" then s.config[name] = v end end
    s.mana, s.averageHit, s.level = o.Mana, o.AverageHit, build.characterLevel
    s.points, s.gem = E.points(), E.gemHit()
    s.raw = {}
    -- PoB leaves a number out when the skill does not have it. A text that asks for it then stops the check.
    for _, name in ipairs(job.raw or {}) do s.raw[name] = o[name] end
    out[job.key] = tidy(s)
  end)
  if not ok then out[job.key] = { error = tostring(err) } end
end
-- To open a build costs more time than the run after it. So LuaJIT opens each build once, and a copy of the whole program (a fork) does each run.
-- Each run then starts from the build as PoB opened it, and no run can change the start of the next one. The phone engine has no fork, and opens the build for each run.
local has, ffi = pcall(require, "ffi")
if has then ffi.cdef("int fork(void); int waitpid(int pid, int *status, int options); void _exit(int status);") end
local function alone(job)
  local path = os.getenv("OUT") .. "." .. job.key
  io.stdout:flush()
  local pid = ffi.C.fork(); assert(pid >= 0, "the system gives no copy of the engine")
  if pid == 0 then
    local ok = pcall(function() work(job); local g = assert(io.open(path, "w")); g:write(json.encode(out[job.key])); g:close() end)
    io.stdout:flush(); ffi.C._exit(ok and 0 or 1)
  end
  local status = ffi.new("int[1]"); ffi.C.waitpid(pid, status, 0)
  local g = status[0] == 0 and io.open(path, "r")
  if not g then out[job.key] = { error = "the copy of the engine stopped, with status " .. status[0] }; return end
  out[job.key] = json.decode(g:read("*a")); g:close(); os.remove(path)
end
local open
for _, job in ipairs(jobs) do
  if not has or open ~= job.build then
    local ok, err = pcall(E.load, aob .. "/" .. job.build)
    open = ok and job.build or nil
    -- Four more frames make LuaJIT compile what every run needs, and each copy then has it. A copy shares the memory until one of them writes to it, so tidy up here, and let a copy end before it has to.
    if has and ok then for _ = 1, 4 do E.refresh() end; collectgarbage(); collectgarbage("setpause", 400) end
    if not ok then out[job.key] = { error = tostring(err) } end
  end
  if open then if has then alone(job) else work(job) end end
end
f = assert(io.open(os.getenv("OUT"), "w")); f:write(json.encode(out)); f:close()
print("RUNS READY")
