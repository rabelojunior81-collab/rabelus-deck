// Run with Playwright Core available to Node and CHROMIUM set to a browser path.
const {chromium}=require('playwright-core'), assert=require('node:assert/strict');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
  try {
    for(const width of [360,768,1440]){
      const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
      const errors=[];
      page.on('pageerror',e=>errors.push(e));
      await page.goto(process.argv[2]);
      assert.equal(await page.locator('#keys button').count(),6);
      page.on('request',r=>errors.push(r.url()));
      for(const mode of await page.locator('nav button').all()){
        await mode.click();
        for(const key of await page.locator('#keys button').all()){
          await key.press('Enter');
          assert.ok((await page.locator('output').innerText()).includes(await key.innerText()));
        }
      }
      for(const id of ['plus','minus','dial']) await page.click('#'+id);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      assert.deepEqual(errors,[]);
      console.log(width,'PASS');
      await page.close();
    }
  } finally {await browser.close()}
})();
