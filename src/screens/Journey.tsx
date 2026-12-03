import { useMemo, useState } from "react";
import { CloseControl, useDismiss } from "../ui";
import { ACHIEVEMENTS, isLit, litIds } from "../data/achievements";
import { cardById, cardImage } from "../data/cards";
import {
  collectedIds,
  currentStreak,
  dateKey,
  daysInMonth,
  formatDay,
  formatMonth,
  mondayIndex,
  monthOf,
  shiftDate,
  STORAGE_KEY,
  streakDates,
  totalDraws,
} from "../lib/model";
import { play } from "../lib/audio";
import type { Draw, Save } from "../lib/types";
import { seedStory } from "../lib/model";

export function Journey({
  save,
  today,
  onOpenReading,
  onGoDraw,
}: {
  save: Save;
  today: string;
  onOpenReading: (card: Draw, date: string) => void;
  onGoDraw: () => void;
}) {
  const initial = monthOf(today);
  const [cursor, setCursor] = useState(initial);
  const [selected, setSelected] = useState<string | null>(save.draws[today] ? today : latest(save, today));
  const [achieveOpen, setAchieveOpen] = useState(false);
  const [dayOpen, setDayOpen] = useState(false);
  const [emptyNote, setEmptyNote] = useState("");
  const [emptyToday, setEmptyToday] = useState(false);
  useDismiss(dayOpen || achieveOpen || emptyToday, () => {
    if (achieveOpen) setAchieveOpen(false);
    else if (emptyToday) setEmptyToday(false);
    else setDayOpen(false);
  });
  const streak = currentStreak(save.draws, today);
  const total = totalDraws(save.draws);
  const owned = collectedIds(save.draws);
  const run = streakDates(save.draws, today);
  const runSet = new Set(run);
  const lit = litIds(total, streak);
  const weeks = useMemo(() => buildWeeks(cursor.year, cursor.month), [cursor]);
  const monthCount = Object.keys(save.draws).filter((key) => {
    const m = monthOf(key);
    return m.year === cursor.year && m.month === cursor.month;
  }).length;
  const active = selected && save.draws[selected] ? { key: selected, draw: save.draws[selected] } : null;
  const futureBlocked = cursor.year > initial.year || (cursor.year === initial.year && cursor.month >= initial.month);

  const medals = [
    { src: "/ui/medal-first.svg", on: total >= 1, fresh: false },
    { src: "/ui/medal-7.svg", on: streak >= 7, fresh: streak >= 7 && streak < 10 },
    { src: "/ui/medal-spark.svg", on: total >= 7, fresh: false },
    { src: "/ui/medal-half.svg", on: owned.length >= 11, fresh: false },
    { src: "/ui/medal-track.svg", on: owned.length >= 22, fresh: false },
    { src: "/ui/medal-10.svg", on: streak >= 10, fresh: false },
    { src: "/ui/medal-22.svg", on: owned.length >= 22, fresh: false },
  ];

  return (
    <>
    <div className="body tight">
      <h1 className="journey-title">旅途</h1>
      <p className="journey-sub">{total === 0 ? "还没有抽牌记录。" : `${total} 天的抽牌，都还在日历里。`}</p>
      <div className="pills">
        <span className="pill">连续 {streak} 天</span>
      </div>
      <div className="month-nav">
        <button aria-label="上个月" onClick={() => setCursor(addMonth(cursor, -1))}>
          <img src="/ui/chev-l.svg" alt="" />
        </button>
        <div>
          <h2>{formatMonth(cursor.year, cursor.month)}</h2>
          <p>本月 {monthCount} 天的抽牌</p>
        </div>
        <button aria-label="下个月" disabled={futureBlocked} onClick={() => setCursor(addMonth(cursor, 1))}>
          <img src="/ui/chev-r.svg" alt="" />
        </button>
      </div>
      <div className="weekdays">
        {["一", "二", "三", "四", "五", "六", "日"].map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
      {weeks.map((week, index) => (
        <div className="week" key={index}>
          {week.map((cell, cellIndex) => {
            const drawn = Boolean(save.draws[cell.key]);
            const inRun = runSet.has(cell.key);
            const prev = cellIndex > 0 && runSet.has(week[cellIndex - 1].key);
            const next = cellIndex < 6 && runSet.has(week[cellIndex + 1].key);
            const isToday = cell.key === today;
            const isSelected = cell.key === selected;
            const nextWeek = weeks[index + 1];
            const prevWeek = weeks[index - 1];
            const bridgeEnd = cellIndex === 6 && inRun && Boolean(nextWeek && runSet.has(nextWeek[0].key));
            const bridgeStart = cellIndex === 0 && inRun && Boolean(prevWeek && runSet.has(prevWeek[6].key));
            return (
              <button
                key={cell.key}
                className={[
                  "day",
                  cell.inMonth ? "" : "out",
                  inRun ? "in-streak" : "",
                  inRun && !prev ? "streak-start" : "",
                  inRun && !next && !bridgeEnd ? "streak-end" : "",
                  bridgeEnd ? "streak-bridge-end" : "",
                  bridgeStart ? "streak-bridge-start" : "",
                  isToday ? "today" : "",
                  isSelected ? "selected" : "",
                ].filter(Boolean).join(" ")}
                onClick={() => {
                  setSelected(cell.key);
                  setEmptyNote("");
                  setEmptyToday(false);
                  setDayOpen(false);
                  if (save.draws[cell.key]) {
                    setDayOpen(true);
                    play("tap");
                  } else if (cell.key === today) {
                    setEmptyToday(true);
                    play("tap");
                  } else {
                    setEmptyNote("这一天还没有抽牌");
                  }
                }}
              >
                {isSelected && <i className="bubble" />}
                {isToday && !isSelected && <i className="today-ring" />}
                <b>{isToday && !isSelected ? "今" : Number(cell.key.slice(-2))}</b>
                {drawn ? <img className="mark" src="/ui/day-star.svg" alt="" /> : <i className="mark" />}
              </button>
            );
          })}
        </div>
      ))}
      {emptyNote && <p className="empty-note">{emptyNote}</p>}
      {run.length > 0 && (
        <div className="cue">
          <img src="/ui/medal-7.svg" alt="" />
          <span>
            {streak >= 7 ? "七日同行已点亮" : `连续 ${streak} 天`}
            {"  ·  "}
            {formatDay(run[0])}
            –
            {monthOf(run[0]).month === monthOf(run[run.length - 1]).month
              ? formatDay(run[run.length - 1]).replace(/^\d+月/, "")
              : formatDay(run[run.length - 1])}
          </span>
        </div>
      )}
      <section className="medals">
        <button className="medal-head" onClick={() => setAchieveOpen(true)}>
          <span>成就勋章</span>
          <span>{lit.length}/12</span>
        </button>
        <div className="medal-row">
          {medals.map((medal) => (
            <span key={medal.src} className={`medal${medal.on ? "" : " off"}${medal.fresh ? " fresh" : ""}`}>
              <img src={medal.src} alt="" />
            </span>
          ))}
        </div>
      </section>
      {active && (
        <button className="journey-card" onClick={() => onOpenReading(active.draw, active.key)}>
          <img className="thumb card-img" src={cardImage(active.draw.cardId)} alt="" />
          <div>
            <div className="meta">
              <span>{formatDay(active.key)}</span>
              <span className={`chip sm ${active.draw.upright ? "mint" : "lavender"}`}>
                {active.draw.upright ? "正位" : "逆位"}
              </span>
            </div>
            <h3>{cardById(active.draw.cardId).zh}</h3>
            <p>{active.draw.upright ? cardById(active.draw.cardId).quote : cardById(active.draw.cardId).quoteRev}</p>
            <p className="foot">记入旅途 · {cardById(active.draw.cardId).zh}</p>
          </div>
        </button>
      )}
    </div>
      {emptyToday && (
        <>
          <button className="scrim" aria-label="关闭" onClick={() => setEmptyToday(false)} />
          <div className="sheet day-sheet empty-today" role="dialog" aria-modal="true" aria-labelledby="empty-today-title">
            <CloseControl label="关闭" onClick={() => setEmptyToday(false)} />
            <div className="handle" />
            <p className="day-meta">{formatDay(today)} · 今天</p>
            <h2 id="empty-today-title">还没有抽牌</h2>
            <p className="empty-note">这一天还没有抽牌。去今日抽一张靠近你的牌。</p>
            <button className="btn primary" onClick={onGoDraw}>去抽今日牌</button>
          </div>
        </>
      )}
      {dayOpen && active && (
        <>
          <button className="scrim" aria-label="关闭日详情" onClick={() => setDayOpen(false)} />
          <div className="sheet day-sheet" role="dialog" aria-modal="true" aria-labelledby="day-title">
            <CloseControl label="关闭日详情" onClick={() => setDayOpen(false)} />
            <div className="handle" />
            <p className="day-meta">
              {formatDay(active.key)} · {active.draw.upright ? "正位" : "逆位"} · {cardById(active.draw.cardId).zh}
            </p>
            <h2 id="day-title">{cardById(active.draw.cardId).zh}</h2>
            <img className="day-card card-img" src={cardImage(active.draw.cardId)} alt="" />
            <p className="day-quote">{active.draw.upright ? cardById(active.draw.cardId).quote : cardById(active.draw.cardId).quoteRev}</p>
            <p className="day-link">记入旅途 · {cardById(active.draw.cardId).zh}</p>
            {runSet.has(active.key) && streak >= 7 && (
              <div className="streak-link">
                <img src="/ui/medal-7.svg" alt="" />
                这一天，记入七日同行
              </div>
            )}
            <div className="btn-stack">
              <button className="btn secondary" onClick={() => onOpenReading(active.draw, active.key)}>
                阅读这一天
              </button>
            </div>
          </div>
        </>
      )}
      {achieveOpen && (
        <>
          <button className="scrim" aria-label="关闭成就" onClick={() => setAchieveOpen(false)} />
          <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="achieve-title">
            <CloseControl label="关闭成就" onClick={() => setAchieveOpen(false)} />
            <div className="handle" />
            <h2 id="achieve-title">成就与成长</h2>
            <p className="lead">只累积天数。中断一天，连续清零；已经点亮的累计徽章还在。</p>
            {ACHIEVEMENTS.map((item) => {
              const value = item.kind === "total" ? total : streak;
              const on = isLit(item, total, streak);
              const ratio = Math.min(1, value / item.need);
              return (
                <div className="achieve-row" key={item.id}>
                  <div className={`achieve-ico${on ? " on" : ""}`}>{on ? "✦" : "·"}</div>
                  <div style={{ flex: 1 }}>
                    <strong>{item.name}</strong>
                    <span>
                      {item.hint}
                      {on ? " · 已点亮" : ` · 还差 ${item.need - value} 天`}
                    </span>
                    <div className="progress"><i style={{ width: `${ratio * 100}%` }} /></div>
                  </div>
                </div>
              );
            })}
            {save.demo && <Reset saveToday={today} />}
          </div>
        </>
      )}
    </>
  );
}

function Reset({ saveToday }: { saveToday: string }) {
  return (
    <button
      className="ghost"
      onClick={() => {
        const next = seedStory(saveToday);
        next.entered = true;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        window.location.reload();
      }}
    >
      重新体验这段示范旅途
    </button>
  );
}

function latest(save: Save, today: string): string | null {
  const keys = Object.keys(save.draws).filter((key) => key <= today).sort();
  return keys.at(-1) ?? null;
}

function addMonth(cursor: { year: number; month: number }, delta: number) {
  const index = cursor.year * 12 + (cursor.month - 1) + delta;
  return { year: Math.floor(index / 12), month: (index % 12) + 1 };
}

function buildWeeks(year: number, month: number) {
  const first = dateKey(year, month, 1);
  const lead = mondayIndex(first);
  const count = daysInMonth(year, month);
  const cells: { key: string; inMonth: boolean }[] = [];
  for (let i = lead; i > 0; i -= 1) cells.push({ key: shiftDate(first, -i), inMonth: false });
  for (let day = 1; day <= count; day += 1) cells.push({ key: dateKey(year, month, day), inMonth: true });
  while (cells.length % 7 !== 0) {
    const last = cells[cells.length - 1].key;
    cells.push({ key: shiftDate(last, 1), inMonth: false });
  }
  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}
