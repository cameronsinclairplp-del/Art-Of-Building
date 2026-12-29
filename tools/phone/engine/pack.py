# Makes what the WebAssembly engine reads, from the PoB copy of tools/setup.sh.
# python3 tools/phone/engine/pack.py FOLDER
# FOLDER/pob.tar is for wasmjobs.mjs. FOLDER/page/ is the sample page, ready to serve.
import io, os, re, shutil, subprocess, sys, tarfile
HERE = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.abspath(HERE + '/../../..')
POB = os.environ.get('POB_ROOT', '/opt/aob') + '/pob'; OUT = os.path.abspath(sys.argv[1]); PAGE = OUT + '/page'
os.makedirs(PAGE, exist_ok=True)
TREES = ('3_19', '3_29', '3_30', 'legion')  # the trees that the builds of the course need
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
    return b

def walk(base, ok):
    for d, _, fs in os.walk(os.path.join(POB, base)):
        for f in fs:
            p = os.path.relpath(os.path.join(d, f), POB)
            if ok(p): yield p

# 1. Everything, for the check of every course run
t = tarfile.open(OUT + '/pob.tar', 'w', format=tarfile.USTAR_FORMAT)
def add(name, b):
    i = tarfile.TarInfo(name); i.size = len(b); t.addfile(i, io.BytesIO(b))
for base in ('src', 'runtime/lua'):
    for p in walk(base, lambda p: 'lua-profiler' not in p and ('/TreeData/' not in p or p.count('/') == 2 or p.split('/')[2] in TREES) and 'spec' not in os.path.dirname(p) and (p.endswith(('.lua', '.txt', '.json', '.jsonc', '.xml', '.csv', '.tsv')) or 'NodeIndexMapping' in p)): add('pob/' + p, read(p))
add('pob/shim52.lua', SHIM); t.close()

# 2. Only what PoB opens, for the page
seen = set()
for l in open(HERE + '/files-pob-opened.txt'):
    p = os.path.normpath('src/' + l.strip())
    if not p.startswith('..') and p.endswith(('.lua', '.jsonc', '.json', '.txt')) and os.path.isfile(os.path.join(POB, p)): seen.add(p)
for base in ('src/Classes', 'src/Modules', 'runtime/lua', 'src/Data/StatDescriptions'):
    seen.update(walk(base, lambda p: p.endswith('.lua') and 'profiler' not in p))
seen.update('src/' + f for f in os.listdir(POB + '/src') if f.endswith('.lua'))
names = subprocess.run(['bash', '-c', "grep -rhoE 'require\\(? ?\"[A-Za-z_.0-9-]+\"' Classes Modules Data *.lua | sed -E 's/.*\"(.*)\"/\\1/' | sort -u"], capture_output=True, text=True, cwd=POB + '/src').stdout.split()
seen.update(p for p in ('src/' + m.replace('.', '/') + '.lua' for m in names) if os.path.isfile(os.path.join(POB, p)))

def squeeze(p, s):
    if p.endswith('.lua') and '[[' not in s and '[=' not in s and '--[' not in s:
        s = re.sub(r'(?m)^[ \t]+', '', s); s = re.sub(r'(?m)^--.*\n', '\n', s)
    return s
files = [('pob/' + p, squeeze(p, read(p).decode('latin-1')).encode('latin-1')) for p in sorted(seen)] + [('pob/shim52.lua', SHIM)]
parts = [[]]; n = 0
for p, b in files:
    if n + len(b) > 9_000_000 and parts[-1]: parts.append([]); n = 0
    parts[-1].append((p, b)); n += len(b)
for i, part in enumerate(parts):  # "@@ path length", then the file
    open(f'{PAGE}/pob-source-{i + 1}.txt', 'wb').write(b''.join(b'@@ %s %d\n' % (p.encode(), len(b)) + b + b'\n' for p, b in part))
for f in ('lean.js', 'lean.wasm'): shutil.copy(f'{HERE}/{f}', PAGE)
for f in ('index.html', 'worker.js', 'bridge.lua'): shutil.copy(f'{HERE}/../sample/{f}', PAGE)
for f in ('builds/practice/level-70.xml', 'builds/source/guide-starter.xml'): shutil.copy(f'{REPO}/{f}', f'{PAGE}/{os.path.basename(f)}.txt')
shutil.copy(HERE + '/../licences/path-of-building.md', PAGE + '/pob-licence.txt')
html = open(PAGE + '/index.html').read()  # the page shows how much of the pack it has
open(PAGE + '/index.html', 'w').write(re.sub(r'const SIZES=\[.*?\]', 'const SIZES=' + str([os.path.getsize(f'{PAGE}/pob-source-{i + 1}.txt') for i in range(len(parts))]).replace(' ', ''), html))
print(f'PHONE PACK READY {len(files)} files, {sum(len(b) for _, b in files) / 1e6:.1f} MB in {len(parts)} parts')
