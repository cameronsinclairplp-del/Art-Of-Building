import hashlib, sys
from xml.sax.saxutils import escape, quoteattr
from data import *
h = lambda t: hashlib.sha256(t.encode()).hexdigest()
bad = [k for k, v in (p.split(":") for p in PAGE_ITEM_HASH.split()) if h(ITEMS[int(k)])[:8] != v]
print("items checked:", len(ITEMS), "wrong:", bad or "none")
print("nodes:", len(NODES.split(",")), "hash ok:", h(NODES)[:12] == PAGE_NODE_HASH, "| mastery hash ok:", h(MASTERY)[:12] == PAGE_MASTERY_HASH)
if bad or h(NODES)[:12] != PAGE_NODE_HASH or h(MASTERY)[:12] != PAGE_MASTERY_HASH: sys.exit(1)
a = lambda d: " ".join(f"{k}={quoteattr(str(v))}" for k, v in d.items())
x = ['<?xml version="1.0" encoding="UTF-8"?>', "<PathOfBuilding>", f"<Build {a(BUILD)}/>",
     '<Calcs><Input name="misc_buffMode" string="EFFECTIVE"/><Input name="skill_number" number="1"/></Calcs>',
     '<Config activeConfigSet="1"><ConfigSet id="1" title="Default"/></Config>',
     '<Items activeItemSet="1" useSecondWeaponSet="false">']
for i in sorted(ITEMS): x.append(f'<Item id="{i}">{escape(ITEMS[i])}</Item>')
x.append('<ItemSet id="1" title="Default" useSecondWeaponSet="false">')
for name, i in SLOTS: x.append(f'<Slot itemId="{i}" name={quoteattr(name)}' + "/>")
x.append("</ItemSet></Items>")
x.append('<Skills activeSkillSet="1" defaultGemLevel="normalMaximum" defaultGemQuality="0" sortGemsByDPS="true" sortGemsByDPSField="CombinedDPS"><SkillSet id="1">')
for slot, gems in SKILLS:
    x.append(f'<Skill enabled="true" includeInFullDPS="false" label="" mainActiveSkill="1" mainActiveSkillCalcs="1" slot={quoteattr(slot)}>')
    for name, lvl, q, sid, minion in gems:
        x.append(f'<Gem nameSpec={quoteattr(name)} skillId="{sid}" variantId="{sid}" level="{lvl}" quality="{q}" qualityId="Default" enabled="true" count="1"' + (f' skillMinion="{minion}" skillMinionSkill="1"' if minion else "") + "/>")
    x.append("</Skill>")
x.append("</SkillSet></Skills>")
x.append(f'<Tree activeSpec="1"><Spec {a(SPEC)} nodes="{NODES}" masteryEffects="{MASTERY}"><Sockets>' + "".join(f'<Socket nodeId="{n}" itemId="{i}"/>' for n, i in SOCKETS.items()) + "</Sockets><Overrides/></Spec></Tree>")
x.append("</PathOfBuilding>")
open(sys.argv[1], "w").write("\n".join(x) + "\n"); print("wrote", sys.argv[1])
