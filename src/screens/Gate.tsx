import { useState } from "react";
import { Button } from "../ui";

export function Gate({ onEnter }: { onEnter: () => void }) {
  const [press, setPress] = useState(false);
  return (
    <div className="body">
      <div className="gate-brand">
        <img src="/ui/eye.svg" alt="" />
        <h1>每日塔罗</h1>
        <p>DAILY TAROT</p>
      </div>
      <div className="door-wrap">
        <div className="sun-blob" />
        <img className={`door${press ? " press" : ""}`} src="/ui/door.svg" alt="一扇绘着眼睛的门" />
      </div>
      <div className="gate-cta">
        <p>轻叩门扉，开启今日</p>
        <Button
          kind="secondary"
          onClick={() => {
            setPress(true);
            onEnter();
          }}
        >
          叩门进入
        </Button>
      </div>
    </div>
  );
}
