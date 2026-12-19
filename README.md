# Agent 讀書會

讀 Stanford **CS 329Z: Engineering AI Agents**（Fall 2026，https://cs329z.stanford.edu/）的讀書會，每場一份 open-slide 網頁簡報。
做法照 Biz Sense 讀書會的簡報 repo（`edwithproduct/biz-sense`），視覺照課程網站：Cardinal 紅導覽列、白底、石色區塊、Source Sans Pro。

```bash
npm install
npm run dev            # 本機預覽
npx open-slide build   # 輸出到 dist/
```

## 預覽

https://cs329z-club-slides.vercel.app （Vercel，公開）
範本：`/s/cs329z-template?p=1`

## 給讀書會成員：用 Claude Code 做自己 host 的那場簡報

1. 接受 repo 邀請後 clone 下來：`git clone https://github.com/nissenyeh/agent-club.git`
2. `cd agent-club && npm install`
3. 在這個資料夾打開 Claude Code，跟它說「我要 host ○○模組的讀書會簡報」。
   `.claude/skills/cs329z-deck/` 這個 skill 會自動載入，裡面寫好了故事線、頁型、討論題的做法。
4. 素材先到模組地圖站挑：https://agent-club-modules.vercel.app
5. 做好的簡報放在 `slides/<日期>-<主題>/`，開新 branch 推上來就好。

## 結構

| 路徑 | 內容 |
|---|---|
| `slides/<YYYY-MM-DD>-l<NN>-<slug>/index.tsx` | 一場一份簡報，圖放同層 `assets/` |
| `slides/cs329z-template/` | **範本**：41 頁，用第 1 講當示範內容。新場次從這裡複製 |
| `themes/cs329z.md` | 主題：色票、字型、元件，全部取自課程網站的 CSS |
| `.claude/skills/cs329z-deck/` | 給 Claude Code 的做簡報流程（架構、內容偏好、截圖腳本） |
| `modules/` | 模組地圖網站 https://agent-club-modules.vercel.app 的原始碼：`python3 modules/build.py` 產 `modules/site/`，模組順序在 `build.py` 的 `PHASES`，經典論文在 `papers.py` |

## 範本有哪幾種頁

範本 41 頁，第 1 講當示範內容。故事線：只讀每頁標題就能讀成一段話。章節頁左邊是這講大綱，內文頁上方有議程列（`AgendaBar`）。

| 段落 | 頁 | 內容 |
|---|---|---|
| 開場 | 1–7 | 封面、參與者、課程地圖、bohr wiki、用 AI 學要小心、今天讀什麼、暖身 |
| 講次介紹 | 8 | 原投影片封面＋講者＋四段大綱（`OUTLINE`） |
| 1 · Agent 的歷史 | 9–24 | Agent 定義 → 以前是專才 → RNN／CNN → Transformer → 先放大再發現 → in-context learning → 讓它想（CoT）→ 讓它做（Act）→ ReAct → 前身 → 產品三代 |
| 2 · Agent 的組成 | 25–29 | 五個零件 → 每個零件的工程決定與壞法 → 記憶（含 OpenClaw 刪信事故）→ 工具（Toolformer 四個決定） |
| 3 · 複合式 AI 系統 | 30–36 | 三層工作 → workflow vs agent → 真實案例 → RAG → 工具呼叫 → MCP |
| 4 · 五個難題 | 37–40 | 五個難題 → 可靠度 → 安全（彈出視窗、PrivacyLens） |
| 收尾 | 45 | 下次讀什麼 |

每段結尾有一頁討論（`DiscussSet`，兩題各附提示）：第 25、31、39、44 頁。

## 教材

- 課程投影片：`https://web.stanford.edu/class/cs329z/slides/lectureNN.pdf`
- 社群筆記（導讀＋實務 field notes）：https://github.com/bohr109/cs329z-learning-notes
- 課綱地圖站（每講的讀書 prompt）：https://cs329z-syllabus-nissenyehs-projects.vercel.app
