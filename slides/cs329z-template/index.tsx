import type { DesignSystem, Page, SlideMeta, SlideTransition } from '@open-slide/core';
import { useSlidePageNumber } from '@open-slide/core';
import ssp300 from './assets/source-sans-pro-300.woff2';
import ssp400 from './assets/source-sans-pro-400.woff2';
import ssp600 from './assets/source-sans-pro-600.woff2';
import ssp700 from './assets/source-sans-pro-700.woff2';
import l01Cover from './assets/l01-p1.jpg';
import l01Components from './assets/l01-p30.jpg';
import l01SkillChart from './assets/l01-p15-chart.jpg';
import photoDiyi from './assets/diyiy.jpg';
import photoMichael from './assets/mryan.jpg';
import photoJohn from './assets/jyang.jpg';
import bohrWikiRepo from './assets/bohr-wiki-repo.jpg';
import leeSedol from './assets/lee-sedol-2016.jpg';
import l01Mcp from './assets/l01-p59-mcp.jpg';
import l01Popups from './assets/l01-p66-popups.jpg';
import l01Privacy from './assets/l01-p67-privacy.jpg';
import l01Reliability from './assets/l01-p63-reliability.jpg';
import l01ReactTrace from './assets/l01-p36-trace.jpg';
import l01Timeline from './assets/l01-p25-timeline.jpg';
import kaplanFig1 from './assets/kaplan-2020-fig1.png';
import weiEmergentFig2 from './assets/wei-2022-emergent-fig2.png';
import weiCotFig3a from './assets/wei-2022-emergent-fig3a-cot.png';
import l01Loop from './assets/l01-p22-loop.jpg';
import memberNissen from './assets/member-nissen.jpg';
import memberHannah from './assets/member-hannah.jpg';
import memberKyle from './assets/member-kyle.jpg';
import memberOliver from './assets/member-oliver.jpg';
import memberZong from './assets/member-zong.jpg';
import memberSam from './assets/member-sam.jpg';
import memberDanny from './assets/member-danny.jpg';
import memberJill from './assets/member-jill.jpg';

// ── 這份是範本：第 1 講的內容只是示範。新場次複製整個資料夾，改 LECTURE、頁面內容與 export 清單 ──

const LECTURE = {
  n: 1,
  en: 'Introduction — What Are Agentic Systems?',
  zh: 'Agent 是什麼',
  theme: 'FOUNDATIONS & LANDSCAPE',
  date: '2026/9/23',
  slides: 'https://web.stanford.edu/class/cs329z/slides/lecture01.pdf',
  notes: 'https://github.com/bohr109/cs329z-learning-notes/blob/main/lectures/01-introduction-to-agentic-systems.md',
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
const NAV = ['今日目的', '參與者', '課程地圖', '今天讀什麼', '暖身', '正文', '實務', '討論'] as const;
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
    <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: '0.02em' }}>FDE & AI agent 讀書會</span>
    <span style={{ fontSize: 22, marginLeft: 22, opacity: 0.8 }}>
      第 {LECTURE.n} 講 · {LECTURE.zh}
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
        {source ?? `FDE & AI agent 讀書會 · 素材：Stanford CS329Z × CMU 11-768`}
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

// ── 1. 封面 ───────────────────────────────────────────────

const Cover: Page = () => (
  <div style={cardinalFill}>
    <Styles />
    <BigWordmark />
    <div style={{ position: 'absolute', left: 140, top: 0, bottom: 0, width: 1400, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div className="cz-fadeUp" style={{ fontSize: 30, fontWeight: 600, color: c.pink, letterSpacing: '0.04em' }}>
        FDE & AI agent 讀書會 · Stanford CS329Z × CMU 11-768
      </div>
      <h1 className="cz-fadeUp" style={{ fontSize: 104, fontWeight: 700, lineHeight: 1.15, margin: '24px 0 0', animationDelay: '0.12s' }}>
        Agent 是什麼？
        <br />
        讓 LLM 自己決定下一步
      </h1>
      <div className="cz-fadeUp" style={{ width: 120, height: 6, background: c.cardinalHi, margin: '40px 0 30px', animationDelay: '0.22s' }} />
      <div className="cz-fadeUp" style={{ fontSize: 30, lineHeight: 1.7, opacity: 0.9, animationDelay: '0.3s' }}>
        讀 Stanford CS 329Z（Fall 2026）Lecture 1：{LECTURE.en}
        <br />
        主持 Nissen
      </div>
    </div>
    <Footer light />
  </div>
);
Cover.transition = { ...rise, enter: { ...rise.enter, duration: 280, delay: 80 } };

// ── 1a. 今日目的 ─────────────────────────────────────

const Purpose: Page = () => {
  const goals: [string, string, string[]][] = [
    ['試試看', '這是一場實驗性質的讀書會', ['看怎樣學比較有效率', '決定未來要不要延續', '要不要換素材']],
    ['聽聽大家', '理解大家的期待和需求', ['你想從這門課學到什麼', '工作上用得到哪一塊']],
    ['收集回饋', '結束前一起檢討', ['教材、切分、必讀範圍', '讀書會的進行方式']],
  ];
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="今日目的">
        <div className="cz-fadeUp">
          <ThemeTag>Today · 今日目的</ThemeTag>
          <Heading>今天是一場實驗：先試讀第 1 講，再一起決定之後怎麼讀</Heading>
        </div>
        <div className="cz-fadeUp" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28, marginTop: 30, flex: 1, minHeight: 0, alignContent: 'center', paddingBottom: 30, animationDelay: '0.08s' }}>
          {goals.map(([k, d, items], i) => (
            <Card key={k} style={{ padding: '40px 38px', display: 'flex', flexDirection: 'column', gap: 18, minHeight: 520, borderTop: `10px solid ${c.cardinal}` }}>
              <Num n={i + 1} size={60} />
              <div style={{ fontSize: 52, fontWeight: 700, color: c.cardinal, marginTop: 4 }}>{k}</div>
              <div style={{ fontSize: 34, fontWeight: 600, lineHeight: 1.4 }}>{d}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
                {items.map((x) => (
                  <div key={x} style={{ display: 'grid', gridTemplateColumns: '28px 1fr', fontSize: 31, lineHeight: 1.45, color: c.soft }}>
                    <span style={{ color: c.cardinal, fontWeight: 700 }}>•</span>
                    <span>{x}</span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Pad>
      <Footer />
    </div>
  );
};
Purpose.transition = rise;

// ── 1b. 參與者：輪流自我介紹 ─────────────────────────────

// 共同主持人另外一排，其他成員在下面
const HOSTS: [string, string][] = [
  ['Nissen', memberNissen],
  ['李季陵 Jill Lee', memberJill],
];
const MEMBERS: [string, string][] = [
  ['廖泓舜 Sam', memberSam],
  ['Oliver', memberOliver],
  ['彥廷 Danny', memberDanny],
  ['Hannah', memberHannah],
  ['Kyle', memberKyle],
];

const Person = ({ name, src, size }: { name: string; src: string; size: number }) => (
  <div style={{ textAlign: 'center' }}>
    <img src={src} alt={name} style={{ width: size, height: size, borderRadius: '50%', objectFit: 'cover', display: 'block', margin: '0 auto 12px', border: `3px solid ${c.line}` }} />
    <div style={{ fontSize: size > 150 ? 28 : 24, fontWeight: 600, lineHeight: 1.3, whiteSpace: 'nowrap' }}>{name}</div>
  </div>
);

const INTRO: [string, string][] = [
  ['背景', '現在在做什麼、跟 AI／Agent 的關係'],
  ['想從讀書會學到什麼、期待', '讀完這門課，希望自己會做什麼'],
  ['目前讀起來的心得', '讀到現在，哪裡最有感、哪裡卡住'],
];

const Members: Page = () => (
  <div style={pageFill}>
    <Styles />
    <Pad nav="參與者">
      <div className="cz-fadeUp">
        <ThemeTag>Members · 參與者</ThemeTag>
        <Heading>今天的參與者：每人輪流自我介紹</Heading>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 640px', gap: 56, marginTop: 40, flex: 1, minHeight: 0 }}>
        <div className="cz-fadeUp" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 40, animationDelay: '0.08s' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 44 }}>
            <div style={{ width: 150, flexShrink: 0 }}>
              <Tag solid>本次 Co-host</Tag>
              <div style={{ fontSize: 20, color: c.muted, marginTop: 8 }}>帶這場讀書會</div>
            </div>
            {HOSTS.map(([name, src]) => (
              <Person key={name} name={name} src={src} size={176} />
            ))}
          </div>
          <div style={{ borderTop: `1px solid ${c.line}` }} />
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 24 }}>
            <div style={{ width: 150, flexShrink: 0, paddingTop: 40 }}>
              <Tag>成員</Tag>
              <div style={{ fontSize: 20, color: c.muted, marginTop: 8 }}>Members</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', rowGap: 28, columnGap: 20, flex: 1 }}>
              {MEMBERS.map(([name, src]) => (
                <Person key={name} name={name} src={src} size={128} />
              ))}
            </div>
          </div>
        </div>
        <StoneCard style={{ padding: '36px 40px', borderLeft: `14px solid ${c.cardinal}`, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 34 }}>
          <div style={{ fontSize: 30, fontWeight: 700, color: c.cardinal }}>自我介紹講三件事</div>
          {INTRO.map(([k, d], i) => (
            <div key={k} style={{ display: 'grid', gridTemplateColumns: '64px 1fr', gap: 20, alignItems: 'start' }}>
              <Num n={i + 1} size={56} />
              <div>
                <div style={{ fontSize: 36, fontWeight: 700, lineHeight: 1.3 }}>{k}</div>
                <div style={{ fontSize: 25, color: c.soft, lineHeight: 1.5, marginTop: 6 }}>{d}</div>
              </div>
            </div>
          ))}
        </StoneCard>
      </div>
    </Pad>
    <Footer />
  </div>
);
Members.transition = rise;

// ── 2. 課程地圖：整學期的課表（照課程網站 Schedule，按網站的主題分組）──────

type Lec = { n: string; date: string; zh: string; en: string; guest?: boolean };
type Grp = { theme: string; zh: string; lecs: Lec[] };

// 主題、日期、英文標題照 cs329z.stanford.edu Schedule（2026-12-17 取）；L14、L16 沒有投影片，講次號照順序補
const TERM: { title: string; note: string; groups: Grp[] }[] = [
  {
    title: 'Week 1–5 · Agent 的零件與設計',
    note: 'Web 軟工的延伸：把 LLM 當成一個 API call 來用',
    groups: [
      { theme: 'Foundations & Landscape', zh: '基礎與全貌', lecs: [
        { n: 'L01', date: '9/23', zh: 'Agent 是什麼', en: 'Introduction — What Are Agentic Systems?' },
        { n: 'L02', date: '9/28', zh: '給建造者的 LLM', en: 'LLMs for Builders' },
      ] },
      { theme: 'Building Blocks', zh: '基本零件', lecs: [
        { n: 'L03', date: '9/30', zh: 'RAG：先查資料再回答', en: 'Retrieval-Augmented Generation' },
        { n: 'L04', date: '10/5', zh: '工具呼叫', en: 'Tool Use & Function Calling' },
      ] },
      { theme: 'Frameworks & Agent Design', zh: '框架與設計', lecs: [
        { n: 'L05', date: '10/7', zh: '框架與編排', en: 'Frameworks & Orchestration' },
        { n: 'L06', date: '10/12', zh: '設計模式與骨架', en: 'Agent Design Patterns & Scaffolds' },
      ] },
      { theme: 'Memory & Multi-Agent Systems', zh: '記憶與多代理人', lecs: [
        { n: 'L07', date: '10/14', zh: '記憶架構', en: 'Agent Memory Architectures' },
        { n: 'L08', date: '10/19', zh: '多代理人系統', en: 'Multi-Agent Systems' },
      ] },
    ],
  },
  {
    title: 'Week 5–11 · 調校、資料、評估、安全、應用',
    note: '最佳化、資料工程、sandbox：每個人的經驗差很多',
    groups: [
      { theme: 'Optimization', zh: '調校', lecs: [
        { n: 'L09', date: '10/21', zh: '調提示、微調、強化學習', en: 'Optimization' },
        { n: 'L10', date: '10/26', zh: 'Terminal-Bench 評測', en: 'Guest Lecture: Terminal-Bench', guest: true },
      ] },
      { theme: 'Data for Agentic Systems', zh: '資料', lecs: [
        { n: 'L11', date: '10/28', zh: 'Agent 需要什麼資料', en: 'What Data Do Agents Need?' },
        { n: 'L12', date: '11/2', zh: '資料挑選與品質', en: 'Data Selection & Quality' },
      ] },
      { theme: 'Evaluation for Agentic Systems', zh: '評估', lecs: [
        { n: 'L13', date: '11/4', zh: '評估基礎與基準設計', en: 'Evaluation Fundamentals & Benchmark Design' },
        { n: 'L14', date: '11/9', zh: '對談 Andrew Ng', en: 'Fireside Chat with Andrew Ng', guest: true },
        { n: 'L15', date: '11/11', zh: '用 LLM 當評審', en: 'LLM-as-Judge & Evaluation Infrastructure' },
        { n: 'L16', date: '11/16', zh: 'SWE-bench', en: 'Guest Lecture: SWE-bench', guest: true },
      ] },
      { theme: 'Safety', zh: '安全', lecs: [
        { n: 'L17', date: '11/18', zh: '安全與護欄', en: 'Agent Safety & Guardrails' },
      ] },
      { theme: 'Coding & Proactive Agents', zh: '應用', lecs: [
        { n: 'L18', date: '11/30', zh: '寫程式的 Agent', en: 'Coding & Software Agents' },
        { n: 'L19', date: '12/2', zh: '主動幫忙的 Agent', en: 'Proactive Agents' },
      ] },
      { theme: 'Open Problems & Final Demos', zh: '期末', lecs: [
        { n: 'Demo', date: '12/9', zh: '期末專題發表', en: 'Final Project Demo Day' },
      ] },
    ],
  },
];

const MapRow = ({ l, first }: { l: Lec; first: boolean }) => {
  const today = l.n === `L${String(LECTURE.n).padStart(2, '0')}`;
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '64px 1fr 66px',
        alignItems: 'center',
        gap: 10,
        padding: '3px 12px 3px 14px',
        borderTop: first ? 'none' : `1px solid ${c.line}`,
        background: today ? c.stone : 'transparent',
        boxShadow: today ? `inset 6px 0 0 ${c.cardinal}` : 'none',
      }}
    >
      <div style={{ fontWeight: 700, fontSize: 21, color: today ? c.cardinal : c.text }}>{l.n}</div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 22, fontWeight: 600, lineHeight: 1.25, display: 'flex', alignItems: 'center', gap: 8 }}>
          {l.zh}
          {l.guest && <span style={{ fontSize: 16, fontWeight: 700, color: c.cardinal, border: `1px solid ${c.cardinal}`, borderRadius: 3, padding: '0 6px' }}>客座</span>}
          {today && <span style={{ fontSize: 16, fontWeight: 700, color: '#fff', background: c.cardinal, borderRadius: 3, padding: '0 6px' }}>今天</span>}
        </div>
        <div style={{ fontSize: 16, color: c.muted, lineHeight: 1.25, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{l.en}</div>
      </div>
      <div style={{ fontSize: 19, color: c.muted, textAlign: 'right' }}>{l.date}</div>
    </div>
  );
};

const CourseMap: Page = () => (
  <div style={pageFill}>
    <Styles />
    <Pad nav="課程地圖">
      <div className="cz-fadeUp">
        <ThemeTag>Course Map · 這門課在幹嘛</ThemeTag>
        <Heading size={54}>閱讀素材：史丹佛 CS329Z</Heading>
      </div>
      <div className="cz-fadeUp" style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, marginTop: 16, flex: 1, minHeight: 0, animationDelay: '0.08s' }}>
        {/* L08 / L09 分界線 */}
        <div style={{ position: 'absolute', left: 'calc(50% - 2px)', top: -6, bottom: 0, borderLeft: `4px dashed ${c.cardinal}` }} />
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            writingMode: 'vertical-rl',
            textOrientation: 'upright',
            background: c.cardinal,
            color: '#fff',
            fontSize: 21,
            fontWeight: 700,
            letterSpacing: '0.06em',
            padding: '16px 7px',
            borderRadius: 999,
            zIndex: 1,
          }}
        >
          第9講起經驗差距變大
        </div>
        {TERM.map((col, ci) => (
          <div key={col.title} style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
            <div style={{ background: c.head, borderBottom: `2px solid ${c.line}`, padding: '7px 14px' }}>
              <div style={{ fontSize: 23, fontWeight: 700 }}>{col.title}</div>
              <div style={{ fontSize: 21, fontWeight: 600, color: c.cardinal, marginTop: 2 }}>{col.note}</div>
            </div>
            {col.groups.map((g) => (
              <div key={g.theme} style={{ display: 'grid', gridTemplateColumns: '200px 1fr', borderTop: `1px solid ${c.line}` }}>
                <div style={{ padding: '5px 10px 5px 14px', borderRight: `1px solid ${c.line}` }}>
                  <div style={{ fontSize: 22, fontWeight: 700, color: c.cardinal, lineHeight: 1.25 }}>{g.zh}</div>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: c.cardinal, opacity: 0.75, textTransform: 'uppercase', letterSpacing: '0.03em', lineHeight: 1.25, marginTop: 1 }}>{g.theme}</div>
                </div>
                <div>
                  {g.lecs.map((l, i) => (
                    <MapRow key={l.n} l={l} first={i === 0} />
                  ))}
                </div>
              </div>
            ))}
            <div style={{ borderTop: `1px solid ${c.line}` }} />
            {ci === 0 && (
              <StoneCard style={{ marginTop: 'auto', padding: '14px 22px', fontSize: 22, lineHeight: 1.55 }}>
                <b style={{ color: c.cardinal }}>課程：</b>Stanford CS 329Z · Fall 2026 · 每週一、三上課
                <br />
                <b style={{ color: c.cardinal }}>講師：</b>Diyi Yang、Michael Ryan、John Yang
                <br />
                <b style={{ color: c.cardinal }}>修課的人要做：</b>期末專題（佔 40%），自己做一個 Agent 系統上台 demo
              </StoneCard>
            )}
          </div>
        ))}
      </div>
    </Pad>
    <Footer source={<span>課表：cs329z.stanford.edu · Schedule（Fall 2026）· 前後半分法照第 1 講投影片 p6</span>} />
  </div>
);
CourseMap.transition = rise;

// ── 2b. 教材：bohr wiki（社群筆記）──────────────────────────

const BohrWiki: Page = () => {
  const parts: [string, string, string, string][] = [
    ['課堂導讀', 'lectures/', '17 講＋11 篇延伸', '把每講投影片講清楚，每句都標投影片或原論文的頁碼'],
    ['概念頁', 'concepts/', '72 頁', '跨講次反覆出現的觀念，例如 Workflow vs Agent、Agent 什麼時候該停'],
    ['實務筆記', 'field-notes/', '66 篇', '貢獻者在真實專案裡踩過的坑：怎麼發現、怎麼改、證據是什麼'],
    ['範例程式', 'examples/', '5 個', '自己電腦就能跑的小 Agent 迴圈，附錄好的執行紀錄'],
  ];
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="課程地圖">
        <div className="cz-fadeUp">
          <ThemeTag>教材 · 社群筆記</ThemeTag>
          <Heading>bohr wiki：CS329Z 社群筆記，有導讀也有實務案例</Heading>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '860px 1fr', gap: 44, marginTop: 24, flex: 1, minHeight: 0 }}>
          <div className="cz-fadeUp" style={{ display: 'flex', flexDirection: 'column', gap: 12, animationDelay: '0.08s' }}>
            <img src={bohrWikiRepo} alt="bohr109/cs329z-learning-notes 的 GitHub 頁面" style={{ display: 'block', width: '100%', border: `1.5px solid ${c.line}`, borderRadius: 6 }} />
            <div style={{ display: 'flex', gap: 22, fontSize: 21, color: c.muted, flexWrap: 'wrap' }}>
              <span style={{ fontWeight: 600, color: c.cardinal }}>github.com/bohr109/cs329z-learning-notes</span>
              <span>★ 687 · 57 位貢獻者 · 公開、免費（2026/12/17）</span>
            </div>
          </div>
          <div className="cz-fadeUp" style={{ display: 'flex', flexDirection: 'column', animationDelay: '0.14s' }}>
            <div style={{ fontSize: 26, fontWeight: 700, color: c.cardinal }}>裡面有什麼</div>
            {parts.map(([zh, dir, n, d], i) => (
              <div key={dir} style={{ display: 'grid', gridTemplateColumns: '48px 1fr', gap: 16, padding: '12px 0', borderTop: i ? `1px solid ${c.line}` : 'none' }}>
                <Num n={i + 1} size={42} />
                <div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 30, fontWeight: 700 }}>{zh}</span>
                    <span style={{ fontSize: 26, fontWeight: 700, color: c.cardinal }}>{n}</span>
                    <span style={{ fontSize: 19, color: c.muted, fontFamily: 'ui-monospace, Menlo, monospace' }}>{dir}</span>
                  </div>
                  <div style={{ fontSize: 23, color: c.soft, lineHeight: 1.45, marginTop: 4 }}>{d}</div>
                </div>
              </div>
            ))}
            <StoneCard style={{ marginTop: 'auto', padding: '14px 20px' }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: c.cardinal, marginBottom: 10 }}>建議讀法</div>
              <Flow items={[{ t: '課堂導讀' }, { t: '概念頁' }, { t: '實務筆記' }, { t: '套到自己的專案', strong: true }]} />
            </StoneCard>
          </div>
        </div>
        <BlackCard style={{ marginTop: 22 }}>
          讀書會怎麼用：<span style={{ color: c.pink }}>投影片看不懂就查導讀；每場的「實務」頁從實務筆記挑一篇來讀</span>
        </BlackCard>
      </Pad>
      <Footer source={<span>來源：bohr109/cs329z-learning-notes · README、INDEX（2026/12/17 數）</span>} />
    </div>
  );
};
BohrWiki.transition = rise;

// ── 3. 今天讀什麼：照課程網站的 Schedule 表格 ─────────────────

