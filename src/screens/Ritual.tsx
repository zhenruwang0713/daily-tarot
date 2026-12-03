import { useEffect, useRef, useState } from "react";
import { CARD_BACK, cardById, cardImage } from "../data/cards";
import { play } from "../lib/audio";
import { dealFan } from "../lib/model";
import type { Draw, Save } from "../lib/types";
import { BackButton, Button } from "../ui";

const CHARGE_MS = 1600;

export function Shuffle({
  save,
  today,
  onBack,
  onDone,
}: {
  save: Save;
  today: string;
  onBack: () => void;
  onDone: (cards: Draw[]) => void;
}) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"idle" | "charging" | "full" | "cancel">("idle");
  const holding = useRef(false);
  const progressRef = useRef(0);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function setAmount(value: number) {
    progressRef.current = value;
    setProgress(value);
  }

  function tick(started: number) {
    const amount = Math.min(1, (performance.now() - started) / CHARGE_MS);
    setAmount(amount);
    if (amount >= 1) {
      setPhase("full");
      return;
    }
    frame.current = requestAnimationFrame(() => tick(started));
  }

  function press(event: React.PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    holding.current = true;
    setPhase("charging");
    play("shuffle");
    const started = performance.now() - progressRef.current * CHARGE_MS;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => tick(started));
  }

  function release() {
    if (!holding.current && progressRef.current < 1) return;
    holding.current = false;
    cancelAnimationFrame(frame.current);
    if (progressRef.current >= 1) {
      onDone(dealFan(save.draws, today));
      return;
    }
    setPhase("cancel");
    const from = progressRef.current;
    const started = performance.now();
    const unwind = (now: number) => {
      const ratio = Math.min(1, (now - started) / 280);
      setAmount(from * (1 - ratio));
      if (ratio < 1) frame.current = requestAnimationFrame(unwind);
    };
    frame.current = requestAnimationFrame(unwind);
  }

  const hint =
    phase === "full"
      ? "蓄满了，松开就开始发牌。"
      : phase === "cancel"
        ? "松开太早，再按住一次。"
        : "按住，把今天的问题放进牌里。";
  const full = progress >= 1;

  return (
    <div className="body">
      <BackButton onClick={onBack} />
      <h1 className="page-title">洗牌</h1>
      <p className="page-sub">把今天的问题轻轻放进牌里。牌会自己靠过来。</p>
      <div
        className={`ritual-stage charge${phase === "charging" || phase === "full" ? " holding" : ""}`}
        onPointerDown={press}
        onPointerUp={release}
        onPointerCancel={release}
        onContextMenu={(event) => event.preventDefault()}
      >
        <img className="glow" src="/ui/glow.svg" alt="" />
        <div className="shuffle-card a"><img src={CARD_BACK} alt="" /></div>
        <div className="shuffle-card c"><img src={CARD_BACK} alt="" /></div>
        <div className="shuffle-card b"><img src={CARD_BACK} alt="" /></div>
      </div>
      <div className="charge-block">
        <div className="charge-track" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)} role="progressbar">
          <i className={full ? "full" : ""} style={{ width: `${progress * 100}%` }} />
        </div>
        <p className="hint">{hint}</p>
        {full && <Button onClick={() => onDone(dealFan(save.draws, today))}>进入选牌</Button>}
      </div>
    </div>
  );
}

const FAN = [
  { x: -92, y: 34, r: -16 },
  { x: -48, y: 12, r: -8 },
  { x: 0, y: 0, r: 0 },
  { x: 48, y: 12, r: 8 },
  { x: 92, y: 34, r: 16 },
];

function preloadFace(src: string): Promise<void> {
  const img = new Image();
  img.decoding = "sync";
  img.src = src;
  return img.decode().then(() => undefined);
}

