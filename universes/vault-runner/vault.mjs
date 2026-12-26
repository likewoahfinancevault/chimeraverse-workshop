// Vault Runner rules. Original game by likewoahfinancevault for the Chimeraverse.
// Shimmy's own powers on a proposed 1-to-10 strength scale. The shared
// fighter format is not agreed yet, so these numbers live in this folder only.

export const SHIMMY = {
  name: "Shimmy",
  stats: {
    punching: 6,
    kicking: 5,
    pushing: 4,
    rangedCard: 8,
    speed: 8,
    defense: 5,
    healthStamina: 6,
    specialShineGain: 7,
  },
};

export const statTotal = (fighter) =>
  Object.values(fighter.stats).reduce((sum, n) => sum + n, 0);

// Card Flip: dud 20%, common 45%, gem 27%, real 1-of-1 8%.
// Pity timer: after 2 duds in a row the next flip cannot dud.
// A real 1-of-1 cannot land twice in a row.
export function flipOutcome(roll, state = {}) {
  const duds = state.dudsInARow ?? 0;
  const lastWasJackpot = state.lastWasJackpot ?? false;
  let r = Math.min(Math.max(roll, 0), 0.999999);
  if (duds >= 2 && r < 0.2) r = 0.2 + r; // pity: dud band becomes common
  if (r < 0.2) return { result: "dud", damage: 0, dudsInARow: duds + 1, lastWasJackpot: false };
  if (r < 0.65) return { result: "common", damage: 3, dudsInARow: 0, lastWasJackpot: false };
  if (r < 0.92 || lastWasJackpot)
    return { result: "gem", damage: 5, shine: 12, dudsInARow: 0, lastWasJackpot: false };
  return { result: "real-1-of-1", damage: 8, shine: 20, dudsInARow: 0, lastWasJackpot: true };
}

export const ROUND_SECONDS = 60;
export const CLOSING_BELL_AT = 15; // seconds left when Closing Bell unlocks

export const RIVALS = [
  { id: "fee-collector", name: "Fee Collector", pushing: 8, speed: 4, defense: 7,
    job: "Shoves carriers so they drop value. Do not trade pushes; dip around him." },
  { id: "fake-hustler", name: "Fake 1-of-1 Hustler", speed: 8, rangedCard: 5, defense: 4,
    job: "Plants fake jackpot cards. Fakes shimmer dull; check the card." },
  { id: "sniper-collector", name: "Sniper Collector", rangedCard: 7, speed: 6, healthStamina: 5,
    job: "Flips cards from distance to knock value loose. Use stalls as cover." },
];

// Banking: carried value only counts at the Vault door.
export const bank = (carried, banked) => ({ carried: 0, banked: banked + carried });
