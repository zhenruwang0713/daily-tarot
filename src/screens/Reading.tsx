import { cardById, cardImage } from "../data/cards";
import { currentStreak, formatDay, justLitNames, totalDraws } from "../lib/model";
import type { Draw, Save } from "../lib/types";
import { BackButton, Button } from "../ui";

export function Reading({
  save,
  today,
  card,
  date,
  mode,
  from,
  onBack,
  onAccept,
  onShare,
}: {
  save: Save;
  today: string;
  card: Draw;
  date: string;
  mode: "settle" | "review";
  from: "today" | "journey" | "reveal";
  onBack: () => void;
  onAccept: () => void;
  onShare: () => void;
}) {
  const data = cardById(card.cardId);
  const without = { ...save.draws };
  if (mode === "settle") delete without[today];
  const before = {
    total: totalDraws(without),
    streak: currentStreak(without, today),
  };
  const after = {
    total: totalDraws(save.draws),
    streak: currentStreak(save.draws, today),
  };
  const lit = justLitNames(before, after);
  const seenBefore = Object.entries(save.draws).some(([key, item]) => key !== date && item.cardId === card.cardId);
  const rewardValue = lit.length ? `+1 · 点亮${lit[0]}` : `+1 · 连续 ${after.streak} 天`;
  const historical = date !== today;
  const title = historical ? `${formatDay(date)}启示` : "今日启示";
  const backLabel = from === "journey" ? "返回旅途" : "回到今日";

  return (
    <div className="body">
      {mode === "review" && (
        <div className="toprow" style={{ marginBottom: 8 }}>
          <BackButton onClick={onBack} />
          <span className="kicker">{title}</span>
        </div>
      )}
      <div className="hero">
        <img className="thumb card-img" src={cardImage(data.id)} alt={data.zh} />
        <div className="names">
          <p className="num">{data.numeral}</p>
          <h1>{data.zh}</h1>
          <p className="en">{data.en}</p>
          <span className={`chip ${card.upright ? "mint" : "lavender"}`}>{card.upright ? "正位" : "逆位"}</span>
        </div>
      </div>
      <article className="reading">
        <p className="label">{title}</p>
        <div className="copy">
          <p>{data.scene}</p>
          <p>{card.upright ? data.upright : data.reversed}</p>
        </div>
        <div className="keys">
          {data.keywords.map((keyword) => (
            <span className="keyword" key={keyword.label}>
              <i style={{ background: keyword.color }} />
              {keyword.label}
            </span>
          ))}
        </div>
      </article>
      {mode === "settle" && (
        <section className="rewards">
          <p className="label">结算奖励</p>
          <div className="metric">
            <span>连续打卡</span>
            <strong>{rewardValue}</strong>
          </div>
          <div className="metric">
            <span>{seenBefore ? "再次相遇" : "新收录"}</span>
            <strong>{data.zh}</strong>
          </div>
        </section>
      )}
      <div className="btn-stack">
        {mode === "settle" ? (
          <Button onClick={onAccept}>收下今日启示</Button>
        ) : (
          <Button onClick={onBack}>{backLabel}</Button>
        )}
        <Button kind="secondary" onClick={onShare}>
          分享海报
        </Button>
      </div>
    </div>
  );
}
