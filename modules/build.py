"""FDE & AI agent 讀書會模組地圖：一次一個主題，左＝模組，中＝CS329Z＋bohr wiki，右＝CMU 11-768。

資料：
- cs329z_data/：CS329Z 課表、bohr wiki 索引、每講單元、中文標題（從 CS329Z 課綱站複製）
- cmu_schedule.json（cmu-agents.com/#/schedule 2026-12-19 擷取）
輸出 site/index.html
"""
import json, html, os, re
from papers import PAPERS
from stars import STARS

HERE = os.path.dirname(os.path.abspath(__file__))
os.chdir(HERE)
SY = os.path.join(HERE, 'cs329z_data')
e = html.escape
S = json.load(open(f'{SY}/schedule.json'))
W = json.load(open(f'{SY}/wiki.json'))
CMU = json.load(open('cmu_schedule.json'))

# CS329Z 中文標題（從課綱站整理來的）
_T = json.load(open(f'{SY}/titles_zh.json'))
ZH = {int(k): tuple(v) for k, v in _T['ZH'].items()}
WZ = {int(k): v for k, v in _T['WZ'].items()}
CZ = _T['CZ']

GH = 'https://github.com/bohr109/cs329z-learning-notes/blob/main/'
lec, CS = 0, {}
for o in S:
    if 'No Class' in o['title'] or 'Demo Day' in o['title']:
        continue
    lec += 1
    CS[lec] = o

CMUBY = {d['title'].split(':')[-1].strip() if False else d['title']: d for d in CMU}
def cmu(prefix):
    for d in CMU:
        if d['title'].startswith(prefix):
            return d
    raise KeyError(prefix)

# ── 模組（三期）：title、這個模組在回答什麼、CS329Z 講次、CMU 講題前綴 ──
PHASES = [
    ('基礎零件', '每個 agent 都會用到', '讀完就有「做一個 agent 並驗收」的完整能力', [
        ('Agent 入門與迴圈', 'agent 是什麼？「想 → 做 → 看」的迴圈怎麼來的？', [1], ['Course Overview']),
        ('工具呼叫', '模型怎麼「做」事？工具說明怎麼寫、出錯怎麼查？', [4], ['Agent Capabilities 1']),
        ('LLM 與 context 管理', '工具結果放在哪？context 放不下、太貴、太長時怎麼辦？', [2], ['Agent Capabilities 2']),
        ('檢索：從固定 RAG 到讓 agent 自己搜', '外部資料怎麼放進 context？先查一次，還是讓 agent 在迴圈裡自己搜？', [3], []),
        ('記憶與技能', '這次看不到的、上次學到的，要存什麼、怎麼放回 context？', [7], ['Agent Capabilities 3']),
        ('規劃與任務拆解', '很多步的任務怎麼排？每步交給模型，還是程式碼先排好？', [6], ['Agent Capabilities 4']),
        ('框架、harness 與編排', '零件怎麼組成系統？同一個模型換 harness 為什麼結果不同？', [5], ['Frameworks 1', 'Frameworks 2']),
        ('評估與基準', '組好的 agent 好不好？要看到什麼才敢上線？', [10, 13, 15, 16], ['How to Trust Your AI Agents']),
        ('安全與監控', 'agent 真的會動手：權限給多大、出事怎麼發現？', [17], ['Safety 1', 'Safety 2']),
    ]),
    ('應用場景', '看你做哪一種 agent', '把基礎零件套到真實領域', [
        ('寫程式的 agent', '大家最熟的 agent：架構怎麼長、怎麼評？', [18], ['Domains 1', 'Lessons in Building a Coding Agent']),
        ('操作電腦、網頁的 agent', '看螢幕、點按鈕的 agent 卡在哪？', [], ['Computer Use Agents']),
        ('深度研究 agent', '一直搜、一直讀，什麼時候該停、怎麼引用？', [], ['Domains 3']),
        ('多代理人', '什麼時候該用好幾個 agent？它們怎麼分工、為什麼會失敗？', [8], ['Interaction 1']),
        ('人機協作、主動幫忙', 'agent 什麼時候該主動、什麼時候該等人？對工作有什麼影響？', [19], ['Agents and the Future of Work', 'Interaction 2']),
    ]),
    ('訓練模型', '要自己調模型時才需要', '微調、強化學習、訓練資料', [
        ('推論時搜尋、多試幾次', '同一題多試幾次、挑最好的，能換到多少？', [], ['Search 1', 'Search 2']),
        ('Agent 需要的資料', '要訓練 agent，資料從哪來、怎麼挑？', [11, 12], ['Training 1']),
        ('微調與強化學習', '什麼時候該調權重？SFT、RL 怎麼做？', [9], ['Training 2', 'Training 3', 'Training 4']),
    ]),
]

