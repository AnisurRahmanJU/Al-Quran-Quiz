Object.assign(opt,{mode:'light',accent:'#009688',taj:'1',wbw:'1',hl:'1',bar:'1',scroll:'1',...ls('opt')});
document.head.insertAdjacentHTML('beforeend',`<style>
:root{--bg:#f8fafb;--card:#fff;--ink:#1d2527;--mute:#6b777a;--line:#e6ecee;--b:var(--a);--on:#fff;--soft:color-mix(in srgb,var(--a) 9%,var(--card));--hi:color-mix(in srgb,var(--a) 25%,var(--card))}
:root[data-dark]{--bg:#0f1517;--card:#182124;--ink:#e8eeee;--mute:#95a4a7;--line:#2a363a;color-scheme:dark}
header{background:var(--card);color:var(--ink);border-bottom:1px solid var(--line);display:flex;align-items:center;gap:8px;padding:10px 12px;text-align:left}
header .t{flex:1;line-height:1.35}header .t b{font-size:1.1rem}header small{display:block;color:var(--mute)}
.r{width:44px;height:44px;padding:0;border:0;border-radius:50%;background:var(--soft);color:var(--a);font-size:1.2rem;flex:none}
#menu{position:absolute;right:8px;top:60px;background:var(--card);border:1px solid var(--line);border-radius:12px;display:grid;padding:6px}#menu[hidden]{display:none}
.hero{display:flex;align-items:center;gap:10px;background:var(--soft);border-radius:14px;padding:12px}.hero div{flex:1}.hero .r{background:var(--a);color:#fff}
.pill{display:flex;align-items:center;gap:12px;margin:14px 0;color:var(--a)}.pill:before,.pill:after{content:"";flex:1;border-top:1px solid var(--line)}.pill span{background:var(--soft);border-radius:20px;padding:2px 18px}
.box{border:1px solid var(--line);border-radius:18px}.acts{display:flex;gap:6px;align-items:center}.acts b{margin-right:auto;background:var(--soft);width:36px;height:36px;text-align:center;line-height:36px;border-radius:10px;transform:rotate(45deg)}.acts b i{display:block;font-style:normal;transform:rotate(-45deg)}
.acts button{min-width:40px;color:var(--a);padding:5px 9px}.verse{color:var(--ink)}.end{color:var(--a)}
.w{background:var(--soft);min-width:0;border-radius:14px;flex:0 0 auto}.w b{display:none}.nowbw .words{display:none}.nohl .w.on{background:var(--soft)!important;transform:none}
.by{color:var(--mute);font-size:.85rem}#fab{position:fixed;left:18px;bottom:24px;width:58px;height:58px;background:var(--a);color:#fff}
.banner{border:2px solid var(--a);outline:2px solid #d81b60;outline-offset:-7px;background:color-mix(in srgb,#4caf50 16%,var(--card))}
.pnav button{color:var(--a)}#jump{background:var(--soft);border-radius:24px}
#set{width:100vw;max-width:760px;height:100dvh;max-height:100dvh;border:0;border-radius:0;background:var(--bg)}#set section{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px;margin:12px 0}
.seg2{display:flex;gap:8px}.seg2 button{flex:1}.sel{background:var(--a)!important;color:#fff!important}.dots{display:grid;grid-template-columns:repeat(6,1fr);gap:10px}.dots button{aspect-ratio:1;border-radius:50%;border:0;color:#fff}
#set input[type=checkbox]{appearance:none;width:52px;height:30px;border-radius:20px;background:#b9c4c6;position:relative;padding:0;border:0}#set input:checked{background:var(--a)}#set input[type=checkbox]:after{content:"";position:absolute;width:24px;height:24px;border-radius:50%;background:#fff;top:3px;left:3px}#set input:checked:after{left:25px}
</style>`);
const head=document.querySelector('header'),dark=matchMedia('(prefers-color-scheme: dark)');
apply=()=>{const r=document.documentElement;r.removeAttribute('data-t');r.toggleAttribute('data-dark',opt.mode==='dark'||opt.mode==='system'&&dark.matches);
 r.style.setProperty('--a',opt.accent);r.style.setProperty('--ar',`"${opt.font}"`);r.style.setProperty('--size',opt.size+'rem');
 app.classList.toggle('nomean',opt.mean==='0');app.classList.toggle('nowbw',opt.wbw==='0');app.classList.toggle('nohl',opt.hl==='0');head.style.position=opt.bar==='1'?'sticky':'static'};
