import type { DesignSystem, Page, SlideMeta, SlideTransition } from '@open-slide/core';
import { useSlidePageNumber } from '@open-slide/core';
import ssp300 from './assets/source-sans-pro-300.woff2';
import ssp400 from './assets/source-sans-pro-400.woff2';
import ssp600 from './assets/source-sans-pro-600.woff2';
import ssp700 from './assets/source-sans-pro-700.woff2';
import tut1 from './assets/tut-1.jpg';
import tut2 from './assets/tut-2.jpg';

// ── 這份是範本：第 1 講的內容只是示範。新場次複製整個資料夾，改 LECTURE、頁面內容與 export 清單 ──

const LECTURE = {
  n: 0,
  en: 'Host Guide',
  zh: '讀書會指南',
  theme: 'HOST GUIDE',
  date: '2026/12/19',
  slides: 'https://agent-club-modules.vercel.app',
  notes: '',
};
const slideUrl = (p: number) => `${LECTURE.slides}#page=${p}`;

export const design: DesignSystem = {
  palette: {
    bg: '#FFFFFF',
    text: '#333333',
    accent: '#8C1515',
  },
  fonts: {
    display: '"Source Sans Pro", "Noto Sans CJK TC", "PingFang TC", "Microsoft JhengHei", sans-serif',
    body: '"Source Sans Pro", "Noto Sans CJK TC", "PingFang TC", "Microsoft JhengHei", sans-serif',
  },
  typeScale: {
    hero: 104,
    body: 32,
  },
  radius: 6,
};

// 色票照課程網站 main.css（見 themes/cs329z.md）
const c = {
  bg: '#FFFFFF',
  stone: '#F7F6F1',
  head: '#F5F5F5',
  text: '#333333',
  soft: '#555555',
  muted: '#777777',
  faint: '#999999',
  line: '#DDDDDD',
  cardinal: '#8C1515',
  cardinalHi: '#C0392B',
  cardinalDeep: '#6E1010',
  pink: '#FBCBCC',
  navText: '#ECF0F1',
  black: '#2E2D29',
  lagunita: '#007C92',
  poppy: '#E98300',
};

const FONT = design.fonts.body;

const pageFill: React.CSSProperties = {
  width: '100%',
  height: '100%',
  background: c.bg,
  color: c.text,
  fontFamily: FONT,
  fontWeight: 400,
  position: 'relative',
  overflow: 'hidden',
};

const styles = `
  @font-face { font-family: 'Source Sans Pro'; font-weight: 300; font-display: block; src: url(${ssp300}) format('woff2'); }
  @font-face { font-family: 'Source Sans Pro'; font-weight: 400; font-display: block; src: url(${ssp400}) format('woff2'); }
  @font-face { font-family: 'Source Sans Pro'; font-weight: 600; font-display: block; src: url(${ssp600}) format('woff2'); }
  @font-face { font-family: 'Source Sans Pro'; font-weight: 700; font-display: block; src: url(${ssp700}) format('woff2'); }
  @keyframes cz-fadeUp { from { opacity:0; transform:translateY(16px);} to { opacity:1; transform:translateY(0);} }
  .cz-fadeUp { opacity: 0; animation: cz-fadeUp 0.6s cubic-bezier(.2,.7,.2,1) forwards; }
  .cz b, .cz strong { font-weight: 600; }
  .cz a { color: ${c.cardinal}; text-decoration: none; }
`;

const Styles = () => <style>{styles}</style>;

const rise: SlideTransition = {
  duration: 200,
  exit: {
    duration: 140,
    easing: 'cubic-bezier(0.4,0,1,1)',
    keyframes: [
      { opacity: 1, transform: 'translateY(0)' },
      { opacity: 0, transform: 'translateY(-6px)' },
    ],
  },
  enter: {
    duration: 200,
    easing: 'cubic-bezier(0,0,0.2,1)',
    keyframes: [
      { opacity: 0, transform: 'translateY(6px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ],
  },
};

// ── 共用元件 ───────────────────────────────────────────────

// 頂端紅條，對應課程網站的 navbar；active 是這頁所在的段落
const NAV = ['素材', '學習者', '比例', '一場怎麼排', '討論題', '檢查清單', '做簡報'] as const;
type Nav = (typeof NAV)[number];

const NavBar = ({ active }: { active?: Nav }) => (
  <div
    style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 64,
      background: c.cardinal,
      borderBottom: `2px solid ${c.cardinalHi}`,
      display: 'flex',
      alignItems: 'center',
      padding: '0 108px',
      color: c.navText,
      zIndex: 3,
    }}
  >
    <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: '0.02em' }}>Agent 讀書會</span>
    <span style={{ fontSize: 22, marginLeft: 22, opacity: 0.8 }}>
      {LECTURE.zh}
    </span>
    <div style={{ marginLeft: 'auto', display: 'flex', gap: 40, height: '100%' }}>
      {NAV.map((n) => (
        <span
          key={n}
          style={{
            fontSize: 22,
            display: 'flex',
            alignItems: 'center',
            color: n === active ? c.pink : c.navText,
            fontWeight: n === active ? 600 : 400,
            borderBottom: n === active ? `4px solid ${c.pink}` : '4px solid transparent',
            boxSizing: 'border-box',
            paddingTop: 4,
          }}
        >
          {n}
        </span>
      ))}
    </div>
  </div>
);

// items：議程列用的短標籤；story：章節頁用的完整結論句（顧問式故事線，一頁一句）
type Agenda = { part: string; items: string[]; story?: string[] };