def mon(d):
    mm = {'Aug': 8, 'Sep': 9, 'Oct': 10, 'Nov': 11, 'Dec': 12}
    p = d.replace(',', '').split()
    return f'{mm[p[1]]}/{p[2]}'

def cs_block(n):
    o = CS[n]; zt, zd = ZH[n]
    pdf = f'https://web.stanford.edu/class/cs329z/slides/{o["slides"]}.pdf' if o['slides'] else None
    links = []
    links.append(f'<a href="{pdf}">投影片</a>' if pdf else '<span class="muted">無投影片</span>')
    if o.get('video'):
        links.append(f'<a href="{o["video"]}">錄影</a>')
    L = W['lectures'].get(str(n))
    main = L['main'] if L and L['main'] else None
    wiki = ''
    if main:
        wiki = (f'<div class="wk"><span class="lbl w">bohr 導讀</span><a href="{GH}{main["path"]}">{e(main["title"])}</a>'
                f'<span class="min">{main["min"]} 分</span></div>')
    else:
        wiki = '<div class="wk muted">bohr wiki 沒有這講的導讀</div>'
    # 這講拆成哪幾段：照課綱站 units/（只列內容單元，跳過課務頁）
    up = f'{SY}/units/lecture{n:02d}.json'
    if os.path.exists(up):
        U = json.load(open(up))
        items = []
        for ui, u in enumerate(U['units']):
            if u['kind'] != 'content':
                continue
            a, b = u['pages']
            st = STAR if starred(f'L{n:02d}#{ui}') else ''
            pg = f'<a class="pg" href="{pdf}#page={a}">p.{a}–{b}</a>' if pdf else f'<span class="pg">p.{a}–{b}</span>'
            w = u.get('wiki')
            wl = ''
            if w and main and (w.get('file') in (None, main['path'])):
                wl = f'<a class="ga" href="{GH}{main["path"]}#{w["anchor"]}">導讀段落</a>'
            items.append(f'<li{" class=\"must\"" if st else ""}>{st}<span class="uz">{e(u["zh"])}</span>{pg}{wl}<div class="us">{e(u["slides"])}</div></li>')
        if items:
            wiki += f'<ol class="units">{"".join(items)}</ol>'
    return (f'<div class="src cs"><div class="sh"><span class="no">L{n:02d}</span><span class="st">{e(zt)}</span></div>'
            f'<div class="en">{e(o["title"])}</div><div class="ln">{" · ".join(links)}</div>{wiki}</div>')


CUR = {'mod': None}

def starred(key):
    v = STARS.get(CUR['mod'], [])
    return v == 'ALL' or key in v

STAR = '<span class="star" title="必講：兩門課都有講，或是必講重點的基礎">★</span>'

