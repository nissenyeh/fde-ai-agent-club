---
name: agent-club-deck
description: |
  「FDE & AI agent 讀書會簡報」——做或改 FDE & AI agent 讀書會的每場簡報。讀書會一次讀一個主題（模組），
  主要素材從 Stanford CS329Z 或 CMU 11-768 挑，模組清單在 https://agent-club-modules.vercel.app 。
  open-slide 網頁簡報，放在這個 repo 的 `slides/<日期>-<slug>/index.tsx`，從 `slides/cs329z-template/` 複製；
  素材是 Stanford CS329Z 和 CMU 11-768 兩門課；視覺沿用 CS329Z 課程網站的配色（Cardinal 紅導覽列、白底、石色區塊、Source Sans Pro），
  但品牌一律寫「FDE & AI agent 讀書會」，提到素材時兩門課都要寫，不要只寫 Stanford。
  觸發詞：「讀書會簡報」「FDE & AI agent 讀書會簡報」「CS329Z 簡報」「做○○模組的簡報」「我要 host 下一場」
  「幫我加一頁」「這頁視覺化」「幫我出討論題」。
---

# FDE & AI agent 讀書會簡報

讀書會由成員輪流 host，一次一個模組（例如工具呼叫、記憶與技能、評估與基準）。
host 從模組地圖站挑主要素材（CS329Z 或 CMU），其他補充（論文、文章、實作）要事先丟給大家讀。
範本 `slides/cs329z-template/` 是第一場（CS329Z 第 1 講〈Agent 是什麼〉）的完整簡報，所有頁型和元件都在裡面。

下文的「host」指正在請 Claude 做簡報的那位成員；有疑問就問他。

## 0. 環境

- **開新簡報：** 複製 `slides/cs329z-template/` → `slides/<YYYY-MM-DD>-<slug>/`。
  改檔頭 `LECTURE`（講次、標題、中文短名、日期、投影片網址），改 `OUTLINE`（這場的段落大綱），
  再改頁面和檔尾 `export default [...]`。用不到的範本頁直接從 export 清單拿掉。
- `npm install` → `npx open-slide build` → `dist/`；`npm run dev` 本機預覽。
- **截圖檢查（每改一頁都要）：** `NODE_PATH=$(npm root -g) node .claude/skills/agent-club-deck/scripts/shot.cjs ./dist /tmp/x <slide-id> 1 2 3`（1920×1080）。
  看三件事：字有沒有斷得很醜（標題最後一行只剩一兩個字就縮短）、頁尾上方是不是空一大片、有沒有超出頁面或被底部的卡片蓋住。
- **課程投影片轉圖：** `pdftoppm -f N -l N -r 120 -jpeg -singlefile lecture.pdf assets/<名稱>`；只要圖表時用 Pillow 裁切。
- **部署：** 用自己的 Vercel 帳號部署 `dist/`（`vercel.json` 要加 SPA rewrite：`{"rewrites":[{"source":"/(.*)","destination":"/index.html"}]}`），給網址帶頁碼：`…/s/<slide-id>?p=N`。
  頁碼一變動，簡報裡寫死的「第 N 頁」都要重查一次。

## 1. 先在對話裡定故事線，再做投影片

**只讀每頁標題，就要能讀成一段話。** 這是這份簡報最重要的規則。

1. 先讀完素材（投影片、bohr wiki 導讀、CMU 指定閱讀），在對話裡用文字列出每頁標題，host 說 OK 才動手。
2. 標題要接住上一頁：用「但」「轉機是」「於是」「做大後」這類連接，不要變成一串名詞。
3. 標題的主詞是這場的主題（例如 agent 的元件、設計取捨），論文和產品是例子，放內文或副標。
4. 段落用 `OutlineDivider`（章節頁）：左邊是這場的大綱（`OUTLINE`），目前這段標亮；右邊是這段的故事線，用「主題：一句話」的短句。
5. 一段超過三頁，內文頁上方加 `AgendaBar`（`<Pad agenda={X} step={N}>`），讓大家知道現在講到哪。

## 2. 給工程師的深度

判斷原則：**會影響你怎麼設計、怎麼除錯的，要懂；只跟模型怎麼訓練出來有關的，知道名字就好。**
檢驗標準：聽完之後，能判斷問題出在哪個元件、該調整哪一層設計。

- 模型內部原理（attention 的數學、CoT 為什麼有效）縮成一行補充，不單獨一頁。
- 抽象機制要用大家做過的事比喻：RNN＝閉書考靠一張便條、attention＝開書考翻回原文打分數。
- 課程沒講、但不懂會看不懂的觀念可以補（例如「每次呼叫模型都是全新的」），頁面上標「讀書會補充」。
- 「模型本身就會的」和「harness 可以設計的」要分清楚；工具呼叫是模型送出請求、harness 執行。

## 3. 每場架構

| 段落 | 頁 | 重點 |
|---|---|---|
| 開場 | 封面 → 今日目的 → 參與者（自我介紹）→ 課程地圖／素材介紹 → 今天讀什麼 → 暖身 | 暖身一題就好，從大家的工作出發（例：「你平時工作用什麼 AI？公司會開發什麼 AI 產品或工具嗎？」） |
| 講次介紹 | 原投影片封面＋講者＋這場大綱（`OUTLINE`） | 每段標「細讀／只讀結論」 |
| 正文 | 每段一張 `OutlineDivider`，接內文頁 | 見第 1、2 節；模組地圖站打 ★ 的段落和論文一定要放進簡報（清單在 `modules/stars.py`） |
| 討論 | **每段結尾一頁** `DiscussSet`（1–2 題，各附 2–3 個提示） | 題目要接這段剛講完的內容，問大家碰得到的事（工作、產業、理論都可以） |
| 收尾 | 這場重點回顧 → Check out → 下一個模組、誰 host | Check out：一人一句本日心得，用「I like ⋯⋯（今天喜歡的）」「I wish ⋯⋯（希望下次可以）」開頭 |