// 章節議程列：放在紅色導覽列下方，標出這段故事線走到哪一步
const AgendaBar = ({ agenda, current }: { agenda: Agenda; current: number }) => (
  <div
    style={{
      position: 'absolute',
      top: 66,
      left: 0,
      right: 0,
      height: 54,
      background: c.stone,
      borderBottom: `1px solid ${c.line}`,
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '0 108px',
      zIndex: 3,
    }}
  >
    <span style={{ fontSize: 21, fontWeight: 700, color: c.cardinal, letterSpacing: '0.06em', marginRight: 14, whiteSpace: 'nowrap' }}>{agenda.part}</span>
    {agenda.items.map((t, i) => {
      const done = i < current;
      const now = i === current;
      return (
        <span key={t} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {i > 0 && <span style={{ width: 22, height: 2, background: done || now ? c.cardinal : c.line }} />}
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 21,
              fontWeight: now ? 700 : 600,
              whiteSpace: 'nowrap',
              padding: '5px 14px',
              borderRadius: 999,
              background: now ? c.cardinal : 'transparent',
              color: now ? '#fff' : done ? c.text : c.faint,
            }}
          >
            <span style={{ fontSize: 18, opacity: 0.85 }}>{done ? '✓' : i + 1}</span>
            {t}
          </span>
        </span>
      );
    })}
  </div>
);

const Pad = ({ children, nav, agenda, step = 0 }: { children: React.ReactNode; nav?: Nav; agenda?: Agenda; step?: number }) => (
  <>
    <NavBar active={nav} />
    {agenda && <AgendaBar agenda={agenda} current={step} />}
    <div className="cz" style={{ position: 'absolute', inset: 0, padding: `${agenda ? 146 : 112}px 108px 96px`, display: 'flex', flexDirection: 'column' }}>
      {children}
    </div>
  </>
);

// 網站 .theme-tag：全大寫、Cardinal、粗體
const ThemeTag = ({ children }: { children: React.ReactNode }) => (
  <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '0.08em', color: c.cardinal, textTransform: 'uppercase' }}>{children}</div>
);

const Heading = ({ children, size = 60 }: { children: React.ReactNode; size?: number }) => (
  <h1 style={{ fontSize: size, fontWeight: 700, lineHeight: 1.2, margin: '10px 0 0', color: c.cardinal }}>{children}</h1>
);