def cmu_block(prefix):
    d = cmu(prefix)
    links = []
    for t, u in d.get('slides', []):
        links.append(f'<a href="{e(u)}">投影片</a>')
    for t, u in d.get('recording', []):
        links.append(f'<a href="{e(u)}">錄影</a>')
    if not links:
        links.append('<span class="muted">尚未公開投影片／錄影</span>')
    lect = f'<span class="min">講者 {e(d["lecturer"])}</span>' if d.get('lecturer') else ''
    rd = ''
    if d.get('readings'):
        rd = '<div class="rd"><span class="lbl c">指定閱讀</span>' + ' · '.join(f'<a href="{e(u)}">{e(t)}</a>' for t, u in d['readings']) + '</div>'
    ref = ''
    # 這講拆成哪幾段：cmu_units/<投影片檔名>.json（讀書會照投影片整理）
    if d.get('slides'):
        pdf = d['slides'][0][1]
        up = 'cmu_units/' + pdf.rsplit('/', 1)[1].replace('.pdf', '.json')
        if os.path.exists(up):
            U = json.load(open(up))
            items = []
            for ui, u in enumerate(U['units']):
                if u['kind'] != 'content':
                    continue
                a, b = u['pages']
                st = STAR if starred(f'{mon(d["date"])}#{ui}') else ''
                items.append(f'<li{" class=\"must\"" if st else ""}>{st}<span class="uz">{e(u["zh"])}</span><a class="pg c" href="{e(pdf)}#page={a}">p.{a}–{b}</a><div class="us">{e(u["slides"])}</div></li>')
            if items:
                ref += f'<ol class="units c">{"".join(items)}</ol>'
    return (f'<div class="src cmu"><div class="sh"><span class="no">{mon(d["date"])}</span><span class="st">{e(d["title"])}</span></div>'
            f'<div class="ln">{" · ".join(links)}{lect}</div>{rd}{ref}</div>')

EN = {'Agent 入門與迴圈': 'What Is an Agent', '工具呼叫': 'Tool Use', 'LLM 與 context 管理': 'LLMs & Context Management', '檢索：從固定 RAG 到讓 agent 自己搜': 'Retrieval & Agentic Search', '記憶與技能': 'Memory & Skills', '規劃與任務拆解': 'Planning & Decomposition', '框架、harness 與編排': 'Frameworks & Harnesses', '評估與基準': 'Evaluation & Benchmarks', '安全與監控': 'Safety & Monitoring', '寫程式的 agent': 'Coding Agents', '操作電腦、網頁的 agent': 'Computer-Use Agents', '深度研究 agent': 'Deep Research Agents', '多代理人': 'Multi-Agent Systems', '人機協作、主動幫忙': 'Human-Agent Interaction', '推論時搜尋、多試幾次': 'Inference-Time Search', 'Agent 需要的資料': 'Data for Agents', '微調與強化學習': 'Fine-Tuning & RL'}

RAW = 'https://raw.githubusercontent.com/bohr109/cs329z-learning-notes/main/'

def units_cs(n):
    up = f'{SY}/units/lecture{n:02d}.json'
    return [(i, u) for i, u in enumerate(json.load(open(up))['units']) if u['kind'] == 'content'] if os.path.exists(up) else []

def units_cmu(pfx):
    d = cmu(pfx)
    if not d.get('slides'):
        return d, None, []
    pdf = d['slides'][0][1]
    up = 'cmu_units/' + pdf.rsplit('/', 1)[1].replace('.pdf', '.json')
    U = [(i, u) for i, u in enumerate(json.load(open(up))['units']) if u['kind'] == 'content'] if os.path.exists(up) else []
    return d, pdf, U

