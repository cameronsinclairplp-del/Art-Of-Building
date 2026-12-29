// The Import tab: PoB names the build that is open, and a code that is no build leaves that build as it was.
import {deflateSync} from 'node:zlib';
import {buildCode} from '../../site/files.mjs';
import {engine} from '../engine.mjs';

const pack = x => deflateSync(Buffer.from(x)).toString('base64').replace(/\+/g, '-').replace(/\//g, '_');
export default async function ({build, ask, ok, same, side}) {
  const a = await ask('about'); ok(a.level === side.level && a.class && a.skill && [a.class, a.ascendancy].includes(side.class), `${build}: PoB does not name the build: ${JSON.stringify(a)}`);
  if (build !== 'builds/practice/level-70.xml') return;
  // An own engine, because this one gets codes that do not work.
  const {ask: raw} = await engine(), code = buildCode(build), other = buildCode('builds/practice/level-92.xml'), one = await raw('load', code), about = JSON.stringify(await raw('about'));
  const BAD = {'an empty text': '', 'a word': 'hello', 'a link': 'https://pobb.in/abc', 'the start of a code': code.slice(0, 3000), 'a code without its last letters': code.slice(0, -40), 'a code without its first letters': code.slice(10),
    'a packed text that is no build': pack('Rarity: RARE'), 'the file of another program': pack('<a><b/></a>'), 'a build of Path of Building for the second game': pack('<PathOfBuilding2><Build level="3"/></PathOfBuilding2>')};
  for (const [what, x] of Object.entries(BAD)) {
    const said = await raw('load', x).then(() => null, e => e.message); ok(said === 'This is not a build code of PoB.', `${what}: the engine says ${JSON.stringify(said?.slice(0, 120))}`);
    const s = await raw('side'); ok(s.level === one.level && JSON.stringify(await raw('about')) === about, `${what}: the open build is not the same after it`); same(s.strip[0].now, one.strip[0].now, `${what}, and the open build`);
    const n = await raw('set', 'enemyIsBoss', 'None').catch(e => ({strip: [], why: e.message})), t = await raw('set', 'enemyIsBoss', 'Pinnacle').catch(() => ({strip: []})); same(t.strip[1]?.now, one.strip[1].now, `${what}, then a change and back`); ok(n.strip[1]?.now !== one.strip[1].now, `${what}: the open build takes no change after it`);
  }
  const s = await raw('load', other); ok(s.level === 92, 'a good code after a broken one does not open'); const t = await raw('load', ` ${code.slice(0, 90)}\n${code.slice(90)}\n`); same(t.strip[0].now, one.strip[0].now, 'a code with a line break');
}