const Card = ({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) => (
  <div style={{ background: c.bg, border: `1.5px solid ${c.line}`, borderRadius: 6, ...style }}>{children}</div>
);

// 網站 .sechighlight
const StoneCard = ({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) => (
  <div style={{ background: c.stone, borderRadius: 6, ...style }}>{children}</div>
);

// 深色結論卡（Stanford Black）
const BlackCard = ({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) => (
  <div style={{ background: c.black, color: '#fff', borderRadius: 6, padding: '18px 28px', fontSize: 28, fontWeight: 600, lineHeight: 1.45, ...style }}>
    {children}
  </div>
);

const Num = ({ n, size = 44, color = c.cardinal }: { n: React.ReactNode; size?: number; color?: string }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: '50%',
      background: color,
      color: '#fff',
      fontWeight: 700,
      fontSize: size * 0.48,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    {n}
  </div>
);

// 網站 .slides-link：↓ Slides  ▶ Video  ‹/› Code
const MatLinks = ({ items, size = 22 }: { items: [string, string][]; size?: number }) => (
  <div style={{ display: 'flex', gap: 22, fontSize: size, fontWeight: 600, color: c.cardinal, flexWrap: 'wrap' }}>
    {items.map(([icon, label]) => (
      <span key={label} style={{ whiteSpace: 'nowrap' }}>
        {icon} {label}
      </span>
    ))}
  </div>
);

// 網站 .instructorphoto：圓形大頭照＋「名字, 角色」
const Avatar = ({ src, name, role, size = 110 }: { src: string; name: string; role: string; size?: number }) => (
  <div style={{ width: size + 40, textAlign: 'center' }}>
    <img src={src} alt={name} style={{ width: size, height: size, borderRadius: '50%', objectFit: 'cover', display: 'block', margin: '0 auto 10px' }} />
    <div style={{ fontSize: 21, fontWeight: 600, color: c.cardinal, lineHeight: 1.3 }}>{name}</div>
    <div style={{ fontSize: 20, color: c.muted }}>{role}</div>
  </div>
);

// 原文：英文原句＋中譯
const Quote = ({ en, zh, style }: { en: React.ReactNode; zh: React.ReactNode; style?: React.CSSProperties }) => (
  <div style={{ borderLeft: `6px solid ${c.cardinal}`, background: c.stone, padding: '12px 22px', lineHeight: 1.5, ...style }}>
    <div style={{ fontSize: 23, color: c.text, fontStyle: 'italic' }}>“{en}”</div>
    <div style={{ fontSize: 22, color: c.soft, marginTop: 4 }}>{zh}</div>
  </div>
);

// 專有名詞第一次出現：英文名＋一句白話
const Term = ({ en, zh, plain, size = 26 }: { en: string; zh?: string; plain: React.ReactNode; size?: number }) => (
  <div style={{ display: 'flex', gap: 16, alignItems: 'baseline', fontSize: size, lineHeight: 1.45 }}>
    <span style={{ fontWeight: 700, color: c.cardinal, whiteSpace: 'nowrap' }}>
      {en}
      {zh ? `（${zh}）` : ''}
    </span>
    <span style={{ color: c.soft }}>{plain}</span>
  </div>
);

const Tag = ({ children, solid = false }: { children: React.ReactNode; solid?: boolean }) => (
  <span
    style={{
      display: 'inline-block',
      fontSize: 20,
      fontWeight: 600,
      padding: '3px 14px',
      borderRadius: 999,
      background: solid ? c.cardinal : c.head,
      border: `1px solid ${solid ? c.cardinal : c.line}`,
      color: solid ? '#fff' : c.cardinal,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </span>
);

const DqTag = ({ children }: { children: React.ReactNode }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12, fontSize: 24, fontWeight: 700, color: c.cardinal, letterSpacing: '0.08em' }}>
    <span style={{ width: 30, height: 30, borderRadius: '50%', background: c.cardinal, color: '#fff', fontSize: 20, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>?</span>
    {children}
  </span>
);

const Hint = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '36px 1fr', gap: 14, fontSize: 30, lineHeight: 1.5, alignItems: 'start' }}>
    <span style={{ color: c.cardinal, fontWeight: 700 }}>→</span>
    <span>{children}</span>
  </div>
);

const Src = ({ p, extra }: { p?: number; extra?: string }) => (
  <span>
    來源：CS329Z 第 {LECTURE.n} 講投影片{p ? ` p${p}` : ''}
    {extra ? ` · ${extra}` : ''} ·{' '}
    <a href={p ? slideUrl(p) : LECTURE.slides} style={{ color: c.cardinal, textDecoration: 'underline' }}>
      原始投影片
    </a>
  </span>
);

// CMU 11-768 的投影片來源：date＝「8/27」、title＝講題、pdf＝投影片網址
const CmuSrc = ({ date, title, pdf, p, extra }: { date: string; title: string; pdf: string; p?: number; extra?: string }) => (
  <span>
    來源：CMU 11-768 {date}〈{title}〉投影片{p ? ` p${p}` : ''}
    {extra ? ` · ${extra}` : ''} ·{' '}
    <a href={p ? `${pdf}#page=${p}` : pdf} style={{ color: c.cardinal, textDecoration: 'underline' }}>
      原始投影片
    </a>
  </span>
);

const Footer = ({ source, light = false }: { source?: React.ReactNode; light?: boolean }) => {
  const { current, total } = useSlidePageNumber();
  return (
    <div
      style={{
        position: 'absolute',
        left: 108,
        right: 84,
        bottom: 34,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 24,
        fontSize: 21,
        color: light ? 'rgba(236,240,241,.75)' : c.muted,
        fontFamily: FONT,
        fontWeight: 400,
        zIndex: 2,
      }}
    >
      <span style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {source ?? `Agent 讀書會 · 素材：Stanford CS329Z × CMU 11-768`}
      </span>
      <span style={{ fontWeight: 600, letterSpacing: '0.08em', fontVariantNumeric: 'tabular-nums', flexShrink: 0 }}>
        {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </span>
    </div>
  );
};

// 紅底反轉頁（封面、章節過渡）共用的背景
const cardinalFill: React.CSSProperties = {
  ...pageFill,
  background: `linear-gradient(150deg, ${c.cardinalDeep}, ${c.cardinal})`,
  color: c.navText,
};

const BigWordmark = () => (
  <div
    style={{
      position: 'absolute',
      right: -30,
      bottom: -90,
      fontSize: 420,
      fontWeight: 700,
      lineHeight: 1,
      color: 'rgba(255,255,255,.07)',
      letterSpacing: '-0.02em',
      pointerEvents: 'none',
    }}
  >
    AGENT
  </div>
);

const SectionDivider = ({ part, title, sub }: { part: string; title: React.ReactNode; sub?: React.ReactNode }) => (
  <div style={cardinalFill}>
    <Styles />
    <BigWordmark />
    <div style={{ position: 'absolute', left: 140, top: 0, bottom: 0, width: 1300, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div className="cz-fadeUp" style={{ fontSize: 28, fontWeight: 700, color: c.pink, letterSpacing: '0.1em' }}>
        {part}
      </div>
      <h1 className="cz-fadeUp" style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.18, margin: '20px 0 0', animationDelay: '0.1s' }}>
        {title}
      </h1>
      <div className="cz-fadeUp" style={{ width: 120, height: 6, background: c.cardinalHi, margin: '36px 0 28px', animationDelay: '0.18s' }} />
      {sub && (
        <div className="cz-fadeUp" style={{ fontSize: 32, lineHeight: 1.6, opacity: 0.88, animationDelay: '0.26s' }}>
          {sub}
        </div>
      )}
    </div>
    <Footer light />
  </div>
);

// 討論頁：標籤＋大問句＋2–3 個提示
const Discuss = ({ tag, q, hints, source }: { tag: string; q: React.ReactNode; hints: React.ReactNode[]; source?: React.ReactNode }) => (
  <div style={pageFill}>
    <Styles />
    <Pad nav="討論">
      <div className="cz-fadeUp">
        <DqTag>{tag}</DqTag>
      </div>
      <StoneCard style={{ marginTop: 36, padding: '56px 60px', borderLeft: `14px solid ${c.cardinal}` }}>
        <p style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.3, margin: 0, color: c.text }}>{q}</p>
      </StoneCard>
      <div className="cz-fadeUp" style={{ marginTop: 48, display: 'flex', flexDirection: 'column', gap: 26, animationDelay: '0.12s' }}>
        {hints.map((h, i) => (
          <Hint key={i}>{h}</Hint>
        ))}
      </div>
    </Pad>
    <Footer source={source} />
  </div>
);

// ── 讀書會指南 ─────────────────────────────────────────────
const MODS = 'https://agent-club-modules.vercel.app';

const Cover: Page = () => (
  <div style={cardinalFill}>
    <Styles />
    <BigWordmark />
    <div style={{ position: 'absolute', left: 140, top: 0, bottom: 0, width: 1400, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div className="cz-fadeUp" style={{ fontSize: 30, fontWeight: 600, color: c.pink, letterSpacing: '0.04em' }}>
        Agent 讀書會 · Stanford CS329Z × CMU 11-768
      </div>
      <h1 className="cz-fadeUp" style={{ fontSize: 104, fontWeight: 700, lineHeight: 1.15, margin: '24px 0 0', animationDelay: '0.12s' }}>
        讀書會指南
      </h1>
      <div className="cz-fadeUp" style={{ width: 120, height: 6, background: c.cardinalHi, margin: '40px 0 30px', animationDelay: '0.22s' }} />
      <div className="cz-fadeUp" style={{ fontSize: 32, lineHeight: 1.7, opacity: 0.9, animationDelay: '0.3s' }}>
        給學習者：讀書會前怎麼準備<br />給 host：怎麼挑素材、怎麼排一場、怎麼出討論題、怎麼做簡報
      </div>
    </div>
    <Footer light />
  </div>
);
Cover.transition = { ...rise, enter: { ...rise.enter, duration: 280, delay: 80 } };

// ── 段落過場 ──
const ForLearner: Page = () => (
  <SectionDivider part="PART 1 · 給學習者" title="每個人：讀書會前怎麼準備" sub="用模組地圖站的讀書 prompt，跟 AI 一起先讀過一遍" />
);
ForLearner.transition = rise;

const ForHost: Page = () => (
  <SectionDivider part="PART 2 · 給 host" title="輪到你 host 一個模組" sub="分配時間 → 排流程 → 出討論題 → 檢查 → 做簡報" />
);
ForHost.transition = rise;

// ── 原則一：素材 ──
const Materials: Page = () => {
  const main: [string, string, string, string[]][] = [
    ['1', 'Stanford CS329Z', 'Engineering AI Agents', ['投影片、錄影', 'bohr wiki 導讀：每講都有中文社群整理', '偏「怎麼把 agent 做出來」']],
    ['2', 'CMU 11-768', 'AI Agents', ['投影片、錄影、指定閱讀', '沒有導讀，直接讀投影片', '訓練、搜尋、應用場景講得比較多']],
  ];
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="素材">
        <div className="cz-fadeUp">
          <ThemeTag>讀書會的素材</ThemeTag>
          <Heading>素材以 Stanford、CMU 為主，也可以加其他素材</Heading>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, marginTop: 30 }}>
          {main.map(([n, k, en, items]) => (
            <Card key={k} style={{ padding: '36px 36px', minHeight: 360, borderTop: `10px solid ${c.cardinal}`, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <Num n={n} size={52} />
                <div>
                  <div style={{ fontSize: 38, fontWeight: 700, color: c.cardinal }}>{k}</div>
                  <div style={{ fontSize: 22, color: c.muted }}>{en}</div>
                </div>
              </div>
              {items.map((x) => (
                <div key={x} style={{ display: 'grid', gridTemplateColumns: '28px 1fr', fontSize: 30, lineHeight: 1.55 }}>
                  <span style={{ color: c.cardinal, fontWeight: 700 }}>•</span>
                  <span>{x}</span>
                </div>
              ))}
            </Card>
          ))}
        </div>
        <StoneCard style={{ marginTop: 30, padding: '28px 34px', borderLeft: `10px solid ${c.cardinal}` }}>
          <div style={{ fontSize: 32, fontWeight: 700 }}>host 想加其他論文、文章、實作都可以</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginTop: 14 }}>
            {[
              ['要大家根據它延伸討論', 'host 提前告知閱讀範圍：讀哪一篇、哪幾頁或哪幾段'],
              ['host 會幫大家導讀、補充介紹', '不用事先讀，當天聽就好'],
            ].map(([k, d]) => (
              <div key={k} style={{ background: c.surface, borderRadius: 6, padding: '14px 20px' }}>
                <div style={{ fontSize: 26, fontWeight: 700, color: c.cardinal }}>{k}</div>
                <div style={{ fontSize: 25, color: c.soft, lineHeight: 1.5, marginTop: 4 }}>→ {d}</div>
              </div>
            ))}
          </div>
        </StoneCard>
        <div style={{ flex: 1 }} />
        <BlackCard>
          每個模組的素材都在模組地圖站：<span style={{ color: c.pink }}>兩門課的對應講次、段落頁碼、經典論文都整理好了</span>
        </BlackCard>
      </Pad>
      <Footer source={<span>模組地圖站：{MODS.replace('https://', '')}</span>} />
    </div>
  );
};
Materials.transition = rise;

