-- Works out runs. A run is a build file and a list of changes. npm run answers starts this script.
-- JOBS is a JSON file: [{ key, build, ["do"] = { { "gemLevel", "Frostblink", 9 } }, raw = { "Armour" } }]. OUT is the file for the result.
local aob = os.getenv("AOB")
local E = dofile(aob .. "/tools/engine/engine.lua")
local json = require("dkjson")
local changes = {
  main = E.main, swapGem = E.swapGem, level = E.level, equip = E.equip, takeOff = E.takeOff, click = E.click,
  config = function(name, value) E.config({ [name] = value }) end,
  gemLevel = function(name, n) E.gem(name, { level = n }) end,
  gemQuality = function(name, n) E.gem(name, { quality = n }) end,
  gemOff = function(name) E.gem(name, { enabled = false }) end,
  gemOn = function(name) E.gem(name, { enabled = true }) end,
}
-- Six figures are enough, and they hide the last digits that differ between two computers.
local function tidy(v)
  if type(v) == "table" then local t = {}; for k, x in pairs(v) do t[k] = tidy(x) end; return t end
  if type(v) ~= "number" then return v end
  if v ~= v or v == math.huge or v == -math.huge then return nil end
  return tonumber(string.format("%.6g", v))
end
local f = assert(io.open(os.getenv("JOBS"), "r")); local jobs = json.decode(f:read("*a")); f:close()
local out = {}
for _, job in ipairs(jobs) do
  local ok, err = pcall(function()
    E.load(aob .. "/" .. job.build)
    for _, step in ipairs(job["do"] or {}) do
      local change = assert(changes[step[1]], "unknown change: " .. tostring(step[1]))
      change(unpack(step, 2))
    end
    local s, o = E.stats(), E.raw()
    s.mana, s.averageHit, s.level = o.Mana, o.AverageHit, build.characterLevel
    s.raw = {}
    for _, name in ipairs(job.raw or {}) do s.raw[name] = assert(o[name], "PoB has no number called " .. name) end
    out[job.key] = tidy(s)
  end)
  if not ok then out[job.key] = { error = tostring(err) } end
end
f = assert(io.open(os.getenv("OUT"), "w")); f:write(json.encode(out)); f:close()
print("RUNS READY")
