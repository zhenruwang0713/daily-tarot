export type Achievement = {
  id: string;
  name: string;
  hint: string;
  kind: "total" | "streak";
  need: number;
};

/** Day-count badges only. Collection never occupies one of these twelve slots. */
export const ACHIEVEMENTS: Achievement[] = [
  { id: "first", name: "初光", hint: "累计 1 天", kind: "total", need: 1 },
  { id: "setout", name: "启程", hint: "累计 7 天", kind: "total", need: 7 },
  { id: "fortnight", name: "双周", hint: "累计 14 天", kind: "total", need: 14 },
  { id: "three-weeks", name: "三周", hint: "累计 21 天", kind: "total", need: 21 },
  { id: "three", name: "三日同行", hint: "连续 3 天", kind: "streak", need: 3 },
  { id: "seven", name: "七日同行", hint: "连续 7 天", kind: "streak", need: 7 },
  { id: "ten", name: "十日同行", hint: "连续 10 天", kind: "streak", need: 10 },
  { id: "month", name: "一月之约", hint: "累计 30 天", kind: "total", need: 30 },
  { id: "full-moon", name: "满月不歇", hint: "连续 30 天", kind: "streak", need: 30 },
  { id: "season", name: "一季相守", hint: "累计 90 天", kind: "total", need: 90 },
  { id: "half", name: "半年星轨", hint: "累计 180 天", kind: "total", need: 180 },
  { id: "year", name: "一年启明", hint: "累计 365 天", kind: "total", need: 365 },
];

export function isLit(item: Achievement, total: number, streak: number): boolean {
  return (item.kind === "total" ? total : streak) >= item.need;
}

export function litIds(total: number, streak: number): string[] {
  return ACHIEVEMENTS.filter((item) => isLit(item, total, streak)).map((item) => item.id);
}

export function nextStreakLine(streak: number): string {
  const next = ACHIEVEMENTS.find((item) => item.kind === "streak" && item.need > streak);
  if (!next) return "连续的日子还在延续";
  const left = next.need - streak;
  return `再坚持 ${left} 天，点亮${next.name}`;
}

export function streakCaption(streak: number, todayDrawn: boolean): string {
  if (!todayDrawn && streak === 0) return "抽出第一张牌，开始这段旅途";
  if (streak >= 10) return "十日同行已点亮";
  if (streak >= 7) return "七日同行已点亮";
  const next = ACHIEVEMENTS.find((item) => item.kind === "streak" && item.need > streak);
  if (!next) return "连续的日子还在延续";
  const left = next.need - streak;
  if (left <= 0) return `今日可点亮${next.name}`;
  return `再坚持 ${left} 天，点亮${next.name}`;
}