// ── 原則二：比例 ──
const Bar = ({ parts }: { parts: [string, number, string, string][] }) => (
  <div style={{ display: 'flex', height: 64, borderRadius: 6, overflow: 'hidden', fontSize: 24, fontWeight: 700 }}>
    {parts.map(([t, w, bg, fg]) => (
      <div key={t} style={{ width: `${w}%`, background: bg, color: fg, display: 'flex', alignItems: 'center', justifyContent: 'center', whiteSpace: 'nowrap', overflow: 'hidden' }}>
        {t}
      </div>
    ))}
  </div>
);

const Ratio: Page = () => (
  <div style={pageFill}>
    <Styles />
    <Pad nav="比例">
      <div className="cz-fadeUp">
        <ThemeTag>原則一 · 比例</ThemeTag>
        <Heading>系統性學習和經驗交流，各占一半</Heading>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, marginTop: 30 }}>
        {[
          ['系統性學習 50%', '把模組的重點概念講清楚', ['照素材的大綱，每個重點都要帶到', '名詞第一次出現就解釋', '用圖、流程、對照，不只念條列'], c.cardinal],
          ['經驗交流 50%', '把概念接回大家的工作', ['每段講完接一題討論', '問工作上真的遇過的事', '可以直接 cue 有相關經驗的人'], c.lagunita],
        ].map(([k, d, items, col]) => (
          <Card key={k as string} style={{ padding: '26px 30px', borderTop: `10px solid ${col}`, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: 36, fontWeight: 700, color: col as string }}>{k}</div>
            <div style={{ fontSize: 27, fontWeight: 600 }}>{d}</div>
            {(items as string[]).map((x) => (
              <div key={x} style={{ display: 'grid', gridTemplateColumns: '24px 1fr', fontSize: 25, lineHeight: 1.5, color: c.soft }}>
                <span style={{ color: col as string, fontWeight: 700 }}>•</span>
                <span>{x}</span>
              </div>
            ))}
          </Card>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 28 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', alignItems: 'center', gap: 20 }}>
          <div style={{ fontSize: 26, fontWeight: 700, color: c.lagunita }}>✓ 剛好</div>
          <Bar parts={[['系統性學習', 50, c.cardinal, '#fff'], ['經驗交流', 50, c.lagunita, '#fff']]} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', alignItems: 'center', gap: 20 }}>
          <div style={{ fontSize: 26, fontWeight: 700, color: c.cardinal }}>✗ 全部都是經驗交流</div>
          <Bar parts={[['', 6, c.cardinal, '#fff'], ['經驗交流、閒聊……', 94, c.lagunita, '#fff']]} />
        </div>
      </div>
      <div style={{ flex: 1 }} />
      <BlackCard>
        錯誤示範：全部都在聊經驗。<span style={{ color: c.pink }}>大家對主題還不熟時，就只是交換印象，沒有學到新東西</span>
      </BlackCard>
    </Pad>
    <Footer source="比例是時間上的大致分配，不用精準計時" />
  </div>
);
Ratio.transition = rise;

// ── 系統性學習：重點要從大綱來 ──
const Coverage: Page = () => {
  const cs: [string, string, boolean][] = [
    ['機率與取樣', 'greedy、top-k/p、temperature', false],
    ['Transformer 與 attention', 'Q/K/V、causal mask、可平行訓練', true],
    ['linear attention 與長 context', '速度與記憶體、長 context 弱點', false],
    ['LLM 訓練的三個階段', '預訓練、midtraining、RLHF／RLVR', true],
    ['推論：prefill 與 decode', 'KV cache、延遲指標、speculative decoding', true],
    ['推論時多花算力換品質', 'CoT、推理模型、重複取樣', true],
    ['agent 的 context 怎麼組', 'context rot、compaction', true],
  ];
  const cmu: [string, string, boolean][] = [
    ['agent context 為何越來越長', 'prompt 組成比例、容量與效率', true],
    ['LLM inference 基礎', 'prefill 與 decode、TTFT、attention 回顧', true],
    ['長 context 的模型架構', 'sliding window、linear attention', false],
    ['訓練長 context 模型', 'RoPE、位置內插、資料配比', true],
    ['Prompt 與 KV cache', 'KV caching、快取效益與價格', true],
    ['Context compaction', '該保留什麼、觸發策略', false],
  ];
  const Col = ({ title, sub, rows }: { title: string; sub: string; rows: [string, string, boolean][] }) => (
    <Card style={{ padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: 4 }}>
      <div>
        <div style={{ fontSize: 26, fontWeight: 700, color: c.cardinal }}>{title}</div>
        <div style={{ fontSize: 20, color: c.muted }}>{sub}</div>
      </div>
      {rows.map(([k, d, must]) => (
        <div key={k} style={{ display: 'grid', gridTemplateColumns: '28px 1fr', gap: 10, alignItems: 'start', padding: '3px 10px', borderRadius: 4, background: must ? '#FFF6F1' : 'transparent' }}>
          <span style={{ fontSize: 22, fontWeight: 700, color: must ? c.cardinal : c.faint }}>{must ? '★' : '·'}</span>
          <div>
            <div style={{ fontSize: 23, fontWeight: 700, lineHeight: 1.3 }}>{k}</div>
            <div style={{ fontSize: 19, color: c.soft, lineHeight: 1.35 }}>{d}</div>
          </div>
        </div>
      ))}
    </Card>
  );
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="比例">
        <div className="cz-fadeUp">
          <ThemeTag>原則一 · 系統性學習那一半</ThemeTag>
          <Heading size={50}>不用每段都講，但影響大、到處用得到的概念要挑出來講透</Heading>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '360px 1fr', gap: 24, alignItems: 'center', marginTop: 10 }}>
          <div style={{ display: 'flex', height: 44, borderRadius: 5, overflow: 'hidden', fontSize: 19, fontWeight: 700, color: '#fff' }}>
            <div style={{ width: '50%', background: c.cardinal, display: 'flex', alignItems: 'center', justifyContent: 'center', outline: `4px solid ${c.black}`, outlineOffset: -4 }}>系統性學習</div>
            <div style={{ width: '50%', background: c.lagunita, opacity: 0.3, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>經驗交流</div>
          </div>
          <div style={{ fontSize: 24, color: c.soft, lineHeight: 1.5 }}>
            例如：照素材大綱，模組地圖站標 <b style={{ color: c.cardinal }}>★</b> 的段落一定要講到。以「LLM 與 context 管理」模組為例
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: 24, marginTop: 12 }}>
          <Col title="Stanford CS329Z 第 2 講" sub="LLMs for Builders" rows={cs} />
          <Col title="CMU 11-768 9/1" sub="Context Management for Long-Context Agents" rows={cmu} />
        </div>
        <div style={{ flex: 1 }} />
        <BlackCard>
          ★ 的共通點：<span style={{ color: c.pink }}>模型怎麼訓練、怎麼推論、context 怎麼組，後面每個模組都會用到</span>
        </BlackCard>
      </Pad>
      <Footer source={<span>段落取自模組地圖站模組 03（{MODS.replace('https://', '')}/#m3）· ★ 由讀書會挑選，模組地圖站每個有標的模組都看得到</span>} />
    </div>
  );
};
Coverage.transition = rise;