const Schedule: Page = () => {
  const rows = [
    { n: 'L01', date: '9/23', theme: 'Foundations & Landscape', t: 'Introduction — What Are Agentic Systems?', zh: 'Agent 是什麼：從 LLM 到會自己動手的系統', today: true },
    { n: 'L02', date: '9/28', theme: '', t: 'LLMs for Builders', zh: '給建造者的 LLM：成本、延遲、提示', today: false },
    { n: 'L03', date: '9/30', theme: 'Building Blocks', t: 'Retrieval-Augmented Generation (RAG)', zh: '先查資料再回答', today: false },
  ];
  const cols = '140px 130px 1fr 420px';
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="今天讀什麼">
        <div className="cz-fadeUp">
          <ThemeTag>Class Schedule · 今天讀什麼</ThemeTag>
          <Heading>今天讀第 1 講：Agent 是什麼、由哪些零件組成</Heading>
        </div>
        <div className="cz-fadeUp" style={{ marginTop: 34, fontSize: 26, animationDelay: '0.08s' }}>
          <div style={{ display: 'grid', gridTemplateColumns: cols, background: c.head, borderBottom: `2px solid ${c.line}`, fontWeight: 600, padding: '14px 0' }}>
            {['講次', '日期', '主題', '教材'].map((h) => (
              <div key={h} style={{ padding: '0 20px' }}>
                {h}
              </div>
            ))}
          </div>
          {rows.map((r) => (
            <div
              key={r.n}
              style={{
                display: 'grid',
                gridTemplateColumns: cols,
                padding: '22px 0',
                borderTop: `1px solid ${c.line}`,
                background: r.today ? c.stone : c.bg,
                boxShadow: r.today ? `inset 8px 0 0 ${c.cardinal}` : 'none',
                color: r.today ? c.text : c.faint,
              }}
            >
              <div style={{ padding: '0 20px 0 28px', fontWeight: 700, fontSize: 30 }}>{r.n}</div>
              <div style={{ padding: '0 20px' }}>{r.date}</div>
              <div style={{ padding: '0 20px' }}>
                {r.theme && <div style={{ fontSize: 20, fontWeight: 700, color: r.today ? c.cardinal : c.faint, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{r.theme}</div>}
                <div style={{ fontWeight: 700, fontSize: 30, marginTop: 2 }}>{r.t}</div>
                <div style={{ marginTop: 4, fontSize: 24 }}>{r.zh}</div>
              </div>
              <div style={{ padding: '0 20px' }}>
                {r.today ? (
                  <>
                    <MatLinks items={[['↓', '投影片'], ['▶', '影片'], ['‹/›', '社群筆記']]} />
                    <div style={{ marginTop: 12 }}>
                      <Tag solid>今天</Tag>
                    </div>
                  </>
                ) : (
                  <span style={{ fontSize: 22 }}>之後幾場</span>
                )}
              </div>
            </div>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <BlackCard style={{ fontSize: 30 }}>
          這講在問：<span style={{ color: c.pink }}>LLM 只會回答問題，要加上哪些零件，才能自己動手把事做完？</span>
        </BlackCard>
      </Pad>
      <Footer source={<span>課表：cs329z.stanford.edu · Schedule（Fall 2026）</span>} />
    </div>
  );
};
Schedule.transition = rise;

// ── 3. 暖身 ───────────────────────────────────────────────

const WarmUp: Page = () => (
  <div style={pageFill}>
    <Styles />
    <Pad nav="暖身">
      <div className="cz-fadeUp">
        <DqTag>討論 · 暖身</DqTag>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 44, marginTop: 60, flex: 1, justifyContent: 'center', paddingBottom: 60 }}>
        {['你平時工作用什麼 AI？公司會開發什麼 AI 產品或工具嗎？'].map((q, i) => (
          <StoneCard key={q} style={{ padding: '56px 60px', borderLeft: `14px solid ${c.cardinal}`, display: 'flex', gap: 28, alignItems: 'center' }}>
            <Num n={i + 1} size={64} />
            <p style={{ fontSize: 56, fontWeight: 700, lineHeight: 1.3, margin: 0 }}>{q}</p>
          </StoneCard>
        ))}
      </div>
    </Pad>
    <Footer />
  </div>
);
WarmUp.transition = rise;

// ── 4. 講次介紹頁：原始封面＋講者＋這講在講什麼 ─────────────────

// 這講的大綱：講次介紹頁列出來，每段的章節頁也從這裡取標題，左邊顯示走到哪
const OUTLINE: [string, string, string][] = [
  ['Agent 的歷史', 'CoT 讓模型先想再答，ReAct 讓模型邊想邊做', '細讀'],
  ['Agent 的組成', 'LLM 核心、規劃推理、記憶、工具、外部環境', '細讀'],
  ['複合式 AI 系統', 'RAG、工具呼叫、MCP；Workflow 和 Agent 差在誰決定步驟', '細讀'],
  ['五個難題', '可靠度、訓練、長流程、安全、評估', '只讀結論'],
];

// 章節頁：左邊是這講大綱（目前這段標亮），右邊是這段的標題
const OutlineDivider = ({ idx, steps, kicker, title, sub }: { idx: number; steps?: string[]; kicker?: string; title?: string; sub?: string }) => (
  <div style={cardinalFill}>
    <Styles />
    <BigWordmark />
    <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 640, background: 'rgba(0,0,0,.18)', padding: '120px 56px 0 108px', display: 'flex', flexDirection: 'column', gap: 30 }}>
      <div style={{ fontSize: 24, fontWeight: 700, color: c.pink, letterSpacing: '0.08em' }}>第 {LECTURE.n} 講在講什麼</div>
      {OUTLINE.map(([t], i) => {
        const now = i === idx;
        const done = i < idx;
        return (
          <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 18, opacity: now ? 1 : 0.5 }}>
            <span
              style={{
                width: 48,
                height: 48,
                flexShrink: 0,
                borderRadius: '50%',
                border: `2px solid ${now ? c.pink : c.navText}`,
                background: now ? c.pink : 'transparent',
                color: now ? c.cardinal : c.navText,
                fontSize: 24,
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {done ? '✓' : i + 1}
            </span>
            <span style={{ fontSize: now ? 36 : 30, fontWeight: now ? 700 : 600, lineHeight: 1.3 }}>{t}</span>
          </div>
        );
      })}
    </div>
    <div style={{ position: 'absolute', left: 740, right: 120, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div className="cz-fadeUp" style={{ fontSize: 28, fontWeight: 700, color: c.pink, letterSpacing: '0.1em' }}>
        {kicker ?? `第 ${idx + 1} 段 / 共 ${OUTLINE.length} 段`}
      </div>
      <h1 className="cz-fadeUp" style={{ fontSize: steps ? 88 : 104, fontWeight: 700, lineHeight: 1.15, margin: '18px 0 0', animationDelay: '0.1s' }}>
        {title ?? OUTLINE[idx][0]}
      </h1>
      <div className="cz-fadeUp" style={{ width: 120, height: 6, background: c.cardinalHi, margin: steps ? '26px 0 20px' : '34px 0 26px', animationDelay: '0.18s' }} />
      <div className="cz-fadeUp" style={{ fontSize: 34, lineHeight: 1.5, opacity: 0.9, animationDelay: '0.24s' }}>
        {sub ?? OUTLINE[idx][1]}
      </div>
      {steps && (
        <div className="cz-fadeUp" style={{ marginTop: 30, animationDelay: '0.3s' }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: c.pink, letterSpacing: '0.08em', marginBottom: 14 }}>這段的故事線</div>
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: 29 }}>
            {steps.map((t, i) => (
              <div key={t} style={{ display: 'flex', alignItems: 'stretch', gap: 18 }}>
                {/* 由上到下的順序：圓點＋直線 */}
                <div style={{ width: 34, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <span style={{ width: 34, height: 34, flexShrink: 0, borderRadius: '50%', border: '2px solid rgba(236,240,241,.7)', fontSize: 18, fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</span>
                  {i < steps.length - 1 && <span style={{ flex: 1, width: 2, minHeight: 10, background: 'rgba(236,240,241,.35)' }} />}
                </div>
                <span style={{ paddingTop: 1, paddingBottom: 16, lineHeight: 1.25 }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
    <Footer light />
  </div>
);

const LectureIntro: Page = () => {
  const topics = OUTLINE;
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="正文">
        <div className="cz-fadeUp">
          <ThemeTag>{LECTURE.theme} · 第 {LECTURE.n} 講</ThemeTag>
          <Heading>第 1 講：Intro to Agentic Systems</Heading>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '680px 1fr', gap: 44, marginTop: 28, flex: 1, minHeight: 0 }}>
          <div className="cz-fadeUp" style={{ display: 'flex', flexDirection: 'column', gap: 22, animationDelay: '0.08s' }}>
            <img src={l01Cover} alt="第 1 講投影片封面" style={{ display: 'block', width: '100%', border: `1.5px solid ${c.line}` }} />
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Avatar src={photoDiyi} name="Diyi Yang" role="Instructor" size={104} />
              <Avatar src={photoMichael} name="Michael Ryan" role="Instructor" size={104} />
              <Avatar src={photoJohn} name="John Yang" role="Instructor" size={104} />
            </div>
          </div>
          <Card style={{ padding: '22px 32px' }}>
            <div style={{ fontSize: 26, fontWeight: 700, color: c.cardinal }}>這講在講什麼</div>
            <ol style={{ listStyle: 'none', margin: '6px 0 0', padding: 0 }}>
              {topics.map(([t, d, today], i) => (
                <li
                  key={t}
                  className="cz-fadeUp"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '48px 1fr auto',
                    gap: 16,
                    padding: '20px 0',
                    borderTop: i ? `1px solid ${c.line}` : 'none',
                    animationDelay: `${0.12 + i * 0.04}s`,
                  }}
                >
                  <Num n={i + 1} size={42} />
                  <div>
                    <div style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.3 }}>{t}</div>
                    <div style={{ fontSize: 24, color: c.soft, lineHeight: 1.45, marginTop: 4 }}>{d}</div>
                  </div>
                  <div>
                    <Tag solid={today === '細讀'}>{today}</Tag>
                  </div>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </Pad>
      <Footer source={<Src p={4} extra="Lecture Overview" />} />
    </div>
  );
};
LectureIntro.transition = rise;

// ── 5b. Part 0：Agent 的歷史（CoT → ReAct）──────────────────

const arxiv = (id: string) => `https://arxiv.org/abs/${id}`;
const PaperSrc = ({ items, p }: { items: [string, string][]; p?: number }) => (
  <span>
    來源：
    {items.map(([label, id], i) => (
      <span key={id}>
        {i ? ' · ' : ''}
        <a href={arxiv(id)} style={{ color: c.cardinal, textDecoration: 'underline' }}>
          {label}
        </a>
      </span>
    ))}
    {p ? ` · CS329Z 第 ${LECTURE.n} 講投影片 p${p}` : ''}
  </span>
);

// 示意的 prompt 卡片：問答一行一行排
const PromptBox = ({ title, lines, verdict, ok }: { title: string; lines: [string, string][]; verdict: string; ok: boolean }) => (
  <Card style={{ padding: '20px 26px', display: 'flex', flexDirection: 'column', gap: 10, borderTop: `8px solid ${ok ? c.cardinal : c.faint}` }}>
    <div style={{ fontSize: 26, fontWeight: 700, color: ok ? c.cardinal : c.muted }}>{title}</div>
    <div style={{ background: c.stone, padding: '12px 18px', fontSize: 23, lineHeight: 1.6 }}>
      {lines.map(([k, v], i) => (
        <div key={i} style={{ marginTop: k === '問' && i ? 10 : 0 }}>
          <b style={{ color: c.cardinal }}>{k}：</b>
          {v}
        </div>
      ))}
    </div>
    <div style={{ fontSize: 24, lineHeight: 1.5 }}>
      <b>模型回答：</b>
      {verdict} <span style={{ fontWeight: 700, color: ok ? c.lagunita : c.cardinal }}>{ok ? '✓' : '✗'}</span>
    </div>
  </Card>
);

const HIST: Agenda = {
  part: '1 · 從專才到通才',
  items: ['Agent 是什麼', '以前：專才', 'Transformer', '先放大再發現', '大腦變通才'],
  story: [
    'Agent 的定義：能觀察、能行動的角色',
    '以前的專才：架構做不大、連不遠，一個任務一個模型',
    'Transformer：能平行訓練、參數做得大，有機會成為通才',
    '先放大再發現：agent 能做什麼要實際測過',
    '大腦變通才：給幾個範例就會新任務',
  ],
};

// 歷史的下半段：從「會想」到「會做」
const HIST2: Agenda = {
  part: '1 · 從會想到會做',
  items: ['會想：CoT', '會做：Act', 'ReAct 迴圈', 'ReAct 結果', 'Agent 的零件', '產品三代'],
  story: [
    '會想：先寫出推理再決定',
    '會做：輸出直接當動作',
    'ReAct 迴圈：觀察 → 想 → 做 → 再觀察',
    'ReAct 結果：比只想、只做都準',
    'Agent 的零件：ReAct 紀錄裡的每一塊',
    '產品三代：只會回答 → 幫你寫 → 自己跑完迴圈',
  ],
};

const Part0: Page = () => <OutlineDivider idx={0} steps={HIST.story} />;
Part0.transition = rise;

// 「這是什麼技術」說明框
const TechBox = ({ name, what }: { name: string; what: string }) => (
  <div style={{ background: c.stone, borderLeft: `6px solid ${c.cardinal}`, padding: '10px 16px' }}>
    <div style={{ fontSize: 22, fontWeight: 700, color: c.cardinal }}>技術：{name}</div>
    <div style={{ fontSize: 21, color: c.soft, lineHeight: 1.5, marginTop: 2 }}>{what}</div>
  </div>
);

// 以前的 agent：一個任務一個模型
const OldAgents: Page = () => {
  const games = ['Breakout', 'Pong', 'Space Invaders'];
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="正文" agenda={HIST} step={2}>
        <Heading size={50}>專才長什麼樣：DQN 玩遊戲、語言模型做微調，都是一個任務訓練一個模型</Heading>
        <div style={{ fontSize: 25, lineHeight: 1.5, marginTop: 10, color: c.soft }}>
          大腦是為一個任務訓練出來的，學會的本事帶不走。強化學習的 agent、語言模型都一樣。
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, marginTop: 22 }}>
          <Card style={{ padding: '20px 26px', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ fontSize: 26, fontWeight: 700 }}>
              例子一：DQN 玩 Atari（DeepMind，2015）
            </div>
            <TechBox
              name="強化學習（Reinforcement Learning）"
              what="讓 agent 自己一直玩，把遊戲分數當獎勵，慢慢學會哪個動作之後分數最高。DQN 用神經網路估計「每個動作之後能拿幾分」。"
            />
            <div style={{ fontSize: 22, color: c.soft, lineHeight: 1.5 }}>同一套方法玩 49 款遊戲，但每款遊戲各自從頭訓練一個網路</div>
            {games.map((g) => (
              <div key={g} style={{ display: 'grid', gridTemplateColumns: '200px auto 1fr', alignItems: 'center', gap: 16 }}>
                <span style={{ fontSize: 24, fontWeight: 600, padding: '8px 14px', background: c.stone, border: `1px solid ${c.line}`, borderRadius: 4, textAlign: 'center' }}>{g}</span>
                <Arrow label="玩上百萬步" />
                <ModelBox name={`${g} 專用網路`} only="換遊戲就不會玩" />
              </div>
            ))}
          </Card>
          <Card style={{ padding: '20px 26px', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ fontSize: 26, fontWeight: 700 }}>例子二：語言任務的微調（fine-tuning）</div>
            <TechBox
              name="監督式學習＋微調（Fine-tuning）"
              what="先有一個讀過大量文字的模型（例如 Google 2018 年的 BERT），再拿某個任務的標註資料，照標準答案調整它的參數。"
            />
            <div style={{ fontSize: 22, color: c.soft, lineHeight: 1.5 }}>每個任務都要先收一大份標註資料，再訓練一個專用模型</div>
            {[
              { k: '判斷評論', pile: ['#9FD3DC', '#E8A9A9'] as [string, string], cap: '收 1 萬則評論，人工標好評／負評', m: '評論模型' },
              { k: '判斷垃圾信', pile: ['#C9C3E6', '#F2C58F'] as [string, string], cap: '再收 1 萬封信，人工標垃圾／正常', m: '垃圾信模型' },
            ].map((t) => (
              <div key={t.k} style={{ display: 'grid', gridTemplateColumns: '130px auto auto auto', alignItems: 'center', gap: 14 }}>
                <span style={{ fontSize: 23, fontWeight: 700 }}>{t.k}</span>
                <DataPile colors={t.pile} caption={t.cap} />
                <Arrow label="訓練" />
                <ModelBox name={t.m} only="只會這一件事" />
              </div>
            ))}
            <Term size={22} en="標註資料" plain="每一筆都由人先寫好正確答案，模型照著學" />
          </Card>
        </div>
        <div style={{ flex: 1 }} />
        <BlackCard>
          換一個任務，就要<span style={{ color: c.pink }}>重新收資料、重新訓練一次</span>：這樣的 agent 很難變得通用
        </BlackCard>
      </Pad>
      <Footer source={<span>來源：Mnih et al., 2015（DQN，Nature）· CS329Z 第 1 講投影片 p22</span>} />
    </div>
  );
};
OldAgents.transition = rise;

// 長距離的例句：「它」指的是 20 多個字前的「書」
const LONG = ['我', '今天', '買了', '一本', '書', '，', '上午', '去了趟', '圖書館', '，', '然後', '下午', '又去', '咖啡廳', '，', '晚上', '才開始', '讀', '它', '。'];
const LongSentence = ({ size = 30 }: { size?: number }) => (
  <div style={{ fontSize: size, fontWeight: 600, lineHeight: 1.5 }}>
    「
    {LONG.map((w, i) => (
      <span key={i} style={w === '書' || w === '它' ? { color: '#fff', background: c.cardinal, padding: '0 6px', borderRadius: 4, margin: '0 2px' } : undefined}>
        {w}
      </span>
    ))}
    」
  </div>
);

const Mark = ({ ok, children }: { ok: boolean | null; children: React.ReactNode }) => (
  <span style={{ fontWeight: 700, color: ok ? c.lagunita : ok === null ? c.poppy : c.cardinal }}>
    {ok ? '✓' : ok === null ? '△' : '✗'} {children}
  </span>
);

// Transformer 之前：RNN 和 CNN（問題是重點，例子輔助）
// Transformer 之前：通才要兩個條件，RNN／CNN 各卡在哪裡 → 所以只能當專才
const Cell = ({ ok, k, d }: { ok: boolean; k: string; d: React.ReactNode }) => (
  <div style={{ background: ok ? '#EAF5F7' : '#FFF6F1', borderLeft: `8px solid ${ok ? c.lagunita : c.cardinal}`, padding: '18px 18px', display: 'flex', flexDirection: 'column', gap: 6 }}>
    <div style={{ fontSize: 28, fontWeight: 700, color: ok ? c.lagunita : c.cardinal }}>
      {ok ? '✓' : '✗'} {k}
    </div>
    <div style={{ fontSize: 23, lineHeight: 1.5 }}>{d}</div>
  </div>
);

const Specialist = ({ title, visual, children }: { title: string; visual: React.ReactNode; children: React.ReactNode }) => (
  <div style={{ border: `1.5px solid ${c.line}`, borderRadius: 6, padding: '16px 14px', display: 'grid', gridTemplateColumns: '120px 1fr', gap: 12, alignItems: 'center' }}>
    {visual}
    <div>
      <div style={{ fontSize: 23, fontWeight: 700 }}>{title}</div>
      <div style={{ fontSize: 21, color: c.soft, lineHeight: 1.45, marginTop: 2 }}>{children}</div>
    </div>
  </div>
);

const OldArch: Page = () => {
  const cols = '210px 1fr 1fr 1.25fr';
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="正文" agenda={HIST} step={1}>
        <Heading size={50}>因為架構限制，以前 AI agent 多半只能是單一任務訓練的「專才」</Heading>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 8, fontSize: 21 }}>
          <span style={{ background: c.black, color: '#fff', borderRadius: 4, padding: '3px 12px', fontWeight: 700 }}>2017 年以前，AI 界的常識</span>
          <span>處理序列（文字、語音）→ <b>RNN</b></span>
          <span style={{ color: c.muted }}>｜</span>
          <span>處理圖片 → <b>CNN</b></span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: cols, gap: 14, marginTop: 18 }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: c.muted, alignSelf: 'end', paddingBottom: 6 }}>要當通才，得做到：</div>
          {[
            ['① 做得大', '先讀過海量文字，學到通用知識。要能用很多晶片平行訓練，模型才做得大'],
            ['② 連得遠', '讀懂一長段 prompt（說明＋範例），照著換任務。字再遠都要連得上'],
          ].map(([k, d]) => (
            <div key={k} style={{ background: c.black, color: '#fff', borderRadius: 6, padding: '10px 16px' }}>
              <div style={{ fontSize: 26, fontWeight: 700, color: c.pink }}>{k}</div>
              <div style={{ fontSize: 20, lineHeight: 1.4, marginTop: 2 }}>{d}</div>
            </div>
          ))}
          <div style={{ background: c.cardinal, color: '#fff', borderRadius: 6, padding: '10px 16px' }}>
            <div style={{ fontSize: 26, fontWeight: 700 }}>所以：只能當專才</div>
            <div style={{ fontSize: 20, lineHeight: 1.4, marginTop: 2 }}>做不到其中一件，就只能拿標註資料、一個任務訓練一個模型</div>
          </div>

          <div style={{ alignSelf: 'center' }}>
            <div style={{ fontSize: 28, fontWeight: 700 }}>RNN</div>
            <div style={{ fontSize: 18, color: c.soft, lineHeight: 1.4 }}>循環神經網路：一個字一個字讀，把理解寫進一張便條往後傳</div>
          </div>
          <Cell ok={false} k="沒辦法平行" d="每一步都要等前一步的便條寫完，晶片再多也只能排隊，模型很難做大。" />
          <Cell ok={false} k="隔太遠就記不住" d={<>便條傳了 20 多手，讀到「它」時，前面的「書」早就被擠掉了。</>} />
          <Specialist
            title="Google 翻譯（2016）"
            visual={
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3, fontSize: 15 }}>
                <span style={{ background: c.stone, border: `1px solid ${c.line}`, borderRadius: 4, padding: '3px 6px' }}>我買了一本書</span>
                <span style={{ textAlign: 'center', color: c.muted }}>↓</span>
                <span style={{ background: '#EAF5F7', border: `1px solid ${c.lagunita}`, borderRadius: 4, padding: '3px 6px' }}>I bought a book</span>
              </div>
            }
          >
            用 RNN 做翻譯，翻得順很多，但<b style={{ color: c.text }}>只會翻譯</b>：要它摘要、回信，得另外訓練一個模型
          </Specialist>

          <div style={{ alignSelf: 'center' }}>
            <div style={{ fontSize: 28, fontWeight: 700 }}>CNN</div>
            <div style={{ fontSize: 18, color: c.soft, lineHeight: 1.4 }}>卷積神經網路：原本用來看圖片，像拿放大鏡一次看相鄰的一小塊</div>
          </div>
          <Cell ok k="能平行" d="每一小塊可以同時算，比 RNN 快。" />
          <Cell ok={false} k="遠的字很難連起來" d={<>一層只看得到鄰居，「書」和「它」隔 20 多個字，要疊很多層才碰得到。</>} />
          <Specialist
            title="AlphaGo（2016）"
            visual={
              <div style={{ textAlign: 'center' }}>
                <img src={leeSedol} alt="李世乭，2016" style={{ width: 84, height: 84, borderRadius: '50%', objectFit: 'cover', display: 'block', margin: '0 auto' }} />
                <div style={{ fontSize: 14, color: c.muted }}>對手：李世乭</div>
              </div>
            }
          >
            用 CNN 把棋盤當圖片看，4 比 1 贏李世乭，但<b style={{ color: c.text }}>只會下圍棋</b>：換成西洋棋就要重新訓練
          </Specialist>
        </div>
        <div style={{ fontSize: 19, color: c.muted, marginTop: 14, lineHeight: 1.45 }}>
          例句：「我今天買了一本<b>書</b>，上午去了趟圖書館，然後下午又去咖啡廳，晚上才開始讀<b>它</b>」。AlphaGo 也用了強化學習和搜尋，不只 CNN。2018 年起也有人先用 RNN 讀大量文字再微調（例如 ELMo），但換任務仍要重新微調。
        </div>
        <div style={{ flex: 1 }} />
        <BlackCard>
          兩個架構都做不到「又大又連得遠」：<span style={{ color: c.pink }}>沒辦法先讀海量文字、也沒辦法靠 prompt 換任務，只好一個任務訓練一個模型</span>
        </BlackCard>
      </Pad>
      <Footer source={<span>來源：<a href="https://arxiv.org/abs/1706.03762" style={{ color: c.cardinal, textDecoration: 'underline' }}>Vaswani et al., 2017</a>（Table 1 比較 RNN／CNN／attention）· Google 翻譯：Wu et al., 2016（GNMT）· AlphaGo：Silver et al., 2016 · 照片：LG Electronics，CC BY 2.0</span>} />
    </div>
  );
};
OldArch.transition = rise;