export function Fan({
  cards,
  selected,
  onSelect,
  onBack,
  onFlip,
}: {
  cards: Draw[];
  selected: number | null;
  onSelect: (index: number) => void;
  onBack: () => void;
  onFlip: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => setOpen(true));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setSettled(true), reduce ? 0 : 980);
    for (const card of cards) void preloadFace(cardImage(card.cardId)).catch(() => undefined);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(timer);
    };
  }, [cards]);
  const picked = settled && selected !== null;
  return (
    <div className="body bleed">
      <BackButton onClick={onBack} />
      <h1 className="page-title">选一张靠近你的牌</h1>
      <p className="page-sub">不必想太多，手指停在哪张就好。</p>
      <div className="ritual-stage full">
        <img className="glow" src="/ui/glow.svg" alt="" />
        {cards.map((_, index) => {
          const spot = FAN[index];
          const on = picked && selected === index;
          const transform = open
            ? `translate(${spot.x}px, ${spot.y + (on ? -26 : 0)}px) rotate(${spot.r}deg) scale(${on ? 1.06 : 1})`
            : "translate(0, 24px) rotate(0deg)";
          return (
            <div key={index} className={`fan-card${on ? " on" : ""}`} style={{ transform, transitionDelay: `${index * 50}ms` }}>
              <button disabled={!settled} onClick={() => onSelect(index)} aria-label={settled ? `选择第 ${index + 1} 张` : "牌还在展开"}>
                <img src={CARD_BACK} alt="" />
              </button>
            </div>
          );
        })}
      </div>
      <div className="pick-chip">
        {settled && !picked && <span className="chip yellow">点选一张</span>}
        {picked && <span className="chip yellow">{selected === 2 ? "已选中正中那张" : "已选中这张"}</span>}
      </div>
      {picked && (
        <div className="btn-stack">
          <Button onClick={onFlip}>翻开这张牌</Button>
        </div>
      )}
    </div>
  );
}

export function Reveal({ card, onBack, onRead }: { card: Draw; onBack: () => void; onRead: () => void }) {
  const faceRef = useRef<HTMLImageElement>(null);
  const [turned, setTurned] = useState(false);
  const [phase, setPhase] = useState<"flip" | "named" | "ready">("flip");
  const data = cardById(card.cardId);
  useEffect(() => {
    const img = faceRef.current;
    if (!img) return;
    let alive = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const begin = () => {
      if (!alive) return;
      requestAnimationFrame(() => {
        if (!alive) return;
        setTurned(true);
        play("flip");
        if (reduce) {
          setPhase("named");
          window.setTimeout(() => {
            if (alive) setPhase("ready");
          }, 280);
        }
      });
    };

    const whenPainted = async () => {
      if (!img.complete || img.naturalWidth === 0) {
        await new Promise<void>((resolve, reject) => {
          const ok = () => {
            cleanup();
            resolve();
          };
          const bad = () => {
            cleanup();
            reject(new Error("face"));
          };
          const cleanup = () => {
            img.removeEventListener("load", ok);
            img.removeEventListener("error", bad);
          };
          img.addEventListener("load", ok);
          img.addEventListener("error", bad);
        });
      }
      await img.decode();
    };

    whenPainted().then(begin).catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [card.cardId]);

  return (
    <div className="body">
      <div className="toprow">
        <BackButton onClick={onBack} />
        <span className="kicker">今日之牌</span>
      </div>
      <div className="reveal-stage">
        <img className="glow" src="/ui/glow.svg" alt="" />
        <div className={`flip${turned ? " is-face" : ""}`}>
          <div
            className="flip-inner"
            onTransitionEnd={(event) => {
              if (event.propertyName !== "transform" || phase !== "flip") return;
              setPhase("named");
              window.setTimeout(() => setPhase("ready"), 420);
            }}
          >
            <img className="flip-back" src={CARD_BACK} alt="" />
            <img
              ref={faceRef}
              className="flip-face"
              src={cardImage(data.id)}
              alt={phase === "flip" ? "" : data.zh}
              width={670}
              height={1030}
              decoding="sync"
            />
            <span className="flip-edge" aria-hidden />
          </div>
        </div>
      </div>
      <div className={`names${phase === "flip" ? " pending" : " shown"}`} aria-hidden={phase === "flip"}>
        <p className="num">{data.numeral}</p>
        <h1>{data.zh}</h1>
        <p className="en">{data.en}</p>
      </div>
      {phase !== "flip" && (
        <div className="center">
          <span className={`chip ${card.upright ? "mint" : "lavender"}`}>{card.upright ? "正位" : "逆位"}</span>
        </div>
      )}
      {phase === "ready" && (
        <div className="btn-stack">
          <Button onClick={onRead}>查看解读</Button>
        </div>
      )}
    </div>
  );
}
