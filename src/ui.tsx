import { useEffect, type ReactNode } from "react";
import { play } from "./lib/audio";
import type { TabId } from "./lib/types";

export function MuteControl({ muted, onToggleMute }: { muted: boolean; onToggleMute: () => void }) {
  return (
    <div className="chrome">
      <button className="mute" aria-label={muted ? "打开声音" : "关闭声音"} onClick={onToggleMute}>
        <Speaker off={muted} />
      </button>
    </div>
  );
}

export function CloseControl({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" className="close-control" aria-label={label} onClick={onClick}>
      <img src="/ui/icon-close.svg" alt="" width={20} height={20} />
    </button>
  );
}

export function useDismiss(active: boolean, onClose: () => void) {
  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, onClose]);
}

function Speaker({ off }: { off: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M3 6.2h2.2L8.2 3.4v9.2L5.2 9.8H3V6.2Z" fill="currentColor" />
      {off ? (
        <path d="M10.2 6.2 13.4 9.4M13.4 6.2 10.2 9.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      ) : (
        <path d="M10.2 6.1c.8.6 1.2 1.2 1.2 1.9s-.4 1.3-1.2 1.9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      )}
    </svg>
  );
}

export function TabBar({ active, onChange }: { active: TabId; onChange: (tab: TabId) => void }) {
  const items: { id: TabId; label: string; icon: string }[] = [
    { id: "today", label: "今日", icon: "/ui/tab-sun.svg" },
    { id: "library", label: "牌库", icon: "/ui/tab-eye.svg" },
    { id: "journey", label: "旅途", icon: "/ui/tab-cal.svg" },
  ];
  return (
    <nav className="tabbar">
      <div className="tabs">
        {items.map((item) => (
          <div className="tab" key={item.id}>
            <button
              className={`tab-inner${active === item.id ? " on" : ""}`}
              onClick={() => {
                play("tap");
                onChange(item.id);
              }}
            >
              <img src={item.icon} alt="" />
              {item.label}
            </button>
          </div>
        ))}
      </div>
    </nav>
  );
}

export function Button({
  kind = "primary",
  children,
  onClick,
  disabled,
}: {
  kind?: "primary" | "secondary";
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button className={`btn ${kind}`} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}

export function BackButton({ onClick, label = "返回" }: { onClick: () => void; label?: string }) {
  return (
    <button className="back" onClick={onClick} aria-label={label}>
      <img src="/ui/chev-l.svg" alt="" />
    </button>
  );
}