時間參考（總長約 100 分鐘，段落數照素材調整）：開場 10 分 → 每段「講重點 10–15 分＋討論 10–15 分」× 3 段 → Check out 10 分。講重點和討論大約各一半；這個安排和讀書會指南「一場怎麼排」那頁一致。

討論題規則：
- 工作經驗、商業產業、理論學術的角度都可以問，只要大家碰得到。
- 避免太深、大家沒碰過的題目（例如沒人訓練過模型，就不問「訓練模型要注意什麼」）；改成大家碰得到的角度（「公司要自己微調還是用現成模型，你會看什麼」）。
- 題目要放在剛講完相關內容的那一段；提到前面某頁時寫頁碼。
- 需要的話，在題目上方放一張對照表（例如「模型本身就會的 vs harness 可以設計的」），讓大家有東西可以指著講。

## 4. 內容偏好

- **標題要具體**：直接講主張，不寫口號；不寫「不是 X 而是 Y」。
- **一律視覺化**：條列改成流程、對照、格子、架構圖。課程投影片已經有的圖，**先放原圖**，旁邊再畫大字版。
- **原文要留**：引述、定義放 `Quote`（英文原句＋中譯）。
- **專有名詞第一次出現**用 `Term`：英文名＋一句白話。
- **數字照原文**，標頁碼；跟原稿不一樣時（例如百分比 vs 百分點）要在對話裡說明。示意例子標「示意，不是論文原題」。
- **不劇透下一頁**；過場話放講者備註。
- **紅色要有意義**：只給今天、主角、要判斷的步驟；平行項目同色。
- **來源寫在頁尾**：課程投影片標頁碼（連結帶 `#page=XX`）、論文附 arXiv 連結、讀書會自己整理的要標「讀書會整理」。
- 字級：1920 寬畫布上 ≥ 18px，內文 22–30px。

## 5. 素材從哪裡找

- **模組地圖：** https://agent-club-modules.vercel.app ，每個模組列出 CS329Z＋bohr wiki、CMU 11-768 的對應講次（拆好段落、附頁碼），以及經典論文，還有一鍵複製的讀書 prompt。
- **CS329Z 投影片：** `https://web.stanford.edu/class/cs329z/slides/lectureNN.pdf`
- **bohr wiki：** https://github.com/bohr109/cs329z-learning-notes （`lectures/` 導讀、`concepts/` 概念頁、`field-notes/` 實務案例）
- **CMU 11-768：** https://www.cmu-agents.com/#/schedule （投影片、錄影、指定閱讀）
- **經典論文：** 每個模組 1–3 篇，清單在 `modules/papers.py`（Semantic Scholar 引用數約 2,000 以上，另加 Anthropic 工程文章）
- **打 ★ 的內容一定要放進去：** 模組地圖站標 ★ 的段落和論文是必講，清單在 `modules/stars.py`。不管主要素材選 Stanford 還是 CMU，兩邊打星的都要放進簡報；列標題時先對一遍，在對話裡寫出每個 ★ 放在第幾頁。
- **讀書會社群（Notion）：** https://app.notion.com/p/FDE-x-Engineering-AI-Agent-4365440c5d698087a778ddf868a28fc8

## 5.5 主要素材是 CMU 時

- **CMU 沒有 bohr wiki 這種導讀。** 讀投影片和 CMU 指定閱讀；每講的段落和頁碼已經拆好在 `modules/cmu_units/<投影片檔名>.json`，每頁標題在 `modules/cmu_outline/`。
- **投影片網址：** 在 `modules/cmu_schedule.json`（每講的 slides、recording、readings）。
- **頁尾來源用 `CmuSrc`：** `<CmuSrc date="8/27" title="Tool Use" pdf="https://www.cmu-agents.com/slides/lecture-02-tool-use.pdf" p={14} />`；CS329Z 的用 `Src`。兩門課都引用時，兩個都放。
- **檔頭 `LECTURE`：** 照主要素材填；CMU 的講次用日期（例如 `8/27`），投影片網址填 CMU 的 PDF。
- **開場兩頁：** 「課程地圖」改放模組地圖（今天這個模組標紅），「今天讀什麼」列這場的主要素材、補充素材、建議先讀的經典論文（`modules/papers.py`）。
- **品牌：** 導覽列、頁尾、封面寫「FDE & AI agent 讀書會 · Stanford CS329Z × CMU 11-768」，不要只寫 Stanford。

## 6. 元件（都在範本 `index.tsx`）

`NavBar`（頂端紅條）、`AgendaBar`、`OutlineDivider`（章節頁）、`ThemeTag`、`Heading`、`Card`、`StoneCard`、`BlackCard`、`Num`、
`Quote`、`Term`、`Tag`、`DqTag`、`DiscussSet`（每段討論頁）、`Src`（CS329Z 來源）／`CmuSrc`（CMU 來源）／`PaperSrc`（論文來源）、`Footer`、`Flow`、`Chip`。
新頁照範本寫法：`const X: Page = () => …; X.transition = rise;`，再加進檔尾 `export default [...]`。
