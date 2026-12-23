-- The ten case builds, in the order that the course uses them.
-- "stat" is the PoB number that shows the damage of that build.
-- "engine" is what PoB v2.69.1 shows: damage, effective hit pool, lowest maximum hit without chaos.
-- "ninja" is what poe.ninja showed on 23/12/2026: damage, effective hit pool.
return {
  { id = "01-penance-brand", stat = "TotalDotDPS", engine = { 7162269, 135381, 15283 }, ninja = { 7.2e6, 135e3 } },
  { id = "02-lightning-tendrils", stat = "TotalDPS", engine = { 8559201, 130303, 10743 }, ninja = { 8.6e6, 131e3 } },
  { id = "03-ethereal-knives", stat = "TotalDotDPS", engine = { 5504309, 141193, 6657 }, ninja = { 5.5e6, 140e3 } },
  { id = "04-divine-retribution", stat = "TotalDPS", engine = { 9248659, 1061705, 32212 }, ninja = { 9.2e6, 1.1e6 } },
  { id = "05-righteous-fire", stat = "TotalDotDPS", engine = { 6692839, 147199, 26516 }, ninja = { 6.7e6, 147e3 } },
  { id = "06-kinetic-blast", stat = "TotalDPS", engine = { 5423457, 162889, 10378 }, ninja = { 7.0e6, 164e3 } },
  { id = "07-cyclone", stat = "TotalDPS", engine = { 5656822, 121409, 11209 }, ninja = { 6.2e6, 122e3 } },
  { id = "08-forbidden-rite", stat = "TotalDPS", engine = { 6477892, 285723, 29986 }, ninja = { 8.3e6, 303e3 } },
  { id = "09-dominating-blow", stat = "TotalDPS", engine = { 7893659, 185869, 16666 }, ninja = { 8.0e6, 186e3 } },
  { id = "10-essence-drain", stat = "TotalDotDPS", engine = { 7597548, 227325, 15940 }, ninja = { 7.6e6, 227e3 } },
}
