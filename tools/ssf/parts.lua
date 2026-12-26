-- Adds to lib.lua what only the stage builds need.
return function(L)
  -- A cluster jewel of the guide's level 92 tree, read from builds/source/ssf-guide.xml: PoB's crafted form holds its enchantment too.
  function L.guideJewel(base)
    local f = assert(io.open(L.aob .. "/builds/source/ssf-guide.xml")); local xml = f:read("*a"); f:close()
    for text in xml:gmatch("<Item [^>]*>(.-)</Item>") do
      if text:find("\n%s*Early\n%s*" .. base .. "\n") then
        local item = new("Item"):Item((text:gsub("^%s+", ""):gsub("\n%s+", "\n"):gsub("Unique ID:[^\n]*\n", ""):gsub("<ModRange[^>]*>", "")))
        item:NormaliseQuality(); item:BuildModList()
        return item
      end
    end
    error("the guide has no " .. base)
  end
end
