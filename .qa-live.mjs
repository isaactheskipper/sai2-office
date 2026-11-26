import puppeteer from 'puppeteer-core'
const browser = await puppeteer.launch({ executablePath:'/usr/bin/google-chrome', headless:'new', args:['--no-sandbox','--disable-gpu','--hide-scrollbars'] })
const out = {}
for (const [name, path] of [['home','/'],['stationery','/solutions/stationery'],['catalogues','/catalogues'],['about','/about']]) {
  const p = await browser.newPage()
  await p.setViewport({width:1440,height:900})
  const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>{if(m.type()==='error')errs.push(m.text())})
  const resp = await p.goto('https://isaactheskipper.github.io/sai2-office'+path, {waitUntil:'networkidle0', timeout:30000})
  await p.evaluate(()=>document.fonts.ready)
  out[name] = {
    status: resp.status(),
    title: await p.title(),
    h1: await p.$eval('h1', el=>el.textContent.trim()).catch(()=>null),
    brokenImages: await p.evaluate(()=>[...document.images].filter(i=>i.complete&&i.naturalWidth===0).length),
    errors: errs.slice(0,3),
  }
  await p.screenshot({path:`/tmp/opencode/qa2/live-${name}.png`})
  await p.close()
}
console.log(JSON.stringify(out,null,2))
await browser.close()
