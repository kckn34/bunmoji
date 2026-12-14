const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)],key='bunmoji-favs-1';
const t=str=>str.split('|')[language==='en'?1:0]||str.split('|')[0];
const tabs=[['face','Yüz|Face'],['fruit','Meyve|Fruit'],['shirt','Kıyafet|Outfit'],['hat','Aksesuar|Extras'],['land','Arka plan|Scene'],['type','Yazı|Text']];
const groups=[['face','fur'],['fruit'],['shirt','kit'],['hat','glasses'],['bg']];
const groupTitles={face:'Mimikler|Expressions',fur:'Tüy rengi|Fur color',fruit:'Meyve seç|Pick fruit',shirt:'Kıyafetler|Clothes',kit:'Formalar|Jerseys',hat:'Başlıklar|Headwear',glasses:'Gözlükler|Glasses',bg:'Arka plan seç|Background'};
const group=[0,0,0,0,0];
const kind=()=>groups[tab]?.[group[tab]];
const blank=()=>Object.fromEntries(Object.keys(petChoices).map(k=>[k,0]));
const initial=()=>({mode:0,soft:true,pet:[blank(),{...blank(),hat:2}],bg:0,color:'#ffd0df',photo:'',text:'',ink:'#ffffff',position:1});
let language='tr',article='help';
try{if(localStorage.getItem('bunmoji-lang')==='en')language='en'}catch{}
let state=initial(),past=[],future=[],favorites=[],tab=0,who=0,page=0,total=1,ready=false;
let toastTimer;
const encode=JSON.stringify,clone=s=>({...s,pet:s.pet.map(p=>({...p}))});
const same=(a,b)=>a.photo===b.photo&&encode({...a,photo:''})===encode({...b,photo:''});
const savedDesign=s=>({...s,photo:s.bg===7?s.photo:''});
const match=s=>favorites.findIndex(f=>same(f,savedDesign(s)));
const selected=active=>`aria-pressed="${!!active}"`;
const checked='<span class="tick">'+icon('check')+'</span>';
function notify(text){
 $('#toast').textContent=text;$('#toast').classList.add('show');
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),3000)
}
function commit(change,redraw=true){
 const next=clone(state);change(next);
 if(!same(next,state)){
  past.push(state);if(past.length>60)past.shift();future=[];state=next;
  prunePhotos();
 }
 refresh(redraw);
}
function go(back){
 const src=back?past:future,dst=back?future:past;
 if(!src.length)return;
 dst.push(state);state=src.pop();page=0;refresh()
}
function updatePreview(){
 draw($('#preview'),state);
 const mini=$('#miniPreview canvas').getContext('2d');
 mini.clearRect(0,0,280,280);mini.drawImage($('#preview'),0,0,280,280);
 $('#undo').disabled=!past.length;$('#redo').disabled=!future.length;
 const liked=match(state)>=0;
 $('#like').setAttribute('aria-pressed',liked);
 $('#like').title=t(liked?'Favorilerden çıkar|Remove from favorites':'Favorilere ekle|Add to favorites');
 $('#like').setAttribute('aria-label',$('#like').title);
 $('#count').textContent=favorites.length;$('#count').hidden=!favorites.length;
}
function miniPreview(){
 const stage=$('#stage').getBoundingClientRect(),button=$('#miniPreview');
 button.hidden=innerWidth>900||stage.top>-.33*stage.height;
 $('#stage').classList.toggle('cropped',!button.hidden);
 if(!button.hidden){
  const room=$('.tools').getBoundingClientRect().top;
  button.style.width=Math.min(148,innerWidth*.39,Math.max(72,room-26))+'px';
  button.classList.toggle('compact',room<98);
 }
}
window.addEventListener('scroll',miniPreview,{passive:true});
window.addEventListener('resize',miniPreview);

