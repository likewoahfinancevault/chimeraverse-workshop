# Vault Runner — the Vault (Mike's universe)

A market world where the cards and coins got scattered down Main Street, and
**Shimmy** — gold and teal shine, cards fanned in hand — flips his way through
rival collectors to bring the value home to the Vault door.

Original game, art, and names by likewoahfinancevault, built for the
Chimeraverse. Same cloth (quality, design, direction), own cut: own colors,
own fighter, own powers, own folder.

## Play the first slice

From the repo root, Node 24 or newer:

```sh
node universes/open.mjs vault-runner
```

Open the address it prints. One street, one 60-second round, three rivals.

- Move: WASD / arrow keys
- Card Flip: F — dud, common, gem, or a rare real 1-of-1 (pity timer included)
- Dip Dodge: Shift — drop under a strike, come up clean
- Call-ins (25 Shine, shared cooldown): 1 Spotter marks an opening,
  2 Heavy hits hard up close, 3 Shortcut opens a portal hop
- Closing Bell: B in the final 15 seconds — faster and flashier, easier to hurt

Grab cards and coins, bank them at the gold Vault door. A rival hit makes you
drop value. Dull-shimmer cards are fake 1-of-1s; the fee zone drains Shine.

## The three rivals

- **Fee Collector** — slow, high pushing power, shoves carriers. Dip around him.
- **Fake 1-of-1 Hustler** — fast, plants fake jackpots. Check the shimmer.
- **Sniper Collector** — flips cards from distance. Close the gap.

## Status and open questions

First slice only. There is no shared fighter format, portal, or co-op spec
yet — those need agreement between the Chimeraverse makers first. Shimmy's
stats in `vault.mjs` / `SHIMMY.md` are this folder's proposal on a 1-to-10
strength scale (pushing vs kicking vs punching and friends), ready to map
onto whatever scale is agreed. Visiting other planets, fighting, and co-op
missions come after that agreement. No real money, no paid randomness, no
real brands or card art anywhere in this universe.

## Checks

```sh
node universes/check.mjs
node --test universes/vault-runner/vault.test.mjs
```
