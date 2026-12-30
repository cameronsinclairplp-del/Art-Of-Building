// Finds the words of the Glossary in a text, for the word buttons of the site. docs/PATTERNS.md, "The word button", says the rule in words.

const CAPITAL = /^\p{Lu}/u;
const safe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Some words of the Glossary are also everyday words, or have a second meaning in the game. Such a word is a button only where it has the meaning of the Glossary.
// Each test gets the text before the word, the word, and the text after it.
const inQuote = before => before.lastIndexOf('“') > before.lastIndexOf('”');
const gameLine = (before, word, after) => inQuote(before) || /% $/.test(before) && /^ \p{Lu}/u.test(after); // “more”, or 40% less Critical Strike Chance
const EVERYDAY = {
  more: gameLine, less: gameLine, increased: gameLine,
  link: (before, word, after) => /\b(?:sockets?|gems?|supports?|linked|armour|two|three|four|five|six|sixth|fifth|fourth)\b/i.test(before + after) && !/\b(?:she|he|you|to|then|and|chain\. The) $/.test(before) && word !== 'Link', // the verb, and the links of a chain
  tab: before => !/\p{Lu}[\p{L}/]* $/u.test(before), // “the Items tab” says itself what it is
  slot: (before, word, after) => !/^ (?:\p{Lu}|“|\*\*)/u.test(after), // “the slot Helmet” too
  tier: (before, word, after) => !/^ \d/.test(after), // a map of tier 16
  area: (before, word, after) => /^ (?:damage|skills?)\b/i.test(after), // “an area of Act 6” is a place
  block: (before, word, after) => /^ chance/i.test(after) || /\b(?:chance to|for|and|spell|attack) $/i.test(before) && !/^ (?:others|it)\b/.test(after),
  class: before => !/\b(?:item|one) $/i.test(before), // the class of an item
  mark: (before, word) => /^Marks?$/.test(word) && !/['’]s $/.test(before), // not the marks of an exam, and not Assassin's Mark
  swap: (before, word) => word !== 'Swap' && !/\b(?:weapon|you|to) $/i.test(before),
  trigger: (before, word, after) => !/^(?:, damage|: (?:pass|fail)|\*\*)/.test(after) && !/\b(?:checks?[^.]*|chance to )$/i.test(before), // not the first of the four checks
  'build code': before => !/Copy $/.test(before), // the button “Copy build code”
  'max hit': (before, word, after) => /^: \d/.test(after), // a row of a cause card: “Cold Max Hit: 3,118 to 4,116”
  armour: before => !/\b(?:body|arctic|puts) $/i.test(before),
  flask: (before, word, after) => !/^ \d/.test(after), // the slot Flask 2
};
// These words keep their capital letter inside a sentence.
const PROPER = new Set(['atlas', 'elementalist', 'fortified', 'hex', 'infusion', 'labyrinth', 'mark', 'pantheon', 'thread', 'withered']);
const isProper = name => PROPER.has(name.toLowerCase()) || / \p{Lu}/u.test(name);

/**
 * terms: the words, each with a name. names: names of gems and items, such as Chance to Poison. A word inside such a name is no button.
 * Gives a function: text -> [{at, end, name}], in order.
 */
export function finder(terms, names = []) {
  const all = new Map(terms.map(t => [t.name.toLowerCase(), t.name]));
  for (const t of terms) if (t.name.startsWith('Orb of ')) all.set(t.name.replace('Orb', 'Orbs').toLowerCase(), t.name); // “54 Orbs of Alteration”
  if (all.has('maximum hit')) all.set('max hit', all.get('maximum hit')); // the side bar of PoB says “Cold Max Hit”
  if (!all.size) return () => [];
  // The longest name first: “critical strike chance” is one word, and not “critical strike”.
  const by = list => [...list].sort((a, b) => b.length - a.length).map(safe).join('|');
  const word = new RegExp(`(?<![\\p{L}\\p{N}-])(${by(all.keys())})(?:e?s)?(?![\\p{L}\\p{N}-])`, 'giu');
  const taken = new RegExp(`\\[[^\\]]*\\]\\([^)]*\\)${names.length ? `|(?<![\\p{L}\\p{N}])(?:${by(new Set(names.filter(n => !all.has(n.toLowerCase()))))})(?![\\p{L}\\p{N}])` : ''}`, 'gu');
  return text => {
    const closed = [...text.matchAll(taken)].map(m => [m.index, m.index + m[0].length]), out = [];
    for (const m of text.matchAll(word)) {
      const at = m.index, end = at + m[0].length, key = m[1].toLowerCase();
      if (closed.some(([a, b]) => at < b && end > a)) continue;
      const before = text.slice(0, at).replaceAll('**', ''), after = text.slice(end).replaceAll('**', '');
      const rule = EVERYDAY[key];
      if (rule && !rule(before, m[0], text.slice(end))) continue;
      // “Minion Damage” and “Stone Golem” are names. The first word of a sentence has a capital letter too, and that says nothing.
      if (CAPITAL.test(m[0]) && !isProper(all.get(key)) && !(key === 'block' && /^ Chance/.test(after)) && key !== 'max hit') {
        const last = /(\S+) $/.exec(before)?.[1] ?? '', start = !before.slice(0, -last.length - 1).trim() || /[.!?:“]\s*$/.test(before.slice(0, -last.length - 1));
        if (/^ \p{Lu}/u.test(after) || CAPITAL.test(last) && !start && !/[.!?:,]$/.test(last)) continue;
      }
      out.push({at, end, name: all.get(key)});
    }
    return out;
  };
}
