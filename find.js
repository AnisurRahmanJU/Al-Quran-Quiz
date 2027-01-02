// সার্চ বক্স: বাংলায় সূরার নাম, আরবিতে আয়াত (টাইপ বা ভয়েস)
(()=>{
const Rec=window.SpeechRecognition||window.webkitSpeechRecognition;
document.head.insertAdjacentHTML('beforeend',`<style>
.find{display:flex;gap:8px;align-items:center}.find #s{flex:1;min-width:0}
.find .live{background:#dc2626;color:#fff}
.res{overflow-y:auto;overscroll-behavior:contain;border-block:1px solid var(--line);padding-inline:2px}
.ayr{display:block;width:100%;margin:10px 0;padding:12px 14px;border-radius:16px;text-align:right}
.ayr small{display:block;text-align:left;color:var(--a);font-weight:700}
.ayr .ar{display:block;font-size:1.5rem;line-height:2.3}.ayr mark{background:none;color:#dc2626}
[id^=a].box{scroll-margin-top:80px}
</style>`);

// বাংলা বানানের পার্থক্য (ী/ি, শ/স, হাইফেন, "সূরা", "আল") উপেক্ষা
const bnKey=t=>t.normalize('NFC').toLowerCase().replace(/সূরা|সুরা|[\s\-’'.্ঃ়]/g,'').replace(/ী/g,'ি').replace(/ূ/g,'ু').replace(/[শষ]/g,'স').replace(/ণ/g,'ন').replace(/ঈ/g,'ই').replace(/ত্ব|ত্ব/g,'ত');
const noAl=t=>bnKey(t.replace(/^\s*(সূরা|সুরা)\s+/,'').replace(/^\s*(আল|আন|আর|আস|আশ|আয|আদ|আত)[\s-]+/,''));
const loose=t=>noAl(t).replace(/[\u09BE-\u09C8\u09CB\u09CC]/g,'');
const hit=(c,q)=>{const k=bnKey(q),s=noAl(q);if(!k)return true;
  if(/^[0-9০-৯]+$/.test(k))return String(c.id)===k||bn(c.id)===k;
  return bnKey(`${c.name_simple} ${c.translated_name.name}`).includes(k)||(s.length>1&&noAl(c.name_simple).includes(s))};

// উসমানী ও সাধারণ আরবি বানানকে একই রূপে আনা
const ar=t=>t.replace(/\u06E7/g,'ي').replace(/\u06E6(?=[\u064B-\u0652]*[\u0621-\u064A])/g,'ي').replace(/\u06E8/g,'ن').replace(/\u0648\u0670/g,'')
  .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'')
  .replace(/الل(?=ي[لأإ]|ائ|ات[يى])/g,'ال')
  .replace(/[اأإآٱء]/g,'').replace(/[ىئی]/g,'ي').replace(/ؤ/g,'و').replace(/ة/g,'ه').replace(/ک/g,'ك')
  .replace(/[^\u0621-\u064A\s]/g,'').replace(/ي{2,}/g,'ي').trim().replace(/\s+/g,' ');
const grams=s=>{const g=new Set();for(let i=0;i<s.length-2;i++)g.add(s.slice(i,i+3));return g};

let index;
async function build(){
  if(index)return index;
  morph??=await json('morph.json');
  return index=Object.entries(morph).map(([k,ws])=>{
    const words=ws.map(w=>w.map(s=>s[0]).join('')),n=words.map(ar);
    return{k,words,n,flat:n.join('')};
  });
}
function search(all,text){
  const q=ar(text.replace(/(^|\s)(يا|يَا)\s+/g,'$1يا')),flat=q.replace(/ /g,'');
  if(flat.length<2)return[];
  // ১) হুবহু শব্দ  ২) শব্দের অংশ / জোড়া লাগানো উচ্চারণ
  // ৪+ অক্ষরে শুরুর অংশযুক্ত রূপও (بإبراهيم) আসবে
  let res=all.filter(a=>flat.length>3?a.flat.includes(flat):` ${a.n.join(' ')} `.includes(` ${q} `));
  if(res.length)return res.map(a=>({a,m:flat}));
  // ৩) ভয়েসে কিছু ভুল হলে: কাছাকাছি মিল
  const g=[...grams(flat)];if(g.length<4)return[];
  return all.map(a=>{const h=grams(a.flat),same=g.filter(x=>h.has(x)).length;
    return{a,m:flat,score:Math.max(same/g.length,h.size>8?same/h.size:0)}})
    .filter(r=>r.score>=.6).sort((x,y)=>y.score-x.score).slice(0,30);
}
function markup({a,m}){
  let pos=0;const at=a.flat.indexOf(m);
  return a.words.map((w,i)=>{const s=pos,e=pos+=a.n[i].length;
    return at>=0&&e>at&&s<at+m.length&&e>s?`<mark>${w}</mark>`:w}).join(' ');
}
async function open(k){
  const[s,a]=k.split(':').map(Number);view='read';await load(s);
  const el=document.getElementById('a'+(a-1));el?.classList.add('on');el?.scrollIntoView();
}

// ফলাফলের উইন্ডো: সার্চ বক্স থেকে নিচের মেনু পর্যন্ত জায়গা
function fit(){
  const list=document.querySelector('#l.res');if(!list)return;
  const nav=app.querySelector('.bnav')?.offsetHeight||0;
  list.style.maxHeight=Math.max(240,innerHeight-list.getBoundingClientRect().top-nav-8)+'px';
}
addEventListener('resize',fit);

// আরবিতে বলা বা লেখা সূরার নাম
const surahs=q=>{const k=ar(q.replace(/سُ?ورَ?[ةه]\s+/,''));return k.length<2?[]:chapters.filter(c=>ar(c.name_arabic).replace(/^ل/,'')===k.replace(/^ل/,''))};

function enhance(){
  const s=document.getElementById('s'),list=document.getElementById('l');
  if(!s||!list||s.dataset.find)return;s.dataset.find=1;
  const all=s.oninput;let turn=0,rec;
  s.placeholder='সূরার নাম, বা আয়াতের অংশ';s.type='search';
  const row=document.createElement('div');row.className='find';s.before(row);row.append(s);
  row.insertAdjacentHTML('beforeend','<button class="r mic" aria-label="ভয়েস সার্চ"><i class="fa-solid fa-microphone"></i></button>');
  const note=document.createElement('p');note.setAttribute('role','status');row.after(note);
  note.insertAdjacentHTML('afterend','<p style="color:var(--mute);font-size:.9rem;margin:4px 0">ভয়েস সার্চে সমস্যা হলে আরবি কিবোর্ডের মাইক দিয়ে বলুন, অথবা আরবিতে লিখুন।</p>');
  const mic=row.querySelector('.mic');

  s.oninput=async()=>{
    const q=s.value.trim(),me=++turn;note.textContent='';list.classList.remove('res');list.style.maxHeight='';
    if(!/[\u0621-\u064A]/.test(q)){
      all({target:{value:''}});
      const cards=[...list.querySelectorAll('[data-s]')],of=c=>chapters[c.dataset.s-1];
      let keep=cards.filter(c=>hit(of(c),q));
      if(!keep.length&&loose(q).length>1)keep=cards.filter(c=>loose(of(c).name_simple)===loose(q));
      cards.forEach(c=>{if(!keep.includes(c))c.remove()});
      if(!list.children.length)note.textContent='এই নামে কোনো সূরা পাওয়া যায়নি। আয়াত খুঁজতে আরবিতে বলুন বা লিখুন।';
      return;
    }
    note.textContent='আয়াত খোঁজা হচ্ছে…';
    let res;try{const idx=await build();if(me!==turn)return;res=search(idx,q)}
    catch{if(me===turn)note.textContent='আয়াতের তথ্য লোড হয়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।';return}
    note.textContent=res.length?`ফলাফল: ${bn(res.length)}টি আয়াত${res[0].score?' (কাছাকাছি মিল)':''}`:'কোনো আয়াত পাওয়া যায়নি।';
    let shown=0;list.innerHTML='';
    const more=()=>{
      list.querySelector('.more')?.remove();
      list.insertAdjacentHTML('beforeend',res.slice(shown,shown+=50).map(r=>{const[c,v]=r.a.k.split(':');
        return`<button class="ayr" data-k="${r.a.k}"><small>${chapters[c-1].name_simple}, আয়াত ${bn(v)}</small><span class="ar" dir="rtl">${markup(r)}</span></button>`}).join('')+(res.length>shown?'<button class="p more">আরও দেখান</button>':''));
      list.querySelector('.more')?.addEventListener('click',more);
    };
    more();
    const found=surahs(q);
    list.insertAdjacentHTML('afterbegin',found.map(c=>`<button class="ayr" data-s="${c.id}"><small>সূরা ${c.name_simple} খুলুন</small></button>`).join(''));
    if(res.length||found.length){
      list.classList.add('res');list.scrollTop=0;
      scrollBy(0,row.getBoundingClientRect().top-document.querySelector('header').offsetHeight-8);
      fit();
    }
  };
  list.addEventListener('click',e=>{const b=e.target.closest('.ayr');if(b){rec?.abort();open(b.dataset.k)}});

  mic.onclick=()=>{
    if(rec)return rec.stop();
    if(!Rec)return note.textContent='এই ব্রাউজারে ভয়েস সার্চ চলে না। আরবি কিবোর্ড ব্যবহার করুন।';
    stop();rec=new Rec();rec.lang='ar-SA';rec.interimResults=true;
    rec.onresult=e=>{s.value=[...e.results].map(r=>r[0].transcript).join(' ').replace(/[।.?]/g,'');if(e.results[e.results.length-1].isFinal)s.oninput()};
    rec.onerror=e=>note.textContent=e.error==='not-allowed'?'মাইক্রোফোনের অনুমতি দিন।':e.error==='network'?'ভয়েস সার্চের জন্য ইন্টারনেট দরকার।':'কিছু শোনা যায়নি, আবার চেষ্টা করুন।';
    rec.onend=()=>{rec=null;mic.classList.remove('live')};
    rec.start();mic.classList.add('live');note.textContent='শুনছি… থামাতে মাইকে চাপুন।';
  };
}
new MutationObserver(enhance).observe(app,{childList:true});enhance();
window.findAyah={build,search,hit,loose};
})();
