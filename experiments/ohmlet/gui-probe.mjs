import { chromium } from 'playwright'
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
const fixture=readFileSync(process.env.FIXTURE_PATH,'utf8')
const out=process.env.REPORT_DIR
mkdirSync(out,{recursive:true})
const browser=await chromium.launch({headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']})
try {
 const page=await browser.newPage({viewport:{width:1280,height:800}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto('http://127.0.0.1:4173/',{waitUntil:'domcontentloaded'})
 const skip=page.getByRole('button',{name:'Skip',exact:true})
 if(await skip.isVisible())await skip.click()
 await page.locator('.app-canvas canvas').waitFor({state:'visible'})
 await page.getByRole('button',{name:'More',exact:true}).click()
 await page.getByText('Import',{exact:true}).click()
 await page.locator('textarea.asm-import-text').fill(fixture)
 await page.getByRole('button',{name:'Import',exact:true}).click()
 await page.getByText('Circuit imported',{exact:true}).waitFor({state:'visible'})
 await page.getByRole('button',{name:'Run simulation',exact:true}).click()
 await page.getByRole('button',{name:'Pause simulation',exact:true}).waitFor({state:'visible'})
 await page.waitForFunction(()=>{const el=document.querySelector('.lg-tabular');return el&&parseFloat(el.textContent)>0.05})
 await page.screenshot({path:out+'/first-led-running.png'})
 await page.getByRole('button',{name:'Pause simulation',exact:true}).click()
 await page.getByRole('button',{name:'Run simulation',exact:true}).waitFor({state:'visible'})
 if(errors.length)throw Error(errors.join('\n'))
 writeFileSync(out+'/result.json',JSON.stringify({upstreamRevision:process.env.UPSTREAM_REVISION,import:'PASS',canvasVisible:true,runPause:'PASS',pageErrors:errors,limits:'UI smoke only; no pixel-quality, physical gesture or live telemetry assertion'},null,2))
} finally {await browser.close()}
