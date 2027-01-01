document.head.insertAdjacentHTML('beforeend',`<style>
.mpage{direction:rtl;padding:10px 4px 90px}.line{display:flex;justify-content:center;align-items:center;white-space:nowrap;font-size:min(5.4vw,34px);line-height:2.1}
.mw{cursor:pointer;border-radius:6px}.mw.on{background:var(--hi)}.end{font-family:Uthmani}
.banner{border:3px double var(--a);border-radius:10px;background:var(--soft);text-align:center;font:1.7rem/2 Uthmani;margin:8px 0;box-shadow:inset 0 0 0 3px #c2185b55}
.pnav{position:fixed;bottom:0;left:0;right:0;display:flex;justify-content:space-between;padding:10px;background:var(--card);border-top:1px solid var(--line)}
#wd{width:min(94vw,520px);max-height:85vh;text-align:center}.seg{display:inline-block;border:1px solid var(--line);border-radius:12px;padding:6px 12px;margin:3px;background:var(--soft)}
.occ{max-height:180px;overflow:auto}.occ button{margin:2px}
</style>`);
document.body.insertAdjacentHTML('beforeend','<dialog id="wd"></dialog>');
const wd=document.getElementById('wd');
let pg=1,morph;
const loaded=new Set();
async function pageFont(p){
 const n='p'+p+'-v4';if(loaded.has(n))return n;
 const u=`https://verses.quran.foundation/fonts/quran/hafs/v4/colrv1/woff2/p${p}.woff2`,c=await store();
 let hit=c&&await c.match(u);
 if(!hit){hit=await fetch(u);if(!hit.ok)throw 0;c?.put(u,hit.clone())}
 const f=new FontFace(n,await hit.arrayBuffer());await f.load();document.fonts.add(f);
 document.head.insertAdjacentHTML('beforeend',`<style>@font-palette-values --d${p}{font-family:"${n}";base-palette:1}:root[data-dark] .f${p}{font-palette:--d${p}}</style>`);
 loaded.add(n);return n;
}
async function showPage(p){
 pg=Math.min(604,Math.max(1,p));
 app.innerHTML='লোড হচ্ছে…';
 const u=`${Q}/verses/by_page/${pg}?language=bn&words=true&mushaf=19&word_fields=code_v2,text_uthmani,line_number&audio=${opt.reciter}&per_page=50`;
 const data=(await json(u)).verses;
 const c=await store();c?.put(u,new Response(JSON.stringify({verses:data})));
 const font=await pageFont(pg).catch(()=>null);
 if(view!=='mushaf')return;
 const lines={};data.forEach(v=>v.words.forEach(w=>(lines[w.line_number]??=[]).push({w,v})));
 let html='';
 for(const line of Object.values(lines)){
  const{w,v}=line[0];
  if(w.position===1&&v.verse_number===1){const ch=chapters[+v.verse_key.split(':')[0]-1];html+=`<div class="banner">سُورَةُ ${ch.name_arabic}</div>`+(ch.bismillah_pre?'<div class="line" style="font-family:Uthmani">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>':'')}
  html+='<div class="line">'+line.map(({w,v})=>w.char_type_name==='end'?`<span class="end">${w.text_uthmani}</span>`:`<span class="mw f${pg}" data-k="${v.verse_key}" data-j="${w.position}" style="font-family:${font||'Uthmani'}">${font?w.code_v2:w.text_uthmani+' '}</span>`).join('')+'</div>';
 }
 const first=+data[0].verse_key.split(':')[0];
 app.innerHTML=`<div class="row"><select id="sj">${chapters.map(c=>`<option value="${c.id}" ${c.id===first?'selected':''}>${bn(c.id)}. ${esc(c.name_simple)}</option>`).join('')}</select><button class="p" id="pp"><i class="fa-solid fa-play"></i> পৃষ্ঠা</button><button class="p" id="ps"><i class="fa-solid fa-play"></i> সূরা</button><button id="px"><i class="fa-solid fa-stop"></i></button></div>${font?'':'<p>তাজবীদ ফন্ট লোড হয়নি, সাধারণ লেখা দেখানো হচ্ছে।</p>'}<div class="mpage">${html}</div><div class="pnav"><button id="nxt">‹ পরবর্তী</button><button id="jump">পৃষ্ঠা ${bn(pg)}</button><button id="prv">পূর্ববর্তী ›</button></div>`;
 const $=id=>document.getElementById(id);
 $('nxt').onclick=()=>turn(pg+1);$('prv').onclick=()=>turn(pg-1);
 $('jump').onclick=()=>{$('jump').outerHTML=`<input id="jn" type="number" min="1" max="604" placeholder="১-৬০৪" style="width:110px">`;$('jn').onchange=e=>turn(+e.target.value||pg);$('jn').focus()};
 $('sj').onchange=e=>turn(chapters[e.target.value-1].pages[0]);
 $('px').onclick=stop;
 const list=(vs)=>vs.map(v=>[vurl(v),null,v,[...app.querySelectorAll(`.mw[data-k="${v.verse_key}"]`)]]);
 $('pp').onclick=()=>seq(list(data));
 $('ps').onclick=()=>playSurah(first);
 window.pageList=id=>list(data.filter(v=>+v.verse_key.split(':')[0]===id));
 wd.words=Object.fromEntries(data.map(v=>[v.verse_key,v.words]));
}
const turn=p=>{stop();showPage(p).catch(()=>fail(()=>turn(p)))};
async function playSurah(id){
 const[from,to]=chapters[id-1].pages;
 for(let p=Math.max(from,pg);p<=to;p++){
  stop();if(p!==pg)await showPage(p);
  const mine=run+1;await seq(pageList(id));
  if(run!==mine||view!=='mushaf')return;
 }
}
mushaf=()=>turn(sur?chapters[sur.id-1].pages[0]:pg);
const oldGo=go;
go=v=>{if(v==='mushaf'&&!sur&&chapters){view=v;stop();turn(pg)}else oldGo(v)};

