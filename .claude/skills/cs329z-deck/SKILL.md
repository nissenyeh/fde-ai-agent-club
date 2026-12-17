---
name: cs329z-deck
description: |
  「CS329Z 讀書會簡報」——做或改 Stanford CS 329Z（Engineering AI Agents）讀書會的每場簡報。
  open-slide 網頁簡報，放在這個 repo 的 `slides/<日期>-l<NN>-<slug>/index.tsx`，從 `slides/cs329z-template/` 複製；
  視覺照課程網站（Cardinal 紅導覽列、白底、石色區塊、Source Sans Pro），架構照 Biz Sense 讀書會（暖身 → 講次介紹 → 正文 → 實務 → 討論）。
  觸發詞：「CS329Z 簡報」「Agent 讀書會簡報」「做第 N 講的簡報」「讀書會下一場」「幫我加一頁」「這頁視覺化」。
---

# CS329Z 讀書會簡報

主幹教材是 CS 329Z 的課堂投影片與影片；社群筆記 `bohr109/cs329z-learning-notes` 補兩樣東西：
每講的導讀（`lectures/`），以及別人在真實專案踩過的實務案例（`field-notes/`）。

## 0. 環境

- 新簡報：複製 `slides/cs329z-template/` → `slides/<YYYY-MM-DD>-l<NN>-<slug>/`。改檔頭 `LECTURE`（講次、英文標題、中文短名、網站上的 theme label、日期、投影片網址），
  再改頁面、改檔尾 `export default`。用不到的範本頁直接刪，不要留著空殼。
- `npm install` → `npx open-slide build` → `dist/`；`npm run dev` 本機預覽。
- 截圖：`NODE_PATH=$(npm root -g) node .claude/skills/cs329z-deck/scripts/shot.cjs ./dist /tmp/x <slide-id> 1 2 3`（1920×1080 播放模式）。
  每改一頁就看圖：字有沒有斷得很醜、頁尾上方是不是空一大片（超過約 150px 就放大字或圖）、有沒有超出頁面。
- 課堂投影片轉圖：`pdftoppm -f N -l N -r 120 -jpeg -singlefile lectureNN.pdf assets/lNN-pN`；只要圖表時用 Pillow 裁切。
- 部署（Vercel，公開）：
  ```bash
  cd dist && echo '{"rewrites":[{"source":"/(.*)","destination":"/index.html"}]}' > vercel.json \
    && rm -rf .vercel && vercel link --yes --project cs329z-club-slides >/dev/null && vercel deploy --yes
  ```
  正式網址 `https://cs329z-club-slides.vercel.app`（公開，2026-12-17 主持人同意；專案已關掉 Vercel 登入保護）：`vercel deploy --prod --yes`。
  給網址一律帶頁碼：`…/s/<slide-id>?p=N`。

## 1. 每場架構

| 段落 | 頁 | 重點 |
|---|---|---|
| 開場 | 封面 | 不寫日期（分組不同天），寫「第 N 講」；標題講這講的核心主張 |
| 開場 | 課程地圖 | 整學期課表按網站主題分組，今天那講自動標紅（照 `LECTURE.n`）；不用改，只在課表變動時改 `TERM` |
| 開場 | bohr wiki 介紹 | 每期第一場才放；數字（講數、篇數、star、貢獻者）每期重數一次，截圖用 Playwright 重拍 |
| 開場 | 今天讀什麼 | 照課程網站 Schedule 表格：今天那列石色底＋左紅條，之後的講次灰字 |
| 暖身 | 討論頁 | 只放主持人給的題目；兩個候選就都放 |
| 講次介紹 | 原投影片封面＋講者大頭照＋「這講在講什麼」4–6 點 | 每點標「細讀／只看時間軸／只讀結論」 |
| 正文 | 每個 Part 一張 `SectionDivider`，接概念頁 | 見第 2 節 |
| 實務 | field note 一頁：改之前 → 改之後＋帶走的問題 | 從 `field-notes/` 挑跟這講有關的，頁尾寫檔名和作者 |
| 討論 | `Discuss` 頁，每 Part 一題 | 題目要能連到成員自己的工作 |
| 收尾 | 下次讀什麼 | 附課綱地圖站的讀書 prompt |

## 2. 內容偏好

- **標題要具體**：直接講主張（「Workflow 和 Agent 差在：步驟由誰決定」），不寫口號。
- **一律視覺化**：條列改成流程、對照、格子、架構圖。課堂投影片已經有的圖，**先放原圖**（縮圖或裁切），旁邊再畫大字版。
- **原文要留**：引述、定義放 `Quote`（英文原句＋中譯）。
- **專有名詞第一次出現**用 `Term`：英文名＋一句白話（可以加比喻）。
- **數字**：照投影片或原論文，標頁碼；從圖上讀的數字要寫「約」，p 值照抄。
- **不劇透下一頁**；過場話放講者備註。
- **紅色要有意義**：只給今天、主角、要判斷的步驟；平行項目同色。
- 來源一律寫在頁尾：`來源：CS329Z 第 N 講投影片 pXX · 原始投影片`（連結帶 `#page=XX`）。
- 字級：1920 寬畫布上 ≥ 20px，內文 24–32px。

## 3. 視覺規格

見 `themes/cs329z.md`。元件都在範本 `index.tsx` 裡：
`NavBar`（頂端紅條，`nav` 指定這頁屬於哪一段）、`AgendaBar`（章節議程列：一個 Part 超過三頁就加，`<Pad agenda={HIST} step={N}>`，章節頁也列出同一份清單，讓大家不迷失故事線）、`ThemeTag`、`Heading`、`Card`、`StoneCard`、`BlackCard`、`Num`、`MatLinks`、`Avatar`、
`Quote`、`Term`、`Tag`、`DqTag`、`Hint`、`Src`、`Footer`、`SectionDivider`、`Discuss`、`Chip`、`Flow`。
新頁照範本寫法：`const X: Page = () => …; X.transition = rise;`，再加進檔尾 `export default [...]`。
