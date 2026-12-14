// Store one record per pack. Read names first so opening a pack never decodes the whole library.
function packOperation(action,key){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open('bunmoji-packs',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('packs');
  req.onerror=()=>reject(req.error);
  req.onsuccess=()=>{
   const db=req.result,tx=db.transaction('packs',action==='put'||action==='delete'?'readwrite':'readonly');
   const store=tx.objectStore('packs');
   const r=action==='put'?store.put(key.items,key.name):action==='getAllKeys'?store.getAllKeys():store[action](key);
   tx.oncomplete=()=>{db.close();resolve(r.result)};
   tx.onabort=()=>{db.close();reject(tx.error)}
  }
 })
}
// ZIP with stored entries. All pictures are already compressed.
function zipPictures(files){
 const blocks=[],directory=[],bytes=s=>new TextEncoder().encode(s);
 let offset=0;
 const crcTable=Uint32Array.from({length:256},(_,n)=>{
  for(let j=0;j<8;j++)n=(n>>>1)^((n&1)?0xedb88320:0);
  return n
 });
 function header(...values){
  const a=new Uint8Array(values.reduce((n,x)=>n+(Array.isArray(x)?4:2),0)),v=new DataView(a.buffer);
  let pos=0;
  for(const x of values){
   if(Array.isArray(x)){v.setUint32(pos,x[0],true);pos+=4}
   else {v.setUint16(pos,x,true);pos+=2}
  }
  return a
 }
 for(const {name,data} of files){
  let crc=-1;
  for(const x of data)crc=(crc>>>8)^crcTable[(crc^x)&255];
  const file=bytes(name),meta=[20,0,0,0,33,[~crc],[data.length],[data.length],file.length,0];
  const start=header([0x04034b50],...meta);
  blocks.push(start,file,data);
  directory.push(header([0x02014b50],20,...meta,0,0,0,[0],[offset]),file);
  offset+=start.length+file.length+data.length
 }
 const n=files.length,tail=header([0x06054b50],0,0,n,n,[directory.reduce((s,a)=>s+a.length,0)],[offset],0);
 return new Blob([...blocks,...directory,tail],{type:'application/zip'})
}
function downloadBlob(blob,name){
 const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(blob);
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
async function packPicture(item,webp){
 if(item instanceof Blob&&!webp)return item;
 const el=surface(512);
 if(item instanceof Blob){
  const img=await createImageBitmap(item);el.getContext('2d').drawImage(img,0,0);img.close()
 }else draw(el,item);
 const type=webp?'image/webp':'image/png';
 for(let q=.94;q>.05;q-=.08){
  const blob=await new Promise(r=>el.toBlob(r,type,q));
  if(!blob||blob.type!==type)break;
  if(!webp||blob.size<100000)return blob
 }
 throw Error('encode')
}
async function openPacks(){
 dialog(t('Sticker paketlerim|My sticker packs'),`<div id="packs">
  <select id="library" aria-label="${t('Kayıtlı paketler|Saved packs')}"></select>
  <div id="packBody"></div>
  <p role="status" id="packStatus"></p>
  <p class="packNote">${t('Paketler yalnızca bu tarayıcıda ve bu site adresinde saklanır. Yedek için ZIP’i indir. WhatsApp’ta ZIP’i açtıktan sonra görselleri Çıkartmalar → Oluştur ile tek tek ekle.|Packs are stored in this browser for this site only. Download a ZIP for backup. Unzip it first, then add pictures one at a time via Stickers → Create in WhatsApp.')}</p>
 </div>`);
 const root=$('#packs'),lib=$('#library'),body=$('#packBody'),status=$('#packStatus');
 let names=[],urls=[],busy=false,storage=true;
 const clear=()=>{urls.forEach(url=>URL.revokeObjectURL(url));urls=[]};
 $('#dialog').addEventListener('close',clear,{once:true});
 const storageError=t('Tarayıcıya kaydedilemedi. Depolama alanını kontrol et veya ZIP indir.|Unable to save locally. Check storage or download a ZIP.');
 async function menu(name=''){
  try{names=await packOperation('getAllKeys')}catch{storage=false;status.textContent=storageError}
  if(!root.isConnected)return;
  lib.replaceChildren(new Option(t('＋ Yeni paket|＋ New pack'),''),...names.map(n=>new Option(n,n)));
  lib.value=name;await show(name)
 }
 lib.onchange=()=>show(lib.value);
 async function show(name,editing=!name){
  clear();body.replaceChildren();lib.disabled=true;
  status.textContent=storage?'':storageError;
  let items=[];
  try{if(name)items=await packOperation('get',name)||[]}
  catch{status.textContent=storageError;return}
  finally{lib.disabled=false}
  if(!root.isConnected)return;
  const existing=items.length,selectedIds=new Set(items.map((_,i)=>i)),heads=new Map();
  if(editing){
   heads.set(existing,t('Şu anki tasarım|Current design'));items.push(clone(state));
   heads.set(items.length,t('Mimikler|Expressions')+(state.mode?' · Bun '+(who+1):''));
   petChoices.face.forEach((_,face)=>{
    if(face===state.pet[who].face)return;
    const s=clone(state);s.pet[who].face=face;items.push(s)
   });
   if(favorites.length){heads.set(items.length,t('Favorilerim|Favorites'));items.push(...favorites)}
   if(!name)selectedIds.add(0)
  }
  body.innerHTML=`<div class="packLine">${editing?`<input maxlength="50" id="packName" aria-label="${t('Paket adı|Pack name')}" placeholder="${t('Paket adı|Pack name')}">`:`<button id="editPack">${t('Paketi düzenle|Edit pack')}</button><button id="deletePack">${t('Paketi sil|Delete pack')}</button>`}</div>
  <div class="packLine"><button id="allPack"></button><span id="qty"></span></div>
  <div class="packGrid"></div>
  <div class="packActions"><select id="packFormat" aria-label="Format"><option>PNG</option><option>WebP</option></select><button class="press green" id="zip">${t('ZIP indir|Get ZIP')}</button>${editing?`<button class="press pink" id="savePack">${t('Kaydet|Save')}</button>`:''}</div>`;
  if(editing){
   $('#packName').value=name||'Bunmoji '+(names.length+1);
   if(name)$('#packName').readOnly=true
  }else{
   $('#editPack').onclick=()=>show(name,true);
   $('#deletePack').onclick=()=>guarded(async()=>{
    if(!confirm(t('Bu paket silinsin mi?|Delete this pack?')))return;
    await packOperation('delete',name);await menu()
   })
  }
  const grid=$('.packGrid'),buttons=[];
  const sync=()=>{
   buttons.forEach((b,i)=>b.setAttribute('aria-pressed',selectedIds.has(i)));
   $('#qty').textContent=selectedIds.size+' / '+items.length;
   $('#allPack').textContent=selectedIds.size===items.length?t('Seçimi temizle|Clear selection'):t('Tümünü seç|Select all');
   $('#zip').disabled=!selectedIds.size;
   if(editing)$('#savePack').disabled=!storage||!selectedIds.size
  };
  async function guarded(fn){
   if(busy)return;
   busy=true;status.textContent='…';lib.disabled=true;body.inert=true;
   try{await fn();if(status.textContent==='…')status.textContent=''}
   catch(e){status.textContent=e.message==='encode'?t('Bu format kullanılamıyor. PNG dene.|Format unavailable. Try PNG.'):storageError}
   finally{busy=false;lib.disabled=false;body.inert=false}
  }
  const webp=()=>$('#packFormat').value==='WebP';
  const stem=()=>(name||$('#packName').value).trim().replace(/[^\p{L}\p{N}_-]+/gu,'-').slice(0,50)||'bunmoji';
  const filename=(i,w)=>`bunmoji-${String(i+1).padStart(2,'0')}.${w?'webp':'png'}`;
  items.forEach((item,i)=>{
   if(heads.has(i)){
    const h=document.createElement('strong');h.textContent=heads.get(i);grid.append(h)
   }
   const cell=document.createElement('div');
   cell.innerHTML=`<button aria-label="${t('Seç|Pick')} ${i+1}" class="packPick checker">${checked}</button><button class="single" aria-label="${t('İndir|Download')} ${i+1}">${icon('download')}</button>`;
   grid.append(cell);
   const pick=cell.firstChild;buttons.push(pick);
   if(item instanceof Blob){
    const img=new Image();img.alt='';img.src=URL.createObjectURL(item);urls.push(img.src);pick.append(img)
   }else{
    const el=surface(136);draw(el,item);pick.append(el)
   }
   pick.onclick=()=>{if(!selectedIds.delete(i))selectedIds.add(i);sync()};
   cell.lastChild.onclick=()=>guarded(async()=>{
    const w=webp();downloadBlob(await packPicture(item,w),filename(i,w))
   })
  });
  $('#allPack').onclick=()=>{
   if(selectedIds.size===items.length)selectedIds.clear();else items.forEach((_,i)=>selectedIds.add(i));
   sync()
  };
  const selectedItems=()=>items.filter((_,i)=>selectedIds.has(i));
  if(editing)$('#savePack').onclick=()=>guarded(async()=>{
   const target=$('#packName').value.trim();
   if(!target||!name&&names.includes(target)){status.textContent=t('Farklı bir paket adı gir.|Enter a unique pack name.');return}
   const list=[];
   for(const item of selectedItems())list.push(await packPicture(item,false));
   await packOperation('put',{name:target,items:list});
   await menu(target);status.textContent=t('Paket kaydedildi.|Pack saved.')
  });
  $('#zip').onclick=()=>guarded(async()=>{
   const files=[],w=webp(),file=stem()+'.zip';
   for(const item of selectedItems()){
    const blob=await packPicture(item,w);
    files.push({name:filename(files.length,w),data:new Uint8Array(await blob.arrayBuffer())})
   }
   downloadBlob(zipPictures(files),file)
  });
  sync()
 }
 await menu()
}
