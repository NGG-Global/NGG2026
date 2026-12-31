{
const MONTHS=['','ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר','לאורך השנה'];
const KINDS={all:'הכול',article:'כתבות',event:'אירועים',media:'האזנה וצפייה'};
const CTA={article:'לקריאה',event:'לעמוד האירוע',media:'להאזנה לפרק'};
const KIND_ICON={article:'newspaper',event:'calendar-days',media:'headphones'};
const icon=(n,label)=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'}>${ICONS[n]||''}</svg>`;
const iconOf=e=>ICONS[e.i]?e.i:KIND_ICON[e.k];
const $=i=>document.getElementById(i);
const esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const longDate=e=>e.m>12?'2026':e.x?e.x+' 2026':e.d+' ב'+MONTHS[e.m];
const norm=s=>s.toLowerCase().replace(/["'״׳\-־]/g,'');
const calm=matchMedia('(prefers-reduced-motion: reduce)');

let kind='all',items=DATA,cur=0,goal=0,shown=-1,raf=0,nodes=[],W=0,Hh=0;

/* ---------- המסלול ---------- */
const TILT=-12*Math.PI/180;
const geo=()=>{const narrow=W<640;const rx=narrow?W*.47:Math.min(W*.44,570,Hh*1.3);return{rx,ry:narrow?98:rx*.29,cy:Hh/2}};
const place=(a,g)=>{const x=-Math.sin(a)*g.rx,y=Math.cos(a)*g.ry;return[x*Math.cos(TILT)-y*Math.sin(TILT),x*Math.sin(TILT)+y*Math.cos(TILT),Math.cos(a)]};
function drawOrbit(){
 const s=$('stage');W=s.clientWidth;Hh=s.clientHeight;const g=geo(),f=W<640?.6:1;
 // A tapered crescent: two arcs of different height that meet at the tips, like the swoosh in the mark
 const arc=(up,a,b)=>`M${-g.rx} 0A${g.rx} ${a} 0 0 ${up?1:0} ${g.rx} 0A${g.rx} ${b} 0 0 ${up?0:1} ${-g.rx} 0Z`;
 const wrap=(d,c)=>`<g transform="translate(${W/2} ${g.cy}) rotate(-12)"><path d="${d}" fill="${c}"/></g>`;
 $('back').innerHTML=wrap(arc(true,g.ry+3*f,g.ry-3*f),'#f28bbf');
 $('front').innerHTML=wrap(arc(false,g.ry+17*f,g.ry-13*f),'#ec2a8c');
}
function build(){
 nodes.forEach(n=>n.remove());
 nodes=items.map((e,i)=>{const b=document.createElement('button');b.className='node';b.tabIndex=-1;
  b.setAttribute('aria-label',longDate(e)+', '+e.t);b.title=e.t;b.innerHTML=icon(iconOf(e));
  b.onclick=()=>{if(!moved)to(i)};$('stage').append(b);return b});
 shown=-1;
}
const wrapd=(d,n)=>((d%n)+n*1.5)%n-n/2;
function paint(){
 const g=geo(),n=items.length;if(!n)return;
 nodes.forEach((b,i)=>{
  const t=n>1?wrapd(i-cur,n)/(n/2):0;
  const a=Math.PI*t*2.1/(1+1.1*Math.abs(t));            // more room at the front, tighter at the back
  const[x,y,z]=place(a,g),back=W<640?.34:.5,sc=back+(1-back)*((z+1)/2)**1.5+(Math.abs(t)*n<1?.45*(1-Math.abs(t)*n):0);
  b.style.transform=`translate(${x}px,${y}px) scale(${sc})`;
  b.style.zIndex=z>0?4+Math.round(z*20):1;b.style.opacity=.6+.4*(z+1)/2;
 });
 const i=((Math.round(cur)%n)+n)%n;
 if(i!==shown){nodes[shown]?.classList.remove('on');nodes[i].classList.add('on');shown=i;plate(items[i])}
}
function plate(e){
 $('now').innerHTML=`<time>${longDate(e)}</time><h2>${esc(e.t)}</h2><p>${esc(e.by)}<br>${esc(e.o)}</p>`+
 (e.u?`<a class="go" href="${esc(e.u)}" target="_blank" rel="noopener">${e.c||CTA[e.k]}</a>`:'');
}
function tick(){
 const d=goal-cur;
 if(Math.abs(d)<.004||calm.matches){cur=goal;paint();raf=0;say();return}
 cur+=d*.14;paint();raf=requestAnimationFrame(tick);
}
const run=()=>{if(!raf)raf=requestAnimationFrame(tick)};
let spoken=false;
const say=()=>{const e=items[shown];if(e&&spoken)$('live').textContent=longDate(e)+', '+e.t};
function to(i){stopIntro();spoken=true;const n=items.length;goal=Math.round(cur)+Math.round(wrapd(i-Math.round(cur),n));run()}
function step(s){stopIntro();spoken=true;goal=Math.round(goal)+s;run()}
$('next').onclick=()=>step(1);$('prev').onclick=()=>step(-1);
document.querySelector('.plate').addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();step(1)}if(e.key==='ArrowRight'){e.preventDefault();step(-1)}});