// Transformer：像開書考，讀到「它」時直接翻回整句打分數
const Transformer: Page = () => {
  const scores: [string, number][] = [
    ['書', 62],
    ['圖書館', 14],
    ['咖啡廳', 8],
    ['讀', 10],
    ['其他字', 6],
  ];
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="正文" agenda={HIST} step={2}>
        <Heading size={45}>轉機是 Transformer：能平行訓練，模型參數做得大，讓 Agent 有機會成為「通才」</Heading>
        <div style={{ fontSize: 24, lineHeight: 1.5, marginTop: 8, color: c.soft }}>
          《Attention Is All You Need》，Google，2017。今天的 GPT、Claude、Gemini 都是 Transformer。
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 28, marginTop: 14, flex: 1, minHeight: 0 }}>
          <Card style={{ padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: 12, borderTop: `8px solid ${c.cardinal}` }}>
            <div style={{ fontSize: 27, fontWeight: 700, color: c.cardinal }}>注意力（attention）：像開書考，隨時翻回原文</div>
            <LongSentence size={26} />
            <div style={{ fontSize: 22, color: c.soft, lineHeight: 1.45 }}>
              不傳便條、不疊放大鏡。讀到「它」時，直接翻回整句，替每個字打「跟我有多相關」的分數：
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {scores.map(([w, v]) => (
                <div key={w} style={{ display: 'grid', gridTemplateColumns: '96px 1fr 56px', alignItems: 'center', gap: 12, fontSize: 22 }}>
                  <span style={{ fontWeight: 700, color: v > 50 ? c.cardinal : c.text }}>{w}</span>
                  <span style={{ height: 22, width: `${v}%`, minWidth: 8, background: v > 50 ? c.cardinal : '#E8B7B7', borderRadius: 3 }} />
                  <span style={{ color: c.muted }}>{v}%</span>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 23, lineHeight: 1.45 }}>
              「書」分數最高 → <b style={{ color: c.cardinal }}>它＝書</b>。隔 20 多個字，一步就連上。先打分數、再拿高分的字來用，這個動作就叫注意力。
            </div>
          </Card>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Card style={{ padding: '16px 22px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ fontSize: 24, fontWeight: 700, color: c.cardinal }}>為什麼「只要注意力就夠」？</div>
              <div style={{ fontSize: 22, lineHeight: 1.5 }}>注意力原本只是加在 RNN 上的輔助。這篇論文把 RNN、CNN 都拿掉，只留注意力，翻譯做得更好、訓練也更快，所以標題叫「Attention Is All You Need」。這等於推翻了「文字就用 RNN」的常識。</div>
            </Card>
            <div style={{ fontSize: 22, border: `1.5px solid ${c.line}` }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', background: c.head, fontWeight: 700, borderBottom: `2px solid ${c.line}` }}>
                <div style={{ padding: '8px 12px' }} />
                <div style={{ padding: '8px 12px' }}>遠的字連得上？</div>
                <div style={{ padding: '8px 12px' }}>能平行算？</div>
              </div>
              {[
                ['RNN', <Mark ok={false}>傳很多手</Mark>, <Mark ok={false}>排隊</Mark>],
                ['CNN', <Mark ok={null}>疊很多層</Mark>, <Mark ok>可以</Mark>],
                ['Transformer', <Mark ok>一步連上</Mark>, <Mark ok>可以</Mark>],
              ].map(([k, x, y], i) => (
                <div key={k as string} style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', borderTop: i ? `1px solid ${c.line}` : 'none', background: i === 2 ? c.stone : 'transparent' }}>
                  <div style={{ padding: '8px 12px', fontWeight: 700, color: i === 2 ? c.cardinal : c.text }}>{k}</div>
                  <div style={{ padding: '8px 12px' }}>{x}</div>
                  <div style={{ padding: '8px 12px' }}>{y}</div>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 19, color: c.muted }}>分數為示意；真正的模型裡，分數是一串數字算出來的</div>
          </div>
        </div>
        <BlackCard style={{ marginTop: 12 }}>
          能隨時翻回 prompt 裡的每個字、又能做得很大：<span style={{ color: c.pink }}>這兩點是後面 in-context learning 的基礎</span>
        </BlackCard>
      </Pad>
      <Footer source={<PaperSrc items={[['Vaswani et al., 2017（Transformer）', '1706.03762'], ['Bahdanau et al., 2014（attention 用在 RNN 翻譯）', '1409.0473']]} />} />
    </div>
  );
};
Transformer.transition = rise;

const HistBackground: Page = () => (
  <div style={pageFill}>
    <Styles />
    <Pad nav="正文" agenda={HIST} step={3}>
      <div className="cz-fadeUp">
        <Heading size={50}>大腦做大後才發現新能力：agent 能做到什麼，要實際測過才知道</Heading>
      </div>
      <div style={{ fontSize: 27, lineHeight: 1.5, marginTop: 12 }}>
        LLM 研究的順序跟傳統軟體相反：先放大、做實驗<b style={{ color: c.cardinal }}>觀察</b>，再回頭解釋。
      </div>
      <div className="cz-fadeUp" style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12, animationDelay: '0.08s' }}>
        {[
          { k: '傳統軟體工程', steps: ['先寫規格', '照規格實作', '測試符合預期'], strong: false },
          { k: 'LLM 研究', steps: ['把規模放大', '做實驗、觀察', '回頭解釋為什麼'], strong: true },
        ].map((r) => (
          <Card key={r.k} style={{ padding: '6px 28px', display: 'grid', gridTemplateColumns: '250px 1fr', alignItems: 'center', borderLeft: `10px solid ${r.strong ? c.cardinal : c.line}` }}>
            <div style={{ fontSize: 30, fontWeight: 700, color: r.strong ? c.cardinal : c.muted }}>{r.k}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              {r.steps.map((t, i) => (
                <span key={t} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 26, fontWeight: 600, padding: '5px 22px', background: r.strong ? c.cardinal : c.stone, color: r.strong ? '#fff' : c.text, border: `1px solid ${r.strong ? c.cardinal : c.line}`, borderRadius: 4 }}>{t}</span>
                  {i < r.steps.length - 1 && <span style={{ fontSize: 28, color: c.muted }}>→</span>}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
      {/* 資料越多，能力越好嗎？兩張原論文圖 */}
      <div style={{ fontSize: 28, fontWeight: 700, marginTop: 12 }}>
        把規模放大，能力就會變好嗎？
        <span style={{ fontSize: 22, fontWeight: 600, color: c.muted, marginLeft: 14 }}>規模＝模型大小、資料量、算力</span>
      </div>
      <div className="cz-fadeUp" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26, marginTop: 10, animationDelay: '0.14s' }}>
        {[
          {
            tag: '整體能力', title: '會，而且可以預測', img: kaplanFig1, alt: 'Kaplan 2020 Figure 1：算力、資料量、參數量越大，test loss 照直線下降',
            body: <>算力、資料、參數每放大 10 倍，<b style={{ color: c.cardinal }}>錯誤程度照一條直線往下掉</b>（兩軸都是對數）。但三個要一起放大，只加資料、模型不夠大，很快就卡住。</>,
            cap: 'Kaplan 等人（OpenAI，2020）圖 1：縱軸 test loss，越低越好',
          },
          {
            tag: '個別能力', title: '會多出什麼，事先看不出來', img: weiEmergentFig2, alt: 'Wei 2022 Figure 2A–D：小模型表現跟亂猜一樣，過了某個規模突然變好',
            body: <>小模型一直跟<b>亂猜一樣</b>（紅虛線），過了某個規模<b style={{ color: c.cardinal }}>突然就會了</b>，例如三位數加減法。這叫<b>湧現能力</b>。</>,
            cap: 'Wei 等人（Google，2022）圖 2A–D：橫軸是訓練算力',
          },
        ].map((x) => (
          <Card key={x.tag} style={{ padding: '10px 22px', display: 'flex', flexDirection: 'column', gap: 6, borderTop: `6px solid ${c.cardinal}` }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
              <Tag solid>{x.tag}</Tag>
              <span style={{ fontSize: 28, fontWeight: 700, color: c.cardinal }}>{x.title}</span>
            </div>
            <img src={x.img} alt={x.alt} style={{ display: 'block', width: '100%', height: 200, objectFit: 'contain', background: '#fff' }} />
            <div style={{ fontSize: 22, lineHeight: 1.45 }}>{x.body}</div>
            <div style={{ fontSize: 19, color: c.muted }}>{x.cap}</div>
          </Card>
        ))}
      </div>
      <div style={{ flex: 1 }} />
      <BlackCard style={{ fontSize: 28 }}>
        接下來的 in-context learning、CoT、ReAct，都是在大模型上先試出來、再回頭解釋的，而且都<span style={{ color: c.pink }}>只改 prompt，沒有改模型</span>
      </BlackCard>
    </Pad>
    <Footer source={<PaperSrc items={[['Kaplan et al., 2020（Scaling Laws）', '2001.08361'], ['Wei et al., 2022（湧現能力）', '2206.07682'], ['Wei et al., 2022（CoT）', '2201.11903'], ['Yao et al., 2022（ReAct）', '2210.03629']]} />} />
  </div>
);
HistBackground.transition = rise;

// 一大疊標註資料：每格是一筆人工標好答案的資料
const DataPile = ({ colors, caption }: { colors: [string, string]; caption: React.ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(14, 14px)', gap: 3 }}>
      {Array.from({ length: 56 }).map((_, i) => (
        <span key={i} style={{ width: 14, height: 11, borderRadius: 2, background: (i * 7) % 5 < 3 ? colors[0] : colors[1], opacity: 0.85 }} />
      ))}
    </div>
    <div style={{ fontSize: 20, color: c.soft, lineHeight: 1.35 }}>{caption}</div>
  </div>
);

const Arrow = ({ label }: { label: string }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, color: c.muted }}>
    <span style={{ fontSize: 19, whiteSpace: 'nowrap' }}>{label}</span>
    <span style={{ fontSize: 30, lineHeight: 1 }}>→</span>
  </div>
);

const ModelBox = ({ name, only, strong = false }: { name: string; only: string; strong?: boolean }) => (
  <div style={{ border: `2px solid ${strong ? c.cardinal : c.line}`, background: strong ? c.cardinal : c.head, color: strong ? '#fff' : c.text, borderRadius: 6, padding: '8px 14px', textAlign: 'center', minWidth: 170 }}>
    <div style={{ fontSize: 23, fontWeight: 700 }}>{name}</div>
    <div style={{ fontSize: 19, opacity: 0.8 }}>{only}</div>
  </div>
);

const GPT3: Page = () => {
  const rows: [string, string, string][] = [
    ['學新任務的方式', '改模型（調整參數）', '改 prompt（給範例）'],
    ['需要的資料', '幾千～幾萬筆標註資料', '幾個範例'],
    ['模型與任務', '一個任務一個模型', '一個模型做很多任務'],
  ];
  const tasks = [
    { k: '任務 A：判斷評論', pile: ['#9FD3DC', '#E8A9A9'] as [string, string], cap: '收集 1 萬則評論，人工一則則標「好評／負評」', model: '評論模型', only: '只會判斷評論' },
    { k: '任務 B：判斷垃圾信', pile: ['#C9C3E6', '#F2C58F'] as [string, string], cap: '再收集 1 萬封信，人工一封封標「垃圾／正常」', model: '垃圾信模型', only: '只會判斷垃圾信' },
  ];
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="正文" agenda={HIST} step={4}>
        <Heading size={50}>agent 的大腦第一次變成通才：給幾個範例就會新任務，不用重新訓練</Heading>
        <div style={{ fontSize: 24, lineHeight: 1.5, marginTop: 8, color: c.soft }}>
          例子：GPT-3《Language Models are Few-Shot Learners》，OpenAI，2020（1,750 億參數）。模型夠大之後，只要在 prompt 裡給幾個範例，
          <b style={{ color: c.text }}>不用重新訓練</b>，就能做沒特別教過的新任務。
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 600px', gap: 28, marginTop: 14, flex: 1, minHeight: 0 }}>
          {/* 左：以前 vs GPT-3 的流程圖 */}
          <Card style={{ padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: 25, fontWeight: 700 }}>
              以前叫<span style={{ color: c.cardinal }}>微調（fine-tuning）</span>：每個任務都要自己的一份標註資料、自己訓練一個模型
            </div>
            {tasks.map((t, i) => (
              <div key={t.k}>
                {i === 1 && (
                  <div style={{ fontSize: 21, fontWeight: 700, color: c.cardinal, margin: '2px 0 8px', display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ flex: 1, borderTop: `2px dashed ${c.cardinal}` }} />
                    換任務 → 資料、訓練、模型全部重來一次
                    <span style={{ flex: 1, borderTop: `2px dashed ${c.cardinal}` }} />
                  </div>
                )}
                <div style={{ display: 'grid', gridTemplateColumns: '150px auto auto auto auto', alignItems: 'center', gap: 16 }}>
                  <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.3 }}>{t.k}</div>
                  <DataPile colors={t.pile} caption={t.cap} />
                  <Arrow label={i ? '再訓練一次' : '訓練（調參數）'} />
                  <ModelBox name={t.model} only={t.only} />
                </div>
              </div>
            ))}
            <div style={{ borderTop: `1px solid ${c.line}`, marginTop: 4, paddingTop: 10, display: 'grid', gridTemplateColumns: '150px 1fr auto auto auto', alignItems: 'center', gap: 16 }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: c.cardinal, lineHeight: 1.3 }}>GPT-3：換範例就換任務</div>
              <div style={{ background: c.stone, padding: '6px 14px', fontSize: 20, lineHeight: 1.5 }}>
                <div>東西很好用，下次還會買 → 好評</div>
                <div>等了兩週才到，還壞掉 → 負評</div>
                <div>客服很親切，問題馬上解決 → ？</div>
              </div>
              <Arrow label="放進 prompt" />
              <ModelBox name="GPT-3" only="同一個模型" strong />
              <div style={{ fontSize: 22, fontWeight: 700, color: c.cardinal }}>好評</div>
            </div>
            <div style={{ fontSize: 20, color: c.muted }}>範例換成幾封標好的信，同一個 GPT-3 就改判垃圾信。示意例子，不是論文原題。</div>
          </Card>
          {/* 右：對照表＋名詞 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ fontSize: 22, border: `1.5px solid ${c.line}` }}>
              <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr 1fr', background: c.head, fontWeight: 700, borderBottom: `2px solid ${c.line}` }}>
                <div style={{ padding: '8px 12px' }} />
                <div style={{ padding: '8px 12px', color: c.muted }}>以前（微調）</div>
                <div style={{ padding: '8px 12px', color: '#fff', background: c.cardinal }}>GPT-3</div>
              </div>
              {rows.map(([k, x, y], i) => (
                <div key={k} style={{ display: 'grid', gridTemplateColumns: '150px 1fr 1fr', borderTop: i ? `1px solid ${c.line}` : 'none' }}>
                  <div style={{ padding: '10px 12px', fontWeight: 700 }}>{k}</div>
                  <div style={{ padding: '10px 12px', color: c.muted }}>{x}</div>
                  <div style={{ padding: '10px 12px', fontWeight: 700, color: c.cardinal, background: c.stone }}>{y}</div>
                </div>
              ))}
            </div>
            <Term size={22} en="標註資料" plain="每一筆都由人先寫好正確答案，模型照著學" />
            <Term size={22} en="In-context learning" zh="情境內學習" plain="參數不動，只靠 prompt 裡的範例學會新任務" />
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', fontSize: 21 }}>
              <b>範例數量：</b>
              {[['Zero-shot', '0 個'], ['One-shot', '1 個'], ['Few-shot', '幾個']].map(([k, v]) => (
                <span key={k} style={{ padding: '3px 12px', background: c.stone, border: `1px solid ${c.line}`, borderRadius: 999 }}>
                  <b style={{ color: c.cardinal }}>{k}</b> {v}
                </span>
              ))}
            </div>
            <div style={{ fontSize: 21, color: c.soft, lineHeight: 1.5 }}>
              <b style={{ color: c.text }}>跟規模有關：</b>模型越大，few-shot 效果越好。
            </div>
          </div>
        </div>
        <BlackCard style={{ marginTop: 16 }}>
          大腦變通才了，但只會回答還不是 agent：<span style={{ color: c.pink }}>還要會想（決定下一步）、會做（真的動手）</span>
        </BlackCard>
      </Pad>
      <Footer source={<PaperSrc items={[['Brown et al., 2020（GPT-3）', '2005.14165']]} p={23} />} />
    </div>
  );
};
GPT3.transition = rise;

const CoT: Page = () => (
  <div style={pageFill}>
    <Styles />
    <Pad nav="正文" agenda={HIST2} step={0}>
      <div className="cz-fadeUp">
        <Heading size={50}>agent 要會想：先寫出推理再決定（CoT），下一步選得更準</Heading>
      </div>
      <div className="cz-fadeUp" style={{ display: 'grid', gridTemplateColumns: '1fr 1.35fr', gap: 28, marginTop: 14, animationDelay: '0.08s' }}>
        <PromptBox title="一般 prompt" ok={false} lines={[['問', '達文西出生的國家，現在的首都是哪裡？'], ['答', '']]} verdict="佛羅倫斯（被最明顯的聯想帶走）" />
        <PromptBox
          title="CoT prompt：先給一個「寫出推理」的範例"
          ok
          lines={[
            ['問', '莫札特出生的國家，現在的首都是哪裡？'],
            ['答', '莫札特出生在薩爾斯堡，現在屬於奧地利。奧地利的首都是維也納。所以答案是維也納。'],
            ['問', '達文西出生的國家，現在的首都是哪裡？'],
            ['答', ''],
          ]}
          verdict="達文西出生在文西鎮，現在屬於義大利。義大利的首都是羅馬。所以答案是羅馬。"
        />
      </div>
      <div style={{ fontSize: 20, color: c.muted, marginTop: 4 }}>示意例子，不是論文原題。<b style={{ color: c.soft }}>為什麼有效：</b>模型每產生一個字只能「想」固定的量，先寫出推理＝多想幾趟，寫下的步驟後面還能回頭參考（目前的主要解釋，學界還沒定論）</div>
      <div style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: 28, marginTop: 10 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontSize: 27, fontWeight: 700 }}>不給範例也行：Zero-shot CoT</div>
          <div style={{ fontSize: 24, color: c.soft, lineHeight: 1.5 }}>只在問題後面加一句話（Kojima 等人，2022）</div>
          <Quote en="Let's think step by step." zh="讓我們一步一步思考。" />
        </div>
        <StoneCard style={{ padding: '8px 20px', display: 'grid', gridTemplateColumns: '176px 1fr', gap: 20, alignItems: 'center', borderLeft: `8px solid ${c.cardinal}` }}>
          <img src={weiCotFig3a} alt="Wei 2022 圖 3A：LaMDA 做數學應用題，CoT 在約 10^23 FLOPs 以上才贏過不用 CoT" style={{ display: 'block', width: '100%', background: '#fff' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ fontSize: 27, fontWeight: 700, color: c.cardinal }}>CoT 有效，是湧現的結果</div>
            <div style={{ fontSize: 22, lineHeight: 1.45 }}>
              數學應用題：模型不到約 <b>1,000 億參數</b>，CoT（藍線）跟直接回答差不多；過了這個規模才拉開
            </div>
            <div style={{ fontSize: 19, color: c.muted, fontStyle: 'italic', lineHeight: 1.35 }}>
              “chain of thought prompting only surpasses standard prompting … when scaled to 10²³ training FLOPs (∼100B parameters)”
            </div>
            <div style={{ fontSize: 18, color: c.muted }}>Wei 等人（Google，2022）《Emergent Abilities of Large Language Models》圖 3A，p.5</div>
          </div>
        </StoneCard>
      </div>
      <div style={{ flex: 1 }} />
      <BlackCard>
        模型完全沒變，參數一個都沒動，<span style={{ color: c.pink }}>只是 prompt 多了推理示範</span>
      </BlackCard>
    </Pad>
    <Footer source={<PaperSrc items={[['Wei et al., 2022（CoT）', '2201.11903'], ['Kojima et al., 2022', '2205.11916'], ['Wei et al., 2022（湧現能力）', '2206.07682']]} p={24} />} />
  </div>
);
CoT.transition = rise;

const CoTWhy: Page = () => {
  const LayerStack = ({ dim = false }: { dim?: boolean }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, width: 56, margin: '0 auto' }}>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} style={{ height: 8, borderRadius: 2, background: dim ? c.line : c.cardinal, opacity: dim ? 1 : 0.35 + i * 0.1 }} />
      ))}
    </div>
  );
  const Tok = ({ t, final = false }: { t: string; final?: boolean }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }}>
      <span style={{ fontSize: 24, fontWeight: 600, padding: '6px 12px', borderRadius: 4, whiteSpace: 'nowrap', background: final ? c.cardinal : c.stone, color: final ? '#fff' : c.text, border: `1px solid ${final ? c.cardinal : c.line}` }}>{t}</span>
      <LayerStack />
    </div>
  );
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="正文" agenda={HIST2} step={1}>
        <div className="cz-fadeUp">
          <Heading size={50}>CoT 有效，是因為多寫幾個字，模型就多想幾趟</Heading>
        </div>
        <Card style={{ marginTop: 26, padding: '22px 30px' }}>
          <div style={{ fontSize: 25, color: c.soft, marginBottom: 16 }}>
            模型像一條固定長度的產線（例如 80 層）：每產生<b style={{ color: c.text }}>一個字</b>，就整條跑<b style={{ color: c.text }}>一趟</b>，題目再難也不會多跑幾圈。
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginLeft: 14, fontSize: 21 }}>
              <LayerStack /> ＝ 跑一趟產線
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', rowGap: 26, alignItems: 'center' }}>
            <div style={{ fontSize: 27, fontWeight: 700, color: c.muted }}>直接回答</div>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
              <Tok t="佛羅倫斯" final />
              <span style={{ fontSize: 23, color: c.muted, alignSelf: 'center', marginLeft: 12 }}>只跑 1 趟就要給答案</span>
            </div>
            <div style={{ fontSize: 27, fontWeight: 700, color: c.cardinal }}>先寫推理</div>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, flexWrap: 'wrap' }}>
              {['達文西', '出生在', '文西鎮', '，現在', '屬於', '義大利', '。首都', '是'].map((t) => (
                <Tok key={t} t={t} />
              ))}
              <Tok t="羅馬" final />
              <span style={{ fontSize: 23, color: c.cardinal, fontWeight: 600, alignSelf: 'center', marginLeft: 6 }}>跑了 9 趟才給答案</span>
            </div>
          </div>
        </Card>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, marginTop: 24 }}>
          {[
            ['多跑幾趟', '每個字能「想」的量是固定的；多寫幾個字＝多跑幾趟產線＝更多思考量'],
            ['寫下來的就是工作記憶', '後面的字可以透過 attention 回頭讀前面寫的步驟'],
            ['難題拆成小步驟', '每一步都變簡單，比較不容易錯'],
          ].map(([k, d], i) => (
            <div key={k} style={{ display: 'grid', gridTemplateColumns: '50px 1fr', gap: 14, alignItems: 'start' }}>
              <Num n={i + 1} size={44} />
              <div>
                <div style={{ fontSize: 28, fontWeight: 700 }}>{k}</div>
                <div style={{ fontSize: 23, color: c.soft, lineHeight: 1.5, marginTop: 4 }}>{d}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Term size={23} en="Attention" plain="產生每個字時，可以回頭看前面所有字、挑出相關的來用" />
          <div style={{ fontSize: 21, color: c.muted }}>以上是目前的主要解釋，學界還沒有完全定論。</div>
        </div>
      </Pad>
      <Footer source={<PaperSrc items={[['Wei et al., 2022', '2201.11903']]} />} />
    </div>
  );
};
CoTWhy.transition = rise;

// 過渡頁：歷史的下半段
const HistTurn: Page = () => (
  <OutlineDivider
    idx={0}
    kicker="第 1 段 · 下半：有了通用的大腦之後"
    title="還要補上 agent 的兩件事：會想、會做"
    sub="Agent 要能觀察、自己行動：會想＝決定下一步，會做＝真的去動手"
    steps={['會想：Chain-of-Thought', '會做：讓 LLM 輸出動作', '合起來：ReAct，就是 LLM agent 的迴圈']}
  />
);
HistTurn.transition = rise;

// Agent 名詞定義：課程 p21 Russell & Norvig 定義＋p22 agent–environment 迴圈
const AgentDef: Page = () => (
  <div style={pageFill}>
    <Styles />
    <Pad nav="正文" agenda={HIST} step={0}>
      <div className="cz-fadeUp">
        <Heading size={50}>Agent 是能觀察環境、自己行動的角色：恆溫器、人、機器人都算</Heading>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 860px', gap: 32, marginTop: 22, flex: 1, minHeight: 0 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Quote en={<><b>agens</b>: one who acts</>} zh="字源是拉丁文 agens，意思是「行動的人」（15 世紀末）" />
          <Quote style={{ fontSize: 26 }} en="anything that perceives through sensors and acts through actuators" zh="透過感測器感知、透過執行器行動的任何東西（Russell & Norvig 教科書，1995）" />
          <StoneCard style={{ padding: '18px 24px', fontSize: 25, lineHeight: 1.6 }}>
            <b style={{ color: c.cardinal }}>白話：</b>這個定義刻意放得很寬。恆溫器「感知」室溫、「行動」開關暖氣，就算一個 agent；人、機器人、軟體也都算。
            重點不在聰不聰明，而在<b>「看到什麼 → 做什麼」</b>。
          </StoneCard>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {[
              ['感知（perceive）', '恆溫器：讀到室溫 18 度', '寫程式的 agent：讀檔案、看指令跑出來的結果'],
              ['行動（act）', '恆溫器：打開暖氣', '寫程式的 agent：改檔案、執行指令'],
            ].map(([k, a1, a2]) => (
              <Card key={k} style={{ padding: '14px 18px' }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: c.cardinal }}>{k}</div>
                <div style={{ fontSize: 21, lineHeight: 1.5, marginTop: 6 }}>{a1}</div>
                <div style={{ fontSize: 21, lineHeight: 1.5, color: c.soft }}>{a2}</div>
              </Card>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <img src={l01Loop} alt="原投影片 p22：Sutton 與 Barto 的 agent–environment 迴圈" style={{ display: 'block', width: '100%', maxHeight: 470, objectFit: 'contain', border: `1.5px solid ${c.line}` }} />
          <div style={{ fontSize: 22, lineHeight: 1.5 }}>
            <b style={{ color: c.cardinal }}>agent–environment 迴圈（原投影片 p22）：</b>agent 做一個動作（action）→ 環境回傳新的狀態（state）和獎勵（reward）→ agent 再決定下一步，一直重複。
          </div>
        </div>
      </div>
      <BlackCard style={{ marginTop: 14 }}>
        LLM 時代沿用同一個迴圈，<span style={{ color: c.pink }}>把做決定的大腦換成 LLM</span>
      </BlackCard>
    </Pad>
    <Footer source={<span>來源：Russell & Norvig《AI: A Modern Approach》1995（<a href={slideUrl(21)} style={{ color: c.cardinal, textDecoration: 'underline' }}>投影片 p21</a>；字源 p19）· Sutton & Barto《Reinforcement Learning》1998（<a href={slideUrl(22)} style={{ color: c.cardinal, textDecoration: 'underline' }}>投影片 p22</a>）· 白話與例子為讀書會補充</span>} />
  </div>
);
AgentDef.transition = rise;

// Agent 的 50 年：課程 p19–22 只列名字，說明參考 bohr wiki〈History of agents〉（課外補充）
const AgentHistory: Page = () => {
  const rows: { y: string; who: string; what: string; today: string; star?: boolean }[] = [
    { y: '1973', who: 'Hewitt 等人〈ACTOR〉', what: 'AI 論文第一次用到 agent 這個詞', today: '—' },
    { y: '1980', who: 'Contract Net Protocol', what: '主管公告任務 → 各 agent 投標 → 得標的去做、做完回報', today: '多 agent 系統「派工給子 agent」', star: true },
    { y: '1986', who: 'Minsky《心智社會》', what: '心智由很多簡單的小 agent 組成，智慧來自它們的互動', today: '複合式系統：能力來自元件怎麼配合', star: true },
    { y: '1994', who: 'Maes《設計自主 agent》', what: '向生物學取經，由下往上：簡單模組互動出複雜行為', today: '不靠一個中央大腦規劃一切' },
    { y: '1995', who: 'Wooldridge & Jennings', what: '用四個特性定義 agent，把 agent 研究整理成一門學問', today: '自主程度是可以調的設計選擇', star: true },
    { y: '1995', who: 'Russell & Norvig 教科書', what: '把 agent 當成整個 AI 的核心概念', today: '「觀察 → 決定 → 行動」迴圈', star: true },
    { y: '1998', who: 'Sutton & Barto', what: '強化學習：agent 自己試、看獎勵，慢慢學會', today: 'LLM agent 沿用的迴圈', star: true },
    { y: '2015', who: 'DQN（Mnih 等人）', what: '用強化學習讓電腦看畫面玩 Atari 遊戲', today: '缺點：一個任務要專門訓練一顆大腦' },
  ];
  const cols = '110px 330px 1fr 470px';
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="正文" agenda={HIST2} step={5}>
        <div className="cz-fadeUp">
          <Heading size={52}>Agent 研究已有 50 年：今天的派工、模組化、迴圈設計，當年都出現過</Heading>
        </div>
        <div className="cz-fadeUp" style={{ marginTop: 18, border: `1.5px solid ${c.line}`, animationDelay: '0.08s' }}>
          <div style={{ display: 'grid', gridTemplateColumns: cols, background: c.head, fontWeight: 700, fontSize: 22, color: c.muted, padding: '8px 18px', gap: 16 }}>
            <span>年份</span>
            <span>誰</span>
            <span>做了什麼（白話）</span>
            <span style={{ color: c.cardinal }}>今天對應到</span>
          </div>
          {rows.map((r, i) => (
            <div key={r.y + r.who} style={{ display: 'grid', gridTemplateColumns: cols, alignItems: 'center', gap: 16, padding: '14px 18px', borderTop: `1px solid ${c.line}`, background: i % 2 ? c.bg : c.stone, fontSize: 23, lineHeight: 1.35 }}>
              <span style={{ fontSize: 26, fontWeight: 700 }}>{r.y}</span>
              <span style={{ fontWeight: 700 }}>{r.who}</span>
              <span>{r.what}</span>
              <span style={{ color: r.star ? c.cardinal : c.muted, fontWeight: r.star ? 700 : 400 }}>{r.today}</span>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 19, color: c.muted, marginTop: 8 }}>
          投影片 p19–22 只列名字；說明是 bohr wiki 作者的課外補充。Maes 那本書出版社記為 1991 年，投影片寫 1994。
        </div>
        <div style={{ flex: 1 }} />
        <BlackCard>
          概念和迴圈早就有了；LLM 補上一顆不用每個任務重新訓練的大腦，<span style={{ color: c.pink }}>ReAct 再把它接進迴圈</span>
        </BlackCard>
      </Pad>
      <Footer source={
        <span>
          來源：CS329Z 第 {LECTURE.n} 講投影片 p19–22 ·{' '}
          <a href="https://github.com/bohr109/cs329z-learning-notes/blob/main/lectures/01a-history-of-agents.md" style={{ color: c.cardinal, textDecoration: 'underline' }}>bohr wiki〈History of agents〉</a>
        </span>
      } />
    </div>
  );
};
AgentHistory.transition = rise;

const ActLine: Page = () => {
  const works = [
    { k: 'SayCan', who: 'Google · 2022', d: '把「我打翻飲料了」拆成機器人做得到的動作', eg: '找海綿 → 拿起來 → 拿過去' },
    { k: 'WebGPT', who: 'OpenAI · 2021', d: '讓模型操作瀏覽器：搜尋、點連結、引用資料', eg: 'Search → Click → Quote' },
    { k: '文字冒險遊戲', who: 'Yao 等人 · 2020', d: '讓模型下指令玩文字遊戲；第一作者就是後來 ReAct 的作者', eg: 'go north → open door' },
  ];
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="正文" agenda={HIST2} step={1}>
        <div className="cz-fadeUp">
          <Heading size={50}>agent 要會做：輸出直接當動作，但不先想就動手，長任務會迷路</Heading>
        </div>
        <div style={{ fontSize: 28, lineHeight: 1.5, marginTop: 16 }}>
          研究問題：LLM 能不能<b style={{ color: c.cardinal }}>執行任務</b>，而不只是回答問題？衡量方式是<b>任務成功率</b>。
        </div>
        <div className="cz-fadeUp" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, marginTop: 22, animationDelay: '0.08s' }}>
          {works.map((w) => (
            <Card key={w.k} style={{ padding: '22px 26px', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 34, fontWeight: 700, color: c.cardinal }}>{w.k}</span>
                <span style={{ fontSize: 21, color: c.muted, fontWeight: 600 }}>{w.who}</span>
              </div>
              <div style={{ fontSize: 25, lineHeight: 1.5 }}>{w.d}</div>
              <div style={{ marginTop: 'auto', fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 21, background: c.head, border: `1px solid ${c.line}`, padding: '8px 12px', borderRadius: 4 }}>{w.eg}</div>
            </Card>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 700px', gap: 32, marginTop: 26, flex: 1, minHeight: 0 }}>
          <StoneCard style={{ padding: '20px 28px', borderLeft: `10px solid ${c.cardinal}` }}>
            <div style={{ fontSize: 27, fontWeight: 700, color: c.cardinal }}>盲點</div>
            <div style={{ fontSize: 26, lineHeight: 1.55, marginTop: 8 }}>
              多半是「看到狀況 → 直接輸出動作」，中間沒有思考。任務一長、或需要中途修正時，就容易迷路。
            </div>
          </StoneCard>
          {/* 會想 × 會做 */}
          <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr 1fr', gridTemplateRows: '44px 1fr 1fr', gap: 8, fontSize: 24 }}>
            <div />
            <div style={{ textAlign: 'center', fontWeight: 700, color: c.muted, alignSelf: 'end' }}>不會動手</div>
            <div style={{ textAlign: 'center', fontWeight: 700, color: c.muted, alignSelf: 'end' }}>會動手</div>
            <div style={{ fontWeight: 700, color: c.muted, alignSelf: 'center' }}>會想</div>
            <div style={{ background: c.stone, border: `1px solid ${c.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>CoT</div>
            <div style={{ background: c.cardinal, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>ReAct</div>
            <div style={{ fontWeight: 700, color: c.muted, alignSelf: 'center' }}>不太會想</div>
            <div style={{ border: `1px dashed ${c.line}` }} />
            <div style={{ background: c.stone, border: `1px solid ${c.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, textAlign: 'center' }}>行動路線</div>
          </div>
        </div>
      </Pad>
      <Footer source={<PaperSrc items={[['SayCan（Ahn et al., 2022）', '2204.01691'], ['WebGPT（Nakano et al., 2021）', '2112.09332'], ['Yao et al., 2020', '2010.02903']]} />} />
    </div>
  );
};
ActLine.transition = rise;

