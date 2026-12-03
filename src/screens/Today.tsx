import { cardById, cardImage, CARD_BACK } from "../data/cards";
import { streakCaption } from "../data/achievements";
import {
  collectedIds,
  currentStreak,
  formatDay,
  greeting,
  yesterdayDraw,
} from "../lib/model";
import type { Save } from "../lib/types";
import { Button } from "../ui";

export function Today({
  save,
  today,
  hour,
  onShuffle,
  onReading,
  onYesterday,
  onLibrary,
}: {
  save: Save;
  today: string;
  hour: number;
  onShuffle: () => void;
  onReading: () => void;
  onYesterday: () => void;
  onLibrary: () => void;
}) {
  const draw = save.draws[today];
  const streak = currentStreak(save.draws, today);
  const owned = collectedIds(save.draws);
  const yday = yesterdayDraw(save.draws, today);
  const filled = Math.min(streak, 7);
  const card = draw ? cardById(draw.cardId) : null;
  const yCard = yday ? cardById(yday.draw.cardId) : null;
  const seenEarlier = card
    ? Object.entries(save.draws).some(([key, item]) => key !== today && item.cardId === card.id)
    : false;

  return (
    <div className="body">
      <p className="date-line">{formatDay(today, true)}</p>
      <div className="greet">
        <h1>
          {greeting(hour)}，
          <br />
          今日星光正好
        </h1>
        <img src="/ui/star-hero.svg" alt="" />
      </div>
      {!draw || !card ? (
        <section className="ritual-card">
          <div className="stage-card">
            <img className="glow" src="/ui/glow.svg" alt="" />
            <img className="back-still" src={CARD_BACK} alt="牌背" />
          </div>
          <h2>今日还未抽牌</h2>
          <p className="sub">抽出今日启示</p>
          <Button onClick={onShuffle}>开始洗牌</Button>
        </section>
      ) : (
        <section className="ritual-card drawn">
          <div className="drawn-row">
            <img className="thumb card-img" src={cardImage(card.id)} alt={card.zh} />
            <div className="drawn-copy">
              <p className="eyebrow">今日已抽取</p>
              <h2>{card.zh}</h2>
              <div className="meta">
                <span>{formatDay(today)}</span>
                <span className={`chip sm ${draw.upright ? "mint" : "lavender"}`}>{draw.upright ? "正位" : "逆位"}</span>
              </div>
              <p className="quote">{draw.upright ? card.quote : card.quoteRev}</p>
            </div>
          </div>
          <Button onClick={onReading}>查看今日启示</Button>
        </section>
      )}
      <section className="streak">
        <div className="streak-top">
          <strong>连续 {streak} 天</strong>
          <span>{streakCaption(streak, Boolean(draw))}</span>
        </div>
        <div className="dots" aria-label={`七日进度，已点亮 ${filled} 天`}>
          {Array.from({ length: 7 }, (_, index) => (
            <img key={index} src={index < filled ? "/ui/dot-on.svg" : "/ui/dot-off.svg"} alt="" />
          ))}
        </div>
      </section>
      <div className="entries">
        <button className="entry" onClick={onYesterday} disabled={!yCard}>
          <strong>回看昨日牌意</strong>
          <span>{yCard ? `温习${yCard.zh}的余韵` : "昨日还没有牌"}</span>
        </button>
        <button className="entry" onClick={onLibrary}>
          <strong>收集 {owned.length}/22</strong>
          <span>
            {!draw
              ? owned.length === 0
                ? "还没有收录"
                : "今日的牌还未收录"
              : seenEarlier
                ? `${card?.zh}已在牌库`
                : `${card?.zh}已收录`}
          </span>
        </button>
      </div>
    </div>
  );
}
