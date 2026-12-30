# Makes what the WebAssembly engine reads, from the PoB copy of tools/setup.sh.
# python3 tools/phone/engine/pack.py site       "npm run build" does this. It writes public/phone/, which goes to dist/phone/, and src/made/phone.json, the list of its files.
# python3 tools/phone/engine/pack.py check TAR  tools/phone/check.mjs does this. TAR gets every file of PoB, for the check of all runs.
import gzip, hashlib, io, json, os, re, shutil, subprocess, sys, tarfile
HERE = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.abspath(HERE + '/../../..')
POB = os.environ.get('POB_ROOT', '/opt/aob') + '/pob'
if not os.path.isdir(POB): sys.exit('STOPPED: PoB is not here. Run bash tools/setup.sh first.')
TREES = ('3_19', '3_29', '3_30', 'legion')  # the trees that the builds of the course need
# The tabs of the panel, in the order that the worker loads them. A file that is not there yet is left out.
BRIDGE = ('core', 'side', 'calcs', 'config', 'skills', 'items', 'craft', 'tree', 'compare', 'import')
SHIM = open(HERE + '/shim52.lua', 'rb').read()

def read(p):
    """The file as Lua 5.2 can read it. p is a path inside the PoB folder."""
    b = open(os.path.join(POB, p), 'rb').read()
    if p == 'src/Classes/CompareBuySimilar.lua':  # a trade feature, in syntax that only LuaJIT reads
        return b'return setmetatable({},{__index=function() return function() end end})\n'
    if p == 'runtime/lua/dkjson.lua':  # it sets _ENV to nil
        n = b.replace(b'local _ENV = nil', b'local table = table\nlocal _ENV = nil', 1)
        assert n != b, 'dkjson.lua has changed'
        return n
    if p == 'src/Classes/PassiveSpec.lua':  # the route to a tree point follows the order of pairs() in LuaJIT: see shim52.lua
        n = b.replace(b'self.allocNodes = { }', b'self.allocNodes = LUAJIT_TABLE()')
        assert b.count(b'self.allocNodes = { }') == 1, 'PassiveSpec.lua has changed'
        return n
    return b

def walk(base, ok):
    for d, _, fs in os.walk(os.path.join(POB, base)):
        for f in fs:
            p = os.path.relpath(os.path.join(d, f), POB)
            if ok(p): yield p

# PoB looks for the files of the timeless jewels. A dummy is enough, because no lesson uses such a jewel.
DUMMY = [('pob/src/Data/TimelessJewelData/' + z + '.zip', b'-') for z in ('GloriousVanity', 'LethalPride', 'BrutalRestraint', 'MilitantFaith', 'ElegantHubris', 'HeroicTragedy', 'AbyssKurgal', 'AbyssTecrod', 'AbyssUlaman', 'AbyssZorath', 'AbyssAmanamu')]

def check(tar):
    t = tarfile.open(tar, 'w', format=tarfile.USTAR_FORMAT)
    def add(name, b):
        i = tarfile.TarInfo(name); i.size = len(b); t.addfile(i, io.BytesIO(b))
    for base in ('src', 'runtime/lua'):
        for p in walk(base, lambda p: 'lua-profiler' not in p and ('/TreeData/' not in p or p.count('/') == 2 or p.split('/')[2] in TREES) and 'spec' not in os.path.dirname(p) and (p.endswith(('.lua', '.txt', '.json', '.jsonc', '.xml', '.csv', '.tsv')) or 'NodeIndexMapping' in p)): add('pob/' + p, read(p))
    for name, b in DUMMY + [('pob/shim52.lua', SHIM)]: add(name, b)
    t.close()

