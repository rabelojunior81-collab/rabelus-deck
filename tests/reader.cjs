const assert=require('node:assert/strict');
const fs=require('node:fs');
const {fileURLToPath}=require('node:url');
const {chromium}=require('playwright-core');

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
  try{
    const page=await browser.newPage();
    const root=new URL(process.argv[2]);
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(['warning','error'].includes(m.type()))errors.push(m.text())});
    page.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
    await page.goto(root.href);
    await page.locator('#docs').click();
    assert.equal(await page.locator('h1').innerText(),'Documentação');
    const pages=await page.locator('#links a').evaluateAll(list=>list.map(a=>a.href));
    assert.equal(new Set(pages).size,fs.readdirSync('dist',{withFileTypes:true}).filter(p=>p.isDirectory()).length);
    for(const width of [320,1280]){
      await page.setViewportSize({width,height:800});
      for(const url of pages){
        await page.goto(url);
        assert.equal(await page.locator('h1').count(),1,url);
        assert.equal(await page.locator('[aria-current=page]').count(),1);
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),url);
        const links=await page.locator('a').evaluateAll(list=>list.map(a=>a.href));
        for(const href of links){
          const target=new URL(href);
          if(target.protocol==='file:') assert.ok(fs.existsSync(fileURLToPath(target)),href);
          else assert.equal(target.protocol,'https:',href);
        }
      }
      if(width===320) await page.click('#toggle');
      await page.fill('input','nao-encontrar');
      assert.ok(await page.isVisible('#empty'));
      await page.fill('input','documentacao');
      await page.press('input','Enter');
      await page.waitForURL('**/documentacao/index.html');
      await page.click('nav a:first-child');
      assert.equal(await page.locator('article tbody tr').count(),8);
      await page.click('article a[href*="dispositivo"]');
      assert.match(await page.locator('h1').innerText(),/1189:8890/);
      assert.deepEqual(errors,[]);
      console.log(width,pages.length,'páginas OK');
    }
  }finally{await browser.close()}
})();
