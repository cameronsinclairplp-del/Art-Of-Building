-- The bridge between the phone page and Path of Building's own code. The page never works out a number: it asks PoB.
-- B holds what the page can call. Each file of this folder adds its own functions. H holds the helpers that the files share.
-- A function that changes the build ends with "return B.side()", so that the page has the new numbers at once.
local json = require("dkjson")
B, H = {}, {}
-- One frame of PoB: it works out everything again.
function H.frame() build.buildFlag = true; runCallback("OnFrame") end
-- A text without PoB's colours.
function H.plain(s) return (tostring(s or ""):gsub("%^%d", ""):gsub("%^x%x%x%x%x%x%x", "")) end
function H.call(f, ...) if type(f) == "function" then return f(...) end return f end
-- The lines of a pointer text of PoB, with its colours. "-" is a division.
function H.lines(tip) local o = {}; for _, l in ipairs(tip.lines) do o[#o + 1] = l.text or "-" end return o end
-- H.onLoad runs after a new build is open.
H.onLoad = {}

function B.load(path)
  local f = assert(io.open(path)); local x = f:read("*a"); f:close()
  collectgarbage(); loadBuildFromXML(x, "course"); H.frame()
  for _, g in ipairs(H.onLoad) do g() end
  collectgarbage(); return B.side()
end

-- What PoB shows when the pointer is over a number: the sum, line by line, and each modifier with its source.
-- H.open[kind](...) opens the box of one number. The page names a number as { kind, ... }, such as { "calcs", 3, 1, 2, 1 }.
H.open = {}
local shown, shownKey
local function open(where)
  local key = json.encode(where)
  if key == shownKey then return end
  local bd = H.open[where[1]](unpack(where, 2, 6))
  shown, shownKey = {}, key
  if bd.shown then for i, s in ipairs(bd.sectionList) do shown[i] = s end end
  bd:SetBreakdownData() -- PoB would try to draw the open box at the next frame, and here it has no place on a screen
end
function H.forget() shown, shownKey = nil, nil end
-- The item, the tree point or the total behind one cell of that box.
local function source(i, k, key)
  local r = shown[i].rowList[k]; local f, n = r[key .. "Tooltip"], r[key .. "Node"]
  if f then local tip = new("Tooltip"):Tooltip(); f(tip); return H.lines(tip) end
  local o = { "^7" .. (n.dn or "Passive point"), "-" }
  for _, l in ipairs(n.sd or {}) do o[#o + 1] = "^x8888FF" .. l end
  return o
end
function B.source(where, i, k, key) open(where); return source(i, k, key) end
function B.why(where)
  open(where)
  local o = {}
  for i, s in ipairs(shown) do
    if s.type == "TEXT" then
      local l = {}; for k, t in ipairs(s.lines) do l[k] = (formatNumSep(tostring(t))) end
      o[#o + 1] = { type = "text", lines = l }
    elseif s.type == "TABLE" then
      local e = { type = "table", label = s.label, footer = s.footer, cols = {}, rows = {}, totals = {} }
      local cols, count, first, value = {}, {}, {}, false
      for _, c in ipairs(s.colList) do
        for _, r in pairs(s.rowList) do if r[c.key] and tostring(r[c.key]) ~= "" then cols[#cols + 1] = c; e.cols[#e.cols + 1] = { c.label, c.key }; value = value or c.key == "displayValue"; break end end
      end
      for k, r in ipairs(s.rowList) do
        local row = {}
        for m, c in ipairs(cols) do
          local v = r[c.key]
          row[m] = { v ~= nil and (formatNumSep(tostring(v))) or "", (r[c.key .. "Tooltip"] or r[c.key .. "Node"]) and { i, k, c.key } or nil }
        end
        e.rows[k] = row
        local n = H.plain(r.source); count[n] = (count[n] or 0) + 1; first[n] = first[n] or k
      end
      -- PoB's own total for each kind of source, when it has more than one row.
      for n, c in pairs(value and count or {}) do
        if c > 1 and s.rowList[first[n]].sourceTooltip then
          local l = source(i, first[n], "source")
          if #l == 2 and H.plain(l[1]):match("^Total from") then e.totals[n] = H.plain(l[2]) end
        end
      end
      setmetatable(e.totals, { __jsontype = "object" })
      o[#o + 1] = e
    end
  end
  return o
end

function CALL(name, args)
  local a = json.decode(args) or {}
  local ok, r = xpcall(function() return assert(B[name], "the bridge has no " .. name)(unpack(a, 1, 8)) end, function(e) return debug.traceback(tostring(e), 2) end)
  if launch and launch.promptMsg then ok, r = false, launch.promptMsg; launch.promptMsg = nil end
  return json.encode(ok and { ok = r == nil or r } or { error = tostring(r) })
end
