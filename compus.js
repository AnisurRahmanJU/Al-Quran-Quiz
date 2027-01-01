// কিবলা কম্পাস: ফোনের সেন্সর ব্যবহার করে, ইন্টারনেট লাগে না
(()=>{
const R=Math.PI/180,K=[21.4225,39.8262];
let off=()=>{};
window.showCompass=function show(){
 off();stop();sur=null;
 const c=Salat.conf(),a=c.lat*R,b=K[0]*R,d=(K[1]-c.lon)*R;
 const q=(Math.atan2(Math.sin(d),Math.cos(a)*Math.tan(b)-Math.sin(a)*Math.cos(d))/R+360)%360;
 const km=Math.round(12742*Math.asin(Math.sqrt(Math.sin((b-a)/2)**2+Math.cos(a)*Math.cos(b)*Math.sin(d/2)**2)));
 const marks=Array.from({length:72},(_,i)=>`<line x1="150" y1="8" x2="150" y2="${i%6?15:22}" transform="rotate(${i*5} 150 150)"/>`).join('');
 const dirs=[['উ',0],['পূ',90],['দ',180],['প',270]].map(([t,r])=>`<text x="150" y="46" transform="rotate(${r} 150 150)">${t}</text>`).join('');
 app.innerHTML=`<div id="qb"><button id="qloc"><i class="fa-solid fa-location-dot"></i> ${c.place} · বদলান</button>
 <p>কিবলা <b>${bn(Math.round(q))}°</b> · দূরত্ব <b>${bn(km)} কিমি</b></p><div class="ptr">▼</div>
 <svg viewBox="0 0 300 300" role="img" aria-label="কিবলা কম্পাস"><g id="dial"><circle cx="150" cy="150" r="144"/>${marks}${dirs}<g transform="rotate(${q} 150 150)"><path d="M150 150V30"/><text x="150" y="70">🕋</text></g></g></svg>
 <p id="qmsg" role="status">সেন্সর চালু হচ্ছে…</p><button class="p" id="qon" hidden>কম্পাস চালু করুন</button>
 <p><small>ফোন সমতল রাখুন, চুম্বক ও ধাতু থেকে দূরে। দিক ভুল মনে হলে ফোন ইংরেজি 8 আকারে ঘোরান।</small></p></div>${Salat.nav('qibla')}`;
 const $=s=>app.querySelector(s),dial=$('#dial'),msg=$('#qmsg');let got=false;
 const on=e=>{
  if(!dial.isConnected){off();return}
  let h=e.webkitCompassHeading;
  if(h==null){if(!e.absolute||e.alpha==null)return;h=360-e.alpha}
  h=(h+(screen.orientation?.angle||0)+360)%360;got=true;
  dial.setAttribute('transform',`rotate(${-h} 150 150)`);
  const diff=Math.round((q-h+540)%360-180);
  msg.textContent=Math.abs(diff)<=3?'✓ আপনি কিবলামুখী':`${bn(Math.abs(diff))}° ${diff>0?'ডান':'বাম'} দিকে ঘুরুন`;
 };
 const names=['deviceorientationabsolute','deviceorientation'];
 const start=()=>names.forEach(n=>addEventListener(n,on));
 off=()=>names.forEach(n=>removeEventListener(n,on));
 const ask=window.DeviceOrientationEvent?.requestPermission;
 if(ask){$('#qon').hidden=false;msg.textContent='কম্পাস চালু করতে নিচের বাটন চাপুন।';
  $('#qon').onclick=async()=>{if(await ask.call(DeviceOrientationEvent)==='granted'){start();$('#qon').hidden=true}else msg.textContent='সেন্সরের অনুমতি পাওয়া যায়নি।'}}
 else{start();setTimeout(()=>{if(!got&&dial.isConnected)msg.textContent=`কম্পাস সেন্সর পাওয়া যায়নি। উত্তর থেকে ডানদিকে ${bn(Math.round(q))}° হলো কিবলা।`},3000)}
 $('#qloc').onclick=()=>Salat.settings(show);
 scrollTo(0,0);
};
document.head.insertAdjacentHTML('beforeend',`<style>#qb{text-align:center}#qb svg{width:100%;max-width:340px}#qb circle{fill:var(--card);stroke:var(--line);stroke-width:3}#qb line{stroke:var(--mute)}#qb text{fill:var(--ink);text-anchor:middle;font-size:22px}#qb path{stroke:#f59e0b;stroke-width:5}.ptr{color:var(--a)}</style>`);
})();
