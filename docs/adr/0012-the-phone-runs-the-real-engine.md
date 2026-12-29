# The phone runs the real engine

On 29/12/2026 the learner asked for a version that he can use on his phone, with every lesson and without opening PoB. Three ways were compared. Pictures and short clips of PoB show where things are, but he cannot change a build in them, and each new PoB version makes them old. A copy of PoB written for the phone needs its own sums, and then a number can differ from PoB. The third way is PoB's own code in the page, compiled to WebAssembly.

A test on that day ran all 3,537 runs of the course in WebAssembly. 3,531 gave the numbers of marking/, and none stopped with an error. A sample of lesson 1.5 ran well on his iPhone. So the phone version is a panel inside each lesson that runs PoB's own code and shows PoB's own controls, options and breakdowns. The questions, the answers and the marking stay as they are.

He wants the panel full screen, with half screen only to carry an answer across, and the Calcs tab with the source of each number.

The cost: about 5 MB to load once, seven build sessions, and a second engine to check when the PoB version changes. The page does not look like the PoB window, so a step can show a button in a different place from the PC. The full passive tree stays on the PC. If a phone cannot run the engine, the fallback is a file of saved numbers for each lesson, which answers only the changes that the lesson asks for.
