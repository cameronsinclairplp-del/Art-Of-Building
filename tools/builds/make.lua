-- Makes the practice builds in builds/practice/. make.sh starts it four times, with a part each.
-- One build only: BUILD=level-92 bash tools/engine/run.sh tools/builds/make.lua
local L = dofile(os.getenv("AOB") .. "/tools/builds/lib.lua")
local one, part = os.getenv("BUILD"), tonumber(os.getenv("PART") or -1)
for i, def in ipairs(L.defs()) do
  if one and one == def.id or not one and (part < 0 or i % 4 == part) then
    L.make(def)
    L.save(def.id, "Practice build: " .. def.id .. "\n" .. def.purpose .. (def.choice and "\nOne good choice: " .. def.choice or ""))
    print(L.line(def.id))
  end
end
