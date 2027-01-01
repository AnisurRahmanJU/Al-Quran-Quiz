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
 head.innerHTML=`${inSura?'<button class="r" data-n="home" aria-label="ফিরে যান">←</button>':''}<div class="t"><b>${inSura?esc(sur.name_simple):'নূরুল কুরআন'}</b>${page?`<small>${page.textContent} / ${bn(604)}</small>`:''}</div><button class="r" data-n="mushaf" aria-label="মুসহাফ">📖</button><button class="r" data-n="set" aria-label="সেটিংস">⚙</button><button class="r" data-n="menu" aria-label="মেনু">⋮</button><div id="menu" hidden><button data-n="home">সূরা তালিকা</button><button data-n="read">পড়ুন</button><button data-n="quiz">কুইজ</button></div>`;
}
head.onclick=e=>{const n=e.target.closest('[data-n]')?.dataset.n;if(!n)return;if(n==='menu'){menu.hidden=!menu.hidden;return}menu.hidden=true;if(n==='set')set.showModal();else if(n==='home')home();else go(n)};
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
