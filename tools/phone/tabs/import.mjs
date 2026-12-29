// The Import tab: PoB names the build that is open.
export default async function ({build, ask, ok, side}) { const a = await ask('about'); ok(a.level === side.level && a.class, `${build}: PoB does not name the build`); }
