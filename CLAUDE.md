# FDE & AI agent 讀書會 repo

做或改讀書會簡報時，先讀 `.claude/skills/agent-club-deck/SKILL.md`（流程、整份架構、內容偏好）和 `themes/cs329z.md`（視覺規格）。

- 新場次：複製 `slides/cs329z-template/` 成 `slides/<YYYY-MM-DD>-l<NN>-<slug>/`，改檔頭的 `LECTURE`、各頁內容和檔尾 `export default` 清單；`meta.createdAt` 改成當天。
- 範本本身只在「改共用元件或新增頁型」時才動，改完記得把 README 的頁型表一起更新。
- 每改一頁就 build＋截圖親眼看（`.claude/skills/agent-club-deck/scripts/shot.cjs`）。
- commit 訊息英文一句。
