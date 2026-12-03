import { useEffect, useMemo, useState } from "react";
import { MuteControl, TabBar } from "./ui";
import { play, setMuted, unlockAudio } from "./lib/audio";
import { loadSave, persistSave, shanghaiNow } from "./lib/model";
import type { Draw, Save, TabId, View } from "./lib/types";
import { Gate } from "./screens/Gate";
import { Today } from "./screens/Today";
import { Shuffle, Fan, Reveal } from "./screens/Ritual";
import { Reading } from "./screens/Reading";
import { Library, Detail } from "./screens/Library";
import { Journey } from "./screens/Journey";
import { Poster } from "./screens/Poster";
import { RewardModal } from "./screens/Reward";

export function App() {
  const [now, setNow] = useState(() => new Date());
  const [save, setSave] = useState<Save>(() => loadSave());
  const [view, setView] = useState<View>(() => (loadSave().entered ? { name: "today" } : { name: "gate" }));
  const [rewardOpen, setRewardOpen] = useState(false);
  const clock = shanghaiNow(now);

  useEffect(() => {
    setMuted(save.muted);
    persistSave(save);
  }, [save]);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 20000);
    return () => window.clearInterval(id);
  }, []);

  const patch = (fn: (current: Save) => Save) => setSave((current) => fn(current));

  const goTab = (tab: TabId) => {
    if (tab === "today") setView({ name: "today" });
    if (tab === "library") setView({ name: "library" });
    if (tab === "journey") setView({ name: "journey" });
  };

  const toggleMute = () => {
    unlockAudio();
    const next = !save.muted;
    setMuted(next);
    if (!next) play("tap");
    patch((current) => ({ ...current, muted: next }));
  };

  const commitDraw = (card: Draw) => {
    if (save.draws[clock.key]) return;
    patch((current) => ({
      ...current,
      draws: { ...current.draws, [clock.key]: card },
    }));
  };

  const shell = useMemo(() => {
    const onColor = view.name === "gate";
    return { onColor };
  }, [view.name]);

  return (
    <div className="stage">
      <div className="phone">
        <section className={`screen${shell.onColor ? " oncolor gate" : ""}${view.name === "today" || view.name === "library" || view.name === "journey" ? "" : " no-tab"}`}>
          <MuteControl muted={save.muted} onToggleMute={toggleMute} />
          {view.name === "gate" && (
            <Gate
              onEnter={() => {
                unlockAudio();
                play("knock");
                patch((current) => ({ ...current, entered: true }));
                window.setTimeout(() => setView({ name: "today" }), 420);
              }}
            />
          )}
          {view.name === "today" && (
            <Today
              save={save}
              today={clock.key}
              hour={clock.hour}
              onShuffle={() => {
                unlockAudio();
                play("tap");
                setView({ name: "shuffle" });
              }}
              onReading={() => {
                const card = save.draws[clock.key];
                if (!card) return;
                play("tap");
                const seen = save.rewardSeen.includes(clock.key);
                setView({ name: "reading", card, date: clock.key, mode: seen ? "review" : "settle", from: "today" });
              }}
              onYesterday={() => {
                play("tap");
                setView({ name: "journey" });
              }}
              onLibrary={() => goTab("library")}
            />
          )}
          {view.name === "shuffle" && (
            <Shuffle
              onBack={() => setView({ name: "today" })}
              onDone={(cards) => {
                play("tap");
                setView({ name: "fan", cards, selected: null });
              }}
              save={save}
              today={clock.key}
            />
          )}
          {view.name === "fan" && (
            <Fan
              cards={view.cards}
              selected={view.selected}
              onSelect={(selected) => {
                play("pick");
                setView({ ...view, selected });
              }}
              onBack={() => setView({ name: "shuffle" })}
              onFlip={() => {
                if (view.selected == null) return;
                const card = view.cards[view.selected];
                commitDraw(card);
                play("tap");
                setView({ name: "reveal", card });
              }}
            />
          )}
          {view.name === "reveal" && (
            <Reveal
              card={view.card}
              onBack={() => setView({ name: "today" })}
              onRead={() => {
                play("tap");
                setView({
                  name: "reading",
                  card: view.card,
                  date: clock.key,
                  mode: save.rewardSeen.includes(clock.key) ? "review" : "settle",
                  from: "reveal",
                });
              }}
            />
          )}
          {view.name === "reading" && (
            <Reading
              save={save}
              today={clock.key}
              card={view.card}
              date={view.date}
              mode={view.mode}
              from={view.from}
              onBack={() => {
                if (view.from === "journey") setView({ name: "journey" });
                else if (view.from === "reveal" && view.mode === "settle") setView({ name: "reveal", card: view.card });
                else setView({ name: "today" });
              }}
              onAccept={() => {
                play("reward");
                setRewardOpen(true);
                setView({ name: "today" });
              }}
              onShare={() => setView({ name: "poster", card: view.card, date: view.date, back: "reading", from: view.from })}
            />
          )}
          {view.name === "library" && (
            <Library
              save={save}
              onOpen={(cardId) => {
                play("tap");
                setView({ name: "detail", cardId });
              }}
            />
          )}
          {view.name === "detail" && (
            <Detail
              save={save}
              cardId={view.cardId}
              onBack={() => setView({ name: "library" })}
              onShare={(card, date) => setView({ name: "poster", card, date, back: "detail", from: "today" })}
            />
          )}
          {view.name === "journey" && (
            <Journey
              save={save}
              today={clock.key}
              onOpenReading={(card, date) => setView({ name: "reading", card, date, mode: "review", from: "journey" })}
              onGoDraw={() => {
                play("tap");
                setView({ name: "today" });
              }}
            />
          )}
          {view.name === "poster" && (
            <Poster
              save={save}
              card={view.card}
              date={view.date}
              onBack={() => {
                if (view.back === "detail") {
                  setView({ name: "detail", cardId: view.card.cardId });
                } else {
                  setView({
                    name: "reading",
                    card: view.card,
                    date: view.date,
                    mode: view.date === clock.key && !save.rewardSeen.includes(clock.key) ? "settle" : "review",
                    from: view.from,
                  });
                }
              }}
              onStyle={(posterStyle) => patch((current) => ({ ...current, posterStyle }))}
            />
          )}
          {view.name === "today" || view.name === "library" || view.name === "journey" ? (
            <TabBar
              active={view.name === "library" ? "library" : view.name === "journey" ? "journey" : "today"}
              onChange={goTab}
            />
          ) : null}
          {rewardOpen && (
            <RewardModal
              save={save}
              today={clock.key}
              onClose={() => {
                play("tap");
                patch((current) => ({
                  ...current,
                  rewardSeen: current.rewardSeen.includes(clock.key)
                    ? current.rewardSeen
                    : [...current.rewardSeen, clock.key],
                }));
                setRewardOpen(false);
                setView({ name: "today" });
              }}
            />
          )}
        </section>
      </div>
    </div>
  );
}

