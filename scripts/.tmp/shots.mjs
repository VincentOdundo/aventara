import { createRequire } from 'module';
const require = createRequire('C:/Users/ADMIN/.cache/ultimate-frontend/node_modules/');
const { chromium } = require('playwright');
const [base, out, ...paths] = process.argv.slice(2);
const mobile = process.env.MOBILE === '1';
const browser = await chromium.launch({ channel: 'chrome' });
const ctx = await browser.newContext(mobile ? { viewport:{width:390,height:844}, deviceScaleFactor:1, isMobile:true } : { viewport:{width:1440,height:900} });
const page = await ctx.newPage();
for (const p of paths) {
  const p2 = p==='home'?'/':'/'+p; await page.goto(base + p2, { waitUntil: 'networkidle', timeout: 60000 });
  // scroll to trigger lazy images
  await page.evaluate(async () => { for (let y=0; y<document.body.scrollHeight; y+=600){ window.scrollTo(0,y); await new Promise(r=>setTimeout(r,120)); } window.scrollTo(0,0); });
  await page.waitForTimeout(800);
  const name = (p==='/'?'home':p.replace(/\//g,'_').replace(/^_/,''));
  await page.screenshot({ path: `${out}/${name}${mobile?'-m':''}.jpg`, fullPage: true, quality: 55, type:'jpeg' });
  console.log('shot', name);
}
await browser.close();
