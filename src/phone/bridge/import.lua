-- The Import tab: what PoB knows about the build that is open.
function B.about()
  local s = build.spec
  return { level = build.characterLevel, class = s.curClassName, ascendancy = s.curAscendClassName, tree = s.treeVersion }
end