// ── 一場怎麼排 ──
const Flow: Page = () => {
  const segs: [string, number, string][] = [
    ['開場', 10, c.black],
    ['段落 1：講重點', 15, c.cardinal],
    ['討論', 15, c.lagunita],
    ['段落 2：講重點', 15, c.cardinal],
    ['討論', 15, c.lagunita],
    ['段落 3：講重點', 10, c.cardinal],
    ['討論', 10, c.lagunita],
    ['Check out', 10, c.black],
  ];
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="一場怎麼排">
        <div className="cz-fadeUp">
          <ThemeTag>一場怎麼排</ThemeTag>
          <Heading>參考安排：每講完一段重點，就接一段討論</Heading>
        </div>
        <div className="cz-fadeUp" style={{ display: 'flex', height: 140, borderRadius: 8, overflow: 'hidden', marginTop: 44, animationDelay: '0.08s' }}>
          {segs.map(([t, w, bg], i) => (
            <div key={i} style={{ width: `${w}%`, background: bg, color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', borderLeft: i ? '3px solid #fff' : 'none', padding: '0 6px' }}>
              <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.3 }}>{t}</div>
              <div style={{ fontSize: 18, opacity: 0.85 }}>{w} 分</div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 26, fontSize: 22, color: c.soft, marginTop: 12 }}>
          <span><b style={{ color: c.cardinal }}>■</b> 系統性學習</span>
          <span><b style={{ color: c.lagunita }}>■</b> 經驗交流</span>
          <span>總長約 100 分鐘，參考用；段落數照素材調整</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22, marginTop: 40 }}>
          {[
            ['開場', ['今日目的、這場要讀什麼', '暖身題一題：從大家的工作出發', '這場大綱：分成幾段']],
            ['每一段', ['章節頁：這段在大綱的哪裡', '講重點：圖解、名詞解釋、原文', '討論頁：1–2 題，問剛講完的內容']],
            ['收尾', ['這場的重點回顧', 'Check out：一人一句本日心得', '下一個模組、誰 host']],
          ].map(([k, items]) => (
            <Card key={k as string} style={{ padding: '26px 30px', minHeight: 280, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ fontSize: 36, fontWeight: 700, color: c.cardinal }}>{k}</div>
              {(items as string[]).map((x) => (
                <div key={x} style={{ display: 'grid', gridTemplateColumns: '26px 1fr', fontSize: 28, lineHeight: 1.5 }}>
                  <span style={{ color: c.cardinal, fontWeight: 700 }}>•</span>
                  <span>{x}</span>
                </div>
              ))}
            </Card>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <StoneCard style={{ padding: '18px 28px', borderLeft: `10px solid ${c.black}`, display: 'flex', alignItems: 'center', gap: 28 }}>
          <div style={{ fontSize: 30, fontWeight: 700, whiteSpace: 'nowrap' }}>Check out</div>
          <div style={{ fontSize: 25, color: c.soft }}>一人一句本日心得，可以用這兩個句型開頭：</div>
          <div style={{ display: 'flex', gap: 14, marginLeft: 'auto' }}>
            {[['I like ⋯⋯', '今天喜歡的'], ['I wish ⋯⋯', '希望下次可以'] ].map(([k, d]) => (
              <span key={k} style={{ background: c.surface, border: `1.5px solid ${c.line}`, borderRadius: 6, padding: '8px 18px', fontSize: 25 }}>
                <b style={{ color: c.cardinal }}>{k}</b> <span style={{ color: c.muted, fontSize: 21 }}>{d}</span>
              </span>
            ))}
          </div>
        </StoneCard>
      </Pad>
      <Footer source="第一場（CS329Z 第 1 講）的簡報就是這樣排的，可以直接複製來改" />
    </div>
  );
};
Flow.transition = rise;

// ── 討論題 ──
const Questions: Page = () => (
  <div style={pageFill}>
    <Styles />
    <Pad nav="討論題">
      <div className="cz-fadeUp">
        <ThemeTag>討論題</ThemeTag>
        <Heading>討論題接剛講完的內容，工作、產業、理論都可以問</Heading>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: 28, marginTop: 30 }}>
        <Card style={{ padding: '30px 34px', borderTop: `10px solid ${c.lagunita}`, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 30, fontWeight: 700, color: c.lagunita }}>✓ 這些角度都可以</div>
          {[
            ['工作經驗', '你工作上用的 AI 工具，停在三代的哪一代？你讓它自己動手到哪一步？'],
            ['商業、產業', 'LLM 先放大、再發現的特性，對產業有什麼影響？'],
            ['理論、學術', 'ReAct 讓模型先寫想法再動手，你覺得「想」這一步真的必要嗎？'],
          ].map(([k, q]) => (
            <div key={k}>
              <div style={{ fontSize: 24, fontWeight: 700, color: c.muted }}>{k}</div>
              <StoneCard style={{ padding: '14px 22px', fontSize: 27, lineHeight: 1.5, marginTop: 4 }}>{q}</StoneCard>
            </div>
          ))}
        </Card>
        <Card style={{ padding: '30px 34px', borderTop: `10px solid ${c.cardinal}`, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 30, fontWeight: 700, color: c.cardinal }}>✗ 太深，大家沒碰過</div>
          <div>
            <div style={{ fontSize: 24, fontWeight: 700, color: c.muted }}>沒人訓練過模型，很難有想法</div>
            <StoneCard style={{ padding: '14px 22px', fontSize: 27, lineHeight: 1.5, marginTop: 4, color: c.soft }}>訓練模型時，資料配比要注意什麼？</StoneCard>
          </div>
          <div>
            <div style={{ fontSize: 24, fontWeight: 700, color: c.lagunita }}>可以改成大家碰得到的角度</div>
            <StoneCard style={{ padding: '14px 22px', fontSize: 27, lineHeight: 1.5, marginTop: 4 }}>如果公司要決定自己微調、還是直接用現成模型，你會看哪些條件？</StoneCard>
          </div>
        </Card>
      </div>
      <div style={{ flex: 1 }} />
      <BlackCard>
        每題附 2–3 個提示，<span style={{ color: c.pink }}>沒人開口時可以直接 cue 有相關經驗的人</span>
      </BlackCard>
    </Pad>
    <Footer source="工作、產業兩題出自第一場（CS329Z 第 1 講）的討論題" />
  </div>
);
Questions.transition = rise;

