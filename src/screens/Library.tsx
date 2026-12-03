import { useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { TarotCard } from "../data/cards";
import { CARDS, CARD_BACK, cardById, cardImage } from "../data/cards";
import { collectedIds, firstSeen, formatDay } from "../lib/model";
import type { Draw, Save } from "../lib/types";
import { BackButton, Button } from "../ui";

const paintJobs: Array<() => void> = [];
let paintScheduled = false;

/** Commit decoded cards before the next paint when decode() already settled this frame. */
function paintWhenDecoded(job: () => void) {
  paintJobs.push(job);
  if (paintScheduled) return;
  paintScheduled = true;
  queueMicrotask(() => {
    paintScheduled = false;
    const jobs = paintJobs.splice(0);
    if (!jobs.length) return;
    flushSync(() => {
      for (const run of jobs) run();
    });
  });
}

function OpenCell({ card, eager, onOpen }: { card: TarotCard; eager: boolean; onOpen: (id: number) => void }) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [phase, setPhase] = useState<"loading" | "ready" | "error">("loading");

  useLayoutEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    let alive = true;
    let requested = false;

    const show = () => {
      if (!alive) return;
      paintWhenDecoded(() => {
        if (alive) setPhase("ready");
      });
    };
    const fail = () => {
      if (!alive) return;
      paintWhenDecoded(() => {
        if (alive) setPhase("error");
      });
    };
    const reveal = () => {
      if (!alive || requested || !(img.complete && img.naturalWidth > 0)) return;
      requested = true;
      img.decode().then(show, () => {
        if (!alive) return;
        requested = false;
        if (!(img.complete && img.naturalWidth > 0)) {
          fail();
          return;
        }
        img.decode().then(show, () => {
          if (!alive) return;
          if (img.naturalWidth > 0) show();
          else fail();
        });
      });
    };

    if (img.complete && img.currentSrc && img.naturalWidth === 0) fail();
    else reveal();
    const onLoad = () => reveal();
    const onError = () => fail();
    img.addEventListener("load", onLoad);
    img.addEventListener("error", onError);
    return () => {
      alive = false;
      img.removeEventListener("load", onLoad);
      img.removeEventListener("error", onError);
    };
  }, [card.id]);

  const stateClass = phase === "ready" ? " is-loaded" : phase === "error" ? " is-error" : " is-loading";
  return (
    <button className={`cell is-open${stateClass}`} onClick={() => onOpen(card.id)} aria-label={card.zh}>
      {phase === "error" ? (
        <img className="cell-lock" src="/ui/cell-lock.svg" alt="" />
      ) : (
        <img
          ref={imgRef}
          className="face"
          src={cardImage(card.id)}
          alt=""
          width={670}
          height={1030}
          decoding="async"
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          onError={() => setPhase("error")}
        />
      )}
    </button>
  );
}

export function Library({ save, onOpen }: { save: Save; onOpen: (cardId: number) => void }) {
  const owned = new Set(collectedIds(save.draws));
  const track = owned.size >= 22;
  return (
    <div className="body tight deck">
      <div className="lib-head">
        <h1>牌库</h1>
        <span className="chip cyan">{owned.size}/22 大阿卡纳</span>
      </div>
      <p className="section-label">隐藏牌背</p>
      <div className="backs">
        <div className="back-item">
          <img src={CARD_BACK} alt="启明之眼牌背" />
          <span>启明之眼</span>
        </div>
        <div className="back-item">
          {track ? (
            <img src={CARD_BACK} alt="星轨牌背" style={{ filter: "sepia(0.35) hue-rotate(180deg)" }} />
          ) : (
            <div className="locked-back">
              <img src="/ui/lock.svg" alt="" />
              <b>星轨牌背</b>
              <small>未解锁</small>
            </div>
          )}
          <span style={{ color: track ? "var(--ink)" : "var(--muted)" }}>星轨牌背</span>
        </div>
      </div>
      <p className="unlock-note">星轨牌背：抽到该牌后收录解锁。未收录不显示牌名，也不露出完整牌意。</p>
      <div className="atlas">
        {CARDS.map((card, index) =>
          owned.has(card.id) ? (
            <OpenCell key={card.id} card={card} eager={index < 10} onOpen={onOpen} />
          ) : (
            <button key={card.id} className="cell is-locked" onClick={() => onOpen(card.id)} aria-label="未收录">
              <img className="cell-lock" src="/ui/cell-lock.svg" alt="" />
            </button>
          ),
        )}
      </div>
    </div>
  );
}

export function Detail({
  save,
  cardId,
  onBack,
  onShare,
}: {
  save: Save;
  cardId: number;
  onBack: () => void;
  onShare: (card: Draw, date: string) => void;
}) {
  const data = cardById(cardId);
  const seen = firstSeen(save.draws, cardId);
  const draw = Object.values(save.draws).find((item) => item.cardId === cardId);
  const upright = draw?.upright ?? true;
  const [showRev, setShowRev] = useState(!upright);
  if (!seen) {
    return (
      <div className="body">
        <div className="toprow">
          <BackButton onClick={onBack} />
          <span className="kicker">未收录</span>
        </div>
        <div className="locked-hero">
          <img src="/ui/lock-lg.svg" alt="" />
        </div>
        <div className="names">
          <h1>未收录</h1>
        </div>
        <article className="meaning">
          <p className="status-label">还未收录</p>
          <p>收录之后，才能读完整的牌意。抽到这张牌后，将解锁并收入牌库。</p>
        </article>
        <div className="btn-stack">
          <Button onClick={onBack}>返回牌库</Button>
        </div>
      </div>
    );
  }
  const reading = showRev ? data.reversed : data.upright;
  return (
    <div className="body">
      <div className="toprow">
        <BackButton onClick={onBack} />
        <span className="kicker">牌详情</span>
      </div>
      <img className={`detail-card card-img${showRev ? " reversed" : ""}`} src={cardImage(data.id)} alt={data.zh} />
      <div className="names">
        <p className="num">{data.numeral}</p>
        <h1>{data.zh}</h1>
        <p className="en">{data.en}</p>
      </div>
      <div className="orient">
        <button className={`chip ${!showRev ? "mint" : ""}`} onClick={() => setShowRev(false)} style={!showRev ? undefined : { background: "white" }}>
          正位
        </button>
        <button className={`chip ${showRev ? "lavender" : ""}`} onClick={() => setShowRev(true)} style={showRev ? undefined : { background: "white" }}>
          逆位
        </button>
      </div>
      <article className="meaning">
        <h2>{showRev ? "逆位释义" : "正位释义"}</h2>
        <div className="keys">
          {data.keywords.map((keyword) => (
            <span className="keyword" key={keyword.label}>
              <i style={{ background: keyword.color }} />
              {keyword.label}
            </span>
          ))}
        </div>
        <p>
          {data.scene}
          {reading}
        </p>
      </article>
      <div className="record">
        <span>已收录</span>
        <strong>{formatDay(seen)}</strong>
      </div>
      <div className="btn-stack">
        <Button onClick={onBack}>返回牌库</Button>
      </div>
      <div className="share-dock">
        <Button kind="secondary" onClick={() => onShare({ cardId, upright: !showRev }, seen)}>
          分享这张牌
        </Button>
      </div>
    </div>
  );
}
