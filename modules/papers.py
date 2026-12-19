# 每個模組搭配的經典／有影響力的論文，加上常被引用的 Anthropic 工程文章
# (標題, 年份, 連結, 在這個領域的定位, 種類)
# 種類：paper＝論文（Semantic Scholar 引用數約 2,000 以上，2026-12-19 查）；blog＝Anthropic 工程文章
# 引用數不到或太新的（CodeAct、BrowseComp、SWE-smith、PrivacyLens、彈出視窗攻擊）不放
AX = 'https://arxiv.org/abs/'
AN = 'https://www.anthropic.com/engineering/'
PAPERS = {
    'Agent 入門與迴圈': [
        ('ReAct', 2022, AX + '2210.03629', '把「想」和「做」交錯成迴圈的起點，今天 LLM agent 的基本骨架', 'paper'),
        ('Chain-of-Thought Prompting', 2022, AX + '2201.11903', '最早系統性證明「先寫推理再回答」能讓大模型變準，ReAct 的前身', 'paper'),
    ],
    '工具呼叫': [
        ('Toolformer', 2023, AX + '2302.04761', '讓模型自己學會何時叫工具、填什麼參數，工具呼叫訓練的代表作', 'paper'),
        ('Gorilla', 2023, AX + '2305.15334', '最早處理「上千個 API 要挑對哪一個」的問題，也帶出工具呼叫的評測榜', 'paper'),
        ('Introducing the Model Context Protocol', 2024, 'https://www.anthropic.com/news/model-context-protocol', 'MCP 的發表文，工具接到各家 AI 的共同規格從這裡開始', 'blog'),
        ('Writing effective tools for AI agents', 2025, AN + 'writing-tools-for-agents', '工具說明、回傳格式怎麼寫才好用的實務指南', 'blog'),
    ],
    'LLM 與 context 管理': [
        ('Lost in the Middle', 2023, AX + '2307.03172', '證明 context 放得下不代表用得上：資訊放在中間最容易被忽略，context 管理的經典警告', 'paper'),
        ('Effective context engineering for AI agents', 2025, AN + 'effective-context-engineering-for-ai-agents', '讓「context engineering」這個說法普及的文章：每一輪該放什麼進 context', 'blog'),
    ],
    '檢索：從固定 RAG 到讓 agent 自己搜': [
        ('Retrieval-Augmented Generation', 2020, AX + '2005.11401', '「RAG」這個名字的出處，先查再答的原型', 'paper'),
        ('Self-RAG', 2023, AX + '2310.11511', '讓模型自己決定要不要查、查到的能不能用，從固定流程走向 agentic 檢索', 'paper'),
    ],
    '記憶與技能': [
        ('Generative Agents', 2023, AX + '2304.03442', '史丹佛小鎮實驗，提出記憶流和「最近、重要、相關」的取回方式，agent 記憶的經典設計', 'paper'),
        ('MemGPT', 2023, AX + '2310.08560', '把 context 當記憶體、外部儲存當硬碟分層管理，長期記憶系統的代表', 'paper'),
        ('Voyager', 2023, AX + '2305.16291', '把驗證過的做法存成程式碼技能庫，「技能」這個概念的代表作', 'paper'),
    ],
    '規劃與任務拆解': [
        ('Least-to-Most Prompting', 2022, AX + '2205.10625', '把難題拆成由易到難的小題依序解，任務拆解的早期代表', 'paper'),
        ('Reflexion', 2023, AX + '2303.11366', '失敗後用文字寫下教訓、下次帶著再試，自我反省類方法的起點', 'paper'),
    ],
    '框架、harness 與編排': [
        ('Building effective agents', 2024, AN + 'building-effective-agents', '業界最常被引用的設計指南：先用簡單 workflow，真的需要才上 agent', 'blog'),
        ('AutoGen', 2023, AX + '2308.08155', 'Microsoft 的多 agent 對話框架，早期最多人用的 agent 框架之一', 'paper'),
    ],
    '評估與基準': [
        ('SWE-bench', 2023, AX + '2310.06770', '用真實 GitHub issue 評 coding agent，成為最常被引用的 agent 基準', 'paper'),
        ('τ-bench', 2024, AX + '2406.12045', '評 agent 一邊跟使用者對話、一邊照規則用工具，提出看重穩定度的 pass^k', 'paper'),
        ('Demystifying evals for AI agents', 2026, AN + 'demystifying-evals-for-ai-agents', '怎麼從零開始替 agent 建評估的實務路線', 'blog'),
    ],
    '安全與監控': [
        ("Not What You've Signed Up For", 2023, AX + '2302.12173', '最早系統性提出「間接 prompt injection」：攻擊藏在 agent 讀到的網頁和文件裡', 'paper'),
    ],
    '寫程式的 agent': [
        ('SWE-agent', 2024, AX + '2405.15793', '提出 agent-computer interface：替 agent 設計專用介面，比換更強的模型還有效', 'paper'),
    ],
    '操作電腦、網頁的 agent': [
        ('WebArena', 2023, AX + '2307.13854', '第一個可重現的真實網站環境，網頁 agent 評測的標準場地', 'paper'),
        ('OSWorld', 2024, AX + '2404.07972', '把評測從網頁擴到整台電腦桌面，電腦操作 agent 的主要基準', 'paper'),
    ],
    '深度研究 agent': [
        ('How we built our multi-agent research system', 2025, AN + 'multi-agent-research-system', 'Claude 研究功能的架構拆解：主 agent 派工、子 agent 平行搜尋', 'blog'),
    ],
    '多代理人': [
        ('Multiagent Debate', 2023, AX + '2305.14325', '讓幾個模型互相挑錯、多輪修正，多代理人提升推理的代表作', 'paper'),
    ],
    '人機協作、主動幫忙': [
        ('Guidelines for Human-AI Interaction', 2019, 'https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/', 'Microsoft 的 18 條人機互動設計準則，AI 產品設計最常引用的參考', 'paper'),
    ],
    '推論時搜尋、多試幾次': [
        ('Tree of Thoughts', 2023, AX + '2305.10601', '把推理變成樹狀搜尋、可以回頭換路，推論時搜尋的代表作', 'paper'),
    ],
    'Agent 需要的資料': [
        ('Self-Instruct', 2022, AX + '2212.10560', '讓模型自己生成訓練指令，合成訓練資料的經典起點', 'paper'),
    ],
    '微調與強化學習': [
        ('InstructGPT', 2022, AX + '2203.02155', '用人類回饋做 RLHF，讓模型聽得懂指令，ChatGPT 的技術起點', 'paper'),
        ('DeepSeekMath', 2024, AX + '2402.03300', '提出 GRPO，省掉 critic 模型的強化學習方法，之後被大量採用', 'paper'),
        ('DeepSeek-R1', 2025, AX + '2501.12948', '只靠強化學習就讓模型學會長推理，推理模型訓練的里程碑', 'paper'),
    ],
}