// ── 檢查清單 ──
const Checklist: Page = () => {
  const items: [string, string][] = [
    ['選好模組和主要素材', '從模組地圖站挑；主要素材是 Stanford 或 CMU'],
    ['提前公布閱讀範圍', '主要素材讀哪幾段；要大家延伸討論的額外素材，寫清楚頁數或段落'],
    ['列出必講的重點', '不用每段都講；模組地圖站標 ★ 的段落一定要講到'],
    ['排好一半講、一半聊', '每講完一段重點，接一頁討論'],
    ['每段準備 1–2 題討論', '接剛講完的內容，大家碰得到、不要太深，附提示'],
    ['確認下一場', '下一個模組、誰 host'],
  ];
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="檢查清單">
        <div className="cz-fadeUp">
          <ThemeTag>總整理</ThemeTag>
          <Heading>host 前檢查六件事</Heading>
        </div>
        <div className="cz-fadeUp" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginTop: 30, animationDelay: '0.08s' }}>
          {items.map(([k, d], i) => (
            <StoneCard key={k} style={{ padding: '20px 26px', display: 'grid', gridTemplateColumns: '60px 1fr', gap: 16, alignItems: 'center', borderLeft: `8px solid ${c.cardinal}` }}>
              <Num n={i + 1} size={48} />
              <div>
                <div style={{ fontSize: 30, fontWeight: 700 }}>{k}</div>
                <div style={{ fontSize: 23, color: c.soft, lineHeight: 1.45, marginTop: 2 }}>{d}</div>
              </div>
            </StoneCard>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <BlackCard>
          用 Claude Code 做簡報：<span style={{ color: c.pink }}>在 agent-club repo 裡說「我要 host ○○模組的讀書會簡報」，skill 會照這份指南帶你做</span>
        </BlackCard>
      </Pad>
      <Footer />
    </div>
  );
};
Checklist.transition = rise;


// ── 教學：學習者 ──
const Step = ({ n, t, children }: { n: number; t: string; children?: React.ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '48px 1fr', gap: 14, alignItems: 'start' }}>
    <Num n={n} size={42} />
    <div>
      <div style={{ fontSize: 29, fontWeight: 700, lineHeight: 1.35 }}>{t}</div>
      {children && <div style={{ fontSize: 24, color: c.soft, lineHeight: 1.5, marginTop: 4 }}>{children}</div>}
    </div>
  </div>
);

