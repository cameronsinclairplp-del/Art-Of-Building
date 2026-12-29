-- The Import tab: what PoB knows about the build that is open.
function B.about()
  local s, main = build.spec, build.calcsTab.mainEnv.player.mainSkill
  local g = main and main.activeEffect.grantedEffect
  return { level = build.characterLevel, class = s.curClassName, ascendancy = s.curAscendClassName, tree = s.treeVersion, skill = g and g.name or "" }
end
