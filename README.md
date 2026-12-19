# FDE & AI agent 讀書會

FDE & AI agent 讀書會一次讀一個主題（模組），素材來自 Stanford CS329Z、CMU 11-768 和經典論文。這個 repo 放每場的 open-slide 網頁簡報、做簡報用的 Claude skill，以及模組地圖網站。

## 教材

讀書會一次讀一個模組，主要素材從 Stanford 或 CMU 挑，再搭配經典論文：

- **模組地圖站**（每個模組的 CS329Z、CMU 對應講次、經典論文、讀書 prompt）：https://agent-club-modules.vercel.app
- **Stanford CS329Z《Engineering AI Agents》**：https://cs329z.stanford.edu ，投影片 `https://web.stanford.edu/class/cs329z/slides/lectureNN.pdf`
  - bohr wiki（CS329Z 的社群導讀＋實務 field notes）：https://github.com/bohr109/cs329z-learning-notes
- **CMU 11-768《AI Agents》**：https://www.cmu-agents.com/#/schedule （投影片、錄影、指定閱讀）
- **經典論文**：每個模組 1–3 篇，Semantic Scholar 引用數約 2,000 以上，另加業界常引用的 Anthropic 工程文章，清單在 `modules/papers.py`

## 社群

- **Notion：FDE x Engineering AI Agent**：https://app.notion.com/p/FDE-x-Engineering-AI-Agent-4365440c5d698087a778ddf868a28fc8

## 每場簡報

| 週 | 日期 | 主題（點標題開簡報） | 課程大綱・素材 | 社群 |
|---|---|---|---|---|
| 第 1 週 | 2026/12/19 ✅ | [01｜Agent 入門與迴圈（What Is an Agent）](https://cs329z-club-slides.vercel.app/s/cs329z-template?p=1) | [模組 01](https://agent-club-modules.vercel.app/#m1) | [Notion](https://app.notion.com/p/FDE-x-Engineering-AI-Agent-4365440c5d698087a778ddf868a28fc8) |

每多一場就加一列，標題連到那場的簡報；「課程大綱・素材」連到模組地圖站的那個模組（`#m<編號>`），裡面有 CS329Z、CMU 的講次、經典論文和讀書 prompt。第一場的簡報同時是範本，新場次從 `slides/cs329z-template/` 複製；所有簡報都在 https://cs329z-club-slides.vercel.app 。

**讀書會指南：** [給學習者：讀書會前怎麼準備；給 host：怎麼挑素材、怎麼排一場、怎麼出討論題](https://cs329z-club-slides.vercel.app/s/2026-12-19-host-guide?p=1)，分「給學習者」「給 host」兩段，各附操作教學。

## 本機預覽簡報

```bash
npm install
npm run dev            # 本機預覽
npx open-slide build   # 輸出到 dist/
```

## 給讀書會成員：用 Claude Code 做自己 host 的那場簡報

1. 接受 repo 邀請後 clone 下來：`git clone https://github.com/nissenyeh/fde-ai-agent-club.git`
2. `cd fde-ai-agent-club && npm install`
3. 在這個資料夾打開 Claude Code，跟它說「我要 host ○○模組的讀書會簡報」。
   `.claude/skills/agent-club-deck/` 這個 skill 會自動載入，裡面寫好了故事線、頁型、討論題的做法。
4. 素材先到模組地圖站挑：https://agent-club-modules.vercel.app
5. 做好的簡報放在 `slides/<日期>-<主題>/`，開新 branch 推上來就好。

## 結構

| 路徑 | 內容 |
|---|---|
| `slides/<YYYY-MM-DD>-l<NN>-<slug>/index.tsx` | 一場一份簡報，圖放同層 `assets/` |
| `slides/cs329z-template/` | **範本**：41 頁，用第 1 講當示範內容。新場次從這裡複製 |
| `themes/cs329z.md` | 主題：色票、字型、元件，全部取自課程網站的 CSS |
| `.claude/skills/agent-club-deck/` | 給 Claude Code 的做簡報流程（架構、內容偏好、截圖腳本） |
| `modules/` | 模組地圖網站 https://agent-club-modules.vercel.app 的原始碼：`python3 modules/build.py` 產 `modules/site/`，模組順序在 `build.py` 的 `PHASES`，經典論文在 `papers.py` |

## 範本有哪幾種頁

範本 45 頁，是第一場（讀 CS329Z 第 1 講〈Agent 是什麼〉）的完整簡報。故事線：只讀每頁標題就能讀成一段話。章節頁左邊是這場大綱，內文頁上方有議程列（`AgendaBar`）。

| 段落 | 頁 | 內容 |
|---|---|---|
| 開場 | 1–7 | 封面、今日目的、參與者、課程地圖、bohr wiki、今天讀什麼、暖身 |
| 講次介紹 | 8 | 原投影片封面＋講者＋四段大綱（`OUTLINE`） |
| 1 · Agent 的歷史 | 9–22 | Agent 定義 → 以前是專才（RNN／CNN）→ Transformer → 做大才發現新能力 → 大腦變通才 → 討論 → 會想（CoT）→ 會做（Act）→ ReAct → 零件 → 產品三代 → 討論 |
| 2 · Agent 的組成 | 23–28 | 五個零件 → 工程決定與壞法 → 記憶（OpenClaw 刪信事故）→ 工具（Toolformer 四個決定）→ 討論 |
| 3 · 複合式 AI 系統 | 29–36 | 三層工作 → workflow vs agent → 真實案例 → RAG → 工具呼叫 → MCP → 討論 |
| 4 · 五個難題 | 37–41 | 五個難題 → 可靠度 → 安全 → 討論 |
| 收尾 | 42–45 | 讀書會回饋 → 模組地圖 → 接下來要決定的事 → 下一個模組 |

簡報視覺沿用 CS329Z 課程網站的 Cardinal 紅導覽列、白底、石色區塊、Source Sans Pro；做法參考 Biz Sense 讀書會的簡報 repo（`edwithproduct/biz-sense`）。
