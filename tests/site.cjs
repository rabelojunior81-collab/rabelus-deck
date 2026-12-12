const {chromium}=require('playwright-core'), assert=require('node:assert/strict');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
  try {
    for(const width of [320,360,768,900,1440]){
      const page=await browser.newPage({viewport:{width,height:900},locale:'en-US',reducedMotion:'reduce'});
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      page.on('console',m=>{if(['error','warning'].includes(m.type()))errors.push(m.text())});
      await page.goto(process.argv[2]);
      assert.equal(await page.locator('html').getAttribute('lang'),'pt-BR');
      for(const en of [false,true]){
        if(en) await page.click('#language');
        assert.equal(await page.locator('html').getAttribute('lang'),en?'en':'pt-BR');
        assert.equal(await page.locator('nav button').count(),3);
        assert.equal(await page.locator('#keys button').count(),6);
        assert.equal(await page.locator('nav button').first().innerText(),en?'Desktop':'Mesa');
        const observe=r=>errors.push(r.url());
        page.on('request',observe);
        for(const mode of await page.locator('nav button').all()){
          await mode.click();
          assert.equal(await mode.getAttribute('aria-pressed'),'true');
          for(const key of await page.locator('#keys button').all()){
            await key.press('Enter');
            assert.ok((await page.locator('output').innerText()).includes(await key.innerText()));
          }
          const dial=page.locator('#dial'), output=page.locator('output');
          await page.click('#plus');
          assert.match(await output.innerText(),/\+$/);
          await dial.press('ArrowLeft');
          assert.match(await output.innerText(),/−$/);
          await dial.click();
          assert.equal(await output.innerText(),await dial.getAttribute('aria-label'));
          await page.click('#minus');
          assert.match(await output.innerText(),/−$/);
          assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
        }
        page.off('request',observe);
        assert.deepEqual(errors,[]);
        console.log(width,en?'EN':'PT-BR','PASS');
      }
      await page.click('#language');
      assert.equal(await page.locator('html').getAttribute('lang'),'pt-BR');
      await page.close();
    }
  } finally {await browser.close()}
})();
