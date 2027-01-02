// নামাজের সময়সূচী ও ট্র্যাকার: পুরোটা অফলাইনে হিসাব হয়
(()=>{
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const set_=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const conf=()=>({method:'karachi',asr:2,hijri:0,lat:23.7104,lon:90.4074,place:'ঢাকা',...get('salat-conf',{})});
const save=o=>set_('salat-conf',{...conf(),...o});
const METHODS={karachi:['করাচি',18,18],mwl:['মুসলিম ওয়ার্ল্ড লীগ',18,17],isna:['ISNA',15,15],egypt:['মিশর',19.5,17.5],makkah:['উম্মুল কুরা',18.5,0]};
const CITIES=[['ঢাকা',23.7104,90.4074],['চট্টগ্রাম',22.3569,91.7832],['রাজশাহী',24.3745,88.6042],['খুলনা',22.8456,89.5403],['বরিশাল',22.701,90.3535],['সিলেট',24.8949,91.8687],['রংপুর',25.7439,89.2752],['ময়মনসিংহ',24.7471,90.4203],['কুমিল্লা',23.4607,91.1809],['কক্সবাজার',21.4272,92.0058],['দিনাজপুর',25.6217,88.6354],['যশোর',23.1665,89.2081]];
const HM=['মহররম','সফর','রবিউল আউয়াল','রবিউস সানি','জমাদিউল আউয়াল','জমাদিউস সানি','রজব','শাবান','রমজান','শাওয়াল','জিলকদ','জিলহজ'];
const NAMES=['ফজর','যোহর','আসর','মাগরিব','ইশা'];
const R=Math.PI/180,fix=(a,n)=>((a%n)+n)%n;
function times(date){
 const c=conf(),[,fa,ia]=METHODS[c.method],tz=-new Date(date.getFullYear(),date.getMonth(),date.getDate(),12).getTimezoneOffset()/60;
 const jd=Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/864e5+2440587.5-c.lon/360;
 const sun=t=>{const D=jd+t/24-2451545,g=fix(357.529+.98560028*D,360)*R,q=fix(280.459+.98564736*D,360),L=(q+1.915*Math.sin(g)+.02*Math.sin(2*g))*R,e=(23.439-36e-8*D)*R,
  ra=fix(Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L))/R/15,24);let eq=q/15-ra;if(eq>12)eq-=24;if(eq<-12)eq+=24;return{d:Math.asin(Math.sin(e)*Math.sin(L)),eq}};
 const noon=t=>fix(12-sun(t).eq,24);
 const at=(angle,t,dir)=>{const{d}=sun(t),p=c.lat*R,x=(Math.sin(angle*R)-Math.sin(p)*Math.sin(d))/(Math.cos(p)*Math.cos(d));return noon(t)+dir*Math.acos(Math.max(-1,Math.min(1,x)))/R/15};
 const asrAngle=Math.atan(1/(c.asr+Math.tan(Math.abs(c.lat*R-sun(15).d))))/R;
 const set=at(-.833,18,1),h={fajr:at(-fa,5,-1),rise:at(-.833,6,-1),dhuhr:noon(12),asr:at(asrAngle,15,1),maghrib:set,isha:ia?at(-ia,19,1):set+1.5};
 for(const k in h)h[k]=fix(h[k]+tz-c.lon/15,24);
 return h;
}
const fmt=h=>{const m=Math.round(h*60),H=Math.floor(m/60)%24;return `${bn(H%12||12).padStart(2,'০')}:${bn(m%60).padStart(2,'০')}`};
const key=d=>`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
const add=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const nav=sel=>`<div style="height:80px"></div><nav class="bnav">${[['home','book-quran','কুরআন'],['salat','clock','নামাজ'],['qibla','compass','কম্পাস']].map(t=>`<button data-x="${t[0]}" class="${sel===t[0]?'sel':''}"><i class="fa-solid fa-${t[1]}"></i><br>${t[2]}</button>`).join('')}</nav>`;
let day=new Date(),span='week',shown='';
function render(){
 stop();sur=null;
 const c=conf(),now=new Date(),t=times(day),next=times(add(day,1)),log=get('salat-log',{}),done=log[key(day)]||[];
 const rows=[[t.fajr,t.rise],[t.dhuhr,t.asr],[t.asr,t.maghrib],[t.maghrib,t.isha],[t.isha,next.fajr]];
 const td=times(now),h=now.getHours()+now.getMinutes()/60;
 const cur=h<td.fajr?4:h<td.rise?0:h<td.dhuhr?-1:h<td.asr?1:h<td.maghrib?2:h<td.isha?3:4;shown=cur;
 let hijri='';try{const p={};new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric',year:'numeric'}).formatToParts(add(day,+c.hijri)).forEach(x=>p[x.type]=parseInt(x.value,10));
  hijri=`${bn(p.day)} ${HM[p.month-1]} ${bn(p.year)} হিজরি`}catch{}
 const first=span==='week'?add(day,-day.getDay()):new Date(day.getFullYear(),day.getMonth(),1);
 const count=span==='week'?7:new Date(day.getFullYear(),day.getMonth()+1,0).getDate();
 const cells='<span></span>'.repeat(first.getDay())+Array.from({length:count},(_,i)=>{const d=add(first,i),n=(log[key(d)]||[]).length;return `<button data-day="${d.getTime()}" class="${key(d)===key(day)?'sel':''}">${bn(d.getDate())}<i style="--p:${n*20}%"></i></button>`}).join('');
 app.innerHTML=`<div id="salat"><div class="shero"><small>${day.toLocaleDateString('bn-BD',{weekday:'long',day:'numeric',month:'long'})}<br>${hijri}</small><h2>${cur<0?'এখন ফরজ ওয়াক্ত নেই':NAMES[cur]+' ওয়াক্ত'}</h2><span>${c.place} · ${bn(done.length)}/৫ পড়া হয়েছে</span><button data-x="conf" aria-label="সালাত সেটিংস"><i class="fa-solid fa-gear"></i></button></div>
 <div class="scard s3">${[['সেহরি শেষ',t.fajr],['সূর্যোদয়',t.rise],['ইফতার',t.maghrib]].map(x=>`<span>${x[0]}<b>${fmt(x[1])}</b></span>`).join('')}</div>
 <div class="scard">${rows.map((r,i)=>`<button class="pr ${key(day)===key(now)&&cur===i?'cur':''}" data-p="${i}" aria-pressed="${done.includes(i)}"><i class="fa-${done.includes(i)?'solid fa-circle-check':'regular fa-circle'}"></i><b>${NAMES[i]}</b><span>${fmt(r[0])} - ${fmt(r[1])}</span></button>`).join('')}</div>
 <div class="sbar"><button data-x="all">সব মার্ক করুন</button><button data-x="prev" aria-label="আগের দিন">‹</button><button data-x="today">আজ</button><button data-x="next" aria-label="পরের দিন">›</button></div>
 <div class="scard"><b>সালাত ট্র্যাকিং: ${day.toLocaleDateString('bn-BD',{month:'long',year:'numeric'})}</b><div class="sbar"><button data-x="week" class="${span==='week'?'sel':''}">সপ্তাহ</button><button data-x="month" class="${span==='month'?'sel':''}">মাস</button></div><div class="cal">${['র','সো','ম','বু','বৃ','শু','শ'].map(x=>`<span>${x}</span>`).join('')}${cells}</div></div></div>${nav('salat')}`;
}
const dlg=document.createElement('dialog');dlg.id='sdlg';document.body.append(dlg);
function settings(after){
 const c=conf(),opt_=(v,t,s)=>`<option value="${v}" ${v==s?'selected':''}>${t}</option>`;
 dlg.innerHTML=`<h3>সালাত ও লোকেশন সেটিংস</h3><form method="dialog">
 <label>হিসাব পদ্ধতি<select name="method">${Object.entries(METHODS).map(([k,v])=>opt_(k,v[0],c.method)).join('')}</select></label>
 <label>মাযহাব (আসর)<select name="asr">${opt_(2,'হানাফি',c.asr)}${opt_(1,'শাফেয়ি, মালিকি, হাম্বলি',c.asr)}</select></label>
 <label>হিজরি তারিখ সমন্বয়<select name="hijri">${[-2,-1,0,1,2].map(n=>opt_(n,bn(n),c.hijri)).join('')}</select></label>
 <button type="button" id="gps">GPS দিয়ে লোকেশন নিন</button><p id="gmsg" role="status">${c.place}</p>
 <label>শহর<select id="city"><option value="">সিলেক্ট করুন</option>${CITIES.map((x,i)=>`<option value="${i}">${x[0]}</option>`).join('')}</select></label>
 <label>অক্ষাংশ<input name="lat" type="number" step="any" min="-65" max="65" required value="${c.lat}"></label>
 <label>দ্রাঘিমাংশ<input name="lon" type="number" step="any" min="-180" max="180" required value="${c.lon}"></label>
 <button class="p">সেভ করুন</button> <button type="button" id="x">বন্ধ</button></form>`;
 const f=dlg.querySelector('form'),q=s=>dlg.querySelector(s);let place=c.place;
 const put_=(la,lo,n)=>{f.lat.value=la;f.lon.value=lo;place=n;q('#gmsg').textContent=n+' (সেভ চাপুন)'};
 q('#city').onchange=e=>{const x=CITIES[e.target.value];if(x)put_(x[1],x[2],x[0])};
 f.lat.oninput=f.lon.oninput=()=>place='নিজের দেওয়া লোকেশন';
 q('#gps').onclick=()=>{if(!navigator.geolocation){q('#gmsg').textContent='এই ডিভাইসে GPS নেই। শহর সিলেক্ট করুন।';return}
  q('#gmsg').textContent='লোকেশন খোঁজা হচ্ছে…';
  navigator.geolocation.getCurrentPosition(p=>put_(+p.coords.latitude.toFixed(4),+p.coords.longitude.toFixed(4),'GPS লোকেশন'),()=>q('#gmsg').textContent='লোকেশন পাওয়া যায়নি। অনুমতি দিন, অথবা শহর সিলেক্ট করুন।',{enableHighAccuracy:true,timeout:30000,maximumAge:6e5})};
 q('#x').onclick=()=>dlg.close();
 f.onsubmit=()=>{save({method:f.method.value,asr:+f.asr.value,hijri:+f.hijri.value,lat:+f.lat.value,lon:+f.lon.value,place});after()};
 dlg.showModal();
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-x],[data-p],[data-day]');if(!b)return;
 const x=b.dataset.x;
 if(x==='salat'){mn.close();day=new Date();render();scrollTo(0,0)}
 else if(x==='qibla'){mn.close();window.showCompass()}
 else if(x==='home'){view='read';tab='sura';home()}
 else if(x==='conf')settings(render);
 else if(b.closest('#salat')){
  const log=get('salat-log',{}),k=key(day);
  if(b.dataset.p){const s=new Set(log[k]);const i=+b.dataset.p;s.has(i)?s.delete(i):s.add(i);log[k]=[...s];set_('salat-log',log)}
  else if(x==='all'){log[k]=[0,1,2,3,4];set_('salat-log',log)}
  else if(x==='prev'||x==='next')day=add(day,x==='prev'?-1:1);
  else if(x==='today')day=new Date();
  else if(x==='week'||x==='month')span=x;
  else if(b.dataset.day)day=new Date(+b.dataset.day);
  render();
 }
});
// মেনু ও হোমের নিচের নেভিগেশনে বাটন যোগ
const items=[['salat','clock','নামাজের সময়','সময়সূচী ও ট্র্যাকিং'],['qibla','compass','কিবলা কম্পাস','অফলাইনেও চলে']];
const inject=()=>{
 if(app.querySelector('#re')&&!app.querySelector('.bnav'))app.insertAdjacentHTML('beforeend',nav(''));
 const m=mn.querySelector('[data-m2="marks"]');
 if(m&&!mn.querySelector('[data-x]'))m.insertAdjacentHTML('beforebegin',items.map(([id,ic,t,d])=>`<button class="mi" data-x="${id}"><i class="fa-solid fa-${ic}"></i><span>${t}<small>${d}</small></span><i class="fa-solid fa-chevron-right"></i></button>`).join(''));
 const q=app.querySelector('.bnav [data-b="quiz"]');
 if(q&&!q.parentNode.querySelector('[data-x]'))q.insertAdjacentHTML('beforebegin',items.map(([id,ic])=>`<button data-x="${id}"><i class="fa-solid fa-${ic}"></i><br>${id==='salat'?'নামাজ':'কম্পাস'}</button>`).join(''));
};
new MutationObserver(inject).observe(mn,{childList:true});
new MutationObserver(inject).observe(app,{childList:true});inject();
setInterval(()=>{if(!app.querySelector('#salat'))return;const t=times(new Date()),d=new Date(),h=d.getHours()+d.getMinutes()/60;const cur=h<t.fajr?4:h<t.rise?0:h<t.dhuhr?-1:h<t.asr?1:h<t.maghrib?2:h<t.isha?3:4;if(cur!==shown)render()},30000);
document.head.insertAdjacentHTML('beforeend',`<style>.bnav button{min-width:0;padding-left:0;padding-right:0;font-size:.78rem}
.shero{position:relative;background:var(--a);color:#fff;border-radius:20px;padding:16px}.shero h2{margin:8px 0}.shero button{position:absolute;top:12px;right:12px;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:var(--card)!important;color:var(--a)!important;font-size:1.25rem}
.scard{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:10px;margin:12px 0}.s3{display:flex;text-align:center}.s3 span{flex:1}.s3 b{display:block}
.pr{display:flex;gap:12px;align-items:center;width:100%;border:0;background:none;color:var(--ink);padding:14px 8px}.pr span{margin-left:auto}.pr.cur{outline:2px solid var(--a)}
.sbar{display:flex;gap:8px;margin:8px 0}.sbar .sel,.cal .sel{background:var(--a);color:#fff}
.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center}.cal button{padding:4px 0;min-width:0}.cal i{display:block;width:20px;height:20px;margin:3px auto 0;border-radius:50%;border:1px solid var(--a);background:conic-gradient(var(--a) var(--p),var(--card) 0)}
#sdlg label{display:block;margin:8px 0}#sdlg select,#sdlg input{width:100%}</style>`);
window.Salat={conf,times,fmt,settings,nav};
})();