const LearnerHow: Page = () => (
  <div style={pageFill}>
    <Styles />
    <Pad nav="學習者">
      <div className="cz-fadeUp">
        <ThemeTag>教學 · 給學習者 1/2</ThemeTag>
        <Heading size={50}>讀書會前：到模組地圖站複製讀書 prompt，貼給 AI 一起讀</Heading>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1220px', gap: 34, marginTop: 20, flex: 1, minHeight: 0, alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28, paddingTop: 10 }}>
          <Step n={1} t="打開模組地圖站">agent-club-modules.vercel.app</Step>
          <Step n={2} t="點這場的模組，按「讀書 prompt」">橘框：模組那一列會展開，最上面就是按鈕</Step>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <img src={tut1} alt="點開模組，按「讀書 prompt」" style={{ display: 'block', width: '100%', border: `1.5px solid ${c.line}`, borderRadius: 6 }} />
          <div style={{ fontSize: 20, color: c.muted }}>點開模組，按「讀書 prompt」</div>
        </div>
      </div>
    </Pad>
    <Footer source="截圖：agent-club-modules.vercel.app（模組 02 工具呼叫），橘框為標示" />
  </div>
);
LearnerHow.transition = rise;

const LearnerHow2: Page = () => (
  <div style={pageFill}>
    <Styles />
    <Pad nav="學習者">
      <div className="cz-fadeUp">
        <ThemeTag>教學 · 給學習者 2/2</ThemeTag>
        <Heading size={50}>讀書會前：到模組地圖站複製讀書 prompt，貼給 AI 一起讀</Heading>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1220px', gap: 34, marginTop: 20, flex: 1, minHeight: 0, alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28, paddingTop: 10 }}>
          <Step n={3} t="按右下角「複製」">prompt 裡已經寫好這個模組的投影片、導讀和段落頁碼</Step>
          <Step n={4} t="貼到 Claude 或 ChatGPT">用能讀網頁的版本。AI 會先問你主要素材是 Stanford 還是 CMU，再一段一段帶你讀、問你問題</Step>
          <StoneCard style={{ padding: '18px 22px', fontSize: 24, lineHeight: 1.55, borderLeft: `8px solid ${c.cardinal}` }}>
            讀完請 AI 幫你整理：<b style={{ color: c.cardinal }}>每段一句重點，和 2 個想帶來讀書會討論的問題</b>
          </StoneCard>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <img src={tut2} alt="跳出 prompt，按「複製」" style={{ display: 'block', width: '100%', border: `1.5px solid ${c.line}`, borderRadius: 6 }} />
          <div style={{ fontSize: 20, color: c.muted }}>跳出 prompt，按「複製」</div>
        </div>
      </div>
    </Pad>
    <Footer source="截圖：agent-club-modules.vercel.app（模組 02 工具呼叫），橘框為標示" />
  </div>
);
LearnerHow2.transition = rise;


