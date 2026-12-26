-- Proof for the SSF add-on: one early stage of the Necromancer as a practice build, made the same way as the 14 practice builds.
-- Level 24, Act 2 to 3, before the first Labyrinth. The tree is the guide's "LvLing Tree lvl 24". Every item is one that she can find or make herself.
local aob = os.getenv("AOB")
local L = dofile(aob .. "/tools/builds/lib.lua"); local E, R = L.E, L.rare
local OUT = os.getenv("OUT_FILE") or "/tmp/ssf-level-24.xml"
local nodes = {}
for n in ("1203,4397,7688,8135,10904,11128,11420,13009,15081,17735,22062,27203,27611,31875,34552,34880,36542,36915,37569,41472,42668,43689,48290,48362,49254,54447,57264,60398,60554,60791"):gmatch("%d+") do nodes[#nodes + 1] = tonumber(n) end
L.blank(24)
L.tree("Witch", nodes, { [34552] = 41544, [48290] = 46636 })
L.gems{
  { slot = "Helmet", main = true, "Absolution */0", "Added Lightning Damage */0", "Faster Casting */0" },
  { slot = "Body Armour", "Raise Zombie */0", "Minion Life */0", "Summon Phantasm */0" },
  { slot = "Gloves", "Herald of Purity */0", "Minion Damage */0", "Minion Speed */0" },
  { slot = "Boots", "Vitality 4/0", "Clarity 4/0", "Flame Dash */0" },
  { slot = "Weapon 2", "Shield Charge */0", "Faster Attacks */0", "Flesh Offering */0" },
}
L.wear{
  ["Weapon 1"] = R{ magic = true, base = "Calling Wand", ilvl = 24, quality = 0, mods = { "MinionDamageOnWeapon3", "MinionAttackAndCastSpeed2" } },
  ["Weapon 2"] = R{ name = "Elm Ward", base = "Yew Spirit Shield", ilvl = 24, quality = 0, mods = { "IncreasedLife3", "ColdResist2", "LightningResist2" } },
  Helmet = R{ magic = true, base = "Iron Circlet", ilvl = 24, quality = 0, mods = { "GlobalIncreaseMinionSpellSkillGemLevel1", "FireResist2" } },
  ["Body Armour"] = R{ name = "Dust Wrap", base = "Scholar's Robe", ilvl = 24, quality = 0, mods = { "IncreasedLife3", "FireResist2", "ColdResist2" } },
  Gloves = R{ name = "Ash Grasp", base = "Wool Gloves", ilvl = 24, quality = 0, mods = { "IncreasedLife2", "LightningResist2" } },
  Boots = R{ magic = true, base = "Wool Shoes", ilvl = 24, quality = 0, mods = { "MovementVelocity1", "ColdResist2" } },
  Amulet = R{ magic = true, base = "Amber Amulet", ilvl = 24, mods = { "IncreasedLife2", "FireResist2" } },
  ["Ring 1"] = R{ name = "Twin Loop", base = "Two-Stone Ring", ilvl = 24, mods = { "IncreasedLife3", "LightningResist2" } },
  ["Ring 2"] = R{ magic = true, base = "Sapphire Ring", ilvl = 24, mods = { "IncreasedLife2", "Strength2" } },
  Belt = R{ name = "Plain Cord", base = "Leather Belt", ilvl = 24, mods = { "IncreasedLife3", "FireResist2", "LightningResist2" } },
}
L.sockets()
L.config{ enemyIsBoss = "None", resistancePenalty = 0 }
L.saveTo(OUT, "SSF add-on, proof stage: level 24. Made by a script from PoB data.")
print("STAGE SAVED " .. OUT)