/* גרירה */
let down=null,moved=false,v=0;
const st=$('stage');
st.addEventListener('pointerdown',e=>{if(e.button)return;stopIntro();moved=false;down={x:e.clientX,last:e.clientX,id:e.pointerId};v=0;cancelAnimationFrame(raf);raf=0;goal=cur});
addEventListener('pointermove',e=>{
 if(!down||e.pointerId!==down.id)return;
 if(!moved&&Math.abs(e.clientX-down.x)<6)return;
 if(!moved){moved=true;st.classList.add('drag');down.last=e.clientX;return}
 const dx=e.clientX-down.last;down.last=e.clientX;
 const per=geo().rx*Math.PI*2.1/(items.length/2);
 v=dx/per;cur+=v;goal=cur;paint();
});
const up=e=>{if(!down||e.pointerId!==down.id)return;down=null;st.classList.remove('drag');
 spoken=true;goal=Math.round(cur+(moved?Math.max(-5,Math.min(5,v*9)):0));run();setTimeout(()=>moved=false,0)};
addEventListener('pointerup',up);addEventListener('pointercancel',up);

/* פתיחה: השנה חולפת מינואר עד דצמבר ונעצרת בכתבה האחרונה */
let intro=0;
const LAST=DATA.findLastIndex(e=>e.m<13);
function stopIntro(){if(intro){cancelAnimationFrame(intro);intro=0;goal=Math.round(cur)}}
function open(){
 if(calm.matches){cur=goal=LAST;paint();return}
 const t0=performance.now(),D=3000;
 const f=now=>{const p=Math.max(0,Math.min(1,(now-t0)/D)),q=p<.5?4*p**3:1-((-2*p+2)**3)/2;cur=LAST*q;paint();
  if(p<1)intro=requestAnimationFrame(f);else{intro=0;cur=goal=LAST;paint()}};
 intro=requestAnimationFrame(f);
}

/* ---------- סינון ורשימה ---------- */
$('chips').innerHTML=Object.entries(KINDS).map(([k,l])=>`<button data-k="${k}" aria-pressed="${k==='all'}">${k==='all'?'':icon(KIND_ICON[k])}${l}</button>`).join('');
$('chips').onclick=e=>{const b=e.target.closest('button');if(!b)return;kind=b.dataset.k;filter()};
$('q').oninput=()=>filter();
const ARROW='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 18 6 6M6 15V6h9"/></svg>';
function row(e){
 const inner=`${icon(iconOf(e),KINDS[e.k])}<span class="d"><bdi>${e.m>12?'':e.x?'':e.d+'.'+e.m}</bdi></span><span class="t"><b>${esc(e.t)}</b><em>${esc(e.by)}</em></span><span class="o">${esc(e.o)}</span>`;
 return'<li>'+(e.u?`<a class="row" href="${esc(e.u)}" target="_blank" rel="noopener">${inner}${ARROW}</a>`:`<div class="row">${inner}</div>`)+'</li>';
}
function list(){
 $('list').innerHTML=items.length?MONTHS.map((m,i)=>{const a=items.filter(e=>e.m===i);
  return a.length?`<section class="month"><h2>${m}</h2><ul>${a.map(row).join('')}</ul></section>`:''}).join('')
  :'<p class="none">לא נמצאו תכנים שמתאימים לחיפוש. נסו שם של כותב או מילה מהכותרת.<button id="reset">הצגת כל התכנים</button></p>';
 if($('reset'))$('reset').onclick=()=>{kind='all';$('q').value='';filter();$('q').focus()};
}
function filter(){
 stopIntro();
 const q=norm($('q').value.trim());
 for(const b of $('chips').children)b.setAttribute('aria-pressed',b.dataset.k===kind);
 const r=DATA.filter(e=>(kind==='all'||e.k===kind)&&(!q||norm(e.t+' '+e.by+' '+e.o+' '+MONTHS[e.m]).includes(q)));
 items=r;list();
 if(r.length){cancelAnimationFrame(raf);raf=0;build();cur=goal=Math.max(0,r.findLastIndex(e=>e.m<13));paint()}
}
list();drawOrbit();build();open();
const ro=new ResizeObserver(()=>{drawOrbit();paint()});ro.observe(st);
}
