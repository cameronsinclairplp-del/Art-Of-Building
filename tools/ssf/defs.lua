-- The nine stage builds of the SSF course character. make.lua makes them, and check.lua proves that they are legal.
-- Each tree is a tree of builds/source/ssf-guide.xml, by its title. The gems follow the guide's gem sets.
-- Each item has a source: { kind, area, text }. The area is a key of PoB's own list of areas, so its level comes from PoB.
-- The item level is at most 2 above that area: a rare monster drops an item 2 levels above the area (poedb, Item level).
return function(L)
  local R, U = L.rare, L.unique
  local defs = {}
  local function def(t) defs[#defs + 1] = t; defs[t.id] = t; return t end
  local function S(item, kind, area, text) return { item = item, kind = kind, area = area, text = text } end
  local function flask(base, prefix, suffix, ilvl) return R{ magic = true, base = base, ilvl = ilvl, quality = 0, mods = { prefix, suffix } } end
  -- A story item has no quality: she keeps her whetstones and scraps for the last items.
  local function item(magic, base, ilvl, mods, bench, more)
    local t = { magic = magic, base = base, ilvl = ilvl, quality = 0, mods = mods, bench = bench }
    for k, v in pairs(more or {}) do t[k] = v end
    local made = R(t); made.benchLine = bench
    return made
  end
  local function normal(base, t) t.quality = 0; return L.normal(base, t) end
  local function magic(...) return item(true, ...) end
  local function rare(...) return item(false, ...) end

  -- Where each gem comes from: the quest that puts it in the vendor's list for a Witch, and the area where that quest ends.
  -- Siosa sells the gems of every class from Acts 1 to 3 after A Fixture of Fate. Lilly Roth sells every gem from Act 6.
  -- Source: poedb, Quest, table "Quest Vendor Rewards", 26/12/2026.
  local gems = {
    ["Raise Zombie"] = { "1_1_2", "Enemy at the Gate" }, ["Chance to Poison"] = { "1_1_3", "Mercy Mission" }, ["Summon Phantasm"] = { "1_1_3", "Mercy Mission" },
    ["Summon Raging Spirit"] = { "1_1_4_1", "Breaking Some Eggs" }, ["Shield Charge"] = { "1_1_4_1", "Breaking Some Eggs" }, ["Holy Flame Totem"] = { "1_1_4_1", "Breaking Some Eggs" },
    ["Animate Weapon"] = { "1_1_4_1", "Breaking Some Eggs" },
    ["Clarity"] = { "1_1_7_2", "The Caged Brute" }, ["Vitality"] = { "1_1_7_2", "The Caged Brute" }, ["Flame Dash"] = { "1_1_7_2", "The Caged Brute" },
    ["Added Lightning Damage"] = { "1_1_7_2", "The Caged Brute" }, ["Minion Damage"] = { "1_1_7_2", "The Caged Brute" }, ["Void Manipulation"] = { "1_1_7_2", "The Caged Brute" },
    ["Absolution"] = { "1_1_11_2", "The Siren's Cadence" }, ["Flesh Offering"] = { "1_1_11_2", "The Siren's Cadence" }, ["Bone Offering"] = { "1_1_11_2", "The Siren's Cadence" },
    ["Desecrate"] = { "1_2_6_2", "Intruders in Black" }, ["Physical to Lightning"] = { "1_2_6_2", "Intruders in Black" },
    ["Faster Casting"] = { "1_2_10", "Sharp and Cruel" }, ["Minion Speed"] = { "1_2_10", "Sharp and Cruel" }, ["Controlled Destruction"] = { "1_2_10", "Sharp and Cruel" }, ["Minion Life"] = { "1_2_10", "Sharp and Cruel" },
    ["Herald of Purity"] = { "1_2_13", "The Root of the Problem" },
    ["Conductivity"] = { "1_3_3_1", "Lost in Love" }, ["Purity of Elements"] = { "1_3_3_1", "Lost in Love" }, ["Despair"] = { "1_3_3_1", "Lost in Love" }, ["Automation"] = { "1_3_3_1", "Lost in Love" },
    ["Raise Spectre"] = { "1_3_13", "Sever the Right Hand" }, ["Animate Guardian"] = { "1_3_13", "Sever the Right Hand" },
    ["Feeding Frenzy"] = { "1_3_17_2", "A Fixture of Fate" }, ["Added Chaos Damage"] = { "1_3_17_2", "A Fixture of Fate" },
    ["Faster Attacks"] = { "1_3_17_2", "A Fixture of Fate (Siosa)" }, ["Convocation"] = { "1_3_17_2", "A Fixture of Fate (Siosa)" },
    ["Summon Stone Golem"] = { "1_4_2", "Breaking the Seal" },
    ["Spell Echo"] = { "1_4_6_3", "The Eternal Nightmare" }, ["Eternal Blessing"] = { "1_4_6_3", "The Eternal Nightmare" },
    ["Frostblink"] = { "2_6_1", "Lilly Roth, Act 6" }, ["Bladefall of Trarthus"] = { "2_11_lab", "the Divine Font of the Labyrinth: it changes Bladefall into this version" },
    ["Pierce"] = { "2_6_1", "Lilly Roth, Act 6" }, ["Vile Toxins"] = { "2_6_1", "Lilly Roth, Act 6" }, ["Steelskin"] = { "2_6_1", "Lilly Roth, Act 6" },
    ["Animate Weapon of Ranged Arms"] = { "2_11_lab", "the Divine Font of the Labyrinth: it changes Animate Weapon into this version" },
    ["Summon Stone Golem of Safeguarding"] = { "2_11_lab", "the Divine Font of the Labyrinth: it changes Summon Stone Golem into this version" },
  }

  -- What opens each line of the crafting bench that these items use, and its cost. Source: poedb, Crafting Bench, 26/12/2026.
  local bench = {
    ["+(16-20)% to Cold Resistance"] = { "1_1_2", "1 Orb of Transmutation" }, ["+(16-20)% to Lightning Resistance"] = { "1_1_2", "1 Orb of Transmutation" },
    ["+(21-28)% to Lightning Resistance"] = { "1_4_6_2", "1 Orb of Alchemy" },
    ["+(29-35)% to Cold Resistance"] = { "2_8_2_2", "3 Chaos Orbs" }, ["+(29-35)% to Lightning Resistance"] = { "2_8_2_2", "3 Chaos Orbs" },
    ["+(21-25) to Intelligence"] = { "2_6_9", "2 Orbs of Alchemy" },
    ["Minions have (11-15)% increased maximum Life"] = { "1_3_14_2", "4 Orbs of Augmentation" },
    ["Trigger a Socketed Spell when you Use a Skill, with a 8 second Cooldown"] = { "2_9_9", "3 Chaos Orbs" },
  }

  local life = "Life from the tree: the body armour has no life line, because of the Life Mastery."

  -- Level 12, The Cavern of Anger: before Merveil ------------------------------------------------------------------
  -- Two linked supports would make her spirits stronger on paper than the Sentinels of level 24: PoB counts all 20 spirits, and she cannot keep 20 up.
  def{ id = "ssf-12", level = 12, area = "1_1_11_2", tree = "^2LvLing Tree lvl 12", where = "Act 1, before Merveil",
    config = { enemyIsBoss = "None", resistancePenalty = 0 },
    gems = {
      { slot = "Helmet", main = true, "Summon Raging Spirit */0", "Chance to Poison */0" },
      { slot = "Body Armour", "Raise Zombie */0", "Summon Phantasm */0", "Minion Damage */0" },
      { slot = "Gloves", "Holy Flame Totem */0" },
      { slot = "Boots", "Clarity 1/0", "Flame Dash */0" },
      { slot = "Weapon 2", "Shield Charge */0" },
    },
    wear = function() return {
      ["Weapon 1"] = S(magic("Goat's Horn", 13, { "IncreasedManaWeapon2__", "ManaRegeneration1" }), "drop", "1_1_9", "A magic wand with mana. No wand below level 20 can have minion damage, and her spells cost much mana."),
      ["Weapon 2"] = S(magic("Twig Spirit Shield", 9, { "IncreasedLife1" }), "vendor", "1_1_7_2", "A magic shield from the vendor's list in Lioneye's Watch, or from the ground."),
      Helmet = S(magic("Vine Circlet", 13, { "IncreasedLife2" }), "drop", "1_1_9a", "A magic helmet with two linked sockets."),
      ["Body Armour"] = S(magic("Simple Robe", 13, { "IncreasedLife2" }), "drop", "1_1_11_1", "A magic robe with three linked sockets."),
      Gloves = S(magic("Wool Gloves", 9, { "IncreasedLife1", "LightningResist1" }), "drop", "1_1_7_2", "A magic pair from the ground."),
      Boots = S(magic("Wool Shoes", 8, { "MovementVelocity1" }), "drop", "1_1_7_1", "A magic pair with movement speed. Look at the vendor's list after each level too."),
      Amulet = S(magic("Jade Amulet", 9, { "IncreasedLife1" }), "drop", "1_1_7_2", "A magic amulet. Its Dexterity lets her use Chance to Poison."),
      ["Ring 1"] = S(normal("Sapphire Ring", { ilvl = 11 }), "recipe", "1_1_9", "One Iron Ring and one blue skill gem to a vendor. The ring needs level 8. It is for Merveil, who deals cold damage."),
      ["Ring 2"] = S(magic("Coral Ring", 9, { "IncreasedLife1", "Strength1" }), "drop", "1_1_7_2", "A magic ring from the ground. Its Strength lets her use Shield Charge."),
      Belt = S(magic("Leather Belt", 9, { "IncreasedLife1" }), "drop", "1_1_7_2", "A magic belt from the ground."),
      ["Flask 1"] = S(normal("Large Life Flask", { ilvl = 7 }), "vendor", "1_1_6", "The vendor's list in Lioneye's Watch."),
      ["Flask 2"] = S(normal("Large Life Flask", { ilvl = 7 }), "vendor", "1_1_6", "The vendor's list in Lioneye's Watch."),
      ["Flask 3"] = S(normal("Large Mana Flask", { ilvl = 7 }), "vendor", "1_1_6", "The vendor's list in Lioneye's Watch."),
      ["Flask 4"] = S(normal("Quicksilver Flask", { ilvl = 4 }), "quest", "1_1_3", "A reward of the quest Mercy Mission."),
    } end }

  -- Level 24, The City of Sarn: before the first Labyrinth -----------------------------------------------------------
  def{ id = "ssf-24", level = 24, area = "1_3_1", tree = "^2LvLing Tree lvl 24", where = "The start of Act 3, before the first Labyrinth",
    config = { enemyIsBoss = "None", resistancePenalty = 0 },
    gems = {
      { slot = "Helmet", main = true, minionSkill = "Absolution", "Absolution */0", "Added Lightning Damage */0", "Minion Damage */0" },
      { slot = "Body Armour", "Raise Zombie */0", "Minion Life */0", "Summon Phantasm */0" },
      { slot = "Gloves", "Herald of Purity */0", "Minion Speed */0" },
      { slot = "Boots", "Vitality 4/0", "Clarity 4/0", "Flame Dash */0" },
      { slot = "Weapon 2", "Shield Charge */0", "Flesh Offering */0" },
    },
    wear = function() return {
      ["Weapon 1"] = S(magic("Calling Wand", 24, { "MinionDamageOnWeapon3", "MinionAttackAndCastSpeed2" }), "craft", "1_2_14_3", "A normal Calling Wand from the ground. An Orb of Transmutation, then Orbs of Alteration until minions deal more damage."),
      ["Weapon 2"] = S(rare("Yew Spirit Shield", 24, { "IncreasedLife3", "ColdResist2", "LightningResist2" }, nil, { name = "Elm Ward" }), "drop", "1_2_14_2", "A rare shield from the ground."),
      Helmet = S(magic("Iron Circlet", 24, { "GlobalIncreaseMinionSpellSkillGemLevel1", "FireResist2" }), "craft", "1_2_14_2", "Orbs of Alteration on a magic helmet with three linked sockets, until it has +1 to Level of all Minion Skill Gems. Then an Orb of Augmentation."),
      ["Body Armour"] = S(rare("Scholar's Robe", 24, { "IncreasedLife3", "FireResist2", "ColdResist2" }, nil, { name = "Dust Wrap" }), "drop", "1_2_14_3", "A rare robe with three linked sockets."),
      Gloves = S(rare("Wool Gloves", 24, { "IncreasedLife2", "LightningResist2" }, nil, { name = "Ash Grasp" }), "drop", "1_2_14_2", "A rare pair from the ground."),
      Boots = S(magic("Wool Shoes", 24, { "MovementVelocity1", "ColdResist2" }), "drop", "1_2_14_2", "A magic pair with movement speed."),
      Amulet = S(magic("Amber Amulet", 24, { "IncreasedLife2", "FireResist2" }), "drop", "1_2_14_2", "A magic amulet from the ground."),
      ["Ring 1"] = S(rare("Two-Stone Ring (Cold/Lightning)", 24, { "IncreasedLife3", "LightningResist2" }, nil, { name = "Twin Loop" }), "drop", "1_2_14_3", "A rare ring from the ground."),
      ["Ring 2"] = S(magic("Sapphire Ring", 24, { "IncreasedLife2", "Strength2" }), "recipe", "1_2_14_2", "One Iron Ring and one blue skill gem to a vendor, then an Orb of Transmutation and Orbs of Alteration."),
      Belt = S(rare("Leather Belt", 24, { "IncreasedLife3", "FireResist2", "LightningResist2" }, nil, { name = "Plain Cord" }), "drop", "1_2_14_3", "A rare belt from the ground."),
      ["Flask 1"] = S(normal("Grand Life Flask", { ilvl = 20 }), "vendor", "1_2_11", "The vendor's list in The Forest Encampment."),
      ["Flask 2"] = S(normal("Grand Life Flask", { ilvl = 20 }), "vendor", "1_2_11", "The vendor's list in The Forest Encampment."),
      ["Flask 3"] = S(normal("Grand Mana Flask", { ilvl = 20 }), "vendor", "1_2_11", "The vendor's list in The Forest Encampment."),
      ["Flask 4"] = S(normal("Quicksilver Flask", { ilvl = 4 }), "quest", "1_1_3", "A reward of the quest Mercy Mission, still in use."),
    } end }

  -- Level 36, The Crystal Veins: after the first Labyrinth -----------------------------------------------------------
  def{ id = "ssf-36", level = 36, area = "1_4_3_3", tree = "^2LvLing Tree lvl 36", where = "Act 4, after the first Labyrinth",
    config = { enemyIsBoss = "None", resistancePenalty = 0 },
    gems = {
      { slot = "Helmet", main = true, minionSkill = "Absolution", "Absolution */0", "Physical to Lightning */0", "Added Lightning Damage */0", "Minion Damage */0" },
      { slot = "Body Armour", "Raise Zombie */0", "Minion Life */0", "Summon Phantasm */0", "Raise Spectre */0" },
      { slot = "Gloves", "Herald of Purity */0", "Feeding Frenzy */0", "Added Chaos Damage */0" },
      { slot = "Boots", "Vitality 7/0", "Clarity 7/0", "Flame Dash */0" },
      { slot = "Weapon 1", "Conductivity */0", "Convocation */0" },
      { slot = "Weapon 2", "Shield Charge */0", "Faster Attacks */0", "Flesh Offering */0" },
    },
    wear = function() return {
      ["Weapon 1"] = S(rare("Calling Wand", 34, { "MinionDamageOnWeapon3", "MinionAttackAndCastSpeed3_" }, nil, { name = "Grave Whisper" }), "craft", "1_4_1", "The craft of level 24 on a new wand, then a Regal Orb."),
      ["Weapon 2"] = S(rare("Bone Spirit Shield", 32, { "IncreasedLife4" }, "+(16-20)% to Lightning Resistance", { name = "Marrow Guard" }), "bench", "1_3_17_2", "A rare shield with life. Two suffixes are still open."),
      Helmet = S(magic("Iron Circlet", 25, { "GlobalIncreaseMinionSpellSkillGemLevel1", "FireResist3" }), "craft", "1_3_3_1", "The craft of level 24 on a helmet of item level 25 or more: it can have four sockets. The links come from Orbs of Fusing."),
      ["Body Armour"] = S(rare("Mage's Vestment", 34, { "IncreasedLife5", "Intelligence3" }, nil, { name = "Pale Shroud" }), "drop", "1_4_2", "A rare robe with four linked sockets. Two suffixes are still open."),
      Gloves = S(rare("Silk Gloves", 32, { "IncreasedLife3", "Dexterity3" }, nil, { name = "Thread Hold" }), "drop", "1_3_17_2", "A rare pair from the ground."),
      Boots = S(rare("Silk Slippers", 32, { "MovementVelocity2", "IncreasedLife3", "FireResist2" }, nil, { name = "Soft Tread" }), "drop", "1_3_17_2", "A rare pair with movement speed."),
      Amulet = S(magic("Amber Amulet", 30, { "IncreasedLife4", "ManaRegeneration3" }), "drop", "1_3_14_2", "A magic amulet from the ground."),
      ["Ring 1"] = S(rare("Two-Stone Ring (Cold/Lightning)", 30, { "IncreasedLife3", "ManaRegeneration2" }, nil, { name = "Twin Loop" }), "drop", "1_3_14_2", "A rare ring from the ground. Two suffixes are still open."),
      ["Ring 2"] = S(rare("Ruby Ring", 30, { "IncreasedLife3", "ColdResist3" }, nil, { name = "Ember Coil" }), "recipe", "1_3_14_2", "One Iron Ring and one red skill gem to a vendor, then an Orb of Alchemy."),
      Belt = S(rare("Heavy Belt", 34, { "IncreasedLife4", "LightningResist3" }, nil, { name = "Ox Strap" }), "drop", "1_4_2", "A rare belt from the ground. Heavy Belt gives Strength."),
      ["Flask 1"] = S(flask("Giant Life Flask", "FlaskPartialInstantRecovery1", "FlaskCurseImmunity1", 30), "craft", "1_3_14_2", "Orbs of Alteration on a normal flask."),
      ["Flask 2"] = S(normal("Colossal Life Flask", { ilvl = 33 }), "vendor", "1_4_1", "The vendor's list in Highgate."),
      ["Flask 3"] = S(normal("Colossal Mana Flask", { ilvl = 33 }), "vendor", "1_4_1", "The vendor's list in Highgate."),
      ["Flask 4"] = S(normal("Granite Flask", { ilvl = 30 }), "drop", "1_3_14_2", "A normal flask from the ground."),
      ["Flask 5"] = S(normal("Quicksilver Flask", { ilvl = 4 }), "quest", "1_1_3", "A reward of the quest Mercy Mission, still in use."),
    } end }

  -- Level 48, The Riverways of Act 6: after Kitava's first penalty ---------------------------------------------------
  def{ id = "ssf-48", level = 48, area = "2_6_10", tree = "^2LvLing Tree lvl 48", where = "Act 6, after the first resistance penalty",
    config = { enemyIsBoss = "None", resistancePenalty = -30 },
    gems = {
      { slot = "Helmet", main = true, minionSkill = "Absolution", "Absolution */0", "Physical to Lightning */0", "Spell Echo */0", "Minion Damage */0" },
      { slot = "Body Armour", "Raise Zombie */0", "Minion Life */0", "Raise Spectre */0", "Summon Phantasm */0" },
      { slot = "Gloves", "Herald of Purity */0", "Minion Speed */0", "Summon Stone Golem */0", "Feeding Frenzy */0" },
      { slot = "Boots", "Vitality 7/0", "Clarity 8/0", "Purity of Elements 1/0", "Flame Dash */0" },
      { slot = "Weapon 1", "Conductivity */0", "Convocation */0" },
      { slot = "Weapon 2", "Shield Charge */0", "Faster Attacks */0", "Flesh Offering */0" },
    },
    wear = function() return {
      ["Weapon 1"] = S(rare("Calling Wand", 46, { "MinionDamageOnWeapon4_", "MinionAttackAndCastSpeed4" }, nil, { name = "Grave Whisper" }), "craft", "2_6_4", "Orbs of Alteration on a new Calling Wand until minions deal more damage, then a Regal Orb."),
      ["Weapon 2"] = S(rare("Ivory Spirit Shield", 46, { "IncreasedLife5" }, "+(21-28)% to Lightning Resistance", { name = "Tusk Wall" }), "bench", "2_6_4", "A rare shield with life."),
      Helmet = S(rare("Bone Circlet", 41, { "GlobalIncreaseMinionSpellSkillGemLevel1", "IncreasedLife4", "FireResist4" }, nil, { name = "Still Brow" }), "craft", "1_5_1", "Orbs of Alteration until it has +1 to Level of all Minion Skill Gems, then a Regal Orb. Four linked sockets."),
      ["Body Armour"] = S(rare("Mage's Vestment", 45, { "IncreasedLife6", "FireResist3" }, nil, { name = "Pale Shroud" }), "drop", "2_6_1", "A rare robe with four linked sockets."),
      Gloves = S(rare("Embroidered Gloves", 45, { "IncreasedLife5", "Dexterity4" }, nil, { name = "Thread Hold" }), "drop", "2_6_2", "A rare pair from the ground."),
      Boots = S(rare("Scholar Boots", 45, { "MovementVelocity3", "IncreasedLife5", "ColdResist4" }, nil, { name = "Soft Tread" }), "drop", "2_6_2", "A rare pair with movement speed."),
      Amulet = S(rare("Citrine Amulet", 45, { "IncreasedLife5", "ManaRegeneration4" }, nil, { name = "Sun Drop" }), "drop", "2_6_2", "A rare amulet from the ground."),
      ["Ring 1"] = S(rare("Two-Stone Ring (Cold/Lightning)", 45, { "IncreasedLife5", "ManaRegeneration3" }, nil, { name = "Twin Loop" }), "drop", "2_6_2", "A rare ring from the ground."),
      ["Ring 2"] = S(rare("Prismatic Ring", 45, { "IncreasedLife5" }, "+(16-20)% to Cold Resistance", { name = "Clear Facet" }), "recipe", "2_6_2", "Three different Two-Stone Rings to a vendor, then an Orb of Alchemy, then the bench."),
      Belt = S(rare("Heavy Belt", 45, { "IncreasedLife6", "LightningResist3" }, nil, { name = "Ox Strap" }), "drop", "2_6_2", "A rare belt from the ground."),
      ["Flask 1"] = S(flask("Hallowed Life Flask", "FlaskPartialInstantRecovery1", "FlaskCurseImmunity1", 45), "craft", "2_6_2", "Orbs of Alteration on a normal flask."),
      ["Flask 2"] = S(normal("Hallowed Life Flask", { ilvl = 45 }), "vendor", "2_6_2", "The vendor's list in Lioneye's Watch, Act 6."),
      ["Flask 3"] = S(normal("Hallowed Mana Flask", { ilvl = 45 }), "vendor", "2_6_2", "The vendor's list in Lioneye's Watch, Act 6."),
      ["Flask 4"] = S(normal("Granite Flask", { ilvl = 30 }), "drop", "1_3_14_2", "A normal flask from the ground."),
      ["Flask 5"] = S(normal("Quicksilver Flask", { ilvl = 4 }), "quest", "1_1_3", "A reward of the quest Mercy Mission, still in use."),
    } end }

  -- Level 60, The Vastiri Desert: after the second Labyrinth ---------------------------------------------------------
  def{ id = "ssf-60", level = 60, area = "2_9_3", tree = "^2LvLing Tree lvl 60", where = "Act 9, after the second Labyrinth",
    config = { enemyIsBoss = "None", resistancePenalty = -30 },
    gems = {
      { slot = "Helmet", main = true, minionSkill = "Absolution", "Absolution */0", "Physical to Lightning */0", "Spell Echo */0", "Minion Damage */0" },
      { slot = "Body Armour", "Raise Zombie */0", "Minion Life */0", "Raise Spectre */0", "Summon Phantasm */0" },
      { slot = "Gloves", "Herald of Purity */0", "Minion Speed */0", "Summon Stone Golem */0", "Feeding Frenzy */0" },
      { slot = "Boots", "Vitality 7/0", "Clarity 10/0", "Purity of Elements 1/0", "Flame Dash */0" },
      { slot = "Weapon 1", "Conductivity */0", "Convocation */0" },
      { slot = "Weapon 2", "Shield Charge */0", "Faster Attacks */0", "Flesh Offering */0" },
    },
    wear = function() return {
      ["Weapon 1"] = S(rare("Calling Wand", 58, { "MinionDamageOnWeapon5", "MinionAttackAndCastSpeed4" }, nil, { name = "Grave Whisper" }), "craft", "2_8_9", "Orbs of Alteration on a new Calling Wand until minions deal more damage, then a Regal Orb. A Convening Wand needs 183 Intelligence, and she has less."),
      ["Weapon 2"] = S(rare("Ivory Spirit Shield", 58, { "IncreasedLife7" }, "+(29-35)% to Lightning Resistance", { name = "Tusk Wall" }), "bench", "2_8_9", "A rare shield with life."),
      Helmet = S(rare("Necromancer Circlet", 58, { "GlobalIncreaseMinionSpellSkillGemLevel1", "IncreasedLife6", "FireResist5" }, nil, { name = "Still Brow" }), "craft", "2_8_9", "Orbs of Alteration until it has +1 to Level of all Minion Skill Gems, then a Regal Orb. Four linked sockets."),
      ["Body Armour"] = S(rare("Loricated Ringmail", 60, { "LocalIncreasedArmourAndEnergyShield4", "LocalBaseArmourAndEnergyShield4", "ColdResist4" }, nil, { name = "Hollow Mail" }), "drop", "2_8_7_2", "A rare body armour with armour and energy shield, and four linked sockets. " .. life),
      Gloves = S(rare("Zealot Gloves", 56, { "IncreasedLife6", "Dexterity5" }, nil, { name = "Iron Hold" }), "drop", "2_8_2_2", "A rare pair from the ground."),
      Boots = S(rare("Zealot Boots", 56, { "MovementVelocity4", "IncreasedLife6" }, nil, { name = "Long Tread" }), "drop", "2_8_2_2", "A rare pair with movement speed."),
      Amulet = S(rare("Citrine Amulet", 56, { "IncreasedLife6", "ManaRegeneration4" }, nil, { name = "Sun Drop" }), "drop", "2_8_2_2", "A rare amulet from the ground."),
      ["Ring 1"] = S(rare("Two-Stone Ring (Cold/Lightning)", 56, { "IncreasedLife6", "ManaRegeneration4" }, nil, { name = "Twin Loop" }), "drop", "2_8_2_2", "A rare ring from the ground."),
      ["Ring 2"] = S(rare("Bone Ring", 56, { "IncreasedLife6" }, nil, { name = "Knuckle Band" }), "drop", "2_8_2_2", "A rare Bone Ring: its own line gives resistance to minions."),
      Belt = S(rare("Heavy Belt", 58, { "IncreasedLife7", "FireResist4" }, nil, { name = "Ox Strap" }), "drop", "2_8_9", "A rare belt from the ground."),
      ["Flask 1"] = S(flask("Sanctified Life Flask", "FlaskPartialInstantRecovery2", "FlaskCurseImmunity1", 58), "craft", "2_8_9", "Orbs of Alteration on a normal flask."),
      ["Flask 2"] = S(normal("Sanctified Life Flask", { ilvl = 55 }), "vendor", "2_8_1", "The vendor's list in The Sarn Encampment, Act 8."),
      ["Flask 3"] = S(normal("Sanctified Mana Flask", { ilvl = 55 }), "vendor", "2_8_1", "The vendor's list in The Sarn Encampment, Act 8."),
      ["Flask 4"] = S(normal("Granite Flask", { ilvl = 30 }), "drop", "1_3_14_2", "A normal flask from the ground."),
      ["Flask 5"] = S(normal("Quicksilver Flask", { ilvl = 4 }), "quest", "1_1_3", "A reward of the quest Mercy Mission, still in use."),
    } end }

  -- Level 70, the first maps: after the third Labyrinth --------------------------------------------------------------
  def{ id = "ssf-70", level = 70, area = "MapWorldsArcade", tree = "^2LvLing Tree lvl 70", where = "The first maps, after the third Labyrinth",
    config = { enemyIsBoss = "Pinnacle", resistancePenalty = -60 },
    gems = {
      { slot = "Helmet", main = true, minionSkill = "Absolution", "Absolution */0", "Physical to Lightning */0", "Spell Echo */0", "Minion Damage */0" },
      { slot = "Body Armour", "Raise Zombie */0", "Minion Life */0", "Raise Spectre */0", "Summon Phantasm */0" },
      { slot = "Gloves", "Herald of Purity */0", "Minion Speed */0", "Summon Stone Golem */0", "Feeding Frenzy */0" },
      { slot = "Boots", "Vitality 10/0", "Clarity 10/0", "Purity of Elements 12/0", "Flame Dash */0" },
      { slot = "Weapon 1", "Conductivity */0", "Convocation */0" },
      { slot = "Weapon 2", "Shield Charge */0", "Faster Attacks */0", "Flesh Offering */0" },
    },
    wear = function() return {
      ["Weapon 1"] = S(rare("Convening Wand", 68, { "MinionDamageOnWeapon5", "MinionAttackAndCastSpeed4" }, nil, { name = "Choir Splinter" }), "craft", "2_10_6", "Orbs of Alteration on a normal Convening Wand until minions deal more damage, then a Regal Orb."),
      ["Weapon 2"] = S(rare("Fossilised Spirit Shield", 68, { "IncreasedLife7" }, "+(29-35)% to Lightning Resistance", { name = "Old Tide" }), "bench", "2_10_6", "A rare shield with life."),
      Helmet = S(rare("Magistrate Crown", 68, { "GlobalIncreaseMinionSpellSkillGemLevel1", "IncreasedLife7", "FireResist5" }, "+(21-25) to Intelligence", { name = "Still Brow" }), "bench", "2_10_6", "Orbs of Alteration until it has +1 to Level of all Minion Skill Gems, then a Regal Orb. The bench line gives the Intelligence for the wand. Four linked sockets."),
      ["Body Armour"] = S(rare("Conquest Chainmail", 70, { "LocalIncreasedArmourAndEnergyShield5", "LocalBaseArmourAndEnergyShield5", "ColdResist5" }, "+(29-35)% to Lightning Resistance", { name = "Hollow Mail" }), "bench", "2_11_2", "A rare body armour with armour and energy shield, and four linked sockets. " .. life),
      Gloves = S(rare("Legion Gloves", 66, { "IncreasedLife7", "Dexterity7" }, nil, { name = "Iron Hold" }), "drop", "2_10_4", "A rare pair from the ground."),
      Boots = S(rare("Legion Boots", 66, { "MovementVelocity4", "IncreasedLife7", "FireResist5" }, nil, { name = "Long Tread" }), "drop", "2_10_4", "A rare pair with movement speed."),
      Amulet = S(rare("Citrine Amulet", 66, { "IncreasedLife7", "ManaRegeneration5" }, nil, { name = "Sun Drop" }), "drop", "2_10_4", "A rare amulet from the ground."),
      ["Ring 1"] = S(rare("Two-Stone Ring (Cold/Lightning)", 66, { "IncreasedLife6", "ManaRegeneration4" }, nil, { name = "Twin Loop" }), "drop", "2_10_4", "A rare ring from the ground."),
      ["Ring 2"] = S(rare("Bone Ring", 66, { "IncreasedLife6", "ChaosResist4" }, nil, { name = "Knuckle Band" }), "drop", "2_10_4", "A rare Bone Ring: its own line gives resistance to minions."),
      Belt = S(rare("Heavy Belt", 68, { "IncreasedLife7", "FireResist4" }, nil, { name = "Ox Strap" }), "drop", "2_10_6", "A rare belt from the ground."),
      ["Flask 1"] = S(flask("Divine Life Flask", "FlaskPartialInstantRecovery3", "FlaskCurseImmunity1", 68), "craft", "2_10_6", "Orbs of Alteration on a normal flask."),
      ["Flask 2"] = S(normal("Divine Life Flask", { ilvl = 64 }), "vendor", "2_10_1", "The vendor's list in Oriath, Act 10."),
      ["Flask 3"] = S(normal("Divine Mana Flask", { ilvl = 64 }), "vendor", "2_10_1", "The vendor's list in Oriath, Act 10."),
      ["Flask 4"] = S(normal("Granite Flask", { ilvl = 30 }), "drop", "1_3_14_2", "A normal flask from the ground."),
      ["Flask 5"] = S(normal("Quicksilver Flask", { ilvl = 4 }), "quest", "1_1_3", "A reward of the quest Mercy Mission, still in use."),
    } end }

  -- Level 80, rare maps: the swap to Animate Weapon of Ranged Arms --------------------------------------------------
  def{ id = "ssf-80", level = 80, area = "MapWorldsMesa", mapLevel = 77, tree = "^2LvLing Tree lvl 80 (Respec 18 points)", where = "Maps of tier 10, on the day of the swap to Animate Weapon of Ranged Arms",
    config = { enemyIsBoss = "Pinnacle", resistancePenalty = -60 },
    gems = {
      { slot = "Body Armour", main = true, "Animate Weapon of Ranged Arms 16/0", "Chance to Poison 15/0", "Added Chaos Damage 15/0", "Minion Damage 18/0", "Void Manipulation 15/0" },
      { slot = "Helmet", "Feeding Frenzy */0", "Raise Zombie */0", "Summon Phantasm */0", "Flame Dash */0" },
      { slot = "Gloves", "Raise Spectre */0", "Minion Life */0", "Summon Stone Golem */0" },
      { slot = "Boots", "Shield Charge */0", "Faster Attacks */0", "Convocation 1/0", "Steelskin */0" },
      { slot = "Weapon 1", "Desecrate 1/0", "Bone Offering */0", "Despair */0" },
      { slot = "Weapon 2", "Purity of Elements */0", "Eternal Blessing */0" },
    },
    wear = function() return {
      ["Weapon 1"] = S(rare("Convening Wand", 77, { "MinionDamageOnWeapon5", "MinionAttackAndCastSpeed4" }, nil, { name = "Choir Splinter", quality = 20 }), "craft", "map", "Orbs of Alteration on a normal Convening Wand until minions deal more damage, then a Regal Orb."),
      ["Weapon 2"] = S(rare("Mosaic Kite Shield", 77, { "LocalIncreasedBlockPercentage4", "IncreasedLife7" }, "+(29-35)% to Lightning Resistance", { name = "Old Tide", quality = 20 }), "bench", "map", "A rare shield with block and life."),
      Helmet = S(rare("Magistrate Crown", 77, { "GlobalIncreaseMinionSpellSkillGemLevel1", "IncreasedLife7", "FireResist5" }, "+(21-25) to Intelligence", { name = "Still Brow", quality = 20 }), "bench", "map", "Orbs of Alteration until it has +1 to Level of all Minion Skill Gems, then a Regal Orb. The bench line gives the Intelligence for the wand. Four linked sockets."),
      ["Body Armour"] = S(rare("Conquest Chainmail", 77, { "LocalIncreasedArmourAndEnergyShield6", "LocalBaseArmourAndEnergyShield6", "ColdResist6" }, "+(29-35)% to Lightning Resistance", { name = "Hollow Mail", quality = 20 }), "bench", "map", "A rare body armour with five linked sockets: Orbs of Fusing, 150 at the bench. " .. life),
      Gloves = S(rare("Legion Gloves", 77, { "IncreasedLife7", "Dexterity7" }, nil, { name = "Iron Hold", quality = 20 }), "drop", "map", "A rare pair from the ground, with the Dexterity that Animate Weapon needs."),
      Boots = S(rare("Legion Boots", 77, { "MovementVelocity5", "IncreasedLife7", "FireResist6" }, nil, { name = "Long Tread", quality = 20 }), "drop", "map", "A rare pair with movement speed."),
      Amulet = S(rare("Citrine Amulet", 77, { "IncreasedLife7", "LightningResist5" }, nil, { name = "Sun Drop" }), "drop", "map", "A rare amulet from the ground."),
      ["Ring 1"] = S(rare("Two-Stone Ring (Cold/Lightning)", 77, { "IncreasedLife6", "Dexterity5" }, nil, { name = "Twin Loop" }), "drop", "map", "A rare ring from the ground."),
      ["Ring 2"] = S(rare("Amethyst Ring", 77, { "IncreasedLife6", "ChaosResist4" }, nil, { name = "Violet Band" }), "drop", "map", "A rare ring from the ground."),
      Belt = S(rare("Heavy Belt", 77, { "IncreasedLife7", "FireResist5" }, nil, { name = "Ox Strap" }), "drop", "map", "A rare belt from the ground."),
      ["Flask 1"] = S(flask("Divine Life Flask", "FlaskPartialInstantRecovery3", "FlaskCurseImmunity1", 68), "craft", "2_10_6", "Orbs of Alteration on a normal flask."),
      ["Flask 2"] = S(normal("Divine Life Flask", { ilvl = 64 }), "vendor", "2_10_1", "The vendor's list in Oriath, Act 10."),
      ["Flask 3"] = S(normal("Quartz Flask", { ilvl = 70 }), "drop", "MapWorldsArcade", "A normal flask from the ground."),
      ["Flask 4"] = S(normal("Granite Flask", { ilvl = 30 }), "drop", "1_3_14_2", "A normal flask from the ground."),
      ["Flask 5"] = S(normal("Quicksilver Flask", { ilvl = 4 }), "quest", "1_1_3", "A reward of the quest Mercy Mission, still in use."),
    } end,
    jewels = function() return {
      [26196] = S(rare("Ghastly Eye Jewel", 70, { "AbyssJewelAddedLife2", "AbyssMinionAddedChaosDamageJewel4" }, nil, { name = "Dull Gaze" }), "drop", "MapWorldsArcade", "A rare jewel from an Abyss."),
    } end }

  -- Level 92, red maps: the guide's item set "Early 6L Rare {1}" with items that she made herself --------------------
  def{ id = "ssf-92", level = 92, area = "MapWorldsMesa", mapLevel = 83, tree = "^2LvLing Tree lvl 92 (Respec 11) {1}", where = "Maps of tier 16",
    config = { enemyIsBoss = "Pinnacle", resistancePenalty = -60 }, clusters = true,
    spectres = { "Metadata/Monsters/BloodChieftain/MonkeyChiefBloodEnrage" }, -- Carnage Chieftain, from The Old Fields in Act 2
    gems = {
      { slot = "Body Armour", main = true, "Animate Weapon of Ranged Arms 19/0", "Chance to Poison 17/0", "Added Chaos Damage 17/0", "Void Manipulation 17/0", "Faster Attacks 17/0", "Pierce 17/0" },
      { slot = "Helmet", "Feeding Frenzy */0", "Raise Zombie */0", "Summon Phantasm */0", "Flame Dash */0" },
      { slot = "Gloves", "Raise Spectre */0", "Animate Guardian */0", "Minion Life */20" },
      { slot = "Boots", "Shield Charge */0", "Faster Attacks */0", "Purity of Elements */0", "Eternal Blessing */0" },
      { slot = "Weapon 1", "Desecrate 1/0", "Bone Offering */0", "Summon Stone Golem of Safeguarding */0" },
      { slot = "Weapon 2", "Convocation 1/0", "Steelskin */0", "Automation */0" },
      { slot = "Ring 1", "Despair */0" },
    },
    wear = function() return {
      ["Weapon 1"] = S(rare("Convening Wand", 83, { "MinionGemLevel1h1", "MinionAttackAndCastSpeed2" }, "Trigger a Socketed Spell when you Use a Skill, with a 8 second Cooldown", { name = "Choir Needle", quality = 20 }), "craft", "map", "Orbs of Alteration until it has +1 to Level of all Minion Skill Gems, then a Regal Orb, then the bench line that casts Desecrate and Bone Offering. It has no line with minion damage yet."),
      ["Weapon 2"] = S(rare("Fossilised Spirit Shield", 83, { "IncreasedLife7", "LocalIncreasedBlockPercentage5" }, "Minions have (11-15)% increased maximum Life", { name = "Old Tide", quality = 20 }), "bench", "map", "A rare shield with life and block. It could still have +1 to Level of all Minion Skill Gems."),
      Helmet = S(rare("Praetor Crown", 83, { "GlobalIncreaseMinionSpellSkillGemLevel1", "IncreasedLife7", "ColdResist6" }, "+(21-25) to Intelligence", { name = "Still Brow", quality = 20 }), "craft", "map", "Orbs of Alteration until it has +1 to Level of all Minion Skill Gems, then a Regal Orb and the bench. Four linked sockets."),
      ["Body Armour"] = S(rare("Saintly Chainmail", 83, { "LocalIncreasedArmourAndEnergyShield6", "LocalBaseArmourAndEnergyShield6", "FireResist6" }, "+(29-35)% to Lightning Resistance", { name = "Hollow Mail", quality = 20 }), "bench", "map", "A rare body armour with six linked sockets: Orbs of Fusing, 1,500 at the bench. " .. life),
      Gloves = S(rare("Crusader Gloves", 83, { "IncreasedLife7", "ChaosResist4", "Dexterity7" }, nil, { name = "Iron Hold", quality = 20 }), "drop", "map", "A rare pair from the ground."),
      Boots = S(rare("Crusader Boots", 83, { "MovementVelocity5", "IncreasedLife7", "FireResist6", "ChaosResist4" }, "+(29-35)% to Cold Resistance", { name = "Long Tread", quality = 20 }), "bench", "map", "A rare pair with movement speed."),
      Amulet = S(rare("Citrine Amulet", 83, { "IncreasedLife6", "LightningResist5" }, nil, { name = "Sun Drop", anoint = "Decay Ward" }), "drop", "map", "A rare amulet from the ground. The oils of Blight give the notable Decay Ward."),
      ["Ring 1"] = S(rare("Unset Ring", 83, { "IncreasedLife6", "Dexterity5" }, nil, { name = "Hollow Band" }), "drop", "map", "A rare ring from the ground. Its socket holds Despair."),
      ["Ring 2"] = S(rare("Amethyst Ring", 83, { "IncreasedLife6", "LightningResist4", "ChaosResist4" }, nil, { name = "Violet Band" }), "drop", "map", "A rare ring from the ground."),
      Belt = S(rare("Stygian Vise", 83, { "IncreasedLife7", "FireResist5" }, nil, { name = "Pit Strap" }), "drop", "map", "A rare belt from an Abyss."),
      ["Belt Abyssal Socket 1"] = S(rare("Ghastly Eye Jewel", 83, { "AbyssJewelAddedLife2", "AbyssMinionPoisonOnHitChanceJewel1" }, nil, { name = "Green Gaze" }), "craft", "map", "Orbs of Alteration on a jewel from an Abyss until it has chance to poison."),
      ["Flask 1"] = S(flask("Divine Life Flask", "FlaskPartialInstantRecovery3", "FlaskCurseImmunity1", 80), "craft", "map", "Orbs of Alteration on a normal flask."),
      ["Flask 2"] = S(flask("Quartz Flask", "FlaskFullRechargeOnHit4_", "FlaskBuffMovementSpeedWhileHealing2", 80), "craft", "map", "Orbs of Alteration on a normal flask."),
      ["Flask 3"] = S(flask("Granite Flask", "FlaskFullRechargeOnHit4_", "FlaskBuffArmourWhileHealing3", 80), "craft", "map", "Orbs of Alteration on a normal flask."),
      ["Flask 4"] = S(normal("Jade Flask", { ilvl = 80 }), "drop", "map", "A normal flask from the ground."),
      ["Flask 5"] = S(normal("Quicksilver Flask", { ilvl = 4 }), "quest", "1_1_3", "A reward of the quest Mercy Mission, still in use."),
    } end,
    jewels = function() return {
      [26196] = S(rare("Ghastly Eye Jewel", 83, { "AbyssJewelAddedLife2", "AbyssMinionAddedChaosDamageJewel4" }, nil, { name = "Dull Gaze" }), "drop", "map", "A rare jewel from an Abyss."),
      [36634] = S(rare("Ghastly Eye Jewel", 83, { "AbyssJewelAddedLife2", "AbyssMinionAttacksTauntOnHitChanceJewel1" }, nil, { name = "Cold Gaze" }), "drop", "map", "A rare jewel from an Abyss."),
      [26725] = S(rare("Ghastly Eye Jewel", 83, { "AbyssJewelAddedLife2", "AbyssMinionPoisonOnHitChanceJewel1" }, nil, { name = "Wet Gaze" }), "craft", "map", "Orbs of Alteration on a jewel from an Abyss until it has chance to poison."),
      [61419] = S(rare("Ghastly Eye Jewel", 83, { "AbyssJewelAddedLife2", "AbyssMinionAttacksTauntOnHitChanceJewel1" }, nil, { name = "Still Gaze" }), "drop", "map", "A rare jewel from an Abyss."),
      [55190] = S(L.guideJewel("Medium Cluster Jewel"), "craft", "map", "Orbs of Alteration on a medium cluster jewel from a map until it has Life from Death."),
      [49080] = S(L.guideJewel("Small Cluster Jewel"), "craft", "map", "Orbs of Alteration on a small cluster jewel from a map until it has Enduring Composure."),
    } end }

  -- Level 95: the end target, a real character ------------------------------------------------------------------------
  -- She has no tick in Configuration. The options that a cause in her build allows are in docs/plan/ssf-README.md: the lessons set them one at a time.
  def{ id = "ssf-95", level = 95, area = "MapWorldsMesa", mapLevel = 83, tree = "its own tree", load = "ssf-level95", where = "The end target: a real character",
    config = { enemyIsBoss = "Pinnacle", resistancePenalty = -60 },
    real = {
      ["Weapon 1"] = { "Empyrean Needle", "craft", "map", "Orbs of Alteration for +1 to Level of all Minion Skill Gems, a Regal Orb, more tries for the minion damage, then the bench line that casts a spell." },
      ["Weapon 2"] = { "Glyph Barrier", "bench", "map", "A rare shield with block and life, and Intelligence from the bench." },
      Helmet = { "Vortex Visor", "craft", "map", "A rare helmet with life and resistance, then Eldritch currency for the two implicit modifiers." },
      ["Body Armour"] = { "Phoenix Shell", "craft", "map", "A rare body armour with life and six links from Orbs of Fusing, then Eldritch currency for the two implicit modifiers." },
      Gloves = { "Ghoul Fingers", "craft", "map", "A rare pair with life and three resistances, then Eldritch currency for the two implicit modifiers." },
      Boots = { "Damnation Road", "bench", "map", "A rare pair with life and two resistances, and movement speed from the bench." },
      Amulet = { "Entropy Collar", "bench", "map", "A rare Jade Amulet, and Dexterity and Intelligence from the bench." },
      ["Ring 1"] = { "Honour Turn", "drop", "map", "A rare Amethyst Ring from the ground." },
      ["Ring 2"] = { "Storm Twirl", "drop", "map", "A rare Amethyst Ring from the ground." },
      Belt = { "Darkness Enthroned", "drop", "map", "A unique belt from the Abyssal Liches." },
      ["Belt Abyssal Socket 1"] = { "Whispering Stare", "drop", "map", "A rare jewel from an Abyss, then a Vaal Orb." },
      ["Belt Abyssal Socket 2"] = { "Ancient Oculus", "drop", "map", "A rare jewel from an Abyss, then a Vaal Orb." },
      ["Weapon 1 Swap"] = { "Burning Coiled Wand of Thirst", "drop", "map", "A magic wand, for Animate Weapon to take." },
      ["Weapon 2 Swap"] = { "Alpine Coiled Wand", "drop", "map", "A magic wand, for Animate Weapon to take." },
      ["Flask 1"] = { "Divine Life Flask", "craft", "map", "Orbs of Alteration on a normal flask." },
      ["Flask 2"] = { "Granite Flask", "craft", "map", "Orbs of Alteration on a normal flask." },
      ["Flask 3"] = { "Quartz Flask", "craft", "map", "Orbs of Alteration on a normal flask." },
      ["Flask 4"] = { "Jade Flask", "craft", "map", "Orbs of Alteration on a normal flask." },
      ["Flask 5"] = { "Quicksilver Flask", "craft", "map", "Orbs of Alteration on the flask from the quest Mercy Mission." },
      [26196] = { "Foul Gaze", "drop", "map", "A rare jewel from an Abyss." },
      [26725] = { "Whispering Oculus", "drop", "map", "A rare jewel from an Abyss." },
      [33631] = { "Ancient Oculus", "drop", "map", "A rare jewel from an Abyss." },
      [36634] = { "Whispering Vision", "drop", "map", "A rare jewel from an Abyss." },
      [55190] = { "Plague Spark", "craft", "map", "Orbs of Alteration on a small cluster jewel until it has Enduring Composure, then a Regal Orb." },
    } }

  return defs, gems, bench
end
