-- The 14 practice builds. make.lua makes them, and check.lua proves that they are legal.
-- "why" gives the cause of every Configuration tick. A tick without a cause stops the check.
return function(L)
  local R, U = L.rare, L.unique
  local defs = {}
  local unpack = table.unpack or unpack
  local causes_
  local function def(t) t.why = t.why or causes_(t.config, t.cause); defs[#defs + 1] = t; defs[t.id] = t; return t end
  local function copy(t, change) local c = {} for k, v in pairs(t) do c[k] = v end for k, v in pairs(change or {}) do c[k] = v end return c end

  local function jewel(name, base, a, b, c) return R{ name = name, base = base, ilvl = 75, mods = { a, b, c } } end
  local function flask(base, prefix, suffix, ilvl) return R{ magic = true, base = base, ilvl = ilvl or 80, mods = { prefix, suffix } } end
  local function lifeFlask() return flask("Divine Life Flask", "FlaskPartialInstantRecovery3") end

  -- The causes of the ticks. The first text must be in the build: a gem, a point on the tree or a line on an item. check.lua looks for it.
  local why = {
    usePowerCharges = { "Gain a Power Charge", "Caster Mastery: a Power Charge each second while channelling." },
    conditionConvergence = { "Heart of Destruction", "Heart of Destruction: a hit on a unique enemy gives Convergence, once in 8 seconds at most. So the damage is the best moment, not the whole fight." },
    conditionEnemyShocked = { "Lightning Tendrils", "Lightning Tendrils: a critical strike with lightning damage always shocks." },
    conditionShockEffect = { "Lightning Tendrils", "The script works out this number from the average critical strike and the game's own formula." },
    conditionEnemyUnnerved = { "Unnerve Enemies", "Gloves: 15% chance to Unnerve on Hit, with about 10 hits a second." },
    sigilOfPowerStages = { "Sigil of Power", "Sigil of Power: it gains a stage as she spends mana inside it. 4 is the maximum." },
    infusedChannellingInfusion = { "Infused Channelling", "Infused Channelling: it gives Infusion while she channels." },
    conditionStationary = { "Lightning Tendrils", "Lightning Tendrils: she stands still while she channels." },
  }
  local function causes(config, more)
    local out = {}
    for k in pairs(config) do if k ~= "enemyIsBoss" and k ~= "resistancePenalty" then out[k] = (more or {})[k] or why[k] end end
    return out
  end

  causes_ = causes

  -- Level 92: the course character with life ---------------------------------------------------------------------
  local wear92 = function()
    return {
      ["Weapon 1"] = R{ name = "Storm Needle", base = "Prophecy Wand", ilvl = 80, mods = { "SpellDamageOnWeapon6", "GlobalLightningSpellGemsLevel1", "IncreasedCastSpeed5", "SpellCriticalStrikeChance5" } },
      ["Weapon 2"] = R{ name = "Quiet Wall", base = "Titanium Spirit Shield", ilvl = 80, mods = { "IncreasedLife9", "SpellDamageOnWeapon5", "LocalIncreasedBlockPercentage5", "SpellCriticalStrikeChance4", "ColdResist6" } },
      ["Body Armour"] = R{ name = "Grey Mantle", base = "Saintly Chainmail", ilvl = 80, mods = { "LocalIncreasedArmourAndEnergyShield6", "LocalBaseArmourAndEnergyShield7", "FireResist6", "LightningResist6", "ChaosResist4" }, exarch = "SpellCriticalStrikeMultiplierEldritchImplicit1", eater = "WrathAuraEffectEldritchImplicit1" },
      Helmet = R{ name = "Still Crown", base = "Faithful Helmet", ilvl = 80, mods = { "IncreasedLife8", "LocalIncreasedArmourAndEnergyShield5", "ColdResist6" }, exarch = "IncreasedDamagePerPowerChargeEldritchImplicit1", eater = "PhysicalDamageTakenAsLightningUberEldritchImplicit1" },
      Gloves = R{ name = "Static Grip", base = "Crusader Gloves", ilvl = 80, mods = { "IncreasedLife7", "LocalIncreasedArmourAndEnergyShield5", "LightningResist5", "Dexterity6" }, exarch = "ChanceToUnnerveOnHitEldritchImplicit1", eater = "LightningExposureEffectOnHitEldritchImplicit1" },
      Boots = R{ name = "Pilgrim Stride", base = "Crusader Boots", ilvl = 80, mods = { "IncreasedLife7", "MovementVelocity5", "FireResist6", "ChaosResist4" }, bench = "+(29-35)% to Cold Resistance", exarch = "ActionSpeedImplicitEldritchImplicit1" },
      Belt = R{ name = "Iron Knot", base = "Heavy Belt", ilvl = 75, mods = { "IncreasedLife8", "LightningResist4", "ChaosResist4" } },
      Amulet = R{ name = "Third Eye", base = "Citrine Amulet", ilvl = 75, mods = { "IncreasedLife7", "SpellDamage4", "CriticalMultiplier5", "ChaosResist4" }, anoint = "Ash, Frost and Storm" },
      ["Ring 1"] = U("Doedre's Damning"),
      ["Ring 2"] = R{ name = "Twin Coil", base = "Two-Stone Ring", ilvl = 75, mods = { "IncreasedLife6", "Dexterity6", "ChaosResist4" } },
      ["Flask 1"] = flask("Diamond Flask", "FlaskChanceRechargeOnCrit4", "FlaskBuffCriticalChanceWhileHealing4__"),
      ["Flask 2"] = flask("Granite Flask", "FlaskFullRechargeOnHit4_", "FlaskBuffArmourWhileHealing3"),
      ["Flask 3"] = flask("Quicksilver Flask", "FlaskFullRechargeOnHit4_", "FlaskBuffMovementSpeedWhileHealing2"),
      ["Flask 4"] = lifeFlask(),
    }
  end
  local gems92 = {
    { slot = "Body Armour", main = true, part = 1, "Lightning Tendrils */20", "Inspiration */20", "Arcane Surge */20", "Increased Critical Damage */20", "Added Lightning Damage */20", "Infused Channelling */20" },
    { slot = "Helmet", "Summon Flame Golem */0", "Summon Lightning Golem */0", "Summon Ice Golem */0", "Summon Stone Golem */0" },
    { slot = "Weapon 1", "Arcanist Brand */0", "Conductivity */0", "Assassin's Mark */0" },
    { slot = "Weapon 2", "Shield Charge */0", "Faster Attacks */0", "Momentum */0" },
    { slot = "Gloves", "Wrath */0", "Arctic Armour */0", "Tempest Shield */0", "Flesh and Stone */0" },
    { slot = "Boots", "Sigil of Power */0", "More Duration */0", "Increased Area of Effect */0", "Flame Dash 10/0" },
  }
  local config92 = { enemyIsBoss = "Pinnacle", usePowerCharges = true, conditionConvergence = true, conditionEnemyShocked = true, conditionShockEffect = "real",
    conditionEnemyUnnerved = true, sigilOfPowerStages = 4, infusedChannellingInfusion = true, conditionStationary = 1 }
  local b92 = def{ id = "level-92", purpose = "Exam 1: it reaches all of the marks, so the marks are possible.", cost = "low to middle", choice = "More maximum resistance and life in place of more Hit DPS, because the damage was already above the mark.", level = 92, class = "Elementalist", stat = "TotalDPS", points = 115, golems = 4, targetDamage = 5.6e6, targetLow = 58000, wLow = 1.5, physWeight = 3.6, freeTree = {},
    grow = function() local n, m = L.sourceTree("guide-starter", "2 Stone") return { nodes = n, masteries = m } end,
    gems = gems92, wear = wear92, config = config92,
    jewels = function() local r = {} for i, id in ipairs({ 26725, 61419, 26196 }) do r[id] = jewel("Clear Shard " .. i, "Cobalt Jewel", "PercentIncreasedLifeJewel", "SpellCritMultiplier", "CriticalStrikeMultiplierJewel") end return r end }
  -- The 92 tree without some points, as a start for a new version ------------------------------------------------
  local keep92 = { "Heart of Destruction", "Liege of the Primordial", "Mastermind of Discord", "Shaper of Winter" }

  -- Energy shield gear for Chaos Inoculation -------------------------------------------------------------------
  local wearCI = function()
    local w = wear92()
    w["Weapon 2"] = R{ name = "Pale Ward", base = "Titanium Spirit Shield", ilvl = 80, mods = { "LocalIncreasedEnergyShieldPercent6", "LocalIncreasedEnergyShield10", "LocalIncreasedBlockPercentage5", "SpellCriticalStrikeChance5", "ColdResist6" }, bench = "+(29-35)% to Lightning Resistance" }
    w["Body Armour"] = R{ name = "Hollow Shroud", base = "Twilight Regalia", ilvl = 84, mods = { "LocalIncreasedEnergyShieldPercent6", "LocalIncreasedEnergyShield10", "LocalIncreasedEnergyShieldPercentAndStunRecovery5", "FireResist6", "LightningResist6" }, exarch = "SpellCriticalStrikeMultiplierEldritchImplicit1", eater = "WrathAuraEffectEldritchImplicit1" }
    w.Helmet = R{ name = "Vacant Halo", base = "Lich's Circlet", ilvl = 84, mods = { "LocalIncreasedEnergyShieldPercent6", "LocalIncreasedEnergyShield8", "LocalIncreasedEnergyShieldPercentAndStunRecovery5", "ColdResist6", "FireResist6" }, exarch = "IncreasedDamagePerPowerChargeEldritchImplicit1", eater = "PhysicalDamageTakenAsLightningUberEldritchImplicit1" }
    w.Gloves = R{ name = "Cold Fingers", base = "Warlock Gloves", ilvl = 84, mods = { "LocalIncreasedEnergyShieldPercent6", "LocalIncreasedEnergyShield7", "LocalIncreasedEnergyShieldPercentAndStunRecovery5", "LightningResist6", "Dexterity7" }, exarch = "ChanceToUnnerveOnHitEldritchImplicit1", eater = "LightningExposureEffectOnHitEldritchImplicit1" }
    w.Boots = R{ name = "Silent Road", base = "Warlock Boots", ilvl = 84, mods = { "LocalIncreasedEnergyShieldPercent6", "MovementVelocity5", "LocalIncreasedEnergyShield7", "FireResist6", "ColdResist6" }, exarch = "ActionSpeedImplicitEldritchImplicit1" }
    w.Belt = R{ name = "Glass Coil", base = "Crystal Belt", ilvl = 80, mods = { "IncreasedEnergyShield11", "Strength7" } }
    w.Amulet = R{ name = "Third Eye", base = "Citrine Amulet", ilvl = 78, mods = { "IncreasedEnergyShieldPercent6", "IncreasedEnergyShield11", "SpellDamage4", "CriticalMultiplier5", "AllAttributes6" }, anoint = "Ash, Frost and Storm" }
    w["Ring 2"] = R{ name = "Moon Coil", base = "Moonstone Ring", ilvl = 75, mods = { "IncreasedEnergyShield10", "Dexterity6", "ManaRegeneration5", "IncreasedCastSpeed3" } }
    return w
  end
  local jewelsES = function() local r = {} for i, id in ipairs({ 26725, 61419, 26196 }) do r[id] = jewel("Pale Shard " .. i, "Cobalt Jewel", "EnergyShieldJewel", "SpellCritMultiplier", "CriticalStrikeMultiplierJewel") end return r end
  local gemsCI = copy(gems92)
  gemsCI[5] = { slot = "Gloves", "Wrath */0", "Discipline */0", "Tempest Shield */0" }
  local configCI = copy(config92); configCI.conditionStationary = nil
  def{ id = "chaos-inoculation", purpose = "Chaos Inoculation against the life version, both at level 92.", cost = "middle", choice = "Chaos Inoculation: life is 1, chaos damage does nothing, and every defence point goes into energy shield.", level = 92, class = "Elementalist", stat = "TotalDPS", points = 115, golems = 4, reach = 7,
    gems = gemsCI, wear = wearCI, config = configCI, jewels = jewelsES, grow = b92.grow,
    prep = function()
      local power = L.protect("Gain a Power Charge")
      L.drop("Purity of Flesh", "Devotion", "Heart and Soul", "Sovereignty", "Barbarism", "As The Mountain")
      L.dropNode(12125); L.dropNode(30393)
      L.trim(98); L.take("Chaos Inoculation")
      return L.pathTo("Chaos Inoculation", 26725, 61419, 26196, power)
    end }

  -- Low life ---------------------------------------------------------------------------------------------------
  local wearLL = function()
    local w = wearCI()
    w["Body Armour"] = U("Shavronne's Wrappings", { ilvl = 80 })
    w.Belt = R{ name = "Glass Coil", base = "Crystal Belt", ilvl = 80, mods = { "IncreasedEnergyShield11", "FireResist6", "Strength7" } }
    w.Gloves = R{ name = "Cold Fingers", base = "Warlock Gloves", ilvl = 84, mods = { "LocalIncreasedEnergyShieldPercent6", "LocalIncreasedEnergyShield7", "LocalIncreasedEnergyShieldPercentAndStunRecovery5", "LightningResist6", "Dexterity7" }, exarch = "ChanceToUnnerveOnHitEldritchImplicit1", eater = "LightningExposureEffectOnHitEldritchImplicit1" }
    return w
  end
  def{ id = "low-life", purpose = "Low life against the life version, both at level 92.", cost = "middle", choice = "Discipline with Arrogance: it reserves life, so she is on low life and Pain Attunement works.", level = 92, class = "Elementalist", stat = "TotalDPS", points = 115, golems = 4, reach = 7,
    gems = { gems92[1], gems92[2], gems92[3], gems92[4], { slot = "Gloves", "Discipline */0", "Arrogance */0" }, { slot = "Gloves", "Wrath */0", "Tempest Shield */0" }, gems92[6] }, wear = wearLL, config = configCI, jewels = jewelsES, grow = b92.grow,
    prep = function()
      local power = L.protect("Gain a Power Charge")
      L.drop("Purity of Flesh", "Devotion", "Heart and Soul", "Sovereignty", "Barbarism", "As The Mountain")
      L.dropNode(12125); L.dropNode(30393)
      L.trim(98); L.take("Pain Attunement")
      return L.pathTo("Pain Attunement", 26725, 61419, 26196, power)
    end }
  -- Level 1: the first hour ------------------------------------------------------------------------------------
  def{ id = "level-1", purpose = "The first hour: one skill, one wand, no points.", cost = "none", choice = "Lightning Tendrils from the first level, so each later level makes the same skill stronger.", level = 1, class = "Witch", stat = "TotalDPS", tree = function() return { nodes = {} } end,
    gems = { { slot = "Weapon 1", main = true, part = 1, "Lightning Tendrils 1/0" } },
    wear = function() return { ["Weapon 1"] = L.normal("Driftwood Wand"), ["Flask 1"] = L.normal("Small Life Flask"), ["Flask 2"] = L.normal("Small Mana Flask") } end,
    config = { enemyIsBoss = "None", resistancePenalty = 0 } }

  -- Level 70: the first maps, with items that cost almost nothing ------------------------------------------------
  def{ id = "level-70", purpose = "The first maps, with magic and simple rare items.", cost = "very low", choice = "Sigil of Power and Infused Channelling: she stands still to channel, so a buff on the ground always counts.", level = 70, class = "Elementalist", stat = "TotalDPS",
    tree = function() local n, m = L.sourceTree("guide-starter", "Level 68 - Thrid Lab") return { nodes = n, masteries = m } end,
    gems = {
      { slot = "Body Armour", main = true, part = 1, "Lightning Tendrils */0", "Inspiration */0", "Added Lightning Damage */0", "Increased Critical Damage */0", "Infused Channelling */0" },
      { slot = "Helmet", "Summon Flame Golem */0", "Summon Lightning Golem */0", "Summon Ice Golem */0", "Summon Stone Golem */0" },
      { slot = "Gloves", "Wrath */0", "Arctic Armour */0", "Tempest Shield */0", "Flesh and Stone */0" },
      { slot = "Boots", "Sigil of Power */0", "More Duration */0", "Increased Area of Effect */0" },
      { slot = "Weapon 2", "Shield Charge */0", "Faster Attacks */0" },
      { slot = "Weapon 1", "Flame Dash */0", "Arcane Surge 1/0" },
    },
    wear = function() return {
      ["Weapon 1"] = R{ name = "Reed Point", base = "Imbued Wand", ilvl = 68, mods = { "SpellDamageOnWeapon4", "SpellAddedLightningDamage6", "SpellCriticalStrikeChance4" } },
      ["Weapon 2"] = R{ name = "Low Fence", base = "Harmonic Spirit Shield", ilvl = 68, mods = { "IncreasedLife7", "LocalIncreasedBlockPercentage4", "FireResist4" }, bench = "+(21-28)% to Cold Resistance" },
      ["Body Armour"] = R{ name = "Plain Coat", base = "Sage's Robe", ilvl = 68, mods = { "LocalIncreasedEnergyShieldPercent4", "ColdResist5", "LightningResist5" } },
      Helmet = R{ name = "Tin Brow", base = "Zealot Helmet", ilvl = 68, mods = { "IncreasedLife6", "FireResist5", "ColdResist4" } },
      Gloves = R{ name = "Work Hands", base = "Zealot Gloves", ilvl = 68, mods = { "IncreasedLife6", "LightningResist4", "Dexterity5" } },
      Boots = R{ name = "Long Walk", base = "Zealot Boots", ilvl = 68, mods = { "IncreasedLife6", "MovementVelocity4", "FireResist5" } },
      Belt = R{ name = "Rope Loop", base = "Heavy Belt", ilvl = 68, mods = { "IncreasedLife7", "LightningResist5" } },
      Amulet = R{ name = "Small Eye", base = "Citrine Amulet", ilvl = 68, mods = { "IncreasedLife6", "SpellDamage3", "CriticalMultiplier4" } },
      ["Ring 1"] = R{ name = "Copper Coil", base = "Two-Stone Ring", ilvl = 68, mods = { "IncreasedLife5", "Dexterity5" } },
      ["Ring 2"] = R{ name = "Blue Loop", base = "Two-Stone Ring", ilvl = 68, mods = { "IncreasedLife5", "Strength5", "ColdResist4" } },
      ["Flask 1"] = flask("Diamond Flask", nil, "FlaskBuffCriticalChanceWhileHealing4__", 68),
      ["Flask 2"] = flask("Quicksilver Flask", nil, "FlaskBuffMovementSpeedWhileHealing2", 68),
      ["Flask 3"] = R{ magic = true, base = "Sanctified Life Flask", ilvl = 68, mods = { "FlaskPartialInstantRecovery3" } },
    } end,
    config = { enemyIsBoss = "Pinnacle", usePowerCharges = true, conditionEnemyShocked = true, conditionShockEffect = "real", sigilOfPowerStages = 4, infusedChannellingInfusion = true, conditionStationary = 1 } }

  -- Four small builds at level 80 -------------------------------------------------------------------------------
  local function starter(class) return function() return { nodes = {} } end end
  local function smallWear(t)
    local st = t.style
    local base = ({
      armour = { "Astral Plate", "Royal Burgonet", "Vaal Gauntlets", "Vaal Greaves" },
      evasion = { "Zodiac Leather", "Lion Pelt", "Slink Gloves", "Slink Boots" },
      mixed = { "Saintly Chainmail", "Praetor Crown", "Crusader Gloves", "Crusader Boots" },
    })[st]
    local pct = ({ armour = "LocalIncreasedPhysicalDamageReductionRatingPercent5", evasion = "LocalIncreasedEvasionRatingPercent5", mixed = "LocalIncreasedArmourAndEnergyShield5" })[st]
    return {
      ["Weapon 1"] = t.weapon, ["Weapon 2"] = t.shield,
      ["Body Armour"] = R{ name = t.word .. " Shell", base = base[1], ilvl = 75, mods = { "IncreasedLife9", pct, unpack(t.body or { "FireResist6", "ColdResist5", "LightningResist6" }) }, exarch = t.bodyExarch, eater = t.bodyEater },
      Helmet = R{ name = t.word .. " Brow", base = base[2], ilvl = 75, mods = { "IncreasedLife8", pct, unpack(t.helmet or { "ColdResist6", "LightningResist5" }) } },
      Gloves = R{ name = t.word .. " Hand", base = base[3], ilvl = 75, mods = { "IncreasedLife7", pct, unpack(t.gloves or { "FireResist5", "ChaosResist4" }) }, exarch = t.glovesExarch, eater = t.glovesEater },
      Boots = R{ name = t.word .. " Step", base = base[4], ilvl = 75, mods = { "IncreasedLife7", "MovementVelocity4", unpack(t.boots or { "LightningResist5", "ChaosResist4" }) } },
      Belt = R{ name = t.word .. " Cord", base = t.belt or "Heavy Belt", ilvl = 75, mods = { "IncreasedLife8", unpack(t.beltMods or { "FireResist6", "ColdResist5" }) } },
      Amulet = t.amulet, ["Ring 1"] = t.ring1, ["Ring 2"] = t.ring2,
      ["Flask 1"] = flask(t.flask or "Diamond Flask", "FlaskFullRechargeOnHit4_", t.flaskMod, 75), ["Flask 2"] = flask("Granite Flask", "FlaskFullRechargeOnHit4_", "FlaskBuffArmourWhileHealing3", 75),
      ["Flask 3"] = flask("Quicksilver Flask", "FlaskFullRechargeOnHit4_", "FlaskBuffMovementSpeedWhileHealing2", 75), ["Flask 4"] = R{ magic = true, base = "Divine Life Flask", ilvl = 75, mods = { "FlaskPartialInstantRecovery3" } },
    }
  end

  local ek = def{ id = "ethereal-knives", purpose = "A projectile spell with physical damage and critical strikes.", cost = "low", choice = "Brutality: all of the damage is physical, so it loses nothing.", cause = { usePowerCharges = { "Unstable Infusion", "Unstable Infusion: 15% chance of a Power Charge on a critical strike, 30% on other hits." } }, level = 80, class = "Assassin", stat = "TotalDPS", points = 103, reach = 9, ascendancy = { "Unstable Infusion", "Opportunistic", "Shadowed Blood" }, grow = starter(),
    gems = { { slot = "Body Armour", main = true, "Ethereal Knives */0", "Brutality */0", "Faster Casting */0", "Increased Critical Damage */0", "Inspiration */0", "Arcane Surge */0" },
      { slot = "Weapon 1", "Arcanist Brand */0", "Vulnerability */0" }, { slot = "Gloves", "Pride */0", "Herald of Purity */0" }, { slot = "Helmet", "Summon Stone Golem */0" }, { slot = "Boots", "Flame Dash */0" }, { slot = "Weapon 2", "Shield Charge */0", "Faster Attacks */0" } },
    wear = function() return smallWear{ word = "Thin", style = "evasion",
      weapon = R{ name = "Thin Edge", base = "Platinum Kris", ilvl = 75, mods = { "SpellDamageOnWeapon6", "GlobalPhysicalSpellGemsLevel1", "IncreasedCastSpeed5", "SpellCriticalStrikeChance5", "LocalCriticalMultiplier5" } },
      shield = R{ name = "Thin Rim", base = "Titanium Spirit Shield", ilvl = 75, mods = { "IncreasedLife8", "SpellDamageOnWeapon5", "SpellCriticalStrikeChance4", "ColdResist5" } },
      amulet = R{ name = "Thin Charm", base = "Onyx Amulet", ilvl = 75, mods = { "IncreasedLife7", "SpellDamage4", "CriticalMultiplier5", "AllAttributes5" } },
      ring1 = R{ name = "Thin Loop", base = "Diamond Ring", ilvl = 75, mods = { "IncreasedLife6", "Strength6", "FireResist5" } }, ring2 = R{ name = "Thin Coil", base = "Two-Stone Ring", ilvl = 75, mods = { "IncreasedLife6", "Strength6", "ManaRegeneration4" } },
      bodyExarch = "SpellCriticalStrikeMultiplierEldritchImplicit1", flaskMod = "FlaskBuffCriticalChanceWhileHealing4__" } end,
    config = { enemyIsBoss = "Pinnacle", usePowerCharges = true } }

  def{ id = "penance-brand", purpose = "A brand that ignites: damage over time that starts from a hit.", cost = "low", choice = "Shaper of Flames: every hit ignites, so she needs no chance to ignite.", cause = { conditionEnemyIgnited = { "Shaper of Flames", "Shaper of Flames: every hit ignites." } }, level = 80, class = "Elementalist", stat = "TotalDotDPS", points = 103, reach = 9, ascendancy = { "Shaper of Flames", "Heart of Destruction", "Mastermind of Discord" }, grow = starter(),
    gems = { { slot = "Body Armour", main = true, "Penance Brand */0", "Combustion */0", "Burning Damage */0", "Deadly Ailments */0", "Unbound Ailments */0", "Swift Affliction */0" },
      { slot = "Weapon 1", "Arcanist Brand */0", "Flammability */0" }, { slot = "Gloves", "Malevolence */0", "Flesh and Stone 10/0" }, { slot = "Helmet", "Summon Flame Golem */0" }, { slot = "Boots", "Flame Dash */0" }, { slot = "Weapon 2", "Shield Charge */0", "Faster Attacks */0" } },
    wear = function() return smallWear{ word = "Ash", style = "mixed",
      weapon = R{ name = "Ash Rod", base = "Void Sceptre", ilvl = 75, mods = { "SpellDamageOnWeapon6", "FireDamagePrefixOnWeapon6", "FireDamageOverTimeMultiplier4__", "IncreasedCastSpeed4" } },
      shield = R{ name = "Ash Pane", base = "Titanium Spirit Shield", ilvl = 75, mods = { "IncreasedLife8", "SpellDamageOnWeapon5", "ChaosResist4", "ColdResist5" } },
      amulet = R{ name = "Ash Charm", base = "Onyx Amulet", ilvl = 75, mods = { "IncreasedLife7", "SpellDamage4", "GlobalDamageOverTimeMultiplier1h3", "Dexterity6" } },
      ring1 = R{ name = "Ash Loop", base = "Amethyst Ring", ilvl = 75, mods = { "IncreasedLife6", "Dexterity6", "FireDamagePercent4" } }, ring2 = R{ name = "Ash Coil", base = "Two-Stone Ring", ilvl = 75, mods = { "IncreasedLife6", "Dexterity5", "ManaRegeneration4" } },
      glovesExarch = "FireDamageOverTimeMultiplierEldritchImplicit1", glovesEater = "FireExposureEffectOnHitEldritchImplicit1", flask = "Topaz Flask" } end,
    config = { enemyIsBoss = "Pinnacle", conditionEnemyIgnited = true, conditionConvergence = true } }

  def{ id = "righteous-fire", purpose = "Damage over time without a hit, paid with life.", cost = "low", choice = "Life regeneration on five items: it is larger than the fire that he burns with.", cause = { conditionStationary = { "Righteous Fire", "Righteous Fire: it burns without a cast, so he can stand still beside the boss." } }, level = 80, class = "Chieftain", stat = "TotalDotDPS", points = 103, reach = 9, wLow = 1.2, noMana = true, ascendancy = { "Ramako, Sun's Light", "Valako, Storm's Embrace", "Tasalio, Cleansing Water" }, grow = starter(),
    extra = function(o) return math.min(0, (o.TotalNetRegen or 0) - 40) * 0.004 end,
    gems = { { slot = "Body Armour", main = true, "Righteous Fire */0", "Burning Damage */0", "Efficacy */0", "Elemental Focus */0", "Swift Affliction */0", "Inspiration */0" },
      { slot = "Weapon 1", "Arcanist Brand */0", "Flammability */0" }, { slot = "Gloves", "Malevolence */0", "Vitality */0" }, { slot = "Helmet", "Summon Stone Golem */0" }, { slot = "Boots", "Flame Dash */0" }, { slot = "Weapon 2", "Shield Charge */0", "Faster Attacks */0" } },
    wear = function() return smallWear{ word = "Coal", style = "armour",
      weapon = R{ name = "Coal Rod", base = "Void Sceptre", ilvl = 75, mods = { "SpellDamageOnWeapon6", "FireDamagePrefixOnWeapon6", "GlobalFireSpellGemsLevel1_", "FireDamageOverTimeMultiplier4__", "Intelligence7" } },
      shield = R{ name = "Coal Door", base = "Colossal Tower Shield", ilvl = 75, mods = { "IncreasedLife9", "ChaosResist4", "ColdResist5", "LifeRegeneration7" } },
      amulet = R{ name = "Coal Charm", base = "Onyx Amulet", ilvl = 75, mods = { "IncreasedLife7", "GlobalFireGemLevel1_", "GlobalDamageOverTimeMultiplier1h3", "AllAttributes5" } },
      ring1 = R{ name = "Coal Loop", base = "Amethyst Ring", ilvl = 75, mods = { "IncreasedLife6", "LifeRegeneration6", "AllAttributes4" } }, ring2 = R{ name = "Coal Coil", base = "Two-Stone Ring", ilvl = 75, mods = { "IncreasedLife6", "LifeRegeneration6", "Dexterity6" } },
      belt = "Leather Belt", beltMods = { "FireResist6", "LifeRegeneration7" }, body = { "FireResist6", "ChaosResist4", "LifeRegeneration7" }, helmet = { "FireResist5", "ChaosResist4" }, gloves = { "LightningResist5", "ChaosResist4" }, boots = { "ColdResist5", "ChaosResist4" }, glovesExarch = "FireDamageOverTimeMultiplierEldritchImplicit1", flask = "Basalt Flask" } end,
    config = { enemyIsBoss = "Pinnacle", conditionStationary = 1 } }

  def{ id = "arc", purpose = "A spell that chains, and that is not a channelling skill.", cost = "low", choice = "Inevitable Judgement: a critical strike ignores the enemy's elemental resistances.", cause = { conditionEnemyShocked = { "Arc", "Arc: a critical strike with lightning damage always shocks." }, conditionShockEffect = { "Arc", why.conditionShockEffect[2] } }, level = 80, class = "Inquisitor", stat = "TotalDPS", points = 103, reach = 9, ascendancy = { "Righteous Providence", "Inevitable Judgement", "Augury of Penitence" }, grow = starter(),
    gems = { { slot = "Body Armour", main = true, "Arc */0", "Added Lightning Damage */0", "Spell Echo */0", "Increased Critical Damage */0", "Inspiration */0", "Arcane Surge */0" },
      { slot = "Weapon 1", "Arcanist Brand */0", "Assassin's Mark */0" }, { slot = "Gloves", "Wrath */0", "Flesh and Stone */0" }, { slot = "Helmet", "Summon Stone Golem */0" }, { slot = "Boots", "Flame Dash */0" }, { slot = "Weapon 2", "Shield Charge */0", "Faster Attacks */0" } },
    wear = function() return smallWear{ word = "Volt", style = "mixed",
      weapon = R{ name = "Volt Rod", base = "Void Sceptre", ilvl = 75, mods = { "SpellDamageOnWeapon6", "GlobalLightningSpellGemsLevel1", "IncreasedCastSpeed5", "SpellCriticalStrikeChance5", "LocalCriticalMultiplier5" } },
      shield = R{ name = "Volt Pane", base = "Titanium Spirit Shield", ilvl = 75, mods = { "IncreasedLife8", "SpellDamageOnWeapon5", "SpellCriticalStrikeChance4", "ColdResist5" } },
      amulet = R{ name = "Volt Charm", base = "Onyx Amulet", ilvl = 75, mods = { "IncreasedLife7", "SpellDamage4", "CriticalMultiplier5", "Dexterity6" } },
      ring1 = R{ name = "Volt Loop", base = "Topaz Ring", ilvl = 75, mods = { "IncreasedLife6", "Dexterity5", "LightningDamagePercent4" } }, ring2 = R{ name = "Volt Coil", base = "Two-Stone Ring", ilvl = 75, mods = { "IncreasedLife6", "Dexterity5", "ManaRegeneration4" } },
      bodyExarch = "SpellCriticalStrikeMultiplierEldritchImplicit1", glovesEater = "LightningExposureEffectOnHitEldritchImplicit1", flaskMod = "FlaskBuffCriticalChanceWhileHealing4__" } end,
    config = { enemyIsBoss = "Pinnacle", conditionEnemyShocked = true, conditionShockEffect = "real" } }

  -- Three broken builds: the level 92 build with one fault each. marking/repairs.md names the fault --------------
  local function gemsWith(group, old, new)
    local g = copy(gems92); g[group] = copy(g[group])
    for i, text in ipairs(g[group]) do if text == old then g[group][i] = new; return g end end
    error("no gem " .. old)
  end
  def(copy(b92, { id = "repair-damage", purpose = "A build to repair: the damage is too low.", cost = "as level-92", choice = false, fault = "damage", treeOf = "level-92", gems = gemsWith(1, "Increased Critical Damage */20", "Controlled Destruction */20") }))
  def(copy(b92, { id = "repair-mana", purpose = "A build to repair: she cannot pay for the skill.", cost = "as level-92", choice = false, fault = "mana", treeOf = "level-92", gems = gemsWith(5, "Arctic Armour */0", "Zealotry */0") }))
  def(copy(b92, { id = "repair-defence", purpose = "A build to repair: one kind of hit kills her.", cost = "as level-92", choice = false, fault = "defence", treeOf = "level-92", wear = function()
    local w = wear92()
    w.Boots = R{ name = "Pilgrim Stride", base = "Crusader Boots", ilvl = 80, mods = { "IncreasedLife7", "MovementVelocity5", "Strength6", "ChaosResist4" }, bench = "+(29-35)% to Cold Resistance", exarch = "ActionSpeedImplicitEldritchImplicit1" }
    return w
  end }))

  -- Levels 36 and 97 are real characters from builds/source/ ---------------------------------------------------
  def{ id = "level-36", purpose = "The middle of the story. Lesson 0.0 uses the same character.", cost = "low", choice = "Four golems at level 36: Liege of the Primordial gives two more, and each golem gives its own buff.", level = 36, load = "level36", stat = "TotalDPS", config = { enemyIsBoss = "Pinnacle", resistancePenalty = 0 } }
  def{ id = "level-97", purpose = "The last stage of the course character, with Chaos Inoculation and expensive items.", cost = "high", choice = "Cluster jewels: they add strong points after the main tree has no more good ones near.", level = 97, cause = {
      usePowerCharges = { "Power Charge On Critical", "Power Charge On Critical Support." },
      multiplierChannelling = { "Lightning Tendrils", "Lightning Tendrils: 3 seconds of channelling without a stop." },
      conditionUsedMovementSkillRecently = { "Flame Dash", "Flame Dash: one use in the last 4 seconds." } }, load = "guide-uber", stat = "TotalDPS",
    config = { enemyIsBoss = "Pinnacle", usePowerCharges = true, conditionConvergence = true, conditionEnemyShocked = true, conditionShockEffect = "real",
      conditionEnemyUnnerved = true, multiplierChannelling = 3, conditionUsedMovementSkillRecently = true, infusedChannellingInfusion = true } }
  -- The order of the course
  local order = {}
  for i, id in ipairs({ "level-1", "level-36", "level-70", "level-92", "level-97", "low-life", "chaos-inoculation", "repair-damage", "repair-mana", "repair-defence", "ethereal-knives", "penance-brand", "righteous-fire", "arc" }) do order[id] = i end
  table.sort(defs, function(a, b) return order[a.id] < order[b.id] end)
  return defs
end