def pob_files():
    """Only what PoB opens, for the page."""
    seen = set()
    for l in open(HERE + '/files-pob-opened.txt'):
        p = os.path.normpath('src/' + l.strip())
        if not p.startswith('..') and p.endswith(('.lua', '.jsonc', '.json', '.txt')) and os.path.isfile(os.path.join(POB, p)): seen.add(p)
    for base in ('src/Classes', 'src/Modules', 'runtime/lua', 'src/Data/StatDescriptions'):
        seen.update(walk(base, lambda p: p.endswith('.lua') and 'profiler' not in p))
    seen.update('src/' + f for f in os.listdir(POB + '/src') if f.endswith('.lua'))
    names = subprocess.run(['bash', '-c', "grep -rhoE 'require\\(? ?\"[A-Za-z_.0-9-]+\"' Classes Modules Data *.lua | sed -E 's/.*\"(.*)\"/\\1/' | sort -u"], capture_output=True, text=True, cwd=POB + '/src').stdout.split()
    seen.update(p for p in ('src/' + m.replace('.', '/') + '.lua' for m in names) if os.path.isfile(os.path.join(POB, p)))
    def squeeze(p, s):  # comments and the space at the start of a line go, and each line keeps its number
        if p.endswith('.lua') and '[[' not in s and '[=' not in s and '--[' not in s:
            s = re.sub(r'(?m)^[ \t]+', '', s); s = re.sub(r'(?m)^--.*\n', '\n', s)
        return s
    return [('pob/' + p, squeeze(p, read(p).decode('latin-1')).encode('latin-1')) for p in sorted(seen)] + DUMMY + [('pob/shim52.lua', SHIM)]

def site():
    out, made = REPO + '/public/phone', REPO + '/src/made'
    shutil.rmtree(out, ignore_errors=True); os.makedirs(out); os.makedirs(made, exist_ok=True)
    def put(name, b):  # the name holds a mark of the content, so a phone never mixes two versions, and it loads only what changed
        stem, end = name.rsplit('.', 1); full = f'{stem}.{hashlib.sha256(b).hexdigest()[:10]}.{end}'
        open(f'{out}/{full}', 'wb').write(b); return {'file': full, 'size': len(b)}
    # "@@ path length", then the file. The ending is .bin, because some servers unpack a .gz file on the way.
    bundle = lambda name, files: put(name, gzip.compress(b''.join(b'@@ %s %d\n' % (p.encode(), len(b)) + b + b'\n' for p, b in files), 9, mtime=0))
    files = pob_files(); parts = [[]]; n = 0
    for p, b in files:
        if n + len(b) > 9_000_000 and parts[-1]: parts.append([]); n = 0
        parts[-1].append((p, b)); n += len(b)
    src = REPO + '/src/phone'; order = [t for t in BRIDGE if os.path.isfile(f'{src}/bridge/{t}.lua')]
    data = lambda p: open(p, 'rb').read()
    man = {'pob': 'v2.69.1', 'parts': [bundle(f'pob-{i + 1}.bin', part) for i, part in enumerate(parts)],
           'bridge': bundle('bridge.bin', [(f'bridge/{t}.lua', data(f'{src}/bridge/{t}.lua')) for t in order]), 'order': order,
           'lean': put('lean.js', data(HERE + '/lean.js')), 'wasm': put('lean.wasm', data(HERE + '/lean.wasm')), 'worker': put('worker.js', data(src + '/worker.js'))}
    assert man['pob'] in open(REPO + '/tools/setup.sh').read(), 'tools/setup.sh has another version of PoB'
    shutil.copytree(HERE + '/../licences', out + '/licences')
    json.dump(man, open(made + '/phone.json', 'w'))
    print(f'PHONE PACK READY {len(files)} files, {sum(len(b) for _, b in files) / 1e6:.1f} MB, and {sum(os.path.getsize(f"{out}/{f}") for f in os.listdir(out) if os.path.isfile(f"{out}/{f}")) / 1e6:.1f} MB to load')

if sys.argv[1:2] == ['site']: site()
elif sys.argv[1:2] == ['check']: check(sys.argv[2])
else: sys.exit('STOPPED: say "site", or "check" and a file')
