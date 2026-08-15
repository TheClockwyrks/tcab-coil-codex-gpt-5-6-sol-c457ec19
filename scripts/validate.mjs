import { chromium } from 'playwright';
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1});
const errors=[]; page.on('console',m=>m.type()==='error'&&errors.push(m.text())); page.on('pageerror',e=>errors.push(e.message));
await page.goto('http://127.0.0.1:4173/',{waitUntil:'networkidle'});
await page.waitForFunction(()=>window.__coil?.version===1);
const result=await page.evaluate(()=>{
  const c=window.__coil;c.reset({seed:123});c.startRound();
  c.setSnake([{col:5,row:5},{col:4,row:5},{col:3,row:5}],'right');c.setPellet({col:6,row:5});c.step(1);
  const first=c.snapshot();c.setSnake([{col:8,row:5},{col:7,row:5},{col:6,row:5},{col:5,row:5}],'right');c.setPellet({col:9,row:5});c.step(1);
  const second=c.snapshot();c.setSnake([{col:1,row:5},{col:2,row:5},{col:3,row:5}],'left');c.setPellet({col:10,row:10});c.step(1);
  const dead=c.snapshot();let rejected=false;try{c.step(1.5)}catch{rejected=true}return{first,second,dead,rejected};
});
console.log(JSON.stringify({errors,result},null,2));
await browser.close();