function languageUI(){
 document.documentElement.lang=language;
 document.title=t('Bunmoji • Sticker ve profil resmi oluştur|Bunmoji • Sticker and profile picture maker');
 $('#lang').textContent=t('EN|TR');$('#lang').setAttribute('aria-label',t('Switch to English|Türkçeye geç'));
 $('#look').textContent=t('Doku|Look');
 $('h1').textContent=t('Tavşanını seç|Choose your bun');
 for(const [key,name] of Object.entries({help:'Nasıl kullanılır?|How to use',packs:'Paketlerim|My packs',info:'Proje hakkında|About',favorites:'Favorilerim|Favorites',expand:'Büyüt|Enlarge',undo:'Geri al|Undo',redo:'Yinele|Redo',reset:'Sıfırla|Reset',shuffle:'Rastgele|Shuffle',save:'İndir|Download',sticker:'WhatsApp Sticker'})){
  const el=$(`[data-act="${key}"]`);el.title=t(name);el.setAttribute('aria-label',t(name));
  if(el.querySelector('span'))el.querySelector('span').textContent=t(name);
  if(key==='save'||key==='shuffle')el.lastChild.textContent=t(name)
 }
 for(const sel of ['.left','#preview','#miniPreview'])$(sel).setAttribute('aria-label',t('Önizleme|Preview'));
 $('.editor').setAttribute('aria-label',t('Bunmoji düzenleyici|Bunmoji editor'));
 $('#tabs').setAttribute('aria-label',t('Düzenleme araçları|Editor tools'))
}
function refresh(redraw=true){
 if(!state.mode)who=0;
 updatePreview();if(!redraw)return;
 const focus=document.activeElement,restore=focus.matches('#options button,#tabs button,#characters button')?{...focus.dataset}:null;
 $('#looks').innerHTML=segment('look',[t('Nostaljik|Soft'),t('Net|Sharp')],state.soft?0:1);
 $('#characters').innerHTML=['One Bun','Two Buns'].map((name,i)=>`<button data-act="mode" data-val="${i}" ${selected(state.mode===i)}><canvas width="200" height="145"></canvas>${name}</button>`).join('');
 all('#characters canvas').forEach((el,i)=>{
  const c=el.getContext('2d');
  for(let j=0;j<=i;j++)at(c,i?j*90:27,i?28:3,i?.11:.145,()=>rabbit(c,{...blank(),fur:j*2},true))
 });
 $('#tabs').innerHTML=tabs.map(([sym,title],i)=>`<button data-act="tab" data-val="${i}" ${selected(tab===i)}>${icon(sym)}${t(title)}</button>`).join('');
 const box=$('#options');
 if(tab===5){
  box.innerHTML=`<label for="caption">${t('Sticker yazısı|Caption')}</label><input id="caption" placeholder="${t('Bir şeyler yaz…|Write something…')}" maxlength="42">
   <strong>${t('Yazı rengi|Text color')}</strong>${swatches('ink',inks,['Beyaz|White','Siyah|Black','Pembe|Pink','Sarı|Yellow','Yeşil|Green','Mavi|Blue','Mor|Purple'].map(t),state.ink)}
   <strong>${t('Konum|Position')}</strong>${segment('position',[t('Üstte|Top'),t('Altta|Bottom')],state.position)}`;
  $('#caption').value=state.text;
  $('#caption').oninput=e=>commit(s=>s.text=e.target.value.slice(0,42),false);
  all('.colors button').forEach((b,i)=>b.style.backgroundColor=inks[i])
 }else{
  const k=kind(),names=choices[k].map(t),n=k==='glasses'?9:8;
  total=Math.ceil(names.length/n);page=Math.min(page,total-1);
  const active=k==='bg'?state.bg:state.pet[who][k];
  let row=tab===4?'':state.mode?segment('who',['Bun 1','Bun 2'],who):`<strong>${t(['Mimik ve renk|Face & fur','Meyveye dönüş|Fruit mode','Tarzını seç|Pick a style','Aksesuar seç|Accessories'][tab])}</strong>`;
  if(groups[tab].length>1)row+=`<label class="select"><select aria-label="${t('Kategori|Category')}">${groups[tab].map((field,i)=>`<option ${i===group[tab]?'selected':''}>${t(groupTitles[field])}</option>`).join('')}</select>${icon('down')}</label>`;
  if(tab===4)row+=`<strong>${t(groupTitles.bg)}</strong>`;
  box.innerHTML=`<div class="pick">${row}</div><div class="grid ${k}">`+
  names.map((name,i)=>({name,i})).slice(page*n,(page+1)*n).map(({name,i})=>`<button class="tile" ${selected(i===active)} data-act="item" data-val="${i}" title="${name}">
    ${i===active?checked:''}${!i&&choices[k][0]===none?icon('none'):k==='bg'&&(i===1||i===7&&!state.photo)?`<span class="${i===1?'checker':'upload'}">${i===7?'+':''}</span>`:`<canvas width="200" height="${k==='glasses'?88:k==='bg'?200:184}" data-id="${i}"></canvas>`}
    <span class="name">${name}</span></button>`).join('')+'</div>';
  if(total>1)box.insertAdjacentHTML('beforeend',`<div class="pages"><button data-act="prev" aria-label="${t('Önceki|Previous')}">${icon('back')}</button>${Array.from({length:total},(_,i)=>`<button class="dot" aria-label="${t('Sayfa|Page')} ${i+1}" data-act="page" data-val="${i}" ${selected(page===i)}></button>`).join('')}<button data-act="next" aria-label="${t('Sonraki|Next')}">${icon('next')}</button></div>`);
  if(k==='bg'){
   box.insertAdjacentHTML('beforeend',`<input type="file" accept="image/png,image/webp,image/jpeg" id="photo" hidden><label class="color">${t('Renk seç|Choose color')} <input type="color" id="color"></label>`);
   $('#color').value=state.color;$('#color').oninput=e=>commit(s=>{s.bg=6;s.color=e.target.value},false);
   $('#color').onchange=()=>refresh();$('#photo').onchange=loadPhoto
  }
  all('.tile canvas').forEach(el=>tileArt(el,k,+el.dataset.id,state))
 }
 if(restore)all('button').find(el=>el.dataset.act===restore.act&&el.dataset.val===restore.val)?.focus({preventScroll:true});
}
$('#options').onchange=e=>{
 if(e.target.tagName!=='SELECT')return;
 group[tab]=e.target.selectedIndex;page=0;refresh();$('.select select').focus({preventScroll:true})
};
function shuffle(s){
 const rand=n=>Math.floor(Math.random()*n);
 s.bg=[0,2,3,4,5][rand(5)];
 for(let j=0;j<=s.mode;j++){
  const p=s.pet[j];
  p.face=rand(petChoices.face.length);p.fur=rand(8);p.fruit=rand(3)?0:rand(16);
  p.hat=p.fruit||rand(3)===0?0:rand(16);p.glasses=rand(2)?rand(9):0;
  p.shirt=rand(16);p.kit=p.shirt?0:rand(16)
 }
}