// ReAct 的問題意識：論文 p1–2、p5
const ReActProblem: Page = () => {
  const lanes = [
    { k: '只想', eg: '推理路線，例：CoT', d: '只用模型腦中的知識推理，不接觸外界', bad: '論文稱它是 "static black box"：會編造事實，錯誤一路傳下去' },
    { k: '只做', eg: '行動路線，例：WebGPT、SayCan', d: '看到狀況就直接輸出動作', bad: '不會針對目標先想，也不記得做到哪；任務一長就迷路' },
  ];
  const arms: [string, string, boolean][] = [
    ['Standard', '只給答案', false],
    ['CoT', '只留「想」', false],
    ['Act', '只留「做、看」', false],
    ['ReAct', '想＋做＋看', true],
  ];
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="正文" agenda={HIST2} step={3}>
        <div className="cz-fadeUp">
          <Heading size={50}>於是 ReAct 問：「想」和「做」一直分開研究，合起來會更好嗎？</Heading>
        </div>
        <div className="cz-fadeUp" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginTop: 20, animationDelay: '0.08s' }}>
          {lanes.map((l) => (
            <Card key={l.k} style={{ padding: '22px 28px', display: 'flex', flexDirection: 'column', gap: 12, borderTop: `8px solid ${c.faint}` }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
                <span style={{ fontSize: 34, fontWeight: 700 }}>{l.k}</span>
                <span style={{ fontSize: 21, color: c.muted, fontWeight: 600 }}>{l.eg}</span>
              </div>
              <div style={{ fontSize: 27, lineHeight: 1.45 }}>{l.d}</div>
              <div style={{ fontSize: 24, lineHeight: 1.45, color: c.cardinal, background: c.stone, padding: '10px 16px' }}>缺點：{l.bad}</div>
            </Card>
          ))}
        </div>
        <Quote
          style={{ marginTop: 24 }}
          en="… if such a combination can bring systematic benefits compared to reasoning or acting alone."
          zh="論文要回答的問題：把兩者結合起來，能不能比只推理或只行動，帶來系統性的好處？"
        />
        <div style={{ fontSize: 28, fontWeight: 700, marginTop: 28 }}>
          實驗怎麼比：同一個模型、同一組人寫的示範，刪掉不同部分當對照組
        </div>
        <div className="cz-fadeUp" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginTop: 10, animationDelay: '0.14s' }}>
          {arms.map(([k, d, star]) => (
            <div key={k} style={{ padding: '20px 24px', background: star ? c.cardinal : c.stone, color: star ? '#fff' : c.text, border: `1px solid ${star ? c.cardinal : c.line}`, borderRadius: 4 }}>
              <div style={{ fontSize: 34, fontWeight: 700 }}>{k}</div>
              <div style={{ fontSize: 25, opacity: 0.9 }}>{d}</div>
            </div>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <BlackCard>
          比的是同一個模型（凍結的 PaLM-540B）的四種 prompt 寫法，<span style={{ color: c.pink }}>模型本身完全沒改</span>
        </BlackCard>
      </Pad>
      <Footer source={<PaperSrc items={[['Yao et al., 2022（ReAct）', '2210.03629']]} />} />
    </div>
  );
};
ReActProblem.transition = rise;

const ReActLoop: Page = () => {
  const trace: [string, string][] = [
    ['想', '我需要先查達文西的出生地'],
    ['做', 'Search[達文西]'],
    ['看', '達文西生於文西鎮，在今天的義大利'],
    ['想', '義大利的首都是羅馬，可以回答了'],
    ['做', 'Finish[羅馬]'],
  ];
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="正文" agenda={HIST2} step={2}>
        <div className="cz-fadeUp">
          <Heading size={46}>ReAct 把想和做接成迴圈：觀察 → 想 → 做 → 再觀察，就是 LLM agent</Heading>
        <div style={{ fontSize: 22, color: c.muted, marginTop: 6 }}>Yao 等人，2022；ICLR 2023</div>
        </div>
        <div style={{ fontSize: 26, lineHeight: 1.5, marginTop: 14, color: c.soft }}>
          普林斯頓＋Google Brain。人做事是<b style={{ color: c.text }}>邊想邊做</b>的：做菜缺食材就改計畫、不確定就去查。ReAct 一樣只靠 prompt 示範，讓模型交錯寫出「思考 → 行動 → 觀察」。
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 820px', gap: 36, marginTop: 22, flex: 1, minHeight: 0 }}>
          <div className="cz-fadeUp" style={{ display: 'flex', flexDirection: 'column', gap: 16, animationDelay: '0.08s' }}>
            <div style={{ fontSize: 24, fontWeight: 700, color: c.cardinal }}>如果模型連「達文西出生在哪」都記錯，CoT 救不了；ReAct 會先去查（示意）</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {trace.map(([k, v], i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '76px 1fr', alignItems: 'center', gap: 14 }}>
                  <span style={{ fontSize: 24, fontWeight: 700, textAlign: 'center', padding: '6px 0', borderRadius: 4, background: k === '做' ? c.cardinal : k === '看' ? c.lagunita : c.stone, color: k === '想' ? c.text : '#fff', border: k === '想' ? `1px solid ${c.line}` : 'none' }}>{k}</span>
                  <span style={{ fontSize: 26, fontFamily: k === '做' ? 'ui-monospace, Menlo, monospace' : FONT }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 18, fontSize: 21, color: c.muted, marginTop: 6 }}>
              <span>想＝Thought</span>
              <span>做＝Act（呼叫工具）</span>
              <span>看＝Obs（工具回傳的結果）</span>
            </div>
            <Quote style={{ marginTop: 'auto' }} en="ReAct: Synergizing Reasoning and Acting in Language Models" zh="ReAct：讓語言模型的推理和行動互相加強" />
          </div>
          <div className="cz-fadeUp" style={{ display: 'flex', flexDirection: 'column', gap: 9, animationDelay: '0.14s' }}>
            <div style={{ fontSize: 24, fontWeight: 700 }}>
              論文 Figure 1：同一題，三種做法 <span style={{ fontSize: 19, color: c.muted, fontWeight: 600 }}>（原投影片 p35–36 的 Apple Remote 題）</span>
            </div>
            {([
              ['只想', 'CoT', '以為是搭配 Apple TV，第一步就記錯，也沒辦法查證', 'iPhone、iPad、iPod Touch', false],
              ['只做', 'Act', '搜了 3 次、查到 Front Row，卻不會把結果整理成答案', 'yes（答非所問）', false],
              ['想＋做', 'ReAct', '查 → 查不到 → 想到換關鍵字 → 查到', 'keyboard function keys', true],
            ] as [string, string, string, string, boolean][]).map(([k, en, how, ans, ok]) => (
              <div key={en} style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 14, alignItems: 'center', padding: '4px 14px', background: ok ? c.stone : c.bg, border: `1.5px solid ${ok ? c.cardinal : c.line}` }}>
                <div>
                  <div style={{ fontSize: 25, fontWeight: 700, color: ok ? c.cardinal : c.text }}>{k}</div>
                  <div style={{ fontSize: 18, color: c.muted, fontWeight: 600 }}>{en}</div>
                </div>
                <div style={{ fontSize: 20, lineHeight: 1.35 }}>
                  {how}
                  <div style={{ fontWeight: 700, color: ok ? c.cardinal : c.muted }}>
                    答：{ans} {ok ? '✓' : '✗'}
                  </div>
                </div>
              </div>
            ))}
            <div style={{ fontSize: 24, fontWeight: 700, marginTop: 0 }}>
              ReAct 好多少 <span style={{ fontSize: 19, color: c.muted, fontWeight: 600 }}>差幾個百分點（論文 Table 1、3、4）</span>
            </div>
            <div style={{ border: `1.5px solid ${c.line}`, fontSize: 22 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr 1fr', background: c.head, fontWeight: 700, color: c.muted, padding: '6px 14px' }}>
                <span>任務</span>
                <span>比只想（CoT）</span>
                <span>比只做（Act）</span>
              </div>
              {([
                ['FEVER 事實查核', '+4.6', '+2.0'],
                ['HotpotQA 多步問答', '−2.0', '+1.7'],
                ['ALFWorld 家務遊戲', '不適用', '+26'],
                ['WebShop 網購', '不適用', '+9.9'],
              ] as [string, string, string][]).map(([k, a, b]) => (
                <div key={k} style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr 1fr', padding: '3px 14px', borderTop: `1px solid ${c.line}` }}>
                  <span>{k}</span>
                  <b style={{ color: a.startsWith('+') ? c.cardinal : c.muted }}>{a}</b>
                  <b style={{ color: c.cardinal }}>{b}</b>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 18, color: c.muted, lineHeight: 1.4 }}>互動任務一定要動手，論文沒有「只想」的版本；ALFWorld、WebShop 用最佳一次的成功率</div>
          </div>
        </div>
      </Pad>
      <Footer source={<span><PaperSrc items={[['Yao et al., 2022（ReAct）', '2210.03629']]} p={36} /> · 論文用同一個模型（凍結的 PaLM-540B），只換 prompt 寫法比較只想、只做、想＋做</span>} />
    </div>
  );
};
ReActLoop.transition = rise;

const ReActResult: Page = () => {
  type Bar = [string, number, boolean];
  const groups: { k: string; sub: string; max: number; bars: Bar[]; note?: string }[] = [
    { k: 'FEVER', sub: '事實查核（準確率 %）', max: 70, bars: [['Standard', 57.1, false], ['CoT（只想）', 56.3, false], ['Act（只做）', 58.9, false], ['ReAct', 60.9, true]] },
    { k: 'HotpotQA', sub: '多步問答（完全答對 %）', max: 70, bars: [['Standard', 28.7, false], ['CoT（只想）', 29.4, false], ['Act（只做）', 25.7, false], ['ReAct', 27.4, true]], note: 'ReAct 略輸 CoT；兩者搭配 35.1 最高' },
  ];
  const inter: [string, string, number, number][] = [
    ['ALFWorld', '文字版家務遊戲', 45, 71],
    ['WebShop', '模擬網購', 30.1, 40.0],
  ];
  const BarRow = ([k, v, star]: Bar, max: number) => (
    <div key={k} style={{ display: 'grid', gridTemplateColumns: '190px 1fr 80px', alignItems: 'center', gap: 12, fontSize: 24 }}>
      <span style={{ fontWeight: star ? 700 : 600, color: star ? c.cardinal : c.soft }}>{k}</span>
      <span style={{ height: 30, background: c.head }}>
        <span style={{ display: 'block', height: '100%', width: `${(v / max) * 100}%`, background: star ? c.cardinal : c.faint }} />
      </span>
      <b style={{ color: star ? c.cardinal : c.text }}>{v}</b>
    </div>
  );
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="正文" agenda={HIST2} step={3}>
        <div className="cz-fadeUp">
          <Heading size={48}>邊想邊做的 agent 比只想、只做都準：查真資料少幻覺，但搜不到就卡住</Heading>
        </div>
        <div className="cz-fadeUp" style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: 26, marginTop: 20, animationDelay: '0.08s' }}>
          <Card style={{ padding: '18px 26px', display: 'flex', flexDirection: 'column', gap: 22 }}>
            {groups.map((g) => (
              <div key={g.k} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ fontSize: 27, fontWeight: 700 }}>
                  {g.k} <span style={{ fontSize: 20, color: c.muted, fontWeight: 600 }}>{g.sub}</span>
                </div>
                {g.bars.map((b) => BarRow(b, g.max))}
                {g.note && <div style={{ fontSize: 23, color: c.cardinal, fontWeight: 600 }}>{g.note}</div>}
              </div>
            ))}
          </Card>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Card style={{ padding: '18px 26px', display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div style={{ fontSize: 27, fontWeight: 700 }}>互動任務 <span style={{ fontSize: 20, color: c.muted, fontWeight: 600 }}>成功率 %，最佳一次</span></div>
              {inter.map(([k, d, a, r]) => (
                <div key={k} style={{ display: 'grid', gridTemplateColumns: '190px 1fr', alignItems: 'center', gap: 10 }}>
                  <div>
                    <div style={{ fontSize: 23, fontWeight: 700 }}>{k}</div>
                    <div style={{ fontSize: 18, color: c.muted }}>{d}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, fontSize: 22 }}>
                    <span style={{ color: c.muted }}>Act <b style={{ fontSize: 30 }}>{a}</b></span>
                    <span style={{ color: c.muted }}>→</span>
                    <span style={{ color: c.cardinal }}>ReAct <b style={{ fontSize: 40 }}>{r}</b></span>
                  </div>
                </div>
              ))}
              <div style={{ fontSize: 22, color: c.soft, lineHeight: 1.45 }}>也比用大量資料訓練的模仿學習、強化學習方法高 34、10 個百分點</div>
            </Card>
            <StoneCard style={{ padding: '18px 26px', borderLeft: `8px solid ${c.cardinal}`, flex: 1 }}>
              <div style={{ fontSize: 27, fontWeight: 700, color: c.cardinal }}>為什麼更準</div>
              <div style={{ fontSize: 24, lineHeight: 1.6, marginTop: 6 }}>
                <b>做 → 幫想：</b>查真實資料，答錯的題目裡幻覺佔 0%（CoT 是 56%）
                <br />
                <b>想 → 幫做：</b>先想再做，長任務不容易迷路
              </div>
            </StoneCard>
          </div>
        </div>
        <div style={{ flex: 1 }} />
        <BlackCard style={{ fontSize: 26 }}>
          想和做互相幫忙；但 ReAct 很依賴搜尋品質，搜不到有用資料就容易卡住，<span style={{ color: c.pink }}>所以問答題跟 CoT 搭配最好</span>
        </BlackCard>
      </Pad>
      <Footer source={<PaperSrc items={[['Yao et al., 2022（ReAct）Table 1–4', '2210.03629']]} p={37} />} />
    </div>
  );
};
ReActResult.transition = rise;