def make_prompt(title, q, csn, cmup, plist):
    L = []
    L.append('你是我的讀書夥伴，陪我準備 FDE & AI agent 讀書會。請全程用繁體中文和我對話，技術名詞保留英文。')
    L.append('')
    L.append(f'【這次的模組】{title}')
    L.append(f'要討論的問題：{q}')
    L.append('')
    both = bool(csn) and bool(cmup)
    L.append('【教材】這個模組有兩門課可以讀。這次 host 會指定一份當主要素材，另一份當補充。請先打開以下教材：' if both else '【教材】請先打開以下教材：')
    k = 0
    for n in csn:
        o = CS[n]
        pdf = f'https://web.stanford.edu/class/cs329z/slides/{o["slides"]}.pdf' if o['slides'] else None
        W1 = W['lectures'].get(str(n))
        main = W1['main']['path'] if W1 and W1['main'] else None
        L.append(f'■ Stanford CS329Z 第 {n} 講〈{ZH[n][0]}〉')
        if pdf: L.append(f'  投影片：{pdf}')
        if main: L.append(f'  bohr wiki 導讀：{RAW}{main}')
        for ui, u in units_cs(n):
            k += 1
            mk = '★' if starred(f'L{n:02d}#{ui}') else ''
            a, b = u['pages']
            w = u.get('wiki')
            hd = re.sub(r'\s*\((PDF )?pages? [^)]*\)\s*$', '', w['heading']).strip() if w else ''
            wl = f'｜導讀〈{hd}〉' if w and (w.get('file') in (None, main)) else ''
            L.append(f'  {k}. {mk}{u["zh"]}｜p.{a}–{b}{wl}')
    for pfx in cmup:
        d, pdf, U = units_cmu(pfx)
        L.append(f'■ CMU 11-768 {mon(d["date"])}〈{d["title"]}〉')
        if pdf: L.append(f'  投影片：{pdf}')
        else: L.append('  （這講還沒公開投影片，跳過）')
        if d.get('readings'):
            L.append('  CMU 指定閱讀：' + '、'.join(t for t, u in d['readings']))
        for ui, u in U:
            k += 1
            a, b = u['pages']
            mk = '★' if starred(f'{mon(d["date"])}#{ui}') else ''
            L.append(f'  {k}. {mk}{u["zh"]}｜p.{a}–{b}')
    if plist:
        L.append('■ 可以搭配讀的經典論文和文章（選讀）')
        for t, y, u, pos, kind in plist:
            L.append(f'  - {"★" if starred("PAPER:" + t) else ""}{t}（{y}）：{u}')
    L.append('')
    if STARS.get(title):
        L.append('標 ★ 的單元和論文是必講重點，請一定要帶到；沒標的時間不夠可以略讀。')
        L.append('')
    if both:
        L.append('【開始前】先問我：這次 host 指定的主要素材是 CS329Z 還是 CMU？我回答之後，只照那一份的單元順序帶讀；另一份只在跟主題直接相關時，拿來對照補充。')
        L.append('')
    L.append('【帶讀方式】一次只帶一個單元：')
    L.append('1. 先問我對這個單元的主題已經知道什麼，等我回答。')
    L.append('2. 用 3–5 個重點講這個單元，每個重點都要標出處：投影片頁碼（p.xx）或導讀段落名稱。舉一個具體例子，最好是工程師工作上會遇到的。')
    L.append('3. bohr wiki 導讀裡標「Practical extension」或「Connection to practice」的內容，是 wiki 作者補充的，不是課上講的。講到時請說明。')
    L.append('4. 問我一題檢查理解的問題。先讓我回答，再給回饋，不要先給答案。')
    L.append('5. 我說「下一個」才進下一個單元。')
    L.append('')
    L.append('【規則】只根據上面的教材回答。教材沒寫的，直接說沒寫，不要自己補。打不開某份教材時，馬上告訴我。')
    L.append('')
    L.append('【結尾】讀完後請幫我整理：')
    L.append('- 每個單元一句話重點')
    L.append(f'- 我對「{q}」這個問題的回答，用三句話寫下來')
    L.append('- 我答得不好的地方')
    L.append('- 2 個我想帶去讀書會討論、跟工作有關的問題')
    L.append('')
    L.append('先問我主要素材是哪一份。' if both else '先從單元 1 開始，問我第一個問題。')
    return '\n'.join(L)

rows, k = [], 0
ov_cols = {'基礎零件': [], 'rest': []}

def chips_cs(csn):
    return ''.join(f'<span class="ch cs">L{n:02d}</span>' for n in csn) or '<span class="dash">—</span>'

def chips_cmu(cmup):
    return ''.join(f'<span class="ch cm">{mon(cmu(p)["date"])}</span>' for p in cmup) or '<span class="dash">—</span>'

def ov_cs(csn):
    return ''.join(f'<div class="ol"><b>L{n:02d}</b>{e(ZH[n][0])}</div>' for n in csn) or '<div class="ol dash">沒有專講</div>'

