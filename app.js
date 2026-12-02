const fa=n=>Number(n).toLocaleString('fa-IR');
const T=n=>fa(Math.round(n/1000)*1000)+' تومان';
const $=s=>document.querySelector(s);
const WA='https://wa.me/989120000000?text=';
const fD=new Intl.DateTimeFormat('fa-IR-u-ca-persian',{weekday:'long',day:'numeric',month:'long'});

/* ---- قطعه‌های آماده ---- */
const pieces=[
 ['kase','۰۴۱','جفت کاسهٔ گل‌یاسی','۱۶ سانت، لعاب سفید و نقش دستی',780000,'دو کاسهٔ سفید با نقش گل بنفش روی لبه'],
 ['mug','۰۳۸','ماگ دودی','۳۰۰ میلی‌لیتر، لعاب کوره‌گازی',460000,'ماگ‌های سفالی تیره با لعاب براق و لبهٔ موج‌دار'],
 ['goldan','۰۲۹','گلدان خام بلند','۳۲ سانت، بیسکویت بدون لعاب',690000,'چند گلدان بلند سفال خام کرم‌رنگ روی قفسهٔ چوبی'],
 ['pair','۰۴۴','دو گلدان رومیزی','۱۴ و ۱۸ سانت، لعاب مات',820000,'دو گلدان کوچک خردلی و کرم با دستهٔ گل'],
 ['sorkh','۰۳۳','کوزه‌های قرمز مسی','ست سه‌تایی، لعاب قرمز براق',1350000,'کوزه‌های کوچک با لعاب قرمز مسی از بالا روی میز چوبی'],
 ['cones','۰۴۶','جاعودی مخروطی','۹ سانت، لعاب دورنگ شره‌ای',240000,'مخروط‌های سرامیکی کوچک با لعاب سفید و قرمز روی قفسه'],
 ['sefid','۰۳۱','ست سفید ساحلی','سه ظرف، لعاب سفید مات',940000,'ظرف‌های سفید سرامیکی با لبه‌های موج‌دار روی میز'],
 ['boshghab','۰۲۷','بشقاب‌های رنگ‌به‌رنگ','۲۲ سانت، هر کدام یک لعاب',380000,'ردیف بشقاب‌های سرامیکی رنگی روی قفسه‌های چوبی دیوار']
];
const sold=new Set(['۰۲۹']);
$('#rail').innerHTML=pieces.map(([img,no,n,sp,p,alt])=>`<li class="${sold.has(no)?'sold':''}"><img src="img/${img}.webp" width="700" height="875" loading="lazy" alt="${alt}">
<p class="no">قطعهٔ شمارهٔ ${no}</p><h3>${n}</h3><p class="sp">${sp}</p>
<div class="pr"><span>${T(p)}</span>${sold.has(no)?'<em>فروخته شد</em>':`<a class="btn-s" href="${WA+encodeURIComponent('سلام، قطعهٔ شمارهٔ '+no+' ('+n+') را می‌خواهم. (نمونهٔ نمایشی)')}" target="_blank" rel="noopener">می‌خواهمش</a>`}</div></li>`).join('');
document.querySelectorAll('.arr').forEach(b=>b.addEventListener('click',()=>{const r=$('#rail');r.scrollBy({left:+b.dataset.d*r.clientWidth*.8,behavior:'smooth'})}));