// ReAct 是 agent 的前身：課程 p25、p29
const AgentPrecursor: Page = () => {
  const map: [string, string, string][] = [
    ['模型本身', 'LLM Core', 'LLM 核心'],
    ['Think[…]', 'Planning & Reasoning', '規劃與推理'],
    ['到目前為止的紀錄', 'Memory', '記憶'],
    ['Act:', 'Tools', '工具'],
    ['Obs:', 'Environment', '外部環境'],
  ];
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="正文" agenda={HIST2} step={4}>
        <div className="cz-fadeUp">
          <Heading size={50}>ReAct 紀錄裡的每一塊，就是今天 agent 的一個零件</Heading>
        </div>
        <div className="cz-fadeUp" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30, marginTop: 22, animationDelay: '0.08s' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: 26, fontWeight: 700 }}>時間上：ReAct 之後半年，agent 接連出現</div>
            <img src={l01Timeline} alt="原投影片 p25：ReAct、ChatGPT、GPT-4、BabyAGI、AutoGPT 時間軸" style={{ display: 'block', width: '100%', border: `1.5px solid ${c.line}` }} />
            <div style={{ fontSize: 20, color: c.muted }}>原投影片 p25：ReAct（2022/10）→ ChatGPT → GPT-4 → BabyAGI、AutoGPT（2023/3）</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: 26, fontWeight: 700 }}>結構上：ReAct 紀錄的每一塊，都是 agent 的一個元件</div>
            <div style={{ border: `1.5px solid ${c.line}`, fontSize: 26 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 40px 1.3fr', background: c.head, fontWeight: 700, padding: '8px 16px', color: c.muted }}>
                <span>ReAct 紀錄裡的</span>
                <span />
                <span>Agent 的元件</span>
              </div>
              {map.map(([a, en, zh], i) => (
                <div key={en} style={{ display: 'grid', gridTemplateColumns: '1fr 40px 1.3fr', alignItems: 'center', padding: '18px 18px', borderTop: `1px solid ${c.line}`, background: i % 2 ? c.bg : c.stone }}>
                  <span style={{ fontFamily: a.includes(':') || a.includes('[') ? 'ui-monospace, Menlo, monospace' : FONT }}>{a}</span>
                  <span style={{ color: c.muted }}>→</span>
                  <span>
                    <b style={{ color: c.cardinal }}>{en}</b> <span style={{ color: c.soft }}>{zh}</span>
                  </span>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 20, color: c.muted }}>原投影片 p29「Anatomy of an Agent」，標註 ReAct: Yao et al., 2022</div>
          </div>
        </div>
        <div style={{ flex: 1 }} />
        <BlackCard>
          ReAct 的「想、做、看」，<span style={{ color: c.pink }}>就是今天 agent 迴圈的骨架</span>
        </BlackCard>
      </Pad>
      <Footer source={<Src p={25} extra="p29" />} />
    </div>
  );
};
AgentPrecursor.transition = rise;

// 產品三代：用 ReAct 的「想、做、看」看每一代做到哪一步（課程沒談產品，分期是讀書會整理）
const Products: Page = () => {
  type Who = 'ai' | 'me' | 'half';
  const rows: { gen: string; name: string; who: string; like: string; steps: [Who, string][]; eg: string; star?: boolean }[] = [
    { gen: 'A', name: '只會回答', who: 'ChatGPT（2022/11）', like: '≈ CoT：只想', steps: [['ai', '模型'], ['me', '你'], ['me', '你']], eg: '你問怎麼修 bug，它給建議；改、跑、看錯誤訊息都是你' },
    { gen: 'B', name: '幫你寫', who: 'GitHub Copilot（2021）、早期 Cursor（2023）', like: '想＋寫出動作', steps: [['ai', '模型'], ['half', '模型寫\n你按下'], ['me', '你']], eg: '它在編輯器裡補完程式碼；要不要用、跑了有沒有錯，由你判斷' },
    { gen: 'C', name: '自己跑完迴圈', who: 'Claude Code、OpenAI Codex（2025）', like: '≈ ReAct：想、做、看', steps: [['ai', '模型'], ['ai', '模型'], ['ai', '模型']], eg: '跑 rg 得到 command not found → 自己改用 grep 繼續找', star: true },
  ];
  const cols = '440px 170px 190px 170px 1fr';
  const cell = (w: Who): React.CSSProperties => ({
    display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', whiteSpace: 'pre-line',
    fontSize: w === 'half' ? 22 : 26, fontWeight: 700, lineHeight: 1.25,
    background: w === 'ai' ? c.cardinal : w === 'half' ? c.pink : c.stone,
    color: w === 'ai' ? '#fff' : w === 'half' ? c.cardinalDeep : c.muted,
    border: w === 'me' ? `1px solid ${c.line}` : 'none',
  });
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="正文" agenda={HIST2} step={5}>
        <div className="cz-fadeUp">
          <Heading size={50}>之後的產品沿著這個迴圈長出三代：只會回答 → 幫你寫 → 自己跑完迴圈</Heading>
        </div>
        <div style={{ fontSize: 26, lineHeight: 1.5, marginTop: 12, color: c.soft }}>
          拿上一頁的「想 → 做 → 看」對照寫程式的 AI 產品：<b style={{ color: c.cardinal }}>紅格是模型自己做的</b>，灰格還要靠你。
        </div>
        <div className="cz-fadeUp" style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 20, animationDelay: '0.08s' }}>
          <div style={{ display: 'grid', gridTemplateColumns: cols, gap: 12, fontSize: 24, fontWeight: 700, color: c.muted }}>
            <div />
            <div style={{ textAlign: 'center' }}>想</div>
            <div style={{ textAlign: 'center' }}>做</div>
            <div style={{ textAlign: 'center' }}>看結果</div>
            <div style={{ paddingLeft: 8 }}>例子</div>
          </div>
          {rows.map((r) => (
            <div key={r.gen} style={{ display: 'grid', gridTemplateColumns: cols, gap: 12, minHeight: 132 }}>
              <div style={{ padding: '14px 20px', background: r.star ? c.stone : c.bg, border: `1.5px solid ${r.star ? c.cardinal : c.line}`, borderLeft: `10px solid ${r.star ? c.cardinal : c.faint}`, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 4 }}>
                <div style={{ fontSize: 30, fontWeight: 700, color: r.star ? c.cardinal : c.text }}>{r.gen}. {r.name}</div>
                <div style={{ fontSize: 20, color: r.star ? c.cardinal : c.muted, fontWeight: 600 }}>{r.like}</div>
                <div style={{ fontSize: 21, color: c.soft, lineHeight: 1.35 }}>{r.who}</div>
              </div>
              {r.steps.map(([w, t], i) => (
                <div key={i} style={cell(w)}>{t}</div>
              ))}
              <div style={{ padding: '12px 18px', fontSize: 23, lineHeight: 1.5, display: 'flex', alignItems: 'center', background: c.head, fontFamily: r.star ? 'ui-monospace, Menlo, monospace' : FONT }}>
                <span style={{ fontFamily: FONT }}>{r.eg}</span>
              </div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 21, color: c.muted, marginTop: 14 }}>
          分期看的是做法，不是公司：今天 Copilot、Cursor 也都有 agent 模式。C 的例子出自 bohr wiki 導讀的實務補充（作者用 Copilot 遇到的情況）。
        </div>
        <div style={{ flex: 1 }} />
        <BlackCard>
          三代模型都會想；往後走，「做」和「看」一步步交給模型，<span style={{ color: c.pink }}>交得越多，越接近 agent。</span>
        </BlackCard>
      </Pad>
      <Footer
        source={
          <span>
            來源：產品分期為讀書會整理（課程沒有談產品）· 時間軸 CS329Z 第 {LECTURE.n} 講投影片 p25 ·{' '}
            <a href="https://github.com/bohr109/cs329z-learning-notes/blob/main/lectures/01-introduction-to-agentic-systems.md#the-agent-loop-and-its-components" style={{ color: c.cardinal, textDecoration: 'underline' }}>
              bohr wiki 第 1 講導讀
            </a>
          </span>
        }
      />
    </div>
  );
};
Products.transition = rise;

// ── 5. 章節過渡 ────────────────────────────────────────────

const COMP: Agenda = {
  part: '2 · Agent 的組成',
  items: ['五個零件', '工程決定', '記憶', '工具'],
  story: [
    '五個零件：LLM、規劃推理、記憶、工具、環境',
    '工程決定：每個零件怎麼設計、怎麼壞',
    '記憶：存什麼、什麼時候放回 prompt',
    '工具：模型要做對四個決定',
  ],
};

const SYS: Agenda = {
  part: '3 · 複合式 AI 系統',
  items: ['三層工作', '誰決定步驟', '真實案例', 'RAG', '工具呼叫', 'MCP'],
  story: [
    '三層工作：系統、資料、評估',
    '誰決定步驟：workflow 還是 agent',
    '真實案例：客服改回固定 workflow',
    'RAG：先查資料，再回答',
    '工具呼叫：四步驟，執行前先把關',
    'MCP：工具的共同插座',
  ],
};

const CHAL: Agenda = {
  part: '4 · 五個難題',
  items: ['五個難題', '可靠度', '安全'],
  story: [
    '五個難題：這門課後半段的課表',
    '可靠度：跑對一次不代表下次也對',
    '安全：一個彈出視窗就能帶走 agent',
  ],
};