// ── 教學：host ──
const Term2 = ({ lines }: { lines: [string, string][] }) => (
  <div style={{ background: '#1E1E1E', borderRadius: 8, padding: '16px 20px', fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 25, lineHeight: 1.65, color: '#E8E8E8' }}>
    <div style={{ display: 'flex', gap: 7, marginBottom: 10 }}>
      {['#FF5F57', '#FEBC2E', '#28C840'].map((x) => <span key={x} style={{ width: 12, height: 12, borderRadius: '50%', background: x }} />)}
    </div>
    {lines.map(([k, t], i) => (
      <div key={i} style={{ color: k === 'cmd' ? '#E8E8E8' : k === 'you' ? '#FFD479' : '#9AA3B2', whiteSpace: 'pre-wrap' }}>
        {k === 'cmd' ? '$ ' : k === 'you' ? '> ' : ''}
        {t}
      </div>
    ))}
  </div>
);

const HostHow: Page = () => (
  <div style={pageFill}>
    <Styles />
    <Pad nav="做簡報">
      <div className="cz-fadeUp">
        <ThemeTag>教學 · 給 host</ThemeTag>
        <Heading size={50}>輪到你 host：下載讀書會 repo，用 Claude Code 照 skill 做簡報</Heading>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26, marginTop: 22, flex: 1, minHeight: 0 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, justifyContent: 'center' }}>
          <Step n={1} t="接受 GitHub 邀請，把 repo 下載下來">repo 是私人的，先跟 Nissen 要邀請。skill 和第一場範本都在裡面，所以要下載整個 repo，不能只下載 SKILL.md</Step>
          <Term2 lines={[['cmd', 'git clone https://github.com/nissenyeh/agent-club.git'], ['cmd', 'cd agent-club && npm install'], ['cmd', 'claude']]} />
          <Step n={2} t="在 repo 資料夾打開 Claude Code">skill 放在 .claude/skills/agent-club-deck/，在這個資料夾裡打開就會自動載入</Step>
          <Step n={3} t="說要 host 哪個模組，先定標題，再做投影片">Claude 會先讀素材、在對話裡列出每頁標題；你說 OK 才開始做</Step>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, justifyContent: 'center' }}>
          <div style={{ fontSize: 24, fontWeight: 700, color: c.muted }}>可以這樣下 prompt（示意）</div>
          <Term2
            lines={[
              ['you', '我要 host「工具呼叫」模組的讀書會簡報，主要素材用 CMU 8/27 那講，補充 Toolformer 這篇論文。'],
              ['', '（Claude 讀完素材，列出每頁標題和討論題）'],
              ['you', '第 5 頁標題太長，討論題第 2 題換成跟工作有關的。其他 OK，開始做。'],
              ['', '（做好簡報，截圖檢查，給你預覽網址）'],
            ]}
          />
          <StoneCard style={{ padding: '20px 24px', fontSize: 25, lineHeight: 1.6 }}>
            <b style={{ color: c.cardinal }}>prompt 裡寫清楚三件事：</b>哪個模組、主要素材（Stanford 或 CMU 哪一講）、要加的補充素材。做好的簡報開新 branch 推上去。
          </StoneCard>
        </div>
      </div>
    </Pad>
    <Footer source="skill：github.com/nissenyeh/agent-club/blob/main/.claude/skills/agent-club-deck/SKILL.md" />
  </div>
);
HostHow.transition = rise;

export const meta: SlideMeta = {
  title: 'Agent 讀書會 · 讀書會指南',
  theme: 'cs329z',
  createdAt: '2026-12-19T00:00:00.000Z',
};

export default [Cover, Materials, ForLearner, LearnerHow, LearnerHow2, ForHost, Ratio, Coverage, Flow, Questions, Checklist, HostHow] satisfies Page[];
