# 每日塔罗

Daily Tarot — one card a day, in the mobile browser.

这是「每日塔罗」（Daily Tarot），一天一张牌的手机网页体验。这里是早期公开测试版，后面的更新也会提交到这个仓库。它还在继续做，不是完成版。

在线体验：<https://daily-tarot-zhenru.deed.page/>

## 本地运行

需要已安装 Node.js。在仓库根目录执行：

```bash
npm install
npm run dev
```

开发服务器地址：<http://127.0.0.1:4179>

`package.json` 里的脚本：

| 命令 | 实际执行 |
| --- | --- |
| `npm run dev` | `vite --host 0.0.0.0 --port 4179` |
| `npm run check` | `tsc --noEmit` |
| `npm run build` | `tsc --noEmit && vite build`（产物在 `dist/`） |
| `npm run preview` | `vite preview --host 0.0.0.0 --port 4179` |

日期用浏览器里的 Asia/Shanghai 日历。抽牌记录保存在本机 `localStorage`（键名 `daily-tarot-v2`）。第一次打开是空账户。

声音在第一次点击之后才会播放，右上角可以静音。

仅在测试时使用的地址参数：

- `?demo=1` 载入一段示范旅途（连续 6 天、已收录 10 张、昨日是月亮），并显示「重新体验这段示范旅途」。已经在示范模式里时，刷新不会清掉这次测试里新抽的牌。
- `?fresh=1` 回到空账户，并藏起示范重置。
- `?demo=0` 只藏起示范重置，不删已有记录。

本仓库的应用源码对应测试版 v10（Origin 提交 `95bfdd2`）。