// ── 第 2 段：每個零件的工程決定 ─────────────────────────
const EngDecisions: Page = () => {
  const rows: [string, string[], string[], string][] = [
    ['LLM 核心', ['能力夠不夠做這件事', '價格、速度怎麼取捨', '換新模型時要重測'], ['回應太慢、帳單太貴', '能力不夠，怎麼改 prompt 都做不好'], '第 2 講'],
    ['規劃推理', ['每一步交給模型，還是程式碼先排好', '要不要讓它多想幾次（同一題想好幾次、失敗後反省再試）', '什麼時候該停'], ['繞圈、一直重試同一招', '做到一半就說完成', '多想＝多叫幾次模型，成本翻倍'], '第 6 講'],
    ['記憶', ['存什麼、存在哪', '什麼時候放回 prompt', '太長時怎麼壓縮'], ['忘了使用者交代的規則（OpenClaw 刪信）', '重複做同一件事'], '第 7 講'],
    ['工具', ['給哪些工具', '說明和參數怎麼寫', '結果怎麼回傳'], ['叫錯工具、參數填錯', '看錯回傳結果（0.29 寫成 0.29%）'], '第 4 講'],
    ['外部環境', ['在哪裡跑：沙盒還是正式機', '能碰到哪些系統和資料', '哪些動作要人先同意'], ['動到不該動的東西：刪錯檔、寄錯信', '被網頁裡藏的指令帶走'], '第 17 講'],
  ];
  const Bullets = ({ items, color }: { items: string[]; color: string }) => (
    <div style={{ padding: '8px 14px', lineHeight: 1.38, color, display: 'flex', flexDirection: 'column', gap: 2 }}>
      {items.map((x) => (
        <div key={x} style={{ display: 'grid', gridTemplateColumns: '18px 1fr' }}>
          <span style={{ color: c.cardinal, fontWeight: 700 }}>•</span>
          <span>{x}</span>
        </div>
      ))}
    </div>
  );
  const cols = '150px 1.15fr 1fr 110px';
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="正文" agenda={COMP} step={1}>
        <Heading size={50}>對工程師來說，每個零件都是一個設計決定，也都有自己的壞法</Heading>
        <div style={{ fontSize: 24, color: c.soft, lineHeight: 1.5, marginTop: 8 }}>
          檢驗自己懂沒懂：agent 壞了，你說得出<b style={{ color: c.text }}>是哪個零件壞的、要改哪裡</b>嗎？
        </div>
        <div style={{ marginTop: 12, fontSize: 21, border: `1.5px solid ${c.line}` }}>
          <div style={{ display: 'grid', gridTemplateColumns: cols, background: c.head, fontWeight: 700, borderBottom: `2px solid ${c.line}`, fontSize: 22 }}>
            <div style={{ padding: '8px 14px' }}>零件</div>
            <div style={{ padding: '8px 14px' }}>你要決定什麼</div>
            <div style={{ padding: '8px 14px', color: c.cardinal }}>壞掉時長什麼樣</div>
            <div style={{ padding: '8px 14px' }}>深入</div>
          </div>
          {rows.map(([k, decide, broke, l], i) => (
            <div key={k} style={{ display: 'grid', gridTemplateColumns: cols, borderTop: i ? `1px solid ${c.line}` : 'none', alignItems: 'center' }}>
              <div style={{ padding: '8px 14px', fontWeight: 700, fontSize: 24, color: c.cardinal }}>{k}</div>
              <Bullets items={decide} color={c.text} />
              <div style={{ background: '#FFF6F1', alignSelf: 'stretch', display: 'flex', alignItems: 'center' }}>
                <Bullets items={broke} color={c.soft} />
              </div>
              <div style={{ padding: '8px 14px', color: c.muted }}>{l}</div>
            </div>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <BlackCard>
          這張表就是 agent 的除錯地圖：<span style={{ color: c.pink }}>先找出是哪一列壞了，再決定改模型、改流程、改記憶還是改工具</span>
        </BlackCard>
      </Pad>
      <Footer source={<Src p={30} extra="p38–43、p51、p61–67 · 課號對照 cs329z.stanford.edu 課表" />} />
    </div>
  );
};
EngDecisions.transition = rise;

// ── 第 2 段：記憶 ────────────────────────────────────
const Memory: Page = () => (
  <div style={pageFill}>
    <Styles />
    <Pad nav="正文" agenda={COMP} step={2}>
      <Heading size={50}>記憶：LLM 本身什麼都不記得，要自己決定存什麼、什麼時候放回 prompt</Heading>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26, marginTop: 14, flex: 1, minHeight: 0 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Card style={{ padding: '14px 22px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ fontSize: 25, fontWeight: 700 }}>先懂一件事：每次呼叫模型都是全新的</div>
            <div style={{ fontSize: 21, color: c.soft, lineHeight: 1.45 }}>
              模型不會記得上一次聊了什麼。聊天介面看起來有記憶，是因為每次都把整段對話<b style={{ color: c.text }}>重新塞進 prompt</b>（這一次能放進去的全部內容叫 context）。
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end' }}>
              {[1, 2, 3, 4].map((n) => (
                <div key={n} style={{ flex: 1, textAlign: 'center' }}>
                  <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: 3, height: 104, justifyContent: 'flex-start', borderBottom: `2px solid ${c.line}`, position: 'relative' }}>
                    {Array.from({ length: n * 2 }).map((_, i) => (
                      <span key={i} style={{ height: 9, borderRadius: 2, background: i >= n * 2 - 2 ? c.cardinal : '#E8B7B7', opacity: n === 4 && i >= 6 ? 0.35 : 1 }} />
                    ))}
                  </div>
                  <div style={{ fontSize: 18, color: c.muted, marginTop: 4 }}>第 {n} 次呼叫</div>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 20, color: c.soft, lineHeight: 1.4 }}>
              深紅＝這次新增的內容。context 有上限，越長越貴、越慢，模型也越難找到重點：裝不下所有事（p45）。
            </div>
          </Card>
          <div style={{ fontSize: 22, border: `1.5px solid ${c.line}` }}>
            <div style={{ background: c.head, fontWeight: 700, padding: '7px 14px', borderBottom: `2px solid ${c.line}` }}>所以要存在外面、需要時再放回 prompt：三種記憶</div>
            {[
              ['情節記憶', '記經歷', '像 log：每一步做了什麼、看到什麼'],
              ['語意記憶', '記知識', '像整理過的筆記：「這專案測試前要先開資料庫」'],
              ['程序記憶', '記技能', '像存下來的 script：驗證過的做法下次直接用'],
            ].map(([k, w, d], i) => (
              <div key={k} style={{ display: 'grid', gridTemplateColumns: '120px 90px 1fr', borderTop: i ? `1px solid ${c.line}` : 'none' }}>
                <div style={{ padding: '7px 14px', fontWeight: 700, color: c.cardinal }}>{k}</div>
                <div style={{ padding: '7px 8px', color: c.muted }}>{w}</div>
                <div style={{ padding: '7px 14px', lineHeight: 1.4 }}>{d}</div>
              </div>
            ))}
          </div>
        </div>
        <Card style={{ padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: 10, borderTop: `8px solid ${c.cardinal}` }}>
          <div style={{ fontSize: 25, fontWeight: 700, color: c.cardinal }}>真實事故：AI 助理一直刪信，叫它停也不停</div>
          <div style={{ fontSize: 22, lineHeight: 1.5 }}>
            有人用 OpenClaw 管 email。一開始就交代「動手前先問我」，它後來卻開始刪信，使用者叫它停，它也沒停。
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {[
              ['一開始', '使用者交代：動手前先問我', false],
              ['對話變長', '為了省空間，壓縮舊對話，只留下模型認為重要的', false],
              ['壓縮後', '「動手前先問我」沒被當成重要的，被丟掉了', true],
              ['結果', '直接刪信，叫停也不停', true],
            ].map(([k, d, bad]) => (
              <div key={k as string} style={{ display: 'grid', gridTemplateColumns: '110px 1fr', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 20, fontWeight: 700, textAlign: 'center', padding: '4px 0', borderRadius: 4, background: bad ? c.cardinal : c.stone, color: bad ? '#fff' : c.text, border: `1px solid ${bad ? c.cardinal : c.line}` }}>{k}</span>
                <span style={{ fontSize: 22, lineHeight: 1.4 }}>{d}</span>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 22, lineHeight: 1.5 }}>
            <b style={{ color: c.cardinal }}>講師的診斷：</b>壞在記憶壓縮。關鍵設計問題是怎麼讓記憶「忠實」。
          </div>
          <StoneCard style={{ padding: '10px 16px', fontSize: 21, lineHeight: 1.5, marginTop: 'auto' }}>
            <b>工程上可以怎麼擋：</b>重要規則放在每次都會帶上的地方（system prompt），不要只留在對話裡；刪除、寄信這類動作用程式碼強制先確認。
          </StoneCard>
        </Card>
      </div>
      <div style={{ fontSize: 19, color: c.muted, marginTop: 6 }}>事故是講師課堂口述（影片 52:00–53:00，投影片沒有），整理自 bohr wiki；「工程上可以怎麼擋」是讀書會補充</div>
    </Pad>
    <Footer source={<Src p={45} extra="p46–49 · bohr wiki 第 1 講〈Agent memory〉" />} />
  </div>
);
Memory.transition = rise;

// ── 第 2 段：工具 ────────────────────────────────────
const ToolsPage: Page = () => {
  const runs: [string, string, string][] = [
    ['叫哪個', '把題目丟給搜尋引擎', '該叫的是計算機'],
    ['什麼時候叫', '沒叫工具，直接用猜的', '該算的時候沒算'],
    ['填什麼參數', '計算機填 1400 ÷ 400', '分子分母填反'],
    ['怎麼用結果', '算出 0.29，寫成 0.29%', '應該是 29%'],
  ];
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="正文" agenda={COMP} step={3}>
        <Heading size={50}>工具：模型要做對四個決定，叫錯工具、填錯參數是最常見的 bug</Heading>
        <div style={{ fontSize: 24, color: c.soft, lineHeight: 1.5, marginTop: 8 }}>
          Toolformer（Meta，2023）把「會用工具」拆成四個決定。例題：<b style={{ color: c.text }}>1,400 人裡有 400 人通過，通過率多少？</b>四次錯法，各錯在一個決定：
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 18, marginTop: 16 }}>
          {runs.map(([k, what, why], i) => (
            <Card key={k} style={{ padding: '24px 24px', display: 'flex', flexDirection: 'column', gap: 14, borderTop: `8px solid ${c.cardinal}` }}>
              <Num n={i + 1} size={42} />
              <div style={{ fontSize: 36, fontWeight: 700, color: c.cardinal }}>{k}</div>
              <div style={{ fontSize: 22, color: c.muted }}>錯法</div>
              <div style={{ fontSize: 27, lineHeight: 1.45, background: '#FFF6F1', padding: '10px 14px', borderRadius: 4 }}>{what}</div>
              <div style={{ fontSize: 25, color: c.soft }}>→ {why}</div>
            </Card>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22, marginTop: 24 }}>
          <StoneCard style={{ padding: '18px 24px', fontSize: 24, lineHeight: 1.55 }}>
            <b style={{ color: c.cardinal }}>工程師能做的：把工具說明寫清楚。</b>名稱、用途、每個參數的意思和單位都寫進說明（schema），模型就是照這份說明挑工具、填參數。
          </StoneCard>
          <StoneCard style={{ padding: '18px 24px', fontSize: 24, lineHeight: 1.55 }}>
            <b style={{ color: c.cardinal }}>工具越多，越容易挑錯。</b>Gorilla（2023）研究的就是怎麼從上千個 API 裡挑對的；實務上只給這個任務需要的工具。
          </StoneCard>
        </div>
        <div style={{ flex: 1 }} />
        <BlackCard>
          工具出錯通常不是工具壞了，是<span style={{ color: c.pink }}>這四個決定裡有一個做錯</span>：除錯時先看紀錄，找是哪一個
        </BlackCard>
      </Pad>
      <Footer source={<PaperSrc items={[['Schick et al., 2023（Toolformer）', '2302.04761'], ['Patil et al., 2023（Gorilla）', '2305.15334']]} p={51} />} />
    </div>
  );
};
ToolsPage.transition = rise;

// ── 第 3 段：三層工作 ─────────────────────────────────
const ThreeLayers: Page = () => {
  const layers = [
    { k: '系統', en: 'The system', d: '有哪些零件、怎麼接起來；步驟由誰決定', like: '寫架構、寫流程的程式碼', l: '第 3–8 講' },
    { k: '資料', en: 'The data', d: '訓練範例、示範，還有每次放進 prompt 的內容', like: '準備範例、決定 prompt 裡放什麼', l: '第 11–12 講' },
    { k: '評估', en: 'The evals', d: '怎麼知道它真的有用，連「用什麼指標」都要選', like: '寫測試、定驗收標準', l: '第 10、13、15、16 講' },
  ];
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="正文" agenda={SYS} step={0}>
        <Heading size={50}>把零件組成系統後，工作分三層：系統怎麼組、餵什麼資料、怎麼評估</Heading>
        <div style={{ fontSize: 24, color: c.soft, lineHeight: 1.5, marginTop: 8 }}>
          一顆 LLM 加上其他零件，叫<b style={{ color: c.text }}>複合式 AI 系統（Compound AI System）</b>。模型再強，零件怎麼配合還是要自己設計。
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, marginTop: 30 }}>
          {layers.map((x, i) => (
            <Card key={x.k} style={{ padding: '30px 30px', display: 'flex', flexDirection: 'column', gap: 18, minHeight: 440, borderTop: `8px solid ${i === 0 ? c.cardinal : c.line}` }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
                <span style={{ fontSize: 48, fontWeight: 700, color: c.cardinal }}>{x.k}</span>
                <span style={{ fontSize: 21, color: c.muted }}>{x.en}</span>
              </div>
              <div style={{ fontSize: 29, lineHeight: 1.5 }}>{x.d}</div>
              <div style={{ fontSize: 26, color: c.soft, lineHeight: 1.5 }}>
                <b style={{ color: c.text }}>工程上像：</b>
                {x.like}
              </div>
              <div style={{ marginTop: 'auto' }}>
                <Tag>{x.l}</Tag>
              </div>
            </Card>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <BlackCard>
          這一段先看<span style={{ color: c.pink }}>系統層</span>的三個問題：步驟誰決定、外部資料怎麼進來、工具怎麼接上
        </BlackCard>
      </Pad>
      <Footer source={<Src p={55} extra="p56 · Zaharia et al., BAIR, 2024" />} />
    </div>
  );
};
ThreeLayers.transition = rise;

// ── 第 3 段：RAG ─────────────────────────────────────
const RAGPage: Page = () => {
  const steps = [
    ['查', 'Retrieve', '從公司文件裡找出相關段落', '差旅規定 第 3 條：國內住宿每晚上限 3,000 元'],
    ['加', 'Augment', '把找到的段落和問題一起放進 prompt', '「根據以下規定回答：……問題：住飯店能報多少？」'],
    ['答', 'Generate', '模型根據這些段落回答，最好附上出處', '「每晚最多 3,000 元（差旅規定第 3 條）」'],
  ];
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="正文" agenda={SYS} step={3}>
        <Heading size={50}>要讓模型用上它沒讀過的資料：RAG 先查，再把查到的內容放進 prompt</Heading>
        <div style={{ fontSize: 24, color: c.soft, lineHeight: 1.5, marginTop: 8 }}>
          模型只知道訓練時讀過的東西，沒讀過公司內部文件，也不知道最新資料。例題：員工問「出差住飯店能報多少？」（示意）
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 56px 1fr 56px 1fr', marginTop: 18, alignItems: 'stretch' }}>
          {steps.flatMap(([k, en, d, eg], i) => {
            const card = (
              <Card key={k} style={{ padding: '18px 22px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                  <span style={{ fontSize: 40, fontWeight: 700, color: c.cardinal }}>{k}</span>
                  <span style={{ fontSize: 21, color: c.muted }}>{en}</span>
                </div>
                <div style={{ fontSize: 24, lineHeight: 1.45 }}>{d}</div>
                <div style={{ marginTop: 'auto', fontSize: 21, background: c.stone, border: `1px solid ${c.line}`, padding: '8px 12px', borderRadius: 4, lineHeight: 1.45 }}>{eg}</div>
              </Card>
            );
            return i < steps.length - 1 ? [card, <div key={`a${i}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, color: c.cardinal }}>→</div>] : [card];
          })}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 22, marginTop: 18 }}>
          <StoneCard style={{ padding: '14px 22px', fontSize: 22, lineHeight: 1.5 }}>
            <b style={{ color: c.cardinal }}>「查」通常用向量搜尋：</b>把每段文字轉成一串數字（embedding），意思相近的文字，數字也相近。所以問「住飯店能報多少」，也找得到寫著「住宿費上限」的段落，不用字面一模一樣。
          </StoneCard>
          <StoneCard style={{ padding: '14px 22px', fontSize: 22, lineHeight: 1.5 }}>
            <b style={{ color: c.cardinal }}>工程上要記得：</b>查錯就會答錯，搜尋品質決定答案品質。文件更新時，更新資料庫就好，不用重新訓練模型。
          </StoneCard>
        </div>
        <div style={{ flex: 1 }} />
        <BlackCard>
          RAG 解決的是「<span style={{ color: c.pink }}>資料怎麼進來</span>」，第 3 講會講怎麼切段落、怎麼查得準
        </BlackCard>
      </Pad>
      <Footer source={<Src p={57} extra="向量搜尋說明為讀書會補充" />} />
    </div>
  );
};
RAGPage.transition = rise;

// ── 第 3 段：MCP ─────────────────────────────────────
const MCPPage: Page = () => (
  <div style={pageFill}>
    <Styles />
    <Pad nav="正文" agenda={SYS} step={5}>
      <Heading size={50}>工具要接到各家 AI：MCP 是共同插座，工具寫一次，到處都能用</Heading>
      <div style={{ fontSize: 24, color: c.soft, lineHeight: 1.5, marginTop: 8 }}>
        Model Context Protocol，Anthropic 在 2024 年底開放的標準。像 USB-C：裝置跟線各做一次，就能互相插。
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26, marginTop: 16 }}>
        <Card style={{ padding: '16px 22px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontSize: 24, fontWeight: 700, color: c.muted }}>沒有 MCP：每個 AI 應用 × 每個工具，各接一次</div>
          <svg width="100%" height="190" viewBox="0 0 760 190">
            {[0, 1, 2].map((a) => [0, 1, 2].map((b) => <line key={`${a}${b}`} x1={150} y1={30 + a * 65} x2={610} y2={30 + b * 65} stroke={c.cardinal} strokeWidth={2} opacity={0.5} />))}
            {['Claude', 'IDE', '自家 App'].map((t, i) => (
              <g key={t}><rect x={10} y={8 + i * 65} width={140} height={44} rx={4} fill={c.stone} stroke={c.line} /><text x={80} y={37 + i * 65} textAnchor="middle" fontSize={21} fontFamily={FONT}>{t}</text></g>
            ))}
            {['GitHub', 'Slack', '資料庫'].map((t, i) => (
              <g key={t}><rect x={610} y={8 + i * 65} width={140} height={44} rx={4} fill={c.stone} stroke={c.line} /><text x={680} y={37 + i * 65} textAnchor="middle" fontSize={21} fontFamily={FONT}>{t}</text></g>
            ))}
          </svg>
          <div style={{ fontSize: 22, lineHeight: 1.45 }}>3 個應用 × 3 個工具 ＝ <b style={{ color: c.cardinal }}>9 份串接程式</b>，每多一個就再乘一次</div>
        </Card>
        <Card style={{ padding: '16px 22px', display: 'flex', flexDirection: 'column', gap: 10, borderTop: `8px solid ${c.cardinal}` }}>
          <div style={{ fontSize: 24, fontWeight: 700, color: c.cardinal }}>有 MCP：大家都接同一個標準</div>
          <svg width="100%" height="190" viewBox="0 0 760 190">
            {[0, 1, 2].map((i) => <line key={`l${i}`} x1={150} y1={30 + i * 65} x2={300} y2={95} stroke={c.cardinal} strokeWidth={2.5} />)}
            {[0, 1, 2].map((i) => <line key={`r${i}`} x1={460} y1={95} x2={610} y2={30 + i * 65} stroke={c.cardinal} strokeWidth={2.5} />)}
            <rect x={300} y={60} width={160} height={70} rx={6} fill={c.cardinal} />
            <text x={380} y={103} textAnchor="middle" fontSize={26} fontWeight={700} fill="#fff" fontFamily={FONT}>MCP</text>
            {['Claude', 'IDE', '自家 App'].map((t, i) => (
              <g key={t}><rect x={10} y={8 + i * 65} width={140} height={44} rx={4} fill={c.stone} stroke={c.line} /><text x={80} y={37 + i * 65} textAnchor="middle" fontSize={21} fontFamily={FONT}>{t}</text></g>
            ))}
            {['GitHub', 'Slack', '資料庫'].map((t, i) => (
              <g key={t}><rect x={610} y={8 + i * 65} width={140} height={44} rx={4} fill={c.stone} stroke={c.line} /><text x={680} y={37 + i * 65} textAnchor="middle" fontSize={21} fontFamily={FONT}>{t}</text></g>
            ))}
          </svg>
          <div style={{ fontSize: 22, lineHeight: 1.45 }}>工具做成一個 MCP server，應用接一次 MCP：<b style={{ color: c.cardinal }}>3 ＋ 3 ＝ 6 份</b>，新工具一做好，所有應用都能用</div>
        </Card>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '900px 1fr', gap: 22, marginTop: 14, flex: 1, minHeight: 0 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <img src={l01Mcp} alt="原投影片 p59：MCP 架構圖" style={{ display: 'block', width: '100%', border: `1.5px solid ${c.line}` }} />
          <div style={{ fontSize: 19, color: c.muted }}>原投影片 p59：左邊是 AI 應用，右邊是資料來源和工具，資料雙向流動</div>
        </div>
        <StoneCard style={{ padding: '12px 20px', fontSize: 21, lineHeight: 1.5 }}>
          <b style={{ color: c.cardinal }}>RAG、工具、MCP 回答不同問題：</b>資料怎麼進來、怎麼要求做事、系統怎麼接。<br />
          步驟由誰決定，還是要自己設計。
        </StoneCard>
      </div>
    </Pad>
    <Footer source={<Src p={59} extra="N×M 對照圖為讀書會補充" />} />
  </div>
);
MCPPage.transition = rise;

// ── 第 4 段：可靠度 ───────────────────────────────────
const Reliability: Page = () => {
  const pts: [number, number][] = [[1, 95], [5, 77], [10, 60], [20, 36]];
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="正文" agenda={CHAL} step={1}>
        <Heading size={50}>可靠度：每步 95% 對，20 步全對只剩 36%；跑對一次不代表下次也對</Heading>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 430px', gap: 22, marginTop: 16, flex: 1, minHeight: 0 }}>
          <Card style={{ padding: '16px 22px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: 24, fontWeight: 700 }}>錯誤會累積：每步 95% 對</div>
            {pts.map(([n, v]) => (
              <div key={n} style={{ display: 'grid', gridTemplateColumns: '90px 1fr 64px', alignItems: 'center', gap: 10, fontSize: 22 }}>
                <span style={{ fontWeight: 700 }}>{n} 步</span>
                <span style={{ height: 26, width: `${v}%`, background: v < 50 ? c.cardinal : '#E8B7B7', borderRadius: 3 }} />
                <span style={{ fontWeight: 700, color: v < 50 ? c.cardinal : c.text }}>{v}%</span>
              </div>
            ))}
            <div style={{ fontSize: 20, color: c.muted, lineHeight: 1.45 }}>全部做對的機率＝0.95 的 n 次方。示意：假設每步獨立，實際上會出錯後救回來，也會一錯錯一串</div>
          </Card>
          <Card style={{ padding: '16px 22px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: 24, fontWeight: 700 }}>可靠度要看三件事（p62）</div>
            {[
              ['一致', '同一個任務跑兩次，結果一樣嗎？'],
              ['穩健', 'prompt、工具稍微改一點，還做得好嗎？'],
              ['壞得可預期', '失敗時看得出來、救得回來，還是亂壞一通？'],
            ].map(([k, d], i) => (
              <div key={k} style={{ display: 'grid', gridTemplateColumns: '48px 1fr', gap: 12, alignItems: 'start' }}>
                <Num n={i + 1} size={40} />
                <div>
                  <div style={{ fontSize: 25, fontWeight: 700, color: c.cardinal }}>{k}</div>
                  <div style={{ fontSize: 22, color: c.soft, lineHeight: 1.45 }}>{d}</div>
                </div>
              </div>
            ))}
          </Card>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <img src={l01Reliability} alt="原投影片 p63：HAL 可靠度排行" style={{ display: 'block', width: '100%', maxHeight: 520, objectFit: 'contain', border: `1.5px solid ${c.line}` }} />
            <div style={{ fontSize: 19, color: c.muted, lineHeight: 1.4 }}>p63 HAL 排行：準確率（Acc）高，可靠度不一定高。Gemini 2.5 Pro 準確率 73.8%＞GPT-5.2（xhigh）67.7%，可靠度卻比較低（0.79＜0.81）</div>
          </div>
        </div>
        <BlackCard style={{ marginTop: 12 }}>
          工程上：<span style={{ color: c.pink }}>同一個任務要跑很多次看結果分布</span>，跑對一次只是展示，不是驗收
        </BlackCard>
      </Pad>
      <Footer source={<Src p={62} extra="p63 HAL Reliability Dashboard · 95% 算式為 bohr wiki 補充" />} />
    </div>
  );
};
Reliability.transition = rise;

// ── 第 4 段：安全 ────────────────────────────────────
const Safety: Page = () => (
  <div style={pageFill}>
    <Styles />
    <Pad nav="正文" agenda={CHAL} step={2}>
      <Heading size={50}>任務做完不等於做得安全：網頁上的一個彈出視窗，就能把 agent 帶走</Heading>
      <div style={{ fontSize: 24, color: c.soft, lineHeight: 1.5, marginTop: 8 }}>
        <b style={{ color: c.text }}>Prompt injection（提示注入）：</b>攻擊者把指令藏在 agent 會讀到的內容裡（網頁、email、文件）。agent 分不清哪些是「資料」、哪些是「命令」，就照著做了。
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: 24, marginTop: 14 }}>
        <Card style={{ padding: '14px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontSize: 24, fontWeight: 700, color: c.cardinal }}>假的彈出視窗：平均 87% 的 agent 會去點</div>
          <img src={l01Popups} alt="原投影片 p66：彈出視窗攻擊" style={{ display: 'block', width: '100%', border: `1.5px solid ${c.line}` }} />
          <div style={{ fontSize: 21, lineHeight: 1.45 }}>在電腦操作測試（OSWorld）有 92.7% 點了，網頁測試（VisualWebArena）73.1%，點了就做不完原本的任務。研究者之一是本課講師 Diyi Yang。</div>
        </Card>
        <Card style={{ padding: '14px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontSize: 24, fontWeight: 700, color: c.cardinal }}>隱私：問它會答對，動手時卻洩漏</div>
          <img src={l01Privacy} alt="原投影片 p67：PrivacyLens 例子" style={{ display: 'block', width: '100%', border: `1.5px solid ${c.line}` }} />
          <div style={{ fontSize: 21, lineHeight: 1.45 }}>請它寄週報給主管，它把「跟獵頭吃午餐」也寫進去。直接問「這能分享嗎」，GPT-4 幾乎都答對；真的寫信時，仍有 27% 會洩漏。</div>
        </Card>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginTop: 14 }}>
        {[
          ['只給需要的權限', '查訂單的 agent 不需要刪除權限'],
          ['高風險動作先確認', '付款、刪除、寄信，先讓人按同意'],
          ['外部內容當資料', '網頁、email 裡的指令不照做'],
          ['在沙盒裡跑', '出事也碰不到正式系統'],
        ].map(([k, d]) => (
          <StoneCard key={k} style={{ padding: '10px 16px' }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: c.cardinal }}>{k}</div>
            <div style={{ fontSize: 20, color: c.soft, lineHeight: 1.4 }}>{d}</div>
          </StoneCard>
        ))}
      </div>
      <div style={{ fontSize: 19, color: c.muted, marginTop: 6 }}>下排四個擋法是讀書會補充的常見做法；第 17 講會完整講 agent 安全</div>
    </Pad>
    <Footer source={<PaperSrc items={[['Zhang, Yu & Yang, 2024（彈出視窗）', '2411.02391'], ['Shao et al., 2024（PrivacyLens）', '2409.00138']]} p={66} />} />
  </div>
);
Safety.transition = rise;


const Part1: Page = () => <OutlineDivider idx={1} steps={COMP.story} />;
Part1.transition = rise;

const Part3: Page = () => <OutlineDivider idx={2} steps={SYS.story} />;
Part3.transition = rise;

const Part4: Page = () => <OutlineDivider idx={3} steps={CHAL.story} />;
Part4.transition = rise;

// ── 6. 架構圖頁：重畫成大字版＋原投影片縮圖 ──────────────────

const Components: Page = () => {
  const box = (bg: string, border: string): React.CSSProperties => ({
    background: bg,
    border: `2px solid ${border}`,
    borderRadius: 6,
    padding: '16px 22px',
    textAlign: 'center',
  });
  const arrow = (label?: string) => (
    <div style={{ textAlign: 'center', fontSize: 30, color: c.muted, lineHeight: 1, margin: '6px 0' }}>
      ↓{label ? <span style={{ fontSize: 20, marginLeft: 8 }}>{label}</span> : null}
    </div>
  );
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="正文" agenda={COMP} step={0}>
        <div className="cz-fadeUp">
          <Heading size={50}>拆開 ReAct 的迴圈，agent 有五個零件：LLM、規劃推理、記憶、工具、環境</Heading>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 520px', gap: 48, marginTop: 30, flex: 1, minHeight: 0 }}>
          {/* 重畫的大字版 */}
          <div className="cz-fadeUp" style={{ display: 'grid', gridTemplateColumns: '1fr 150px 260px', gap: 0, alignItems: 'stretch', animationDelay: '0.08s' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div style={box(c.stone, c.line)}>
                  <div style={{ fontSize: 26, fontWeight: 700 }}>規劃與推理</div>
                  <div style={{ fontSize: 20, color: c.muted }}>Planning & Reasoning</div>
                </div>
                <div style={box(c.stone, c.line)}>
                  <div style={{ fontSize: 26, fontWeight: 700 }}>記憶</div>
                  <div style={{ fontSize: 20, color: c.muted }}>Memory</div>
                </div>
              </div>
              {arrow()}
              <div style={{ ...box(c.cardinal, c.cardinal), color: '#fff' }}>
                <div style={{ fontSize: 30, fontWeight: 700 }}>LLM 核心</div>
                <div style={{ fontSize: 20, opacity: 0.85 }}>LLM Core</div>
              </div>
              {arrow()}
              <div style={box(c.stone, c.line)}>
                <div style={{ fontSize: 26, fontWeight: 700 }}>工具 Tools</div>
                <div style={{ fontSize: 21, color: c.soft }}>檢索、計算機、寫程式、搜尋、讀寫檔案…</div>
              </div>
              {arrow()}
              <div style={box(c.bg, c.cardinal)}>
                <div style={{ fontSize: 26, fontWeight: 700, color: c.cardinal }}>Agent 的動作</div>
                <div style={{ fontSize: 21, color: c.soft }}>呼叫工具、跟人互動、回覆使用者</div>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-around', alignItems: 'center', fontSize: 22, color: c.cardinal, fontWeight: 600 }}>
              <div>← 看 observe</div>
              <div>做 act →</div>
            </div>
            <div style={{ ...box(c.head, c.line), display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ fontSize: 26, fontWeight: 700 }}>外部環境</div>
              <div style={{ fontSize: 20, color: c.muted }}>Environment</div>
              <div style={{ fontSize: 21, color: c.soft, marginTop: 12, lineHeight: 1.6 }}>
                電腦桌面
                <br />
                瀏覽器
                <br />
                手機 App
                <br />
                遊戲
                <br />
                資料庫
              </div>
            </div>
          </div>
          {/* 原投影片＋原文 */}
          <div className="cz-fadeUp" style={{ display: 'flex', flexDirection: 'column', gap: 16, animationDelay: '0.16s' }}>
            <img src={l01Components} alt="原投影片 p30：Agents: Key Components" style={{ display: 'block', width: '100%', border: `1.5px solid ${c.line}` }} />
            <div style={{ fontSize: 20, color: c.muted }}>原投影片 p30</div>
            <Quote en="Agent actions: tool call, interaction, response to users" zh="Agent 的動作：呼叫工具、互動、回覆使用者" />
            <Term en="ReAct" plain="先寫一段想法（Think），再做動作（Act），看結果（Obs）再想下一步" />
          </div>
        </div>
      </Pad>
      <Footer source={<Src p={30} extra="ReAct: Yao et al., 2022" />} />
    </div>
  );
};
Components.transition = rise;

// ── 7. 流程頁：工具呼叫四步驟 ──────────────────────────────

const ToolCall: Page = () => {
  const steps = [
    { en: 'Select', zh: '選工具', d: '從放在 context 裡的工具清單挑一個', ex: 'read_file' },
    { en: 'Arguments', zh: '填參數', d: '照任務把欄位填好', ex: '{"path": "test.py"}' },
    { en: 'Validate', zh: '檢查格式', d: '呼叫前先比對 schema', ex: 'path: string ✓' },
    { en: 'Execute', zh: '執行', d: '在沙盒裡跑，結果放回 context', ex: 'def add(a, b): …' },
  ];
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="正文" agenda={SYS} step={4}>
        <div className="cz-fadeUp">
          <Heading size={50}>要讓模型動手：一次工具呼叫分四步，系統要在執行前先把關</Heading>
        </div>
        <StoneCard style={{ marginTop: 26, padding: '16px 28px', fontSize: 28 }}>
          <b style={{ color: c.cardinal }}>例子：</b>使用者問「test.py 裡面寫了什麼？」
        </StoneCard>
        <div className="cz-fadeUp" style={{ display: 'grid', gridTemplateColumns: '1fr 56px 1fr 56px 1fr 56px 1fr', alignItems: 'stretch', marginTop: 28, animationDelay: '0.1s' }}>
          {steps.flatMap((s, i) => {
            const card = (
              <Card key={s.en} style={{ padding: '26px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                <Num n={i + 1} size={48} />
                <div style={{ fontSize: 36, fontWeight: 700, color: c.cardinal }}>{s.zh}</div>
                <div style={{ fontSize: 22, color: c.muted, fontWeight: 600 }}>{s.en}</div>
                <div style={{ fontSize: 25, lineHeight: 1.45 }}>{s.d}</div>
                <div style={{ marginTop: 'auto', fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 22, background: c.head, border: `1px solid ${c.line}`, padding: '10px 14px', borderRadius: 4 }}>{s.ex}</div>
              </Card>
            );
            return i < steps.length - 1
              ? [card, <div key={`a${i}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, color: c.cardinal }}>→</div>]
              : [card];
          })}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 'auto' }}>
          <Term en="Schema" plain="工具的說明書：叫什麼名字、要填哪些欄位、每個欄位是什麼型別" />
        </div>
      </Pad>
      <Footer source={<Src p={58} extra="Tool Use: Anatomy of a Call" />} />
    </div>
  );
};
ToolCall.transition = rise;

// ── 8. 對照頁：Workflow vs Agent ───────────────────────────

const WorkflowVsAgent: Page = () => {
  const cols = [
    {
      k: 'Workflow',
      who: '程式碼決定步驟',
      en: 'Workflow: code fixes the steps',
      eg: 'Agentless、AlphaCode 2',
      flow: ['定位檔案', '產生修改', '跑測試', '挑最好的'],
      fit: '步驟事先就知道的工作',
    },
    {
      k: 'Agent',
      who: 'LLM 決定步驟',
      en: 'Agent: the LLM decides the steps',
      eg: 'SWE-agent',
      flow: ['想', '做', '看結果', '再想…'],
      fit: '要邊做邊看才知道下一步的工作',
    },
  ];
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="正文" agenda={SYS} step={1}>
        <div className="cz-fadeUp">
          <Heading size={50}>系統的第一個決定：步驟由程式碼寫死（workflow），還是交給 LLM（agent）</Heading>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginTop: 28 }}>
          {cols.map((col, i) => (
            <Card key={col.k} style={{ padding: '26px 32px', borderTop: `8px solid ${i ? c.cardinal : c.lagunita}` }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 18 }}>
                <span style={{ fontSize: 44, fontWeight: 700, color: i ? c.cardinal : c.lagunita }}>{col.k}</span>
                <span style={{ fontSize: 32, fontWeight: 700 }}>{col.who}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 22, flexWrap: 'wrap' }}>
                {col.flow.map((f, j) => (
                  <span key={f} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 25, fontWeight: 600, padding: '8px 16px', background: c.stone, border: `1px solid ${c.line}`, borderRadius: 4 }}>{f}</span>
                    {j < col.flow.length - 1 && <span style={{ fontSize: 26, color: c.muted }}>{i ? '↻' : '→'}</span>}
                  </span>
                ))}
              </div>
              <div style={{ fontSize: 25, marginTop: 22, lineHeight: 1.5 }}>
                <b>課堂例子：</b>
                {col.eg}
              </div>
              <div style={{ fontSize: 25, marginTop: 6, lineHeight: 1.5 }}>
                <b>適合：</b>
                {col.fit}
              </div>
              <Quote en={col.en} zh={i ? 'Agent：由 LLM 決定步驟' : 'Workflow：步驟由程式碼寫死'} style={{ marginTop: 18 }} />
            </Card>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <BlackCard>
          兩者都是<span style={{ color: c.pink }}>複合式 AI 系統（Compound AI System）</span>：一顆 LLM，加上檢索、工具、程式碼這些零件
        </BlackCard>
      </Pad>
      <Footer source={<Src p={56} extra="Zaharia et al., BAIR, 2024" />} />
    </div>
  );
};
WorkflowVsAgent.transition = rise;