def ov_cmu(cmup):
    out = []
    for pfx in cmup:
        d = cmu(pfx)
        short = d['title'].split(': ', 1)[-1]
        out.append(f'<div class="ol"><b>{mon(d["date"])}</b>{e(short)}</div>')
    return ''.join(out) or '<div class="ol dash">沒有專講</div>'

for pi, (ph, sub, why, mods) in enumerate(PHASES, 1):
    rows.append(f'<section class="phgrp"><div class="phase"><span class="pno">{pi}</span><b>{ph}</b><span>{sub}</span><small>{why}</small></div><div class="plist">')
    ov_rows = []
    for title, q, csn, cmup in mods:
        k += 1
        CUR['mod'] = title
        mid = ''.join(cs_block(n) for n in csn) or '<div class="none">CS329Z 沒有專講</div>'
        right = ''.join(cmu_block(p) for p in cmup) or '<div class="none">CMU 沒有專講</div>'
        plist = PAPERS.get(title, [])
        pp = ''.join(
            f'<div class="pp{" must" if starred("PAPER:" + t) else ""}">{STAR if starred("PAPER:" + t) else ""}{"<span class=\"lbl b\">Anthropic 文章</span>" if kind == "blog" else ""}<a href="{e(u)}">{e(t)}</a><span class="min">{y}</span><div class="pos">{e(pos)}</div></div>'
            for t, y, u, pos, kind in plist) or '<div class="none">這個主題還沒有公認的經典</div>'
        npap = len(plist)
        rows.append(
            f'<details class="mod" id="m{k}"><summary class="ms"><span class="mn">{k:02d}</span>'
            f'<span class="mtq"><span class="mt">{e(title)}<small>{e(EN[title])}</small></span><span class="mq">{e(q)}</span></span>'
            f'<span class="msrc"><span class="sl cs"><i>CS329Z</i><span class="chs">{chips_cs(csn)}</span></span><span class="sl cm"><i>CMU</i><span class="chs">{chips_cmu(cmup)}</span></span>'
            f'<span class="sl pa"><i>論文</i><span class="np">{npap or "—"}</span></span></span><span class="car" aria-hidden="true"></span></summary>'
            f'<div class="mpb"><button type="button" class="openp" data-l="{k}" data-t="{k:02d} {e(title)}">讀書 prompt</button>'
            f'<span>貼到 Claude 或 ChatGPT，AI 會一個單元一個單元帶你讀</span><pre class="psrc" id="prompt-{k}" hidden>{e(make_prompt(title, q, csn, cmup, plist))}</pre></div>'
            f'<div class="mb"><div class="mc"><div class="colh">Stanford CS329Z ＋ bohr wiki 導讀</div>{mid}</div>'
            f'<div class="mr"><div class="colh">CMU 11-768 AI Agents</div>{right}</div>'
            f'<div class="mp"><div class="colh">經典論文・Anthropic 文章</div>{pp}</div></div></details>')
        ov_rows.append(
            f'<a class="or" href="#m{k}"><span class="on">{k:02d}</span><span class="ot"><b>{e(title)}</b><small>{e(EN[title])}</small></span>'
            f'<span class="oc cs">{ov_cs(csn)}</span><span class="oc cm">{ov_cmu(cmup)}</span></a>')
    rows.append('</div></section>')
    grp = f'<div class="og"><div class="ogh"><div class="ogt"><span class="pno">{pi}</span><b>{ph}</b></div><small>{sub}</small></div><div class="ogr">{"".join(ov_rows)}</div></div>'
    ov_cols['基礎零件' if ph == '基礎零件' else 'rest'].append(grp)

ohead = '<div class="ohd"><span>主題</span><span></span><span>模組</span><span class="cs">CS329Z</span><span class="cm">CMU 11-768</span></div>'
overview = ''.join(f'<div class="ocol">{ohead}{"".join(v)}</div>' for v in ov_cols.values())

tpl = open('page.tpl.html').read()
out = tpl.replace('{{ROWS}}', '\n'.join(rows)).replace('{{NMOD}}', str(k)).replace('{{OVERVIEW}}', overview)
os.makedirs('site', exist_ok=True)
open('site/index.html', 'w').write(out)
print('ok', k, 'modules')
