"""Puts the trees that grow.lua printed into trees.lua. Start it with: python3 tools/builds/trees.py output1.txt output2.txt"""
import pathlib, re, sys
place = pathlib.Path(__file__).with_name("trees.lua")
old = dict(re.findall(r'^\s*\["([^"]+)"\] = (\{.*\}),$', place.read_text(), re.M)) if place.exists() else {}
for name in sys.argv[1:]:
    for line in pathlib.Path(name).read_text().splitlines():
        if line.startswith("TREE\t"):
            _, build, tree = line.split("\t")
            old[build] = tree
place.write_text("-- The trees that grow.lua found. trees.py writes this file.\nreturn {\n" + "".join(f'  ["{k}"] = {v},\n' for k, v in sorted(old.items())) + "}\n")
print("trees:", ", ".join(sorted(old)))