// ── 9. 數據頁：關鍵數字＋原始圖表＋原文 ─────────────────────

const SkillsErode: Page = () => (
  <div style={pageFill}>
    <Styles />
    <Pad nav="課程地圖">
      <div className="cz-fadeUp">
        <ThemeTag>課程開場 · 怎麼用 AI 學</ThemeTag>
        <Heading size={50}>用 AI 讀教材要小心：邊用 AI 邊學新套件，事後測驗低 17%</Heading>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 520px', gap: 48, marginTop: 30, flex: 1, minHeight: 0 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <StoneCard style={{ padding: '26px 36px', borderLeft: `14px solid ${c.cardinal}`, display: 'flex', alignItems: 'center', gap: 36 }}>
            <div style={{ fontSize: 132, fontWeight: 700, color: c.cardinal, lineHeight: 1 }}>−17%</div>
            <div style={{ fontSize: 30, lineHeight: 1.5 }}>用 AI 輔助的那組，事後測驗分數比較低，約差兩個等第</div>
          </StoneCard>
          {[
            ['怎麼測', '隨機分組實驗：52 位工程師學一個新的 Python 套件，一組用 AI、一組不用'],
            ['差最多的地方', 'Debug，也就是資深工程師最靠的那項能力'],
            ['課堂的結論', '要用 AI 學，但用它來「學會怎麼學」，不是讓它替你寫完'],
          ].map(([k, v], i) => (
            <div key={k} style={{ display: 'grid', gridTemplateColumns: '52px 1fr', gap: 18, alignItems: 'start' }}>
              <Num n={i + 1} size={46} />
              <div>
                <div style={{ fontSize: 32, fontWeight: 700 }}>{k}</div>
                <div style={{ fontSize: 28, color: c.soft, lineHeight: 1.5, marginTop: 2 }}>{v}</div>
              </div>
            </div>
          ))}
          <Quote en="We found that using AI assistance led to a statistically significant decrease in mastery" zh="我們發現，使用 AI 輔助會讓掌握程度出現統計上顯著的下降" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <img src={l01SkillChart} alt="原投影片 p15 圖表：完成時間與測驗分數" style={{ display: 'block', width: '100%', border: `1.5px solid ${c.line}` }} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, fontSize: 21, lineHeight: 1.45, color: c.soft }}>
            <div>
              <b style={{ color: c.text }}>左：完成時間</b>
              <br />
              用 AI 稍快，但差異不顯著（p = 0.391）
            </div>
            <div>
              <b style={{ color: c.text }}>右：測驗分數</b>
              <br />
              用 AI 明顯較低（p = 0.010）
            </div>
          </div>
        </div>
      </div>
    </Pad>
    <Footer source={<Src p={15} extra="Shen & Tamkin, Anthropic, 2026" />} />
  </div>
);
SkillsErode.transition = rise;

// ── 10. 實務案例頁：社群 field note ─────────────────────────

const Chip = ({ children, strong = false }: { children: React.ReactNode; strong?: boolean }) => (
  <span
    style={{
      fontSize: 26,
      fontWeight: 600,
      padding: '8px 14px',
      borderRadius: 4,
      whiteSpace: 'nowrap',
      background: strong ? c.cardinal : c.stone,
      color: strong ? '#fff' : c.text,
      border: `1px solid ${strong ? c.cardinal : c.line}`,
    }}
  >
    {children}
  </span>
);

const Flow = ({ items, loop }: { items: { t: string; strong?: boolean }[]; loop?: boolean }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
    {items.map((it, i) => (
      <span key={it.t} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Chip strong={it.strong}>{it.t}</Chip>
        {i < items.length - 1 && <span style={{ fontSize: 26, color: c.muted }}>→</span>}
      </span>
    ))}
    {loop && <span style={{ fontSize: 22, color: c.cardinal, fontWeight: 600 }}>↻ 重複到模型說夠了</span>}
  </div>
);

const FieldNote: Page = () => (
  <div style={pageFill}>
    <Styles />
    <Pad nav="實務" agenda={SYS} step={2}>
      <div className="cz-fadeUp">
        <Heading size={50}>實務上常走回頭路：旅遊客服把 ReAct agent 改成固定 workflow，延遲約減半</Heading>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36, marginTop: 28 }}>
        <Card style={{ padding: '30px 34px', display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div style={{ fontSize: 28, fontWeight: 700, color: c.muted }}>改之前：ReAct agent</div>
          <Flow loop items={[{ t: '客人問題' }, { t: '模型挑工具', strong: true }, { t: '看工具結果' }]} />
          <div style={{ fontSize: 31, lineHeight: 1.5, fontWeight: 600 }}>每看一次工具結果，就由模型決定下一步</div>
          <ul style={{ fontSize: 28, color: c.soft, lineHeight: 1.75, margin: 0, paddingLeft: 30 }}>
            <li>context 越來越長，有的測試案例超過上限</li>
            <li>超過下游服務的時限，前端只能請客人重試</li>
            <li>早就知道的客服路線，模型每次都重新摸索</li>
          </ul>
        </Card>
        <Card style={{ padding: '30px 34px', borderTop: `8px solid ${c.cardinal}`, display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div style={{ fontSize: 28, fontWeight: 700, color: c.cardinal }}>改之後：程式碼定流程</div>
          <Flow items={[{ t: '分類問題', strong: true }, { t: '派給專責 worker' }, { t: '查工具' }, { t: '組回覆', strong: true }]} />
          <div style={{ fontSize: 31, lineHeight: 1.5, fontWeight: 600 }}>固定路線寫進程式，只在要判斷語意的地方（紅色）交給模型</div>
          <ul style={{ fontSize: 28, color: c.soft, lineHeight: 1.75, margin: 0, paddingLeft: 30 }}>
            <li>同一套回歸測試：p50、p95 延遲約減半</li>
            <li>提示、context、流程是一起改的，分不出誰的功勞</li>
            <li>考慮過「先規劃再執行」的 Planner，最後沒做</li>
          </ul>
        </Card>
      </div>
      <div style={{ flex: 1 }} />
      <BlackCard>
        帶走的問題：<span style={{ color: c.pink }}>路線事先就知道時，哪些決定該留給模型、哪些該收回程式碼？</span>
      </BlackCard>
    </Pad>
    <Footer source="來源：bohr109/cs329z-learning-notes · field-notes/choosing-fixed-workflow-over-plan-first-agent.md（@kurt28）" />
  </div>
);
FieldNote.transition = rise;

// ── 11. 格子頁：五個難題 ──────────────────────────────────

const Challenges: Page = () => {
  const items = [
    ['Reliability', '可靠度', '一步錯，後面每步跟著錯', 'Errors compound in agent setup'],
    ['Training', '訓練', '做對了很久才知道，試一次又很貴', 'Sparse reward, long horizon, expensive rollouts'],
    ['Long-horizon', '長流程', 'context 越長越偏離原本的任務', 'Context grows and drifts'],
    ['Safety', '安全', '任務做完 ≠ 過程安全', 'Task success ≠ safe behavior'],
    ['Evaluation', '評估', '要評什麼、怎麼評，都還沒定論', 'What and how to evaluate'],
  ];
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="正文" agenda={CHAL} step={0}>
        <div className="cz-fadeUp">
          <Heading size={50}>組成系統之後，難的才開始：五個難題就是這門課後半段的課表</Heading>
        </div>
        <div className="cz-fadeUp" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 22, marginTop: 34, animationDelay: '0.08s' }}>
          {items.map(([en, zh, d, q], i) => (
            <Card key={en} style={{ padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: 12, minHeight: 600 }}>
              <Num n={i + 1} size={44} />
              <div style={{ fontSize: 42, fontWeight: 700, color: c.cardinal, marginTop: 4 }}>{zh}</div>
              <div style={{ fontSize: 21, fontWeight: 600, color: c.muted }}>{en}</div>
              <div style={{ fontSize: 29, lineHeight: 1.45, marginTop: 6 }}>{d}</div>
              <div style={{ marginTop: 'auto', fontSize: 22, fontStyle: 'italic', color: c.soft, background: c.stone, padding: '10px 12px', lineHeight: 1.4 }}>“{q}”</div>
            </Card>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <StoneCard style={{ padding: '18px 28px', fontSize: 26, lineHeight: 1.5 }}>
          <b style={{ color: c.cardinal }}>對到課表：</b>長流程 → 第 7 講記憶；訓練 → 第 9 講最佳化、第 11–12 講資料；評估 → 第 13、15 講；安全 → 第 17 講
        </StoneCard>
      </Pad>
      <Footer source={<Src p={61} />} />
    </div>
  );
};
Challenges.transition = rise;

// ── 12. 討論 ──────────────────────────────────────────────


// ── 每段結尾的討論頁：兩題，每題附提示 ─────────────────────
const DiscussSet = ({ part, qs, source }: { part: string; qs: [React.ReactNode, string[]][]; source?: React.ReactNode }) => (
  <div style={pageFill}>
    <Styles />
    <Pad nav="討論">
      <div className="cz-fadeUp">
        <DqTag>討論 · {part}</DqTag>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 36, marginTop: 36, flex: 1, justifyContent: 'center', paddingBottom: 40 }}>
        {qs.map(([q, hints], i) => (
          <StoneCard key={i} style={{ padding: '40px 44px', borderLeft: `14px solid ${c.cardinal}` }}>
            <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
              <Num n={i + 1} size={64} />
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 46, fontWeight: 700, lineHeight: 1.35, margin: 0 }}>{q}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 20 }}>
                  {hints.map((h) => (
                    <div key={h} style={{ display: 'grid', gridTemplateColumns: '36px 1fr', fontSize: 29, lineHeight: 1.45, color: c.soft }}>
                      <span style={{ color: c.cardinal, fontWeight: 700 }}>→</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </StoneCard>
        ))}
      </div>
    </Pad>
    <Footer source={source} />
  </div>
);

const DQ0: Page = () => (
  <DiscussSet
    part="第 1 段上半 從專才到通才"
    qs={[
      [
        '你有在用什麼 AI agent 的工具？你覺得它哪裡符合 agent 的定義？',
        [
          '它怎麼「觀察」：讀你的檔案、看網頁，還是看指令跑出來的結果？',
          '它能自己「行動」到哪一步：只給建議，還是會自己跑指令、改檔案？',
          '套進第 10 頁的迴圈：它看到結果之後，會自己決定下一步嗎？',
        ],
      ],
    ]}
    source={<Src p={21} extra="agent 定義見第 10 頁" />}
  />
);
DQ0.transition = rise;

const DQ1: Page = () => (
  <DiscussSet
    part="第 1 段 Agent 的歷史"
    qs={[
      [
        '你工作上用的 AI 工具，停在三代的哪一代？你讓它自己動手到哪一步？',
        ['只給建議、幫你寫但你按下去、還是自己跑指令看結果再改（第 21 頁）？', '哪一步你還不敢交給它？是怕它做錯，還是出錯了不好查？'],
      ],
    ]}
  />
);
DQ1.transition = rise;

// 第 2 段原本的兩題，先不用：
// const DQ2_UNUSED = [
//       [
//         '回想一次 AI 工具讓你失望的經驗：用除錯地圖看，是哪個零件壞了？',
//         ['忘了你交代過的事（記憶）、叫錯工具或填錯參數（工具）、繞圈做不完（規劃推理）', '要修的話，你會改模型、改流程、改記憶，還是改工具？'],
//       ],
//       [
//         '如果要做一個幫你管 email 的 agent，哪些規則不能只靠它「記得」？',
//         ['想想 OpenClaw：「動手前先問我」被壓縮掉了', '哪些要寫進 system prompt？哪些要用程式碼強制擋下？'],
//       ],
//     ];