function segment(act,names,val){
 return `<div class="segment">${names.map((name,i)=>`<button data-act="${act}" data-val="${i}" ${selected(i===val)}>${name}</button>`).join('')}</div>`
}
function swatches(act,cols,names,index){
 return `<div class="colors">${cols.map((color,i)=>`<button title="${names[i]}" aria-label="${names[i]}" data-act="${act}" data-val="${act==='ink'?color:i}" ${selected(act==='ink'?index===color:index===i)}></button>`).join('')}</div>`
}
let decoding=false;
async function loadPhoto(e){
 const f=e.target.files[0];if(!f)return;
 e.target.value='';
 if(decoding)return notify(t('Önceki fotoğraf hâlâ hazırlanıyor.|Still loading your last photo.'));
 if(!f.size||f.size>maxBytes)return notify(t('En fazla 12 MB boyutunda bir fotoğraf seç.|Choose a photo up to 12 MB.'));
 decoding=true;
 let url;
 try{
  const bytes=new Uint8Array(await f.arrayBuffer());
  const [width,height]=checkImage(bytes,f.type);
  url=URL.createObjectURL(f);
  const pic=new Image();pic.src=url;await pic.decode();
  if(!e.target.isConnected)return;
  if(pic.naturalWidth*pic.naturalHeight!==width*height)throw Error('Invalid image dimensions');
  const w=pic.width,h=pic.height,size=Math.min(w,h),c=surface(960);
  c.getContext('2d').drawImage(pic,(w-size)/2,(h-size)/2,size,size,0,0,960,960);
  const photo=c.toDataURL('image/jpeg',.86);images[photo]=c;
  commit(s=>{s.photo=photo;s.bg=7})
 }catch{notify(t('En fazla 25 MP sabit JPEG, PNG veya WebP seç.|Choose a still JPEG, PNG or WebP up to 25 MP.'))}
 finally{decoding=false;if(url)URL.revokeObjectURL(url)}
}
function showArticle(kind){
 article=kind;
 const en=language==='en';
 const title=kind==='info'?(en?'About This Project':'Proje Hakkında'):(en?'How to Use':'Nasıl kullanılır?');
 dialog(title,`<div class="reading"><div class="segment" role="group" aria-label="${en?'Language':'Dil'}">
  <button data-act="lang" data-val="tr" lang="tr" ${selected(!en)}>Türkçe</button>
  <button data-act="lang" data-val="en" lang="en" ${selected(en)}>English</button>
 </div>${$('#'+kind+'-'+language).innerHTML}</div>`,language);
}
function dialog(title,content,lang=language){
 $('#dialog').lang=lang;
 $('#modal').innerHTML=`<div class="dialogTop"><h2 id="modalTitle">${title}</h2><button data-act="close" aria-label="${lang==='en'?'Close':'Kapat'}">${icon('close')}</button></div>${content}`;
 if(!$('#dialog').open)$('#dialog').showModal();
 $('#dialog').scrollTop=0;
}
$('#dialog').onclick=e=>{if(e.target===$('#dialog'))$('#dialog').close()};
function showFavorites(){
 dialog(t('Favorilerim|Favorites'),favorites.length?`<div class="saved">${favorites.map((_,i)=>`<div><button data-act="restore" data-val="${i}" aria-label="${t('Favori|Favorite')} ${i+1}"><canvas width="320" height="320" class="checker"></canvas></button><button data-act="remove" data-val="${i}" aria-label="${t('Kaldır|Remove')}">${icon('close')}</button></div>`).join('')}</div>`:t('<p>Önizlemedeki kalbe dokunarak Bunmoji’ni bu tarayıcıya kaydedebilirsin.</p>|<p>Tap the heart to save a design in this browser.</p>'));
 all('.saved canvas').forEach((el,i)=>draw(el,favorites[i]));
}
function like(i){
 const next=favorites.slice();
 if(i<0)next.unshift(savedDesign(state));else next.splice(i,1);
 if(next.length>maxFavorites||new Set(next.map(s=>s.photo).filter(Boolean)).size>maxPhotos)return notify(t('Favoriler dolu. Önce bir favoriyi kaldır.|Favorites full. Remove one first.'));
 try{localStorage.setItem(key,encode(next.concat(deferredFavorites)));favorites=next;prunePhotos();updatePreview();if($('#dialog').open)showFavorites();else notify(i<0?t('Favorilere eklendi|Added to favorites'):t('Favorilerden çıkarıldı|Removed from favorites'))}
 catch{notify(t('Favori kaydedilemedi. Tarayıcı depolamasını kontrol et.|Unable to save. Check browser storage.'))}
}
function stickerDialog(){
 const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 const phone=ios||/Android/.test(navigator.userAgent)||navigator.userAgentData?.mobile;
 const preview=surface(512);
 const filename='bunmoji-sticker.png';
 dialog('WhatsApp Sticker',`<div class="stickerGuide">
  <img class="sample checker" alt="${t('Bunmoji önizlemesi|Bunmoji preview')}">
  ${state.bg===1?'':`<label class="removeBG"><input type="checkbox" id="removeBG">${t('Arka planı kaldır|Remove background')}</label>`}
  <a class="press full green" id="savePicture" download="${filename}"></a>
  ${phone?'':`<a id="openWeb" class="openWeb" href="https://web.whatsapp.com/" target="_blank" rel="noopener noreferrer">${t('WhatsApp Web’i aç ↗|Open WhatsApp Web ↗')}</a>`}
  <button class="toPacks" data-act="packs">${icon('packs')}${t('Sticker paketi oluştur|Create a sticker pack')}</button>
  <div class="saveHint" role="status"></div>
  <ol>
   <li>${t(phone?'WhatsApp’ta bir sohbet aç.|Open a WhatsApp chat.':'WhatsApp Web’de bir sohbet aç.|Open a chat in WhatsApp Web.')}</li>
   <li><b>${t('Çıkartmalar → Oluştur|Stickers → Create')}</b></li>
   <li>${t(phone?'Galeriden görseli seç.|Select the image from your gallery.':'İndirilenler’den görseli seç.|Select your image from Downloads.')} <span id="keepTip"></span>${t('Gönder’e dokun.|Tap Send.')}</li>
  </ol>
 </div>`);
 const save=$('#savePicture'),hint=$('.saveHint'),remove=$('#removeBG'),web=$('#openWeb');
 function prepare(){
  const cut=state.bg===1||!!remove?.checked;
  draw(preview,state,cut);
  // A real image also supports long-press saving in mobile browsers.
  const url=preview.toDataURL('image/png');
  $('.stickerGuide img').src=save.href=url;
  save.className='press full green';
  save.innerHTML=icon('download')+(phone?t('Görseli kaydet|Save picture'):t('Görseli indir|Download picture'));
  hint.textContent='';
  if(web){web.className='openWeb';web.textContent=t('WhatsApp Web’i aç ↗|Open WhatsApp Web ↗')}
  $('#keepTip').textContent=cut?'':t('Önizlemede arka planlı hali seç. |Select the preview with the background. ');
  setupPictureSave(url,save,hint,web,phone,ios,filename);
 }
 if(remove)remove.onchange=prepare;
 prepare();
}
function setupPictureSave(url,save,hint,web,phone,ios,filename){
 const fallback=()=>{hint.textContent=t('Görsele basılı tutup fotoğraflarına da kaydedebilirsin.|You can also hold the image to save it to Photos.')};
 if(phone)fallback();
 if(ios&&navigator.share&&navigator.canShare){
  // Prepare the file before the tap so the share sheet retains user activation.
  const bytes=Uint8Array.from(atob(url.split(',')[1]),ch=>ch.charCodeAt(0));
  const data={files:[new File([bytes],filename,{type:'image/png'})]};
  if(navigator.canShare(data)){
   hint.textContent=t('Açılan menüde “Görüntüyü Kaydet”i seç.|Choose Save Image in the share menu.');
   save.onclick=async e=>{
    e.preventDefault();
    try{await navigator.share(data)}
    catch(err){fallback();if(err.name!=='AbortError')save.onclick=null}
   };
   return;
  }
 }
 save.onclick=()=>{
  hint.textContent=phone?t('Görseli galeride bulamazsan İndirilenler’e bak.|Check Downloads if you don’t see it in your gallery.'):t('İndirme başlatıldı.|Download started.');
  save.innerHTML=icon('download')+t('Tekrar indir|Download again');
  if(web){
   web.className='press full green';web.innerHTML=icon('wa')+t('WhatsApp Web’i aç|Open WhatsApp Web');
   save.className='openWeb';
  }
 };
}
function downloadDialog(){
 dialog(t('Bunmoji’ni indir|Download your Bunmoji'),`<canvas class="sample checker" width="512" height="512"></canvas>
 <div class="fields"><label>Format<select id="format"><option value="png">PNG</option>${state.bg===1?'':'<option value="jpeg">JPEG</option>'}<option value="webp">WebP</option><option value="sticker">Sticker (WebP)</option></select></label>
 <label>${t('Çözünürlük|Resolution')}<select id="size">${[256,512,1024,2048].map(n=>`<option value="${n}" ${n===1024?'selected':''}>${n} × ${n}</option>`).join('')}</select></label></div>
 <button class="press full pink" data-act="export" data-val="0">${icon('download')}${t('Dosyayı indir|Download file')}</button><p id="error" role="alert"></p>`);
 const size=$('#size'),format=$('#format');
 let previous=size.value;
 format.onchange=()=>{
  const sticker=format.value==='sticker';
  if(!size.disabled)previous=size.value;
  size.disabled=sticker;size.value=sticker?'512':previous;
  $('#error').textContent='';
  draw($('.sample'),state)
 };
 draw($('.sample'),state)
}
async function saveFile(sticker,b){
 b.disabled=true;
 try{
  const type=sticker?'webp':$('#format').value,c=surface(sticker?512:+$('#size').value);
  draw(c,state);
  let blob;
  for(let quality=.94;quality>.05;quality-=.08){
   blob=await new Promise(r=>c.toBlob(r,'image/'+type,quality));
   if(!blob||blob.type!=='image/'+type)throw Error(t('Tarayıcın bu formatı desteklemiyor. PNG için İndir seçeneğini kullan.|Unsupported format. Choose PNG instead.'));
   if(!sticker||blob.size<100000)break;
  }
  if(sticker&&blob.size>=100000)throw Error(t('Sticker çok büyük. Daha sade bir kombin dene.|Sticker too large. Try a simpler look.'));
  const link=document.createElement('a');link.href=URL.createObjectURL(blob);
  link.download=`bunmoji-${sticker?'sticker':c.width}.${type}`;document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(link.href),30000);
  $('#dialog').close();notify(t('İndirme başlatıldı|Download started'))
 }catch(e){if($('#error'))$('#error').textContent=e.message}finally{b.disabled=false}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-act]');if(!b||!ready)return;
 const act=b.dataset.act,v=+b.dataset.val;
 switch(act){
  case 'look':commit(s=>s.soft=v===0);break;
  case 'mode':page=0;who=0;commit(s=>s.mode=v);break;
  case 'who':who=v;page=0;refresh();break;
  case 'tab':tab=v;page=0;refresh();break;
  case 'prev':case 'next':case 'page':page=act==='page'?v:(page+total+(act==='prev'?-1:1))%total;refresh();break;
  case 'item':
   if(kind()==='bg'&&v===7){$('#photo').click();break}
   commit(s=>{
    const k=kind(),p=s.pet[who];
    if(k==='bg'){s.bg=v;return}
    p[k]=v;
    if(k==='kit')p.shirt=0;
    if(k==='shirt')p.kit=0;
    if(k==='fur')p.fruit=0;
    if(k==='fruit'&&v)p.hat=0;
   });break;
  case 'position':commit(s=>s.position=v);break;
  case 'ink':commit(s=>s.ink=b.dataset.val);break;
  case 'undo':case 'redo':go(act==='undo');break;
  case 'shuffle':commit(shuffle);break;
  case 'reset':page=tab=who=0;group.fill(0);commit(s=>Object.assign(s,initial()));break;
  case 'like':like(match(state));break;
  case 'favorites':showFavorites();break;
  case 'restore':$('#dialog').close();page=tab=who=0;group.fill(0);commit(s=>Object.assign(s,clone(favorites[v])));break;
  case 'remove':like(v);break;
  case 'close':$('#dialog').close();break;
  case 'expand':dialog(t('Önizleme|Preview'),'<canvas class="big checker" width="1024" height="1024"></canvas>');draw($('.big'),state);break;
  case 'save':downloadDialog();break;
  case 'packs':openPacks();break;
  case 'sticker':stickerDialog();break;
  case 'export':saveFile($('#format').value==='sticker',b);break;
  case 'help':case 'info':showArticle(act);break;
  case 'language':
  case 'lang':
   language=act==='language'?(language==='en'?'tr':'en'):b.dataset.val;
   try{localStorage.setItem('bunmoji-lang',language)}catch{}
   languageUI();refresh();if(act==='language')break;
   showArticle(article);
   $('.reading button[aria-pressed=true]').focus({preventScroll:true});break;
 }
});
document.addEventListener('keydown',e=>{
 if(!ready||$('#dialog').open||e.target.tagName==='INPUT'||!(e.ctrlKey||e.metaKey))return;
 if(e.key.toLowerCase()==='z'){e.preventDefault();go(!e.shiftKey)}
});
async function boot(){
 await Promise.all(Object.entries(sources).map(async ([id,url])=>{
  const img=new Image();img.src=url;await img.decode();images[id]=img;
 }));
 await restoreFavorites();
 await document.fonts.ready;ready=true;languageUI();refresh();miniPreview()
}
document.querySelector('header').inert=true;
boot().then(()=>document.querySelector('header').inert=false).catch(e=>{console.error(e);notify(t('Görseller yüklenemedi. Sayfayı yenile.|Images could not load. Refresh the page.'))});
