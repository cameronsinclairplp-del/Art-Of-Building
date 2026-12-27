-- The three case builds of the SSF section, in the order that the case studies use them: SC1, SC2, SC3.
-- All three play Animate Weapon of Ranged Arms, so her own Hit DPS is 0 and the damage is that of a minion.
-- "engine" is what PoB v2.69.1 shows: "Total DPS inc. Poison" of one Animated Weapon, how many she has at one time,
-- the effective hit pool, and the lowest maximum hit without chaos.
-- "ninja" is what poe.ninja showed on 27/12/2026: DPS and effective hit pool. Its DPS is the larger of Hit DPS and Poison DPS of one weapon.
return {
  { id = "01-early", engine = { 27266, 17, 55557, 10340 }, ninja = { 17e3, 56e3 } },
  { id = "02-middle", engine = { 104061, 20, 119960, 11599 }, ninja = { 64e3, 120e3 } },
  { id = "03-strong", engine = { 445016, 22, 245107, 16028 }, ninja = { 252e3, 245e3 } },
}