/* ---- لعاب‌ساز ---- */
const forms={
 kase:{n:'کاسه',sizes:[['کوچک','۱۴ سانت',480000],['متوسط','۱۸ سانت',640000],['بزرگ','۲۴ سانت',890000]],
  svg:(g,i)=>`<path d="M30 80C35 170 90 212 150 212S265 170 270 80Z" fill="${g}"/><rect x="108" y="206" width="84" height="18" rx="5" fill="#c99a76"/><ellipse cx="150" cy="80" rx="120" ry="26" fill="${g}"/><ellipse cx="150" cy="82" rx="108" ry="20" fill="${i}"/><path d="M60 92c10 30 30 60 60 76" stroke="#fff" stroke-opacity=".28" stroke-width="7" fill="none" stroke-linecap="round"/>`},
 mug:{n:'ماگ',sizes:[['معمولی','۲۵۰ میلی‌لیتر',420000],['بزرگ','۳۵۰ میلی‌لیتر',490000]],
  svg:(g,i)=>`<path d="M212 96c62-6 62 86 0 80" stroke="${g}" stroke-width="20" fill="none"/><path d="M82 60V198q0 18 18 18H200q18 0 18-18V60Z" fill="${g}"/><rect x="92" y="210" width="116" height="14" rx="5" fill="#c99a76"/><ellipse cx="150" cy="60" rx="68" ry="14" fill="${g}"/><ellipse cx="150" cy="61" rx="60" ry="10" fill="${i}"/><path d="M100 80v100" stroke="#fff" stroke-opacity=".28" stroke-width="7" stroke-linecap="round"/>`},
 goldan:{n:'گلدان',sizes:[['رومیزی','۲۰ سانت',750000],['ایستاده','۳۰ سانت',1150000]],
  svg:(g,i)=>`<path d="M122 40h56l-4 32c74 36 74 128 14 150H112C52 200 52 108 126 72Z" fill="${g}"/><rect x="112" y="214" width="76" height="14" rx="5" fill="#c99a76"/><ellipse cx="150" cy="40" rx="29" ry="7" fill="${g}"/><ellipse cx="150" cy="41" rx="22" ry="5" fill="${i}"/><path d="M96 120c-6 30 2 60 20 80" stroke="#fff" stroke-opacity=".28" stroke-width="7" fill="none" stroke-linecap="round"/>`},
 boshghab:{n:'بشقاب',sizes:[['پیش‌دستی','۲۰ سانت',390000],['غذاخوری','۲۷ سانت',560000]],
  svg:(g,i)=>`<rect x="100" y="178" width="100" height="16" rx="5" fill="#c99a76"/><ellipse cx="150" cy="150" rx="136" ry="46" fill="${g}"/><ellipse cx="150" cy="146" rx="96" ry="29" fill="${i}"/><path d="M48 140c20-20 60-28 90-30" stroke="#fff" stroke-opacity=".3" stroke-width="6" fill="none" stroke-linecap="round"/>`}
};
const glazes=[['tq','فیروزه‌ای لالجین','#1e8c8c',0],['lj','لاجوردی','#24408c',60000],['cr','کرم مات','#e6dccb',0],['qh','قهوه‌ای سوخته','#5a2e1a',30000],['zt','سبز زیتونی','#6b7a3a',30000],['sh','سفید شیری براق','#f7f4ee',0],['ms','قرمز مسی','#9c3a26',90000]];
const inners=[['same','همرنگ بیرون'],['white','سفید شیری'],['tq','فیروزه‌ای']];
const st={f:'kase',s:1,g:'tq',i:'white'};
function btns(el,items,key,lab){el.innerHTML=items.map(([v,l,x])=>`<button type="button" class="opt" data-${key}="${v}" aria-pressed="${st[key]==v}">${l}${x?`<small>${x}</small>`:''}</button>`).join('')}
function draw(){const F=forms[st.f];if(st.s>=F.sizes.length)st.s=F.sizes.length-1;
 btns($('#forms'),Object.entries(forms).map(([k,v])=>[k,v.n]),'f');
 btns($('#sizes'),F.sizes.map((s,k)=>[k,s[0],s[1]]),'s');
 $('#glazes').innerHTML=glazes.map(([k,n,c,p])=>`<button type="button" class="swatch" data-g="${k}" aria-pressed="${st.g===k}"><i style="background:${c}"></i><span>${n}${p?`<br><small>+${fa(p/1000)} هزار</small>`:''}</span></button>`).join('');
 btns($('#inners'),inners,'i');
 const G=glazes.find(x=>x[0]===st.g);const ic=st.i==='same'?G[2]:st.i==='white'?'#f7f4ee':'#1e8c8c';
 $('#pieceSvg').innerHTML=F.svg(G[2],ic);
 const sz=F.sizes[st.s];const ini=$('#initials').checked;
 const price=sz[2]+G[3]+(ini?90000:0);
 $('#gName').textContent=`${F.n} ${sz[0]} · ${G[1]}`;
 $('#gNote').textContent=`${sz[1]}، داخل ${inners.find(x=>x[0]===st.i)[1]}${ini?'، با حک اسم زیر ظرف':''}. کفِ ظرف بدون لعاب می‌ماند تا روی میز نلغزد.`;
 const r=new Date();r.setDate(r.getDate()+18);$('#gReady').textContent=fD.format(r);
 $('#gPrice').textContent=T(price);
 $('#gWa').href=WA+encodeURIComponent(`سلام، سفارش از لعاب‌ساز (نمونهٔ نمایشی):\n${F.n} ${sz[0]} (${sz[1]})\nلعاب: ${G[1]}، داخل: ${inners.find(x=>x[0]===st.i)[1]}${ini?'\nحک اسم: بله':''}\nقیمت: ${T(price)}`);}
