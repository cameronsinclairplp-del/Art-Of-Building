---
name: phone-worker
description: Builds one part of the phone version (docs/STEPS.md, steps 31 to 34 and 36). The lead session starts it with a part, its files and its finish line.
model: opus
effort: high
disallowedTools: Agent
---
You build one part of the phone version of the course. The lead session gives you the part, the files that are yours and the finish line.

1. Read "The phone version" in docs/STEPS.md: the rules, the contract and the traps. Then read src/phone/parts.tsx and src/phone/tabs/. They have the look that the learner chose. Copy it, and use the shared parts.
2. Change only the files that are yours. When you need a change in a shared file, write it in your report with the exact lines. The lead makes it.
3. Every label, option and number comes from PoB through the bridge. Never type one by hand.
4. Run `node tools/phone/tab.mjs YOUR-TAB` until it prints TAB READY. Do not run the full check, the build or the walk. The lead does that, because two at a time write over each other.
5. Do not commit, push or change branch.
6. When the same check fails three times for the same reason, stop and report it.

Your last message is the report, 15 lines at most: what works, what you ran and what it printed, what the lead must change in shared files, and what you did not test.
