// 把 open-slide 建好的 dist 用 Playwright 截圖（1920×1080、播放模式），一頁一張。
// 用法：node shot.cjs <dist 資料夾> <輸出前綴> <slide-id> <頁碼...>（playwright 裝在全域時加 NODE_PATH=$(npm root -g)）
//   例：node shot.cjs ./dist /tmp/fin 2026-12-07-biz-sense-robinhood 8 9 10
//   產出 /tmp/fin-p8.png、/tmp/fin-p9.png …
// 不用起 server：用 page.route 直接回 dist 裡的檔案，/s/... 這種 SPA 路徑一律回 index.html。
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const [dir, prefix, slide, ...pages] = process.argv.slice(2);
  // PLAYWRIGHT_CHROMIUM 沒設時，找 ~/.cache/ms-playwright 裡已裝的 chromium（Playwright 版本對不上時用得到）
  let exe = process.env.PLAYWRIGHT_CHROMIUM || '';
  if (!exe) {
    const root = (process.env.HOME || '') + '/.cache/ms-playwright';
    const dirs = fs.existsSync(root) ? fs.readdirSync(root).filter((d) => /^chromium-\d+$/.test(d)).sort().reverse() : [];
    for (const d of dirs) {
      for (const sub of ['chrome-linux64/chrome', 'chrome-linux/chrome']) {
        if (fs.existsSync(`${root}/${d}/${sub}`)) { exe = `${root}/${d}/${sub}`; break; }
      }
      if (exe) break;
    }
  }
  const b = await chromium.launch(exe && fs.existsSync(exe) ? { executablePath: exe } : {});
  for (const pg of pages) {
    const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
    await p.route('http://deck.local/**', (r) => {
      const u = new URL(r.request().url());
      let f = dir + u.pathname;
      if (!fs.existsSync(f) || u.pathname.startsWith('/s/') || u.pathname === '/') f = dir + '/index.html';
      const ct = f.endsWith('.js') ? 'text/javascript' : f.endsWith('.css') ? 'text/css' : f.endsWith('.html') ? 'text/html' : undefined;
      r.fulfill({ path: f, contentType: ct });
    });
    await p.goto(`http://deck.local/s/${slide}?p=${pg}`, { waitUntil: 'networkidle' });
    await p.waitForTimeout(1500);
    await p.keyboard.press('f'); // 播放模式，畫面只剩投影片
    await p.waitForTimeout(2500);
    await p.screenshot({ path: `${prefix}-p${pg}.png` });
    await p.close();
  }
  await b.close();
})();
