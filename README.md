# CS329Z 讀書會簡報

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

## 結構

| 路徑 | 內容 |
|---|---|
| `slides/<YYYY-MM-DD>-l<NN>-<slug>/index.tsx` | 一場一份簡報，圖放同層 `assets/` |
| `slides/cs329z-template/` | **範本**：24 頁，用第 1 講當示範內容。新場次從這裡複製 |
| `themes/cs329z.md` | 主題：色票、字型、元件，全部取自課程網站的 CSS |
| `.claude/skills/cs329z-deck/` | 給 Claude Code 的做簡報流程（架構、內容偏好、截圖腳本） |

## 範本有哪幾種頁

| # | 頁型 | 元件／寫法 |
|---|---|---|
| 1 | 封面（紅底反轉） | `Cover` |
| 2 | 課程地圖：整學期 19 講＋期末，按網站主題分組，今天那講標紅 | `CourseMap`（資料在 `TERM`） |
| 3 | 教材介紹：bohr wiki（repo 截圖＋裡面有什麼＋讀書會怎麼用） | `BohrWiki` |
| 4 | 今天讀什麼（照網站 Schedule 表格） | `Schedule` |
| 5 | 暖身討論 | `WarmUp` |
| 6 | 講次介紹：原投影片封面＋講者＋這講在講什麼 | `LectureIntro`、`Avatar` |
| 7 | 章節頁：左邊這講大綱（目前這段標亮），右邊標題取自講次介紹頁的大綱＋這段的順序 | `OutlineDivider`（大綱在 `OUTLINE`） |
| 8 | 背景：先發現、再解釋（兩條流程對照）；第 8–13 頁上方有議程列 | `HistBackground`、`AgendaBar` |
| 9 | CoT：一般 prompt vs CoT prompt 對照（示意例子） | `CoT`、`PromptBox` |
| 10 | CoT 為什麼有效：產線比喻圖 | `CoTWhy` |
| 11 | 另一條路線：三篇研究＋「會想 × 會做」2×2 | `ActLine` |
| 12 | ReAct 做法：想／做／看執行紀錄＋原投影片 | `ReActLoop` |
| 13 | ReAct 結果與影響：三個數字＋原投影片時間軸 | `ReActResult` |
| 14 | 章節頁（第 2 段） | `OutlineDivider` |
| 15 | 架構圖：重畫成大字版＋原投影片縮圖＋原文 | `Components`、`Quote`、`Term` |
| 16 | 章節頁（第 3 段） | `OutlineDivider` |
| 17 | 流程：步驟卡＋例子 | `ToolCall` |
| 18 | 對照：A vs B | `WorkflowVsAgent` |
| 19 | 數據：關鍵數字＋原始圖表 | `SkillsErode` |
| 20 | 實務案例：社群 field note | `FieldNote`、`Flow` |
| 21 | 章節頁（第 4 段） | `OutlineDivider` |
| 22 | 格子：N 個並列概念 | `Challenges` |
| 23 | 討論 | `Discuss` |
| 24 | 收尾：下次讀什麼 | `Close` |

## 教材

- 課程投影片：`https://web.stanford.edu/class/cs329z/slides/lectureNN.pdf`
- 社群筆記（導讀＋實務 field notes）：https://github.com/bohr109/cs329z-learning-notes
- 課綱地圖站（每講的讀書 prompt）：https://cs329z-syllabus-nissenyehs-projects.vercel.app