dark.onchange=apply;
function hdr(){
 const page=document.getElementById('jump'),inSura=!!sur&&!!app.querySelector('h2,.mpage,.hero,progress');
 head.innerHTML=`${inSura?'<button class="r" data-n="home" aria-label="ফিরে যান">←</button>':''}<div class="t"><b>${inSura?esc(sur.name_simple):'আল কুরআন'}</b>${!inSura&&!page?`<small>${new Intl.DateTimeFormat('bn-BD-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).format(new Date())}</small>`:''}${page?`<small>${page.textContent} / ${bn(604)}</small>`:''}</div>${inSura?'<button class="r" data-n="info" aria-label="সূরার তথ্য">ⓘ</button><button class="r" data-n="list" aria-label="শব্দে শব্দে">≣</button>':''}<button class="r" data-n="mushaf" aria-label="মুসহাফ">📖</button><button class="r" data-n="set" aria-label="সেটিংস">⚙</button><button class="r" data-n="menu" aria-label="মেনু">⋮</button><div id="menu" hidden><button data-n="home">সূরা তালিকা</button><button data-n="read">পড়ুন</button><button data-n="quiz">কুইজ</button></div>`;
}
head.onclick=e=>{const n=e.target.closest('[data-n]')?.dataset.n;if(!n)return;if(n==='menu'){menu.hidden=!menu.hidden;return}menu.hidden=true;if(n==='set')set.showModal();else if(n==='list'){opt.wbw=opt.wbw==='1'?'0':'1';ls('opt',opt);apply()}else if(n==='info'){wd.innerHTML=`<h3>${esc(sur.name_simple)}</h3><p>${esc(sur.translated_name.name)}<br>${sur.revelation_place==='makkah'?'মাক্কী':'মাদানী'} • ${bn(sur.verses_count)} আয়াত • পৃষ্ঠা ${bn(sur.pages[0])}</p><form method="dialog"><button class="p">বন্ধ</button></form>`;wd.showModal()}else if(n==='home')home();else go(n)};
new MutationObserver(hdr).observe(app,{childList:true});
seq=async list=>{stop();const me=run;for(const[u,el,v,els]of list){if(me!==run)return;el?.classList.add('on');if(opt.scroll==='1')el?.scrollIntoView({block:v?'start':'nearest'});try{const done=wait();await sound(u);if(v)follow(v,els,me);await done}catch{return}if(me!==run)return;el?.classList.remove('on');els?.forEach(e=>e.classList.remove('on'))}};
const taj=v=>(v.text_uthmani_tajweed||'').replace(/<span class=end>.*?<\/span>/,'').replace(/<(\/?)tajweed/g,'<$1span').replace(/class=(\w+)/g,'class="$1"').trim();
let auto=0;
read=async()=>{
 clearInterval(auto);const id=sur.id,data=V,marks=ls('marks')||{};let page=0;
 app.innerHTML=`<div class="hero"><div><b>${bn(id)}. ${esc(sur.name_simple)}</b> <span style="font-family:Uthmani">${sur.name_arabic}</span><br>আয়াত সংখ্যা: ${bn(sur.verses_count)}</div><button class="r" id="dl" aria-label="ডাউনলোড">⬇</button><button class="r" id="all" aria-label="তিলাওয়াত">▶</button></div><div class="row"><button id="off">অফলাইনে সেভ</button><button onclick="stop()">থামান</button></div><p id="st"></p>`+data.map((v,i)=>{
  const ws=words(v),parts=taj(v).split(/ +(?![^<]*>)/),col=opt.taj==='1'&&parts.length===ws.length;
  const pill=v.page_number!==page?`<div class="pill"><span>পৃষ্ঠা ${bn(page=v.page_number)}</span></div>`:'';
  return pill+`<div class="box" id="a${i}"><div class="acts"><b><i>${bn(v.verse_number)}</i></b><button data-a="taf">📖 তাফসীর</button><button data-a="share" aria-label="শেয়ার">↗</button><button data-a="note" aria-label="নোট">📝</button><button data-a="mark" aria-label="বুকমার্ক">${marks[v.verse_key]?'★':'☆'}</button><button data-a="play" aria-label="চালান">▶</button></div><div class="ar verse">${opt.taj==='1'&&taj(v)?taj(v):ws.map(w=>w.text_uthmani).join(' ')} <span class="end">${bn(v.verse_number)===''?'':'۝'+v.verse_number.toLocaleString('ar-EG',{useGrouping:false})}</span></div><p class="tr">${esc(v.bn)}</p><div class="by"></div><div class="words">${ws.map((w,j)=>`<button class="w" data-u="${wurl(w)}"><span class="ar">${col?parts[j]:w.text_uthmani}</span><b></b><small>${esc(w.translation?.text)}</small></button>`).join('')}</div></div>`}).join('')+'<button class="r" id="fab" aria-label="অটো স্ক্রল">⏬</button>';
 const $=x=>document.getElementById(x),els=i=>[...$('a'+i).querySelectorAll('.w')],vl=i=>[vurl(data[i]),$('a'+i),data[i],els(i)];
 $('all').onclick=()=>seq(data.map((_,i)=>vl(i)));$('off').onclick=offline;
 $('dl').onclick=async()=>{try{save([(await json(Q+'/chapter_recitations/7/'+id)).audio_file.audio_url],`surah-${id}.mp3`)}catch{$('st').textContent='অডিও পাওয়া যায়নি।'}};
 $('fab').onclick=()=>{if(auto){clearInterval(auto);auto=0}else auto=setInterval(()=>{if(!$('fab')){clearInterval(auto);auto=0}else scrollBy(0,1)},40)};
 app.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>seq([[b.dataset.u,b]]));
 app.querySelectorAll('[data-a]').forEach(b=>b.onclick=async()=>{
  const i=+b.closest('.box').id.slice(1),v=data[i],k=v.verse_key,a=b.dataset.a;
  if(a==='play')seq([vl(i)]);
  if(a==='mark'){const m=ls('marks')||{};m[k]=!m[k];ls('marks',m);b.textContent=m[k]?'★':'☆'}
  if(a==='note'){const n=ls('note'+k)||'';wd.innerHTML='<h4>নোট</h4><textarea id="nt" rows="6" style="width:100%"></textarea><form method="dialog"><button class="p">ঠিক আছে</button></form>';const t=$('nt');t.value=n;t.oninput=()=>ls('note'+k,t.value);wd.showModal()}
  if(a==='share'){const text=`${v.text_uthmani||''}\n${v.bn}\n(${k})`;try{if(navigator.share)await navigator.share({text});else{await navigator.clipboard.writeText(text);$('st').textContent='কপি হয়েছে'}}catch{}}
  if(a==='taf'){wd.innerHTML='লোড হচ্ছে…';wd.showModal();let t;try{t=esc((await json(`${Q}/tafsirs/164/by_ayah/${k}`)).tafsir.text.replace(/<\/(p|h\d)>/g,'\n'))}catch{t='তাফসীর আনা যায়নি।'}wd.innerHTML=`<h4>তাফসীর ইবনে কাসীর</h4><p style="text-align:left;white-space:pre-line">${t}</p><form method="dialog"><button class="p">বন্ধ</button></form>`}
 });
 try{const u=`${Q}/quran/translations/213?chapter_number=${id}`,t=(await json(u)).translations;if(t.length!==data.length)return;(await store())?.put(u,new Response(JSON.stringify({translations:t})));
  data.forEach((v,i)=>{v.bn=t[i].text.replace(/<sup.*?<\/sup>/g,'');const box=$('a'+i);if(V!==data||!box)return;box.querySelector('.tr').textContent=esc(v.bn).replace(/&quot;/g,'"');box.querySelector('.by').textContent='— ড. আবু বকর মুহাম্মাদ যাকারিয়া'})}catch{}
};
const sw=(k,l)=>`<label>${l}<input type="checkbox" data-c="${k}"></label>`;
const old=[...set.querySelectorAll('label')].slice(1).map(x=>x.outerHTML).join('');
set.innerHTML=`<div class="row"><form method="dialog"><button class="r" aria-label="ফিরে যান">←</button></form><h3>সেটিংস</h3></div>
<section><h4>অ্যাপ থিম</h4><div class="seg2">${[['light','Light'],['dark','Dark'],['system','System']].map(x=>`<button data-m="${x[0]}">${x[1]}</button>`).join('')}</div><h4>Accent Color</h4><div class="dots">${'009688 1e88e5 7c3aed f97316 16a34a dc2626 e11d48 d97706 4f46e5 0891b2 475569 78350f'.split(' ').map(c=>`<button data-col="#${c}" style="background:#${c}" aria-label="#${c}"></button>`).join('')}</div></section>
<section><h4>কুরআন স্টাইল</h4>${sw('taj','তাজউইদ')}${old}</section>
<section>${sw('wbw','শব্দে শব্দে')}${sw('hl','শব্দে শব্দে হাইলাইট')}${sw('bar','উপরের টুলবার')}${sw('scroll','তিলাওয়াতের সাথে স্ক্রল করুন')}</section>`;
const sync=()=>{set.querySelectorAll('[data-m]').forEach(b=>b.classList.toggle('sel',b.dataset.m===opt.mode));set.querySelectorAll('[data-col]').forEach(b=>b.textContent=b.dataset.col===opt.accent?'✓':'')};
const put=(k,v)=>{opt[k]=v;ls('opt',opt);apply();sync();if(k==='reciter'&&sur)load(sur.id);else if(k==='taj'&&app.querySelector('.hero'))read()};
set.querySelectorAll('[data-k]').forEach(e=>{e.value=opt[e.dataset.k];e.onchange=()=>put(e.dataset.k,e.value)});
set.querySelectorAll('[data-c]').forEach(e=>{e.checked=opt[e.dataset.c]==='1';e.onchange=()=>put(e.dataset.c,e.checked?'1':'0')});
set.onclick=e=>{const d=e.target.dataset;if(d.m)put('mode',d.m);if(d.col)put('accent',d.col)};
apply();sync();hdr();

const NAMES='আল-ফাতিহা,আল-বাকারা,আলে-ইমরান,আন-নিসা,আল-মায়িদাহ,আল-আনআম,আল-আ’রাফ,আল-আনফাল,আত-তাওবাহ,ইউনুস,হূদ,ইউসুফ,আর-রা’দ,ইবরাহীম,আল-হিজর,আন-নাহল,বনী ইসরাঈল,আল-কাহফ,মারইয়াম,ত্বা-হা,আল-আম্বিয়া,আল-হাজ্জ,আল-মু’মিনূন,আন-নূর,আল-ফুরকান,আশ-শুআরা,আন-নামল,আল-কাসাস,আল-আনকাবূত,আর-রূম,লুকমান,আস-সাজদাহ,আল-আহযাব,সাবা,ফাতির,ইয়াসীন,আস-সাফফাত,সোয়াদ,আয-যুমার,গাফির,ফুসসিলাত,আশ-শূরা,আয-যুখরুফ,আদ-দুখান,আল-জাসিয়াহ,আল-আহকাফ,মুহাম্মাদ,আল-ফাতহ,আল-হুজুরাত,ক্বাফ,আয-যারিয়াত,আত-তূর,আন-নাজম,আল-কামার,আর-রাহমান,আল-ওয়াকিয়াহ,আল-হাদীদ,আল-মুজাদালাহ,আল-হাশর,আল-মুমতাহিনাহ,আস-সাফ,আল-জুমুআহ,আল-মুনাফিকূন,আত-তাগাবুন,আত-তালাক,আত-তাহরীম,আল-মুলক,আল-কলম,আল-হাক্কাহ,আল-মাআরিজ,নূহ,আল-জিন,আল-মুযযাম্মিল,আল-মুদ্দাসসির,আল-কিয়ামাহ,আল-ইনসান,আল-মুরসালাত,আন-নাবা,আন-নাযিআত,আবাসা,আত-তাকভীর,আল-ইনফিতার,আল-মুতাফফিফীন,আল-ইনশিকাক,আল-বুরূজ,আত-তারিক,আল-আ’লা,আল-গাশিয়াহ,আল-ফাজর,আল-বালাদ,আশ-শামস,আল-লাইল,আদ-দুহা,আশ-শারহ,আত-তীন,আল-আলাক,আল-কদর,আল-বাইয়িনাহ,আয-যিলযাল,আল-আদিয়াত,আল-কারিআহ,আত-তাকাসুর,আল-আসর,আল-হুমাযাহ,আল-ফীল,কুরাইশ,আল-মাউন,আল-কাওসার,আল-কাফিরূন,আন-নাসর,আল-মাসাদ,আল-ইখলাস,আল-ফালাক,আন-নাস'.split(',');
document.head.insertAdjacentHTML('beforeend',`<style>
.w span span,.w .ar span{display:inline}.w .ar{white-space:nowrap;line-height:2}.w{padding:6px 14px;max-width:100%}.words{align-items:stretch;justify-content:flex-start}
.box{box-shadow:0 3px 14px #0000000a}.box.on{background:var(--card)!important;border:2px solid var(--a)}
.end{display:inline-grid;place-items:center;width:1.5em;height:1.5em;font:700 .55em "Hind Siliguri";vertical-align:middle;border:3px double var(--a);border-radius:38% 62%/62% 38%;background:var(--soft)}
.mpage .end{all:unset;font-family:Uthmani;color:var(--a)}
.tabs{display:flex;background:var(--card);border:1px solid var(--line);border-radius:30px;margin-bottom:12px}.tabs button{flex:1;border:0;background:none;border-radius:30px;padding:10px 4px}
.sc{display:flex;align-items:center;gap:14px;width:100%;border-radius:18px;padding:14px;margin:10px 0;text-align:left;box-shadow:0 3px 12px #0000000a}.sc div{flex:1;line-height:1.5}.sc small{display:block;color:var(--mute)}.sc em{font-style:normal;color:var(--a);background:var(--soft);padding:1px 8px;border-radius:8px;margin-right:8px}.sc>.ar{font-size:1.5rem}
.dia{position:relative;width:46px;height:46px;flex:none;display:grid;place-items:center;font-weight:700}.dia:before,.dia:after{content:"";position:absolute;inset:4px;background:var(--soft);border:2px solid color-mix(in srgb,var(--a) 45%,transparent);border-radius:8px}.dia:after{transform:rotate(45deg);background:none}.dia i{font-style:normal;z-index:1}
.bnav{position:fixed;bottom:0;left:0;right:0;display:flex;background:var(--card);border-top:1px solid var(--line)}.bnav button{flex:1;border:0;background:none;color:var(--mute);line-height:1.3}.bnav .sel{background:none!important;color:var(--a)!important;font-weight:700}
.grid{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}
.qc{background:linear-gradient(150deg,var(--a),color-mix(in srgb,var(--a) 55%,#000));color:#fff;border-radius:26px;text-align:center;padding:22px 14px;box-shadow:0 10px 26px color-mix(in srgb,var(--a) 35%,transparent)}.qc .ar{font-size:3.2rem;background:var(--card);color:var(--ink);border-radius:18px;margin:12px 0}.qc input{width:90px;color:var(--ink)}.qc button{color:var(--ink);border:0;border-radius:24px;padding:10px 22px}
.bar{height:10px;background:var(--line);border-radius:9px;overflow:hidden}.bar i{display:block;height:100%;background:var(--a)}
.opts{gap:10px;margin-top:16px}.opts button{display:flex;align-items:center;gap:12px;text-align:left;border:2px solid var(--line);border-radius:16px;padding:13px}.opts b{width:32px;height:32px;border-radius:50%;background:var(--soft);display:grid;place-items:center;flex:none}
.opts .ok{background:#d7f3dd;border-color:#16a34a;color:#0d3b1e}.opts .no{background:#fde0e0;border-color:#dc2626;color:#4a1111}
</style>`);
const baseHdr=()=>hdr(),baseRead=read;
read=()=>{
 const done=baseRead(),data=V,id=sur.id,boxes=[...app.querySelectorAll('.box')];
 boxes.forEach((box,i)=>{const n=data[i].verse_number;box.querySelector('.verse .end').textContent=bn(n);box.querySelector('.words').insertAdjacentHTML('beforeend',`<span class="w" style="display:grid;place-items:center;border:1px solid var(--line)">(${bn(n)})</span>`)});
 app.querySelector('.hero').insertAdjacentHTML('afterbegin','<span style="font-size:3rem" aria-hidden="true">🕋</span>');
 if(opt.taj==='1'&&opt.font==='Uthmani')madani(id,data,boxes);
 return done;
};
async function madani(id,data,boxes){
 try{let p=1,i=0;while(p){
  const u=`${Q}/verses/by_chapter/${id}?words=true&mushaf=19&word_fields=code_v2&per_page=50&page=${p}`,d=await json(u);(await store())?.put(u,new Response(JSON.stringify(d)));
  for(const v of d.verses){
   const ws=words(v),box=boxes[i++];if(!box?.isConnected)return;if(ws.length!==words(data[i-1]).length)continue;
   const spans=[];for(const w of ws){const pn=w.page_number||w.v2_page||v.page_number,f=await pageFont(pn);spans.push(`<span class="f${pn}" style="font-family:${f}">${w.code_v2}</span>`)}
   box.querySelector('.verse').innerHTML=spans.join(' ')+` <span class="end">${bn(v.verse_number)}</span>`;
   box.querySelectorAll('button.w .ar').forEach((e,j)=>e.innerHTML=spans[j]);
  }
  p=d.pagination.next_page;
 }}catch{}
}
const JUZ=[1,22,42,62,82,102,121,142,162,182,201,222,242,262,282,302,322,342,362,382,402,422,442,462,482,502,522,542,562,582];
let tab='sura';
const openPage=p=>{sur=null;view='mushaf';turn(p)};
home=async()=>{
 stop();sur=null;
 try{if(!chapters){chapters=(await json(Q+'/chapters?language=bn')).chapters;(await store())?.put(Q+'/chapters?language=bn',new Response(JSON.stringify({chapters})))}}catch{return fail(home)}
 chapters.forEach((c,i)=>c.name_simple=NAMES[i]);
 const card=(n,title,sub,ar,attr)=>`<button class="sc" ${attr}><span class="dia"><i>${bn(n)}</i></span><div><b>${title}</b><small>${sub}</small></div><span class="ar">${ar}</span></button>`;
 const suras=q=>chapters.filter(c=>`${c.id} ${bn(c.id)} ${c.name_simple} ${c.translated_name.name}`.includes(q)).map(c=>card(c.id,c.name_simple,`${esc(c.translated_name.name)}<br><em>${c.revelation_place==='makkah'?'🕋 মাক্কী':'🕌 মাদানী'}</em>${bn(c.verses_count)} আয়াত • পৃষ্ঠা ${bn(c.pages[0])}`,c.name_arabic,`data-s="${c.id}"`)).join('');
 const search=tab==='sura'||tab==='audio';
 app.innerHTML=`<div class="tabs">${[['sura','সূরা'],['juz','জুয'],['page','পৃষ্ঠাসমূহ'],['audio','অডিও']].map(t=>`<button class="${tab===t[0]?'sel':''}" data-tab="${t[0]}">${t[1]}</button>`).join('')}</div>${view==='quiz'?'<p class="pill"><span>কুইজের জন্য সূরা বাছুন</span></p>':''}${tab==='audio'?'<div class="row"><button class="p" id="fq">⬇ পুরো কুরআন অডিও</button><button id="halt" hidden>থামান</button><span id="st"></span></div>':''}${search?'<input id="s" placeholder="একটা সূরা খুঁজুন (১১৪ সূরা)" style="width:100%;border-radius:16px;padding:14px">':''}<div id="l">${search?suras(''):tab==='juz'?JUZ.map((p,i)=>card(i+1,'জুয '+bn(i+1),'পৃষ্ঠা '+bn(p),'',`data-pg="${p}"`)).join(''):'<div class="grid">'+Array.from({length:604},(_,i)=>`<button data-pg="${i+1}">${bn(i+1)}</button>`).join('')+'</div>'}</div><div style="height:80px"></div><nav class="bnav">${[['read','📗<br>কুরআন'],['mushaf','📖<br>মুসহাফ'],['quiz','🧠<br>কুইজ'],['set','⚙<br>সেটিংস']].map(t=>`<button data-b="${t[0]}" class="${(view==='quiz'?'quiz':'read')===t[0]?'sel':''}">${t[1]}</button>`).join('')}</nav>`;
 const box=document.getElementById('l');
 if(search)document.getElementById('s').oninput=e=>box.innerHTML=suras(e.target.value);
 if(tab==='audio')document.getElementById('fq').onclick=fullQuran;
 box.onclick=e=>{const s=e.target.closest('[data-s]'),p=e.target.closest('[data-pg]');
  if(p)openPage(+p.dataset.pg);else if(s){if(tab==='audio')suraMp3(+s.dataset.s);else{if(view!=='quiz')view='read';load(+s.dataset.s)}}};
 app.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;home()});
 app.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const t=b.dataset.b;if(t==='set')set.showModal();else if(t==='mushaf')openPage(pg);else{view=t;tab='sura';home()}});
 scrollTo(0,0);
};
const qhead=()=>`<div class="hero"><span class="dia"><i>${bn(sur.id)}</i></span><div><b>${sur.name_simple}</b><br>শব্দার্থ কুইজ</div><span class="ar">${sur.name_arabic}</span></div><br>`;
setup=()=>{
 const W=all_(),s=ls('quiz'+sur.id);
 app.innerHTML=qhead()+`<div class="qc"><div style="font-size:3rem">🧠</div><h2>${bn(W.length)}টি শব্দ শিখুন</h2><p>আয়াত <input id="f" type="number" value="1"> থেকে <input id="t" type="number" value="${V.length}"></p><button id="start">▶ শুরু করুন</button> ${s?'<button id="cont">আগের জায়গা থেকে</button>':''}</div>`;
 const $=x=>document.getElementById(x);
 $('start').onclick=()=>{const ids=W.map((w,i)=>w.n>=+$('f').value&&w.n<=+$('t').value?i:-1).filter(i=>i>=0);if(ids.length)quiz({ids,i:0,ok:0,bad:[]})};
 if(s)$('cont').onclick=()=>quiz(s);
};
quiz=q=>{
 stop();const W=all_(),$=x=>document.getElementById(x);
 if(q.i>=q.ids.length){ls('quiz'+sur.id,null);app.innerHTML=qhead()+`<div class="qc"><div style="font-size:4rem">🏆</div><h2>${bn(q.ids.length)}টির মধ্যে ${bn(q.ok)}টি সঠিক</h2>${q.bad.length?'<button id="again">ভুলগুলো আবার খেলুন</button>':'<p>মাশাআল্লাহ, সব সঠিক!</p>'}</div>`;if(q.bad.length)$('again').onclick=()=>quiz({ids:q.bad,i:0,ok:0,bad:[]});return}
 const w=W[q.ids[q.i]],pool=[...new Set([...W.map(x=>x.m),'আল্লাহ','মানুষ','আকাশ','পৃথিবী'])].filter(m=>m&&m!==w.m),o=mix([w.m,...mix(pool).slice(0,3)]);
 app.innerHTML=qhead()+`<div class="bar"><i style="width:${q.i/q.ids.length*100}%"></i></div><p class="row">প্রশ্ন ${bn(q.i+1)} / ${bn(q.ids.length)}<span style="margin-left:auto">✅ ${bn(q.ok)} ❌ ${bn(q.bad.length)}</span></p><div class="qc">এই শব্দের অর্থ কী?<div class="ar">${w.t}</div><button id="hear">🔊 শুনুন</button></div><div class="opts">${o.map((x,k)=>`<button><b>${['ক','খ','গ','ঘ'][k]}</b>${esc(x)}</button>`).join('')}</div><div class="row" id="nx"></div>`;
 $('hear').onclick=()=>seq([[w.u]]);seq([[w.u]]);
 const bs=[...app.querySelectorAll('.opts button')];
 bs.forEach((b,k)=>b.onclick=()=>{bs.forEach((x,j)=>{x.disabled=true;if(o[j]===w.m)x.className='ok'});if(o[k]===w.m)q.ok++;else{b.className='no';q.bad.push(q.ids[q.i])}q.i++;ls('quiz'+sur.id,q);const n=document.createElement('button');n.className='p';n.style.width='100%';n.textContent='পরেরটি';n.onclick=()=>quiz(q);$('nx').append(n)});
};
home();
