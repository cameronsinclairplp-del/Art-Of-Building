-- Makes builds/source/ssf-level95.xml: the level 95 Necromancer of maxroll.gg/poe/pob/hwf5ja0j on the 3.30 tree.
-- IN is the file that tools/ssf/level95/make.py writes from the checked item texts. PoB's own "Convert to Version" moves the tree.
local aob = os.getenv("AOB")
local L = dofile(aob .. "/tools/builds/lib.lua"); local E = L.E
E.load(os.getenv("IN"))
local before = E.raw().Life
build.treeTab:ConvertToVersion("3_30", true, false); E.refresh()
assert(build.spec.treeVersion == "3_30" and (build.spec:CountAllocNodes()) == 117 and E.raw().Life == before, "the tree changed on the way to 3.30")
L.saveTo(aob .. "/builds/source/ssf-level95.xml", "The SSF end target. A real level 95 Necromancer, from maxroll.gg/poe/pob/hwf5ja0j on 26/12/2026. Item IDs and account data are left out. The Animate Guardian wore Leer Cast, Asenath's Gentle Touch, Dying Breath and Windscream.")
print("LEVEL 95 SAVED")
