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
