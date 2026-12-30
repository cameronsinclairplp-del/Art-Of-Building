unpack=table.unpack; loadstring=load; math.pow=math.pow or function(a,b)return a^b end
bit={lshift=bit32.lshift,rshift=bit32.rshift,band=bit32.band,bor=bit32.bor,bxor=bit32.bxor,bnot=bit32.bnot,tobit=function(v) local n=v%0x100000000 return n>=0x80000000 and n-0x100000000 or n end}
for _,k in ipairs{"band","bor","bxor","bnot","lshift","rshift"} do local f=bit[k]; bit[k]=function(...) local n=f(...) return n>=0x80000000 and n-0x100000000 or n end end
local function findenv(f) local l=1 repeat local n,v=debug.getupvalue(f,l) if n=="_ENV" then return l,v end l=l+1 until n==nil end
getfenv=getfenv or function(f) if type(f)~="function" then return _G end return select(2,findenv(f)) or _G end
setfenv=setfenv or function(f,t) local l=findenv(f) if l then debug.upvaluejoin(f,l,function() return t end,1) end return f end
package.loaded.bit=bit; package.loaders=package.searchers
table.getn=function(t)return #t end
do local o=string.format
 string.format=function(f,...) local ok,r=pcall(o,f,...) if ok then return r end
  local a={...} local n=select("#",...) for i=1,n do if type(a[i])=="number" then a[i]=(a[i]~=a[i] or a[i]==math.huge or a[i]==-math.huge) and a[i] or (a[i]>=0 and math.floor(a[i]) or math.ceil(a[i])) end end
  return o((f:gsub("%%([%-+ 0]*%d*)d","%%%1.0f")),unpack(a,1,n)) end end
do local o=io.open io.open=function(f,m) if m=="wb+" then m="w+b" elseif m=="rb+" then m="r+b" end return o(f,m) end end
jit={opt={start=function() end,stop=function() end},version="none"}
-- The order of pairs() in LuaJIT, for a table whose keys are whole numbers. When two routes to a tree point cost the same, PoB takes the one that pairs() gives first,
-- so a PC and this engine took different routes. This is lj_tab.c of LuaJIT 2.1 in Lua: the same slots, the same chains, the same growth.
function LUAJIT_ORDER()
  local floor, asize, hsize, free, array, node, set = math.floor, 0, 0, 0, {}, {}, nil
  local W = 4294967296
  local function xor(a, b) return bit.bxor(a, b) % W end
  local function rol(a, n) local p = 2 ^ n; return a * p % W + floor(a / (W / p)) end
  local function slot(k) -- hashrot() on the 64 bits of the number
    local m, e = math.frexp(k); local frac = k == 0 and 0 or (2 * m - 1) * 1048576
    local hi, lo = k == 0 and 0 or (e + 1022) * 1048576 + floor(frac), frac % 1 * W
    hi = hi * 2 % W
    lo = xor(lo, hi); hi = rol(hi, 14); lo = (lo - hi) % W; hi = rol(hi, 5); hi = xor(hi, lo); hi = (hi - rol(lo, 13)) % W
    return hi % hsize
  end
  local function log2(n) local _, e = math.frexp(n); return e - 1 end
  -- A slot is { k, v, next }. A key with no value stays in its chain until the table grows.
  local function put(k, v)
    if hsize > 0 then
      local n = node[slot(k)]
      while n do if n.k == k then n.v = v; return end n = n.next end
      n = node[slot(k)]
      if n.v ~= nil or hsize == 1 then
        local f
        repeat if free == 0 then f = nil; break end free = free - 1; f = node[free] until f.k == nil
        if not f then return nil, true end
        local c = node[slot(n.k)]
        if c ~= n then
          while c.next ~= n do c = c.next end
          c.next = f; f.v, f.k, f.next = n.v, n.k, n.next; n.next, n.v = nil, nil
          while f.next do
            local nn = f.next
            if nn.v ~= nil and node[slot(nn.k)] == n then
              f.next = nn.next; nn.next = n.next; n.next = nn
              nn = f.next
              while nn do
                local mn = nn.v ~= nil and node[slot(nn.k)]
                if mn and mn ~= f and mn ~= nn then f.next = nn.next; nn.next = mn.next; mn.next = nn else f = nn end
                nn = f.next
              end
              break
            else f = nn end
          end
        else f.next = n.next; n.next = f; n = f end
      end
      n.k, n.v = k, v
      return
    end
    return nil, true
  end
  local function resize(na, nh)
    local oldArray, oldSize, old, oldH = array, asize, node, hsize
    array, asize = {}, na; for i = 0, math.min(na, oldSize) - 1 do array[i] = oldArray[i] end
    node, hsize, free = {}, nh, nh; for i = 0, nh - 1 do node[i] = {} end
    for i = na, oldSize - 1 do if oldArray[i] ~= nil then set(i, oldArray[i]) end end
    for i = 0, oldH - 1 do local n = old[i]; if n.v ~= nil then set(n.k, n.v) end end
  end
  local function grow(k)
    local bins, ints, total = {}, 0, 1
    local function count(i) local b = i > 2 and log2(i - 1) or 0; bins[b] = (bins[b] or 0) + 1; ints = ints + 1 end
    for i = 0, asize - 1 do if array[i] ~= nil then count(i); total = total + 1 end end
    for i = 0, hsize - 1 do if node[i].v ~= nil then count(node[i].k); total = total + 1 end end
    count(k)
    local b, sum, na, size = 0, 0, 0, 0
    while 2 * ints > 2 ^ b and sum ~= ints do
      if bins[b] then sum = sum + bins[b]; if 2 * sum > 2 ^ b then size, na = 2 ^ (b + 1) + 1, sum end end
      b = b + 1
    end
    total = total - na
    resize(size, total == 0 and 0 or total == 1 and 2 or 2 ^ (1 + log2(total - 1)))
  end
  function set(k, v)
    if k < asize then array[k] = v; return end
    local _, full = put(k, v); if full then grow(k); set(k, v) end
  end
  local function walk()
    local i, a, na, h, nh = -1, array, asize, node, hsize
    return function()
      while i < na - 1 do i = i + 1; if a[i] ~= nil then return i, a[i] end end
      while i < na + nh - 1 do i = i + 1; local n = h[i - na]; if n.v ~= nil then return n.k, n.v end end
    end
  end
  return set, walk
end
-- A table that keeps that order. Lua 5.2 asks __pairs.
function LUAJIT_TABLE()
  local set, walk = LUAJIT_ORDER(); local fast = {}
  return setmetatable({}, { __index = fast, __newindex = function(_, k, v) fast[k] = v; set(k, v) end, __pairs = walk })
end
