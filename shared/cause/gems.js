// What the two kinds of card about gems share: the picture of each gem of the SSF stage builds, and the words for a gem.
// The pictures are the ones that the poedb page of each gem shows. Each one answered with 200 on 29/12/2026. A gem that is not here has a card without a picture.
const AT = 'https://cdn.poedb.tw/image/Art/2DItems/Gems/';
const PICTURES = {
  'Absolution': 'AbsolutionBlastGem', 'Animate Guardian': 'AnimateArmour', 'Animate Weapon of Ranged Arms': 'AnimateWeapon', 'Bladefall of Trarthus': 'RainOfBlades', 'Bone Offering': 'BoneOffering', 'Clarity': 'Clarity',
  'Conductivity': 'Conductivity', 'Convocation': 'ConvocationWhite', 'Desecrate': 'Desecrate', 'Despair': 'Despair', 'Flame Dash': 'FlameDash', 'Flesh Offering': 'FleshOffering', 'Frostblink': 'FrostblinkSkillGem',
  'Herald of Purity': 'HeraldOfLight%20Gem', 'Holy Flame Totem': 'FlameTotem', 'Purity of Elements': 'Purity', 'Raise Spectre': 'RaiseSpectre', 'Raise Zombie': 'RaiseZombie', 'Shield Charge': 'ShieldCharge', 'Steelskin': 'QuickGuardGem',
  'Summon Raging Spirit': 'SummonElemental', 'Summon Stone Golem': 'RockGolem', 'Summon Stone Golem of Safeguarding': 'RockGolem', 'Vitality': 'Vitality',
  'Added Chaos Damage': 'Support/AddedChaosDamage', 'Added Lightning Damage': 'Support/AddedLightningDamage', 'Automation': 'AutoCastInstantSkills', 'Chance to Poison': 'Support/LesserPoison', 'Eternal Blessing': 'Support/MortalConviction',
  'Faster Attacks': 'Support/FasterAttacks', 'Feeding Frenzy': 'Support/OffensiveMinion', 'Minion Damage': 'Support/MinionDamage', 'Minion Life': 'Support/MinionLife', 'Minion Speed': 'Support/MinionSpeed',
  'Physical to Lightning': 'Support/PhysicalToLightning', 'Pierce': 'Support/Pierce', 'Spell Echo': 'Support/Echo', 'Summon Phantasm': 'Support/SummonPhantasm', 'Vile Toxins': 'Support/VileToxins', 'Void Manipulation': 'Support/VoidManipulation',
};
export const pictureOf = name => PICTURES[name] && `${AT}${PICTURES[name]}.webp`;
/** "A", "A and B", "A, B and C". */
export const names = list => list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list.at(-1)}`;
/** Where a gem stands: "in her Helmet", and "in Weapon 1", because a weapon slot has a number. */
export const inSlot = slot => !slot ? '' : /\d$/.test(slot) ? ` in ${slot}` : ` in her ${slot}`;
/** One name or a list of names, as a list. */
export const listOf = x => Array.isArray(x) ? x : x ? [x] : [];
/** In a minion build, a tile such as “Hit DPS of one sentinel” is not her own hit. So a grey row with her own hit says whose it is. */
export const hers = (rows, minion) => !minion ? rows : rows.map(a => /^(Hit DPS|Average (Hit|Damage|Burst Damage))$/.test(a.label) ? {...a, label: `Her own ${a.label}`} : a);
/** PoB writes this after a line that it has no rule for. It still counts a few of them, such as “Maximum 5 Raised Zombies”. A line that moves a number must not say it. */
export const counted = line => line.replace(/ \(Not supported in PoB yet\)$/, '');