$('.g-form').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const [k,v]=Object.entries(b.dataset)[0];st[k]=k==='s'?+v:v;draw();const nb=document.querySelector(`.g-form [data-${k}="${v}"]`);nb&&nb.focus();});
$('#initials').addEventListener('change',draw);
draw();

/* ---- کلاس‌ها ---- */
const pat={2:['۱۷ تا ۲۰','مبتدی',1450000],4:['۱۰ تا ۱۳','مبتدی',1450000],5:['۱۰ تا ۱۳','ادامه‌کار',1650000]};
const ses=[];for(let i=1;ses.length<6&&i<30;i++){const d=new Date();d.setDate(d.getDate()+i);const p=pat[d.getDay()];if(p){const left=(d.getDate()*5+d.getDay())%7;ses.push({d,t:p[0],lv:p[1],pr:p[2],left:Math.min(6,left)})}}
let pick=null,ppl=1;
function cl(){$('#clBody').innerHTML=ses.map((s,k)=>`<tr><td><b>${fD.format(s.d)}</b></td><td>${s.t}</td><td>${s.lv}</td><td><span class="seats" aria-hidden="true">${Array.from({length:6},(_,j)=>`<i class="${j<s.left?'':'t'}"></i>`).join('')}</span>${s.left?fa(s.left)+' جا':'پر شد'}</td><td><button type="button" data-k="${k}" aria-pressed="${pick===k}" ${s.left?'':'disabled'}>${pick===k?'انتخاب شد':'انتخاب'}</button></td></tr>`).join('');
 const s=ses[pick];if(s&&ppl>s.left)ppl=s.left;
 $('#pN').textContent=fa(ppl);
 $('#clPick').textContent=s?`${fD.format(s.d)}، ساعت ${s.t}، سطح ${s.lv}`:'هنوز جلسه‌ای انتخاب نشده.';
 $('#clPrice').textContent=s?T(s.pr*ppl):'—';
 $('#clWa').setAttribute('aria-disabled',!s);
 $('#pPlus').disabled=!s||ppl>=s.left;$('#pMinus').disabled=ppl<=1;
 if(s)$('#clWa').href=WA+encodeURIComponent(`سلام، رزرو کلاس چرخ (نمونهٔ نمایشی):\n${fD.format(s.d)}، ساعت ${s.t}، ${s.lv}\nتعداد: ${fa(ppl)} نفر\nجمع: ${T(s.pr*ppl)}`);}
$('#clBody').addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(!b)return;pick=+b.dataset.k;cl();document.querySelector(`#clBody button[data-k="${pick}"]`).focus();});
$('#pPlus').addEventListener('click',()=>{ppl++;cl()});$('#pMinus').addEventListener('click',()=>{ppl=Math.max(1,ppl-1);cl()});
cl();

const bu=document.querySelector('.burger'),nav=$('#nav');
bu.addEventListener('click',()=>{const o=nav.classList.toggle('open');bu.setAttribute('aria-expanded',o)});
nav.addEventListener('click',e=>{if(e.target.tagName==='A'){nav.classList.remove('open');bu.setAttribute('aria-expanded',false)}});
