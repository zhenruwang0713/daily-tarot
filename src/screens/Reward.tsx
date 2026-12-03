import { nextStreakLine } from "../data/achievements";
import { currentStreak } from "../lib/model";
import type { Save } from "../lib/types";
import { Button, CloseControl, useDismiss } from "../ui";

export function RewardModal({
  save,
  today,
  onClose,
}: {
  save: Save;
  today: string;
  onClose: () => void;
}) {
  const streak = currentStreak(save.draws, today);
  const seven = streak >= 7;
  useDismiss(true, onClose);
  return (
    <div className="overlay solid" onClick={onClose}>
      <CloseControl label="关闭奖励" onClick={onClose} />
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="reward-title"
        onClick={(event) => event.stopPropagation()}
      >
        <img className="medal-lg" src="/ui/celebrate.svg" alt="" />
        <div>
          <h2 id="reward-title">连续 {streak} 天</h2>
          <p className="lead">
            {streak >= 2 ? "星光没有断过。今日的牌已为你点亮。" : "今天的牌已经记下。明天还可以再来。"}
          </p>
        </div>
        <div className="bar wide">
          <span>七日同行</span>
          <strong>{seven ? "已点亮" : "未点亮"}</strong>
        </div>
        <span className="chip orange">{nextStreakLine(streak)}</span>
        <Button onClick={onClose}>收下奖励</Button>
      </div>
    </div>
  );
}
