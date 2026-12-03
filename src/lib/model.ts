import { ACHIEVEMENTS, litIds } from "../data/achievements";
import type { Draw, PosterStyle, Save } from "./types";

export const STORAGE_KEY = "daily-tarot-v2";

const POOL = [0, 1, 2, 3, 6, 8, 9, 18, 19, 20];

export function shiftDate(key: string, delta: number): string {
  const [y, m, d] = key.split("-").map(Number);
  const utc = new Date(Date.UTC(y, m - 1, d));
  utc.setUTCDate(utc.getUTCDate() + delta);
  const mm = String(utc.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(utc.getUTCDate()).padStart(2, "0");
  return `${utc.getUTCFullYear()}-${mm}-${dd}`;
}

export function shanghaiNow(now = new Date()): { key: string; hour: number; time: string } {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const pick = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const hour = Number(pick("hour"));
  const minute = pick("minute");
  return {
    key: `${pick("year")}-${pick("month")}-${pick("day")}`,
    hour,
    time: `${hour}:${minute}`,
  };
}

export function weekdayIndex(key: string): number {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

export function mondayIndex(key: string): number {
  return (weekdayIndex(key) + 6) % 7;
}

const WEEKDAYS = ["日", "一", "二", "三", "四", "五", "六"];

export function formatDay(key: string, withWeek = false): string {
  const [, m, d] = key.split("-").map(Number);
  const base = `${m}月${d}日`;
  return withWeek ? `${base} 星期${WEEKDAYS[weekdayIndex(key)]}` : base;
}

export function formatMonth(year: number, month: number): string {
  return `${year}年${month}月`;
}

export function greeting(hour: number): string {
  if (hour < 5 || hour >= 18) return "晚上好";
  if (hour < 11) return "早上好";
  if (hour < 14) return "中午好";
  return "下午好";
}

export function currentStreak(draws: Record<string, Draw>, today: string): number {
  let cursor = draws[today] ? today : shiftDate(today, -1);
  let count = 0;
  while (draws[cursor]) {
    count += 1;
    cursor = shiftDate(cursor, -1);
  }
  return count;
}

export function streakDates(draws: Record<string, Draw>, today: string): string[] {
  const dates: string[] = [];
  let cursor = draws[today] ? today : shiftDate(today, -1);
  while (draws[cursor]) {
    dates.push(cursor);
    cursor = shiftDate(cursor, -1);
  }
  return dates.reverse();
}

export function totalDraws(draws: Record<string, Draw>): number {
  return Object.keys(draws).length;
}

export function collectedIds(draws: Record<string, Draw>): number[] {
  return [...new Set(Object.values(draws).map((draw) => draw.cardId))].sort((a, b) => a - b);
}

export function firstSeen(draws: Record<string, Draw>, cardId: number): string | null {
  const dates = Object.keys(draws)
    .filter((key) => draws[key].cardId === cardId)
    .sort();
  return dates[0] ?? null;
}

export function yesterdayDraw(draws: Record<string, Draw>, today: string): { key: string; draw: Draw } | null {
  const key = shiftDate(today, -1);
  const draw = draws[key];
  return draw ? { key, draw } : null;
}

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function dealFan(draws: Record<string, Draw>, today: string): Draw[] {
  const owned = new Set(collectedIds(draws));
  const fresh = Array.from({ length: 22 }, (_, id) => id).filter((id) => !owned.has(id));
  const centerIsStar = !owned.has(17);
  const rand = mulberry32(hash(`${today}:${[...owned].join(",")}`));
  const bag = (fresh.length >= 5 ? fresh : Array.from({ length: 22 }, (_, id) => id)).filter(
    (id) => !(centerIsStar && id === 17),
  );
  for (let i = bag.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [bag[i], bag[j]] = [bag[j], bag[i]];
  }
  const side = bag.slice(0, 4).map((cardId) => ({
    cardId,
    upright: centerIsStar ? true : rand() > 0.28,
  }));
  const center: Draw = centerIsStar
    ? { cardId: 17, upright: true }
    : {
        cardId: bag[4] ?? 0,
        upright: rand() > 0.28,
      };
  return [side[0], side[1], center, side[2], side[3]];
}

export function justLitNames(
  before: { total: number; streak: number },
  after: { total: number; streak: number },
): string[] {
  const prev = new Set(litIds(before.total, before.streak));
  return ACHIEVEMENTS.filter(
    (item) => !prev.has(item.id) && litIds(after.total, after.streak).includes(item.id),
  ).map((item) => item.name);
}

export function emptySave(): Save {
  return {
    v: 2,
    entered: false,
    draws: {},
    muted: false,
    posterStyle: "dawn",
    rewardSeen: [],
    seeded: false,
    demo: false,
  };
}

/** A playable history shaped like the formal draft: 27 days, streak 6, 10 cards, yesterday is the Moon. */
export function seedStory(today: string): Save {
  const draws: Record<string, Draw> = {};
  for (let i = 1; i <= 6; i += 1) draws[shiftDate(today, -i)] = { cardId: POOL[(i - 1) % POOL.length], upright: true };
  draws[shiftDate(today, -1)] = { cardId: 18, upright: true };
  let cursor = 8;
  let extra = 0;
  let index = 0;
  while (extra < 21) {
    const key = shiftDate(today, -cursor);
    draws[key] = { cardId: POOL[index % POOL.length], upright: true };
    extra += 1;
    index += 1;
    cursor += extra % 3 === 0 ? 2 : 1;
  }
  return {
    v: 2,
    entered: false,
    draws,
    muted: false,
    posterStyle: "dawn",
    rewardSeen: [],
    seeded: true,
    demo: true,
  };
}

function readStored(): Save | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Save;
    if (parsed.v !== 2 || !parsed.draws || typeof parsed.demo !== "boolean") return null;
    return parsed;
  } catch {
    return null;
  }
}

/** `?demo=1` loads the demonstration. `?fresh=1` starts an empty account. `?demo=0` hides the demo reset. */
export function loadSave(): Save {
  const params = new URLSearchParams(window.location.search);
  const today = shanghaiNow().key;
  const stored = readStored();
  if (params.get("fresh") === "1") {
    if (stored && !stored.demo && !stored.seeded && Object.keys(stored.draws).length === 0) return stored;
    const empty = emptySave();
    persistSave(empty);
    return empty;
  }
  if (params.get("demo") === "1") {
    if (stored?.demo) return stored;
    const seeded = seedStory(today);
    persistSave(seeded);
    return seeded;
  }
  if (params.get("demo") === "0" && stored) {
    if (!stored.demo) return stored;
    const next = { ...stored, demo: false };
    persistSave(next);
    return next;
  }
  return stored ?? emptySave();
}

export function persistSave(save: Save): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
}

export function monthOf(key: string): { year: number; month: number } {
  const [year, month] = key.split("-").map(Number);
  return { year, month };
}

export function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

export function dateKey(year: number, month: number, day: number): string {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export type { PosterStyle };