const TAG={N:'বিশেষ্য',V:'ক্রিয়া',P:'অব্যয়'};
async function details(key,j,w){
 wd.innerHTML='লোড হচ্ছে…';wd.showModal();
 try{morph??=await(await fetch('morph.json')).json()}catch{wd.innerHTML='শব্দের তথ্য লোড হয়নি।<form method="dialog"><button>বন্ধ</button></form>';return}
 const segs=morph[key]?.[j-1]||[],stem=segs.find(s=>!s[4])||segs[0]||[];
 const find=i=>{const out=[];if(stem[i])for(const k in morph)morph[k].forEach(x=>x.forEach(s=>{if(s[i]===stem[i])out.push(k)}));return out};
 const block=(title,list)=>list.length?`<h4>${title}: ${bn(list.length)} বার</h4><div class="occ">${[...new Set(list)].map(k=>`<button data-go="${k}">${k.split(':').map(bn).join(':')}</button>`).join('')}</div>`:'';
 const text=w.text_uthmani||'';
 wd.innerHTML=`<div class="ar">${text}</div><b>${bangla(w.transliteration?.text)}</b><p>${esc(w.translation?.text)}</p><button class="p" id="wp"><i class="fa-solid fa-volume-high"></i> শুনুন</button>
 <h4>শব্দের অংশ</h4><div dir="rtl">${segs.map(s=>`<span class="seg"><span class="ar">${s[0]}</span><br><small>${s[4]==='p'?'শুরুর অংশ':s[4]==='s'?'শেষের অংশ':'মূল অংশ'}, ${TAG[s[1]]||s[1]}</small></span>`).join('')}</div>
 <h4>অক্ষর</h4><div dir="rtl">${(text.match(/\p{L}\p{M}*/gu)||[]).map(x=>`<span class="seg ar">${x}</span>`).join('')}</div>
 <p>মূল ধাতু: <b>${stem[2]?[...stem[2]].join(' '):'নেই'}</b></p>${block('এই শব্দ (সব রূপসহ)',find(3))}${block('একই ধাতুর শব্দ',find(2))}<form method="dialog"><button>বন্ধ করুন</button></form>`;
 document.getElementById('wp').onclick=()=>seq([[wurl(w)]]);
 wd.querySelectorAll('[data-go]').forEach(b=>b.onclick=async()=>{const[s,a]=b.dataset.go.split(':').map(Number);wd.close();view='read';await load(s);document.getElementById('a'+(a-1))?.scrollIntoView()});
}
app.addEventListener('click',e=>{
 const m=e.target.closest('.mw');
 if(m){const w=wd.words[m.dataset.k].find(x=>x.position===+m.dataset.j);details(m.dataset.k,+m.dataset.j,w);return}
 const b=e.target.closest('.words .w');if(!b)return;
 const box=b.closest('.box'),v=V[+box.id.slice(1)],j=[...box.querySelectorAll('.words .w')].indexOf(b);
 details(v.verse_key,j+1,words(v)[j]);
});