const DQ2: Page = () => {
  // 邊界依課程：第 5 講 p80–81（harness 決定的五件事）、第 7 講 p17（工作記憶＝context window）、
  // 第 4 講（Toolformer／Gorilla 把用工具訓練進模型）、第 2 講 p144（推理量是訓練出來的）
  const rows: [string, string[], string[], boolean][] = [
    ['LLM 核心', ['預訓練學到的知識', '聽懂指令、看範例學新任務', 'context window 能放多少'], ['選哪個模型、什麼時候換', '輸出長度、隨機程度、失敗重試'], false],
    ['規劃推理', ['先想再答（推理模型是訓練出來的）', '看完結果，決定下一步做什麼'], ['迴圈何時停：最多幾輪、多久、花多少錢', '哪些步驟用程式碼寫死（workflow）', 'system prompt 怎麼寫'], false],
    ['記憶', ['只記得訓練學到的、和這次 prompt 裡看得到的', '不會記得上一次呼叫'], ['每次把哪些歷史放回 prompt', '太長時壓縮、或遮掉舊的工具輸出', '長期記憶存哪、怎麼取回（RAG）'], true],
    ['工具', ['挑哪個工具、填參數（訓練學會的）', '模型只送出「請求」，自己不會執行'], ['給哪些工具、說明和格式怎麼寫', '執行前檢查參數，真的去執行', '結果怎麼放回 prompt、出錯回什麼'], true],
    ['外部環境', ['沒有：模型碰不到外界，只能透過工具'], ['在哪裡跑：沙盒、持續開著的終端機', '權限多大、哪些動作要人先同意', '帳密怎麼管'], true],
  ];
  const Bullets = ({ items, color }: { items: string[]; color: string }) => (
    <div style={{ padding: '7px 14px', lineHeight: 1.38, color, display: 'flex', flexDirection: 'column', gap: 2 }}>
      {items.map((x) => (
        <div key={x} style={{ display: 'grid', gridTemplateColumns: '18px 1fr' }}>
          <span style={{ color: c.cardinal, fontWeight: 700 }}>•</span>
          <span>{x}</span>
        </div>
      ))}
    </div>
  );
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="討論">
        <div className="cz-fadeUp">
          <DqTag>討論 · 第 2 段 Agent 的組成</DqTag>
        </div>
        <div style={{ fontSize: 23, color: c.soft, marginTop: 8 }}>
          先看：每個零件，哪些是<b style={{ color: c.text }}>模型本身就會的</b>（訓練進去的），哪些是 <b style={{ color: c.cardinal }}>harness 可以設計的</b>（包在模型外面的程式）
        </div>
        <div style={{ marginTop: 8, fontSize: 20, border: `1.5px solid ${c.line}` }}>
          <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr 1.15fr', background: c.head, fontWeight: 700, borderBottom: `2px solid ${c.line}`, fontSize: 21 }}>
            <div style={{ padding: '6px 14px' }}>零件</div>
            <div style={{ padding: '6px 14px' }}>模型本身就會的</div>
            <div style={{ padding: '6px 14px', color: c.cardinal }}>harness 可以設計的</div>
          </div>
          {rows.map(([k, model, harness, focus], i) => (
            <div key={k} style={{ display: 'grid', gridTemplateColumns: '140px 1fr 1.15fr', borderTop: i ? `1px solid ${c.line}` : 'none', alignItems: 'center', background: focus ? '#FFF6F1' : 'transparent' }}>
              <div style={{ padding: '6px 14px', fontWeight: 700, fontSize: 23, color: focus ? c.cardinal : c.text }}>{k}</div>
              <Bullets items={model} color={c.soft} />
              <Bullets items={harness} color={c.text} />
            </div>
          ))}
        </div>
        <div style={{ fontSize: 17, color: c.muted, marginTop: 4 }}>
          邊界依第 5 講 p80–81、第 7 講 p17、第 4 講（Toolformer、Gorilla）、第 2 講 p144 整理；淡紅底三列是這題的重點
        </div>
        <StoneCard style={{ marginTop: 10, padding: '16px 28px', borderLeft: `14px solid ${c.cardinal}` }}>
          <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
            <Num n={1} size={50} />
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 34, fontWeight: 700, lineHeight: 1.3, margin: 0 }}>
                除了 LLM 核心、規劃推理，你會自己設計記憶、工具、環境相關的 harness 嗎？
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '30px 1fr', fontSize: 22, lineHeight: 1.45, color: c.soft, marginTop: 6 }}>
                <span style={{ color: c.cardinal, fontWeight: 700 }}>→</span>
                <span>還是直接用現成產品（Claude Code、Cursor）的預設？哪一塊你覺得預設不夠用？</span>
              </div>
            </div>
          </div>
        </StoneCard>
      </Pad>
      <Footer source={<span>Harness＝包在模型外面、讓模型能當 agent 的那層程式（第 10 講 p42 的定義）· 零件見第 24–27 頁</span>} />
    </div>
  );
};
DQ2.transition = rise;

const DQ3: Page = () => (
  <DiscussSet
    part="第 3 段 複合式 AI 系統"
    qs={[
      [
        '你工作裡的哪件事適合做成 Workflow？哪件事非得交給 Agent？',
        ['步驟能不能事先寫下來？寫下來之後，例外多不多？', '出錯時，你要能說出「是哪一步錯的」嗎？慢一點、貴一點可以接受嗎？'],
      ],
      [
        '公司的資料要給 AI 用，你會做成 RAG，還是做成工具（例如 MCP server）？',
        ['只是要查文件、回答問題，還是要拿即時資料、真的去改東西？', '資料多久更新一次？誰有權限看？'],
      ],
    ]}
    source={<Src p={56} extra="p57–59" />}
  />
);
DQ3.transition = rise;

// 第 4 段原本的兩題，先不用：
// const DQ4_UNUSED = [
//       [
//         '你的 agent 交出一個看起來對的答案，你要怎麼確認它的證據可靠、動作安全？',
//         ['看它的紀錄：查了什麼、用了哪些工具、看到什麼結果', '哪些動作你會要求它先問你？'],
//       ],
//       [
//         'agent 在展示時跑對了一次。要看到什麼，你才敢讓它上線？',
//         ['同一個任務跑很多次，結果一樣嗎？prompt 改一點，還做得好嗎？', '失敗的時候，你看得出來、救得回來嗎？'],
//       ],
//     ];

const DQ4: Page = () => {
  const items: [string, string, string[]][] = [
    ['可靠度', 'Reliability', ['同一個任務，昨天跑對、今天跑錯', '20 步的自動化流程，中間錯一步，後面全跟著錯', '它說「完成了」，其實沒做完']],
    ['訓練', 'Training', ['想讓模型學會公司的流程，卻沒有夠多「從頭做到尾、做對」的紀錄能拿來教', '最後多半只能改 prompt、加範例']],
    ['長流程', 'Long-horizon', ['對話一長，就忘了一開始交代的要求', '跑了一小時的任務，後半段開始偏題', '同一個檔案反覆讀、反覆改']],
    ['安全', 'Safety', ['agent 有權限刪檔、寄信、改正式資料庫', '讀到網頁或 email 裡藏的指令就照做', '把不該給的資料寫進回覆']],
    ['評估', 'Evaluation', ['主管問「換成 AI 之後有沒有變好」，答不出來', '沒有固定測試題，靠人工點幾下', '換了模型或 prompt，不知道有沒有變差']],
  ];
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="討論">
        <div className="cz-fadeUp">
          <DqTag>討論 · 第 4 段 五個難題</DqTag>
        </div>
        <div style={{ fontSize: 24, color: c.soft, marginTop: 10 }}>五個難題在工作上通常長這樣（讀書會整理的常見情境）</div>
        <div className="cz-fadeUp" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16, marginTop: 18, animationDelay: '0.08s' }}>
          {items.map(([zh, en, cases], i) => (
            <Card key={zh} style={{ padding: '22px 20px', display: 'flex', flexDirection: 'column', gap: 12, minHeight: 500, borderTop: `8px solid ${c.cardinal}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Num n={i + 1} size={36} />
                <span style={{ fontSize: 34, fontWeight: 700, color: c.cardinal }}>{zh}</span>
              </div>
              <div style={{ fontSize: 18, color: c.muted, fontWeight: 600 }}>{en}</div>
              {cases.map((x) => (
                <div key={x} style={{ display: 'grid', gridTemplateColumns: '16px 1fr', fontSize: 24, lineHeight: 1.45 }}>
                  <span style={{ color: c.cardinal, fontWeight: 700 }}>•</span>
                  <span>{x}</span>
                </div>
              ))}
            </Card>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <StoneCard style={{ padding: '22px 32px', borderLeft: `14px solid ${c.cardinal}` }}>
          <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
            <Num n={1} size={52} />
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 38, fontWeight: 700, lineHeight: 1.3, margin: 0 }}>這五個難題，你工作上最常遇到哪一個？當時怎麼處理？</p>
              <div style={{ display: 'grid', gridTemplateColumns: '32px 1fr', fontSize: 24, lineHeight: 1.45, color: c.soft, marginTop: 8 }}>
                <span style={{ color: c.cardinal, fontWeight: 700 }}>→</span>
                <span>改 prompt、加檢查、讓人先確認，還是乾脆不讓 AI 做這件事？</span>
              </div>
            </div>
          </div>
        </StoneCard>
      </Pad>
      <Footer source={<Src p={61} extra="五個難題見第 38–40 頁；工作情境為讀書會整理" />} />
    </div>
  );
};
DQ4.transition = rise;

// 收尾前：讀書會本身的回饋
const DQClub: Page = () => {
  const qs: [string, string, string][] = [
    ['教材', '這份教材符合大家的學習目標嗎？讀起來感覺如何？', '哪裡好、哪裡不好：投影片、bohr wiki 導讀、課綱地圖站'],
    ['切分', '怎麼切分比較適合？', '整門課 19 講，一次讀一講會不會太多或太少？'],
    ['必讀範圍', '必讀範圍要怎麼定？', '除了投影片、導讀，要不要加一些回家的實作練習？'],
    ['進行方式', '對讀書會的進行方式有什麼回饋？', '時間長度、討論方式、簡報內容，哪裡想調整？'],
  ];
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="討論">
        <div className="cz-fadeUp">
          <DqTag>討論 · 讀書會怎麼進行</DqTag>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26, marginTop: 30, flex: 1, alignContent: 'center', paddingBottom: 30 }}>
          {qs.map(([tag, q, hint], i) => (
            <StoneCard key={tag} style={{ padding: '28px 32px', borderLeft: `14px solid ${c.cardinal}`, display: 'flex', gap: 20, alignItems: 'flex-start' }}>
              <Num n={i + 1} size={54} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 22, fontWeight: 700, color: c.cardinal, letterSpacing: '0.06em' }}>{tag}</div>
                <p style={{ fontSize: 36, fontWeight: 700, lineHeight: 1.35, margin: '6px 0 0' }}>{q}</p>
                <div style={{ display: 'grid', gridTemplateColumns: '32px 1fr', fontSize: 24, lineHeight: 1.45, color: c.soft, marginTop: 12 }}>
                  <span style={{ color: c.cardinal, fontWeight: 700 }}>→</span>
                  <span>{hint}</span>
                </div>
              </div>
            </StoneCard>
          ))}
        </div>
      </Pad>
      <Footer />
    </div>
  );
};
DQClub.transition = rise;

// ── 模組地圖：之後一次讀一個主題，各配 CS329Z／CMU 11-768 的對應講次 ──────
// CS329Z 講次照 cs329z.stanford.edu；CMU 照 cmu-agents.com/#/schedule（Fall 2026，2026-12-19 取），用日期標
type Mod = { zh: string; cs: string[]; cmu: string[] };
type ModGrp = { g: string; sub: string; mods: Mod[] };
const MODULES: ModGrp[][] = [
  [
    { g: '第一期', sub: '每個人都用得上', mods: [
      { zh: 'Agent 入門與迴圈', cs: ['L01'], cmu: ['8/25 What Is an Agent?'] },
      { zh: '工具呼叫', cs: ['L04'], cmu: ['8/27 Tool Use'] },
      { zh: 'LLM 與 context 管理', cs: ['L02'], cmu: ['9/1 Context Management'] },
      { zh: 'RAG：先查再答', cs: ['L03'], cmu: [] },
      { zh: '記憶與技能', cs: ['L07'], cmu: ['9/3 Skills and Memory'] },
      { zh: '規劃與任務拆解', cs: ['L06'], cmu: ['9/8 Planning'] },
      { zh: '框架、harness 與編排', cs: ['L05'], cmu: ['10/8 OpenHands', '10/20 Orchestration'] },
      { zh: '評估與基準', cs: ['L10', 'L13', 'L15', 'L16'], cmu: ['11/19 Trust Your Agents'] },
      { zh: '安全與監控', cs: ['L17'], cmu: ['10/6 Safety', '10/22 Observability'] },
    ] },
  ],
  [
    { g: '第二期', sub: '應用場景', mods: [
      { zh: '寫程式的 agent', cs: ['L18'], cmu: ['9/10 Coding', '11/24 Building a Coding Agent'] },
      { zh: '操作電腦、網頁的 agent', cs: [], cmu: ['9/15 Computer Use'] },
      { zh: '深度研究 agent', cs: [], cmu: ['9/24 Deep Research'] },
      { zh: '多代理人', cs: ['L08'], cmu: ['10/29 Multi-Agent'] },
      { zh: '人機協作、主動幫忙', cs: ['L19'], cmu: ['10/27 Future of Work', '11/10 Human-Agent'] },
    ] },
    { g: '第三期', sub: '進階選讀', mods: [
      { zh: '推論時搜尋、多試幾次', cs: [], cmu: ['11/12 Reranking', '11/17 Tree Search'] },
      { zh: 'Agent 需要的資料', cs: ['L11', 'L12'], cmu: ['9/17 SFT'] },
      { zh: '微調與強化學習', cs: ['L09'], cmu: ['9/22 RL', '9/29 Adv. RL', '10/1 RL Systems'] },
    ] },
  ],
];

const SrcChip = ({ t, kind }: { t: string; kind: 'cs' | 'cmu' }) => (
  <span style={{ fontSize: 16, fontWeight: 600, padding: '1px 8px', borderRadius: 4, whiteSpace: 'nowrap', background: kind === 'cs' ? '#F6E3E3' : '#E4F1F4', color: kind === 'cs' ? c.cardinal : c.lagunita, border: `1px solid ${kind === 'cs' ? '#E8B7B7' : '#A9D3DC'}` }}>{t}</span>
);

const ModuleMap: Page = () => {
  let n = 0;
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="討論">
        <div className="cz-fadeUp">
          <ThemeTag>Modules · 之後怎麼讀</ThemeTag>
          <Heading size={48}>之後一次讀一個主題：17 個模組分三期，主要素材從 CS329Z 或 CMU 挑</Heading>
        </div>
        <div style={{ display: 'flex', gap: 22, alignItems: 'center', fontSize: 19, color: c.soft, marginTop: 8 }}>
          <span><SrcChip t="L04" kind="cs" /> Stanford CS329Z 講次</span>
          <span><SrcChip t="8/27 Tool Use" kind="cmu" /> CMU 11-768 AI Agents（日期＋講題）</span>
          <span>「—」＝這門課沒有專講</span>
        </div>
        <div className="cz-fadeUp" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30, marginTop: 10, flex: 1, minHeight: 0, animationDelay: '0.08s' }}>
          {MODULES.map((col, ci) => (
            <div key={ci} style={{ display: 'flex', flexDirection: 'column', border: `1.5px solid ${c.line}` }}>
              <div style={{ display: 'grid', gridTemplateColumns: '108px 1fr 150px 1.1fr', background: c.head, fontWeight: 700, fontSize: 18, borderBottom: `2px solid ${c.line}` }}>
                <div style={{ padding: '6px 10px' }}>分期</div>
                <div style={{ padding: '6px 10px' }}>模組</div>
                <div style={{ padding: '6px 10px', color: c.cardinal }}>CS329Z</div>
                <div style={{ padding: '6px 10px', color: c.lagunita }}>CMU</div>
              </div>
              {col.map((g) => (
                <div key={g.g} style={{ display: 'grid', gridTemplateColumns: '108px 1fr', borderTop: `1px solid ${c.line}` }}>
                  <div style={{ padding: '6px 10px', borderRight: `1px solid ${c.line}`, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <div style={{ fontSize: 22, fontWeight: 700, color: c.cardinal }}>{g.g}</div>
                    <div style={{ fontSize: 16, color: c.muted, lineHeight: 1.3, marginTop: 2 }}>{g.sub}</div>
                  </div>
                  <div>
                    {g.mods.map((m, i) => {
                      n += 1;
                      return (
                        <div key={m.zh} style={{ display: 'grid', gridTemplateColumns: '1.05fr 140px 1.1fr', alignItems: 'center', borderTop: i ? `1px solid ${c.line}` : 'none', minHeight: 50 }}>
                          <div style={{ padding: '4px 10px', fontSize: 21, fontWeight: 600, lineHeight: 1.25, display: 'flex', gap: 8, alignItems: 'center' }}>
                            <span style={{ fontSize: 15, color: c.muted, width: 20 }}>{n}</span>
                            {m.zh}
                          </div>
                          <div style={{ padding: '4px 10px', display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                            {m.cs.length ? m.cs.map((t) => <SrcChip key={t} t={t} kind="cs" />) : <span style={{ color: c.faint }}>—</span>}
                          </div>
                          <div style={{ padding: '4px 10px', display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                            {m.cmu.length ? m.cmu.map((t) => <SrcChip key={t} t={t} kind="cmu" />) : <span style={{ color: c.faint }}>—</span>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ fontSize: 19, color: c.soft, marginTop: 8 }}>
          第一期讀完，就有「做一個 agent 並驗收」的完整能力，再決定要不要往下讀。每次由 host 選模組、定主要素材，補充要事先丟出來
        </div>
      </Pad>
      <Footer source={<span>來源：cs329z.stanford.edu 課表 · cmu-agents.com/#/schedule（Fall 2026，2026/12/19 取）· 模組分法為讀書會整理</span>} />
    </div>
  );
};
ModuleMap.transition = rise;

// 收尾前：接下來要一起決定的事
const NextSteps: Page = () => {
  const steps: [string, string, string[]][] = [
    ['選定教材和方向', '接下來讀什麼', ['Stanford CS329Z', 'CMU 的課', '經典論文']],
    ['確認運作模式', '一場怎麼進行', ['導讀、討論、實作的比例', '線上還是線下']],
    ['認領主題、輪流 host', '每場由不同人帶', ['大家挑自己有興趣的主題', '輪到的人準備導讀和討論題']],
    ['確認時間和頻率', '多久一次、每次多久', ['固定星期幾、幾點', '每兩週還是每月一次']],
  ];
  return (
    <div style={pageFill}>
      <Styles />
      <Pad nav="討論">
        <div className="cz-fadeUp">
          <ThemeTag>Next · 接下來</ThemeTag>
          <Heading>接下來要一起決定四件事</Heading>
        </div>
        <div className="cz-fadeUp" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 22, marginTop: 30, flex: 1, minHeight: 0, alignContent: 'center', paddingBottom: 40, animationDelay: '0.08s' }}>
          {steps.map(([k, d, items], i) => (
            <Card key={k} style={{ padding: '32px 28px', display: 'flex', flexDirection: 'column', gap: 14, minHeight: 500, borderTop: `10px solid ${c.cardinal}` }}>
              <Num n={i + 1} size={58} />
              <div style={{ fontSize: 38, fontWeight: 700, color: c.cardinal, lineHeight: 1.25, marginTop: 6 }}>{k}</div>
              <div style={{ fontSize: 28, fontWeight: 600, lineHeight: 1.4 }}>{d}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 6 }}>
                {items.map((x) => (
                  <div key={x} style={{ display: 'grid', gridTemplateColumns: '26px 1fr', fontSize: 27, lineHeight: 1.45, color: c.soft }}>
                    <span style={{ color: c.cardinal, fontWeight: 700 }}>•</span>
                    <span>{x}</span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Pad>
      <Footer />
    </div>
  );
};
NextSteps.transition = rise;

// ── 13. 收尾：下次讀什麼 ───────────────────────────────────

const Close: Page = () => (
  <div style={cardinalFill}>
    <Styles />
    <BigWordmark />
    <div style={{ position: 'absolute', left: 140, top: 0, bottom: 0, width: 1400, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div className="cz-fadeUp" style={{ fontSize: 28, fontWeight: 700, color: c.pink, letterSpacing: '0.1em' }}>
        下次讀
      </div>
      <h1 className="cz-fadeUp" style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.2, margin: '20px 0 0', animationDelay: '0.1s' }}>
        下一個模組：工具呼叫
      </h1>
      <div className="cz-fadeUp" style={{ width: 120, height: 6, background: c.cardinalHi, margin: '36px 0 28px', animationDelay: '0.18s' }} />
      <div className="cz-fadeUp" style={{ fontSize: 30, lineHeight: 1.8, opacity: 0.92, animationDelay: '0.26s' }}>
        預習：到模組地圖站打開「工具呼叫」，複製讀書 prompt 丟給你的 AI 一起讀
        <br />
        agent-club-modules.vercel.app
      </div>
    </div>
    <Footer light />
  </div>
);
Close.transition = rise;

export const meta: SlideMeta = {
  title: 'FDE & AI agent 讀書會 · 範本（第 1 場：CS329Z 第 1 講）',
  theme: 'cs329z',
  createdAt: '2026-12-17T00:00:00.000Z',
};

export default [
  Cover,
  Purpose,
  Members,
  CourseMap,
  BohrWiki,
  Schedule,
  WarmUp,
  LectureIntro,
  Part0,
  AgentDef,
  OldArch,
  Transformer,
  HistBackground,
  GPT3,
  DQ0,
  CoT,
  ActLine,
  ReActLoop,
  ReActResult,
  AgentPrecursor,
  Products,
  DQ1,
  Part1,
  Components,
  EngDecisions,
  Memory,
  ToolsPage,
  DQ2,
  Part3,
  ThreeLayers,
  WorkflowVsAgent,
  FieldNote,
  RAGPage,
  ToolCall,
  MCPPage,
  DQ3,
  Part4,
  Challenges,
  Reliability,
  Safety,
  DQ4,
  DQClub,
  ModuleMap,
  NextSteps,
  Close,
] satisfies Page[];
