const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const server=require('./preview.cjs');
async function run(){
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
 const p=await browser.newPage({viewport:{width:1366,height:850}});
 p.setDefaultTimeout(10000);
 const errors=[];p.on('pageerror',e=>{console.error(e);errors.push(e)});
 p.on('request',r=>{if(!r.url().startsWith('blob:')&&!r.url().startsWith('http://127.0.0.1:'))errors.push(r.url().slice(0,60))});
 fs.mkdirSync('qa',{recursive:true});
 const shot=name=>p.screenshot({path:'qa/'+name+'.png',fullPage:true});
 const click=(act,val)=>p.click(`[data-act="${act}"]`+(val===undefined?'':`[data-val="${val}"]`));
 const group=index=>p.selectOption('.select select',{index});
 await p.goto('http://127.0.0.1:'+server.address().port);
 await p.waitForSelector('.face');await shot('main');
 const preview=await p.evaluate(()=>{
  const out=surface(1200,400),c=out.getContext('2d');
  for(const [j,options] of [{shirt:11},{face:11},{fruit:1}].entries()){
   const s=initial();Object.assign(s.pet[0],options);
   const el=surface(400);draw(el,s);c.drawImage(el,j*400,0)
  }
  return out.toDataURL()
 });
 fs.writeFileSync('qa/bunmoji.png',Buffer.from(preview.split(',')[1],'base64'));
 assert(await p.evaluate(()=>{
  const s=initial();s.pet[0].face=20;
  return petChoices.face.length===16&&favoriteRecord(s).pet[0].face===15&&state.pet.every(p=>p.face===0)
 }));
 await click('tab',2);await click('next');await click('item',11);
 await p.locator('#preview').screenshot({path:'qa/bow.png'});
 await click('reset');await click('look',1);await click('look',0);
 await click('mode',1);await click('item',4);await click('tab',1);await click('item',1);await click('who',1);assert(await p.evaluate(()=>state.pet[0].face===4&&state.pet[1].face===0));
 await click('tab',3);await group(1);await click('item',8);await click('tab',2);await group(1);await click('item',1);await click('tab',4);await click('item',2);
 await shot('duo');
 assert(await p.evaluate(()=>state.pet[0].fruit===1&&state.pet[1].glasses===8&&state.pet[1].kit===1));
 await click('like');await click('language');await click('info');assert.match(await p.innerText('#modal'),/rights holder/);await click('lang','tr');await click('close');
 await click('help');await click('lang','en');await click('close');await click('reset');await click('undo');await click('redo');
 await p.reload();await p.waitForSelector('.face');await click('favorites');await click('restore',0);
 assert.equal(await p.getAttribute('html','lang'),'en');
 assert(await p.evaluate(()=>state.mode===1&&state.pet[0].fruit===1));
 await click('sticker');assert.equal(await p.isChecked('#removeBG'),false);await p.check('#removeBG');
 assert.equal(await p.evaluate(()=>document.querySelector('.sample').naturalWidth),512);
 await click('close');await click('tab',4);
 await p.setInputFiles('#photo','assets/scenes.webp');await p.waitForFunction(()=>state.bg===7);
 await click('tab',5);await p.fill('#caption','Bun & <test> 🥕');
 for(const [type,n] of [['png',2048],['jpeg',256],['webp',1024],['sticker',512]]){
 await click('save');await p.selectOption('#format',type);
 if(type!=='sticker')await p.selectOption('#size',String(n));
 const [d]=await Promise.all([p.waitForEvent('download'),click('export')]);
 const buf=fs.readFileSync(await d.path());
 if(type==='sticker')assert(buf.length<100000);
 assert.deepEqual(await p.evaluate(([s,mime])=>dimensions(Uint8Array.from(atob(s),c=>c.charCodeAt(0)),mime),[buf.subarray(0,1000).toString('base64'),'image/'+(type==='sticker'?'webp':type)]),[n,n]);
 console.log(d.suggestedFilename(),buf.length)
 }
 await click('packs');await p.fill('#packName','My <buns> test');assert.equal(await p.locator('.packPick').count(),17);
 await p.locator('.packPick').nth(1).click();await p.locator('.packPick').nth(2).click();
 await p.click('#savePack');await p.waitForSelector('#editPack');await click('close');
 await p.reload();await p.waitForSelector('.face');await click('packs');await p.waitForSelector('#savePack');
 await p.selectOption('#library','My <buns> test');await p.waitForSelector('#editPack');
 assert.equal(await p.locator('.packPick').count(),3);
 await p.locator('.packPick').first().click();await p.selectOption('#packFormat','WebP');
 const [zip]=await Promise.all([p.waitForEvent('download'),p.click('#zip')]);await zip.saveAs('qa/pack.zip');
 const [single]=await Promise.all([p.waitForEvent('download'),p.locator('.single').first().click()]);
 assert(single.suggestedFilename().endsWith('.webp'));
 await p.click('#editPack');await p.waitForSelector('#savePack');await shot('pack');await click('close');
 await click('reset');await click('tab',4);await click('item',1);await click('save');assert.equal(await p.locator('option[value="jpeg"]').count(),0);await click('close');
 await click('tab',1);await click('item',1);
 await p.setViewportSize({width:390,height:844});await shot('mobile');
 for(let w of [320,390,920]){
 await p.setViewportSize({width:w,height:820});
 for(const tab of [0,1,2,3,4,5]){
 await click('tab',tab);
 if(await p.locator('.select').count())await group(1);
 if(await p.locator('.pages').count())await click('next');
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Overflow '+w+' '+tab)
 }}
 const montage=await p.evaluate(()=>{
 const out=surface(8*156,8*156),c=out.getContext('2d');c.fillStyle='white';c.fillRect(0,0,out.width,out.height);
 for(const [row,k] of ['face','fruit','hat','shirt'].entries())for(let id=0;id<petChoices[k].length;id++){
 const s=initial();s.pet[0][k]=id;const el=surface(156);draw(el,s);c.drawImage(el,(id%8)*156,(row*2+Math.floor(id/8))*156)
 }return out.toDataURL('image/jpeg',.9)
 });fs.writeFileSync('qa/check.jpg',Buffer.from(montage.split(',')[1],'base64'));
 assert.deepEqual(errors,[]);console.log('OK')
 }finally{await browser.close()}
}
server.listen(0,'127.0.0.1',()=>run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close()));
