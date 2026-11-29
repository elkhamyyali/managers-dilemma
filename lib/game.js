import scenarios from "../data/scenarios.json";

export const RUN_LENGTH = 6;
export const SECONDS_PER_CALL = 15; // 6 x 15s = 90 seconds
export const SITE = "https://managers-dilemma.vercel.app";

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function dayKey(d = new Date()) {
  return d.toISOString().slice(0, 10);
}

function seedFromString(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

export function pickRun(seedStr) {
  const rnd = seedStr ? mulberry32(seedFromString(seedStr)) : Math.random;
  const pool = scenarios.map((s) => s);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const picked = pool.slice(0, RUN_LENGTH);
  // present options in a stable-but-shuffled order so "first = right" is never true
  return picked.map((s) => {
    const opts = s.options.map((o, i) => ({ ...o, i }));
    for (let i = opts.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [opts[i], opts[j]] = [opts[j], opts[i]];
    }
    return { ...s, options: opts };
  });
}

export const clamp = (n) => Math.max(0, Math.min(100, n));

export function rank(meters) {
  const [f, b, s] = meters;
  const total = f + b + s;
  const lowest = Math.min(f, b, s);
  let title;
  if (lowest <= 0) title = "Sacked on Monday";
  else if (total >= 215) title = "Touchline Legend";
  else if (total >= 185) title = "Title Contender";
  else if (total >= 155) title = "Safe Pair of Hands";
  else if (total >= 125) title = "Caretaker Material";
  else title = "On Thin Ice";
  const top = [f, b, s].indexOf(Math.max(f, b, s));
  const style = ["The People's Manager", "The Board's Favourite", "The Dressing-Room Whisperer"][top];
  return { total, title, style, sacked: lowest <= 0 };
}

export const METERS = ["Fans", "Board", "Squad"];
