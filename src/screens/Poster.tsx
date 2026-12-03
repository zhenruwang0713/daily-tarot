import { useState } from "react";
import { cardById, cardImage } from "../data/cards";
import { formatDay } from "../lib/model";
import type { Draw, PosterStyle, Save } from "../lib/types";
import { BackButton, Button, CloseControl, useDismiss } from "../ui";

const STYLES: { id: PosterStyle; name: string; desc: string; colors: [string, string] }[] = [
  { id: "dawn", name: "夜到黎明", desc: "从夜色走到黎明", colors: ["#1b2438", "#f6e2c4"] },
  { id: "night", name: "深空星河", desc: "沉进安静的深蓝", colors: ["#0d1428", "#243868"] },
  { id: "paper", name: "暖纸仪式", desc: "像一页被写下的纸", colors: ["#f6ede4", "#fff8ee"] },
  { id: "sticker", name: "贴纸收藏", desc: "明亮，像收进手帐", colors: ["#ffe58a", "#ffd7c2"] },
];

export function Poster({
  save,
  card,
  date,
  onBack,
  onStyle,
}: {
  save: Save;
  card: Draw;
  date: string;
  onBack: () => void;
  onStyle: (style: PosterStyle) => void;
}) {
  const data = cardById(card.cardId);
  const quote = card.upright ? data.quote : data.quoteRev;
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  useDismiss(open, () => setOpen(false));
  const meta = `${formatDay(date)} · ${card.upright ? "正位" : "逆位"} · ${data.zh}`;

  async function exportPng(): Promise<Blob> {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1560;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("canvas");
    const paint = (stops: [number, string][]) => {
      const g = ctx.createLinearGradient(0, 0, 0, canvas.height);
      stops.forEach(([at, color]) => g.addColorStop(at, color));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };
    if (save.posterStyle === "dawn") paint([[0, "#1b2438"], [0.42, "#2d3e66"], [0.78, "#e7b48a"], [1, "#f6e2c4"]]);
    else if (save.posterStyle === "night") paint([[0, "#0d1428"], [0.45, "#1a2a52"], [1, "#0d1428"]]);
    else if (save.posterStyle === "paper") paint([[0, "#f6ede4"], [1, "#fff8ee"]]);
    else paint([[0, "#ffe58a"], [0.45, "#fff6d8"], [1, "#ffd7c2"]]);
    const light = save.posterStyle === "dawn" || save.posterStyle === "night";
    ctx.fillStyle = light ? "#ffffff" : "#100903";
    ctx.textAlign = "center";
    ctx.font = "700 72px 'Noto Serif SC', serif";
    ctx.fillText("每日塔罗", 540, 150);
    ctx.font = "400 32px 'Playfair Display', serif";
    ctx.fillText("DAILY TAROT", 540, 200);
    const image = await loadImage(cardImage(data.id));
    const w = 620;
    const h = (w * image.height) / image.width;
    ctx.drawImage(image, (1080 - w) / 2, 260, w, h);
    ctx.font = "700 56px 'Noto Serif SC', serif";
    wrapText(ctx, quote, 540, 260 + h + 90, 860, 78);
    ctx.font = "500 32px 'Noto Sans SC', sans-serif";
    ctx.fillText(`✦  ${meta}  ✦`, 540, 1460);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!blob) throw new Error("png");
    return blob;
  }

  return (
    <>
    <div className="body">
      <div className="toprow">
        <BackButton onClick={onBack} />
        <span className="kicker">分享海报</span>
      </div>
      <div className={`poster ${save.posterStyle}`} id="poster-card">
        <div className="poster-brand">
          <img src="/ui/eye.svg" alt="" />
          <div>
            <strong>每日塔罗</strong>
            <em>DAILY TAROT</em>
          </div>
        </div>
        <img className="card" src={cardImage(data.id)} alt={data.zh} />
        <p className="say">{quote}</p>
        <p className="meta-line">✦ {meta} ✦</p>
      </div>
      <button className="style-link" onClick={() => setOpen(true)}>
        <img src="/ui/chev-r.svg" alt="" width={16} height={16} />
        换一个风格
      </button>
      <div className="btn-stack">
        <Button
          onClick={() => {
            void exportPng()
              .then((blob) => {
                download(blob, `每日塔罗-${date}.png`);
                setNote("图片已保存到下载");
              })
              .catch(() => setNote("这张图暂时没能保存"));
          }}
        >
          保存图片
        </Button>
        <Button
          kind="secondary"
          onClick={() => {
            void exportPng()
              .then(async (blob) => {
                const file = new File([blob], `每日塔罗-${date}.png`, { type: "image/png" });
                if (navigator.canShare?.({ files: [file] })) {
                  await navigator.share({ files: [file], title: "每日塔罗", text: quote });
                  setNote("已打开分享");
                } else {
                  download(blob, `每日塔罗-${date}.png`);
                  setNote("这台设备不能直接分享，已改为保存图片");
                }
              })
              .catch(() => setNote("分享没有完成"));
          }}
        >
          分享给朋友
        </Button>
      </div>
      {note && <p className="note">{note}</p>}
    </div>
      {open && (
        <>
          <button className="scrim" aria-label="关闭风格" onClick={() => setOpen(false)} />
          <div className="sheet" role="dialog" aria-modal="true" aria-label="换一个风格">
            <CloseControl label="关闭风格" onClick={() => setOpen(false)} />
            <div className="handle" />
            <h2>换一个风格</h2>
            <p className="lead">海报只换气氛，不改今天的牌。</p>
            {STYLES.map((style) => (
              <button
                key={style.id}
                className="style-row"
                onClick={() => {
                  onStyle(style.id);
                  setOpen(false);
                }}
              >
                <i className="style-swatch" style={{ background: `linear-gradient(180deg, ${style.colors[0]}, ${style.colors[1]})` }} />
                <div>
                  <strong>{style.name}</strong>
                  <span>{style.desc}</span>
                </div>
                <i className={`dot${save.posterStyle === style.id ? " on" : ""}`} />
              </button>
            ))}
          </div>
        </>
      )}
    </>
  );
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(src));
    image.src = src;
  });
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  max: number,
  line: number,
) {
  const chars = [...text];
  let row = "";
  let yy = y;
  chars.forEach((ch) => {
    const next = row + ch;
    if (ctx.measureText(next).width > max) {
      ctx.fillText(row, x, yy);
      row = ch;
      yy += line;
    } else row = next;
  });
  if (row) ctx.fillText(row, x, yy);
}

function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}
