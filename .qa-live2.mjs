import puppeteer from 'puppeteer-core'
const browser = await puppeteer.launch({ executablePath:'/usr/bin/google-chrome', headless:'new', args:['--no-sandbox','--disable-gpu'] })
const p = await browser.newPage()
const bad=[]
p.on('response', r=>{ if(r.status()>=400) bad.push(`${r.status()} ${r.url()}`) })
await p.goto('https://isaactheskipper.github.io/sai2-office/', {waitUntil:'networkidle0'})
console.log(JSON.stringify(bad,null,2))
console.log('broken imgs:', await p.evaluate(()=>[...document.images].filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.currentSrc||i.src)))
await browser.close()
