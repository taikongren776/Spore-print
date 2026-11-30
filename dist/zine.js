'use strict';
const $=id=>document.getElementById(id);
const spreadNames=['Front cover','Make a spore print','Five you might meet','The forest below','Letters & weather','Pass it on'];
const spreads=[...document.querySelectorAll('.sheet')];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const normalOffsets=[[1.8,-1.3],[-1.2,2.1],[2.6,.9],[-1.8,-1.2],[1.3,2.4],[2.1,-1.7]];
const plateMarks='<i class="staple s1"></i><i class="staple s2"></i><i class="crop tl"></i><i class="crop br"></i>';
const digits=n=>String(n).padStart(2,'0');
const swatches='<div class="swatches" aria-label="Pink, teal and overprint swatches"><i></i><i></i><i></i></div>';
const pageStarts=['01','02','04','06','08','10'];
spreads.forEach((sheet,i)=>{
  sheet.style.setProperty('--bx',normalOffsets[i][0]+'px');sheet.style.setProperty('--by',normalOffsets[i][1]+'px');
  sheet.insertAdjacentHTML('beforeend',plateMarks);
  if(i)sheet.insertAdjacentHTML('beforeend','<footer class="innerfooter"><span>DHP · FLUO PINK / TEAL</span>'+swatches+'<span class="folio">'+pageStarts[i]+'–'+digits(Number(pageStarts[i])+1)+'</span></footer>');
});
document.querySelectorAll('.heading').forEach(h=>h.dataset.title=h.innerText);
document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" aria-hidden="true" style="position:absolute"><filter id="wobble" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".028" numOctaves="2" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.05" xChannelSelector="R" yChannelSelector="G"/></filter></svg>');
$('cover-art').innerHTML=botany('cover',707);
const links=spreads.map((s,i)=>'<a href="#'+s.id+'"><b>'+pageStarts[i]+'</b> '+spreadNames[i]+'</a>');
$('contents').innerHTML=links.slice(1).join('');$('nav').innerHTML=links.join('');
const menu=$('index-toggle');
function toggleMenu(open){menu.setAttribute('aria-expanded',String(open));$('nav').hidden=!open}
menu.onclick=()=>toggleMenu($('nav').hidden);
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('nav').hidden){toggleMenu(false);menu.focus()}});
function smallArt(pink,teal,box='0 0 64 48'){
  return '<svg viewBox="'+box+'" aria-hidden="true"><g class="ink-pink" fill="'+P+'">'+pink+'</g><g class="ink-teal" stroke="'+T+'" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-width="1.65">'+teal+'</g></svg>';
}
const cap='<path d="M7 25Q20 0 33 9Q42 12 49 23Q27 31 7 25Z"/>';
const gills='<path d="M7 25q18 7 42-2M12 25l15-5-8 7m7-6 4 5m-2-6 13 4"/>';
const steps=[
 ['Trim the stem','Cut it close to the cap.',smallArt(cap,gills+'<path d="m25 29-3 12 9-1 1-12m6 4 16-9-12 13z"/>')],
 ['Gills face down','Set the cap on a clean sheet.',smallArt('<path d="M5 34 30 19l30 11-26 13z" opacity=".4"/>'+cap,gills+'<path d="m6 33 28 9 25-12"/>')],
 ['Cover with a glass','Keep the little drafts out.',smallArt(cap,gills+'<path d="M4 36 9 8q18-9 41-3l6 29q-25 11-52 2zm7-28q22 6 38-1m-36 6-2 14"/>')],
 ['Wait one night','Lift straight up in the morning.',smallArt('<path d="M34 4q-17 22 9 24Q17 42 16 20Q17 6 34 4Z"/>','<path d="m43 9 3 5 4-3-2 5 3 2m-39 9-5 4m3 6q18 9 42-1"/>')]
];
$('steps').innerHTML=steps.map(([title,body,art],i)=>'<div class="step">'+art+'<div><b>'+digits(i+1)+'</b> <strong>'+title+'</strong><br>'+body+'</div></div>').join('');
setupExperiment($('experiment'));
const profiles=[
 ['bolete','The sponge','A brown cap, a stout stalk, and a soft-looking sponge underneath. We packed a mirror to peek up at it.'],
 ['inkcap','The ink pot','Shaggy white scales hang like loose wool. By the next walk the rim had melted into ink. Gerald would be jealous.'],
 ['bracket','The bookshelf','Shelves step up the silver birch. We spent a whole wet minute choosing the best one for a very small book.'],
 ['cup','The teacups','Tiny orange cups nestle in moss. One held a single raindrop all afternoon. We checked twice.'],
 ['ring','The meeting','A ring of pale caps on the lawn. We walked around the outside and left their meeting in progress.']
];
$('cards').innerHTML=profiles.map(([kind,title,note],i)=>'<article class="card"><div class="specimen" tabindex="0" role="img" aria-label="'+title+' mushroom sketch">'+botany(kind,60+i)+'</div><h3>'+title+'</h3><p>'+note+'</p></article>').join('');
drawForest($('forest'));
const letters=[
 ['Jo, from the footbridge','How do you draw in the rain?','We tuck the notebook into a bread bag. The drawing of the bridge is mostly thumb, but we remember the bridge.'],
 ['Ari, two streets over','Is the tiny orange cup still there?','We went back on Tuesday. It was full right to the brim. We left it to the springtails.'],
 ['Nell, upstairs','Who put four damp commas on my copy?','Our assistant has four feet. She declines to comment, but has kindly repeated the demonstration.']
];
$('letters-list').innerHTML=letters.map(([from,q,a])=>'<div class="letter"><b>'+from+'</b><p>“'+q+'”</p><p><em>We reply — </em>'+a+'</p></div>').join('');
const journal=[
 ['rain',0,'A drip got to the notebook before the pencil did.'],['mist',0,'We could hear the birch wood before we could see it.'],['rain',1,'Three little shelves on the pale birch.'],['cloud',0,'We brought two pencils and neither was sharp.'],['sun',1,'Orange cups held yesterday’s rain.'],['rain',0,'Our socks gave up at the footbridge.'],['rain',1,'A shy brown dome at the edge of the path.'],
 ['mist',0,'Dew stitched the grass blades together.'],['cloud',0,'We followed a snail for half a page.'],['rain',0,'Rain tapped the glass on our windowsill.'],['sun',1,'A chalky ring in the school lawn.'],['mist',0,'The cat watched us vanish into the hedge.'],['rain',1,'A shaggy fringe, already curling at the edges.'],['cloud',0,'We drew the same stump from opposite sides.'],
 ['rain',0,'The ditch was louder than both of us.'],['mist',1,'Little cups again, bright as dropped buttons.'],['sun',0,'We hung the map up to dry.'],['cloud',1,'We counted six ledges on the leaning trunk.'],['rain',0,'A drop ran down the entire ruler.'],['rain',0,'Both boots squeaked in different keys.'],['mist',1,'A small cap appeared beside our old boot print.'],
 ['cloud',0,'We mended the bread bag with pink tape.'],['rain',1,'The shaggy bell had left a pool of ink.'],['sun',0,'Warm stones at the stile for the first time.'],['rain',0,'We stayed in and folded the crooked sheets.'],['cloud',1,'The lawn ring had one new neighbour.'],['mist',0,'A spider had borrowed our measuring stick.'],['rain',0,'Our footprints filled on the way home.'],
 ['rain',1,'A russet cap with a spongy underside.'],['cloud',0,'We found last week’s pencil in a cuff.'],['sun',0,'One dry afternoon to staple the month together.']
];
const weather={
 rain:'<path d="M5 14q-2-5 4-6 1-7 8-4 6-3 8 4 6 0 4 6zm3 3-2 4m9-4-2 4m9-4-2 4"/>',
 mist:'<path d="M4 7q7-3 14 0t9-1M7 12q8-2 17 0M3 17q7-2 13 0t13-1"/>',
 cloud:'<path d="M3 17q-3-6 5-8 3-9 10-3 6-1 8 5 7 4 2 6z"/>',
 sun:'<circle cx="14" cy="11" r="5"/><path d="m14 1 0 2m0 16v2M3 11h3m17 0h3M6 3l2 2m12 12 2 2M5 19l3-3M20 6l3-3"/>'
};
let pinned=null;
const diary=day=>{$('diary').textContent='Day '+digits(day+1)+' / '+journal[day][0]+' — '+journal[day][2]};
journal.forEach(([w,find],i)=>{
  const btn=document.createElement('button');btn.type='button';btn.setAttribute('aria-label','Day '+(i+1)+', '+w+(find?', a find':''));btn.setAttribute('aria-pressed','false');
  btn.innerHTML=digits(i+1)+smallArt(find?'<path d="M17 16q7-13 14-2l-5 2 1 5-4 1-1-5z"/>':'<circle cx="15" cy="13" r="4" opacity=".18"/>',weather[w],'0 0 34 24');
  btn.onfocus=btn.onpointerenter=()=>diary(i);btn.onblur=btn.onpointerleave=()=>diary(pinned??0);
  btn.onclick=()=>{pinned=i;[...$('calendar').children].forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));diary(i)};
  $('calendar').append(btn);
});
diary(0);
$('totals').textContent=journal.length+' days logged · '+journal.filter(d=>d[0]==='rain').length+' rainy days · '+journal.filter(d=>d[1]).length+' days with finds';
let stamps=0;
$('stamp').onclick=()=>{
 const area=$('stamp').parentElement,mark=document.createElement('span');mark.className='impression';mark.setAttribute('aria-hidden','true');mark.textContent='PASS IT ON';mark.style.left=(Math.random()*66)+'%';mark.style.top=(Math.random()*80)+'%';mark.style.transform='rotate('+(Math.random()*40-20)+'deg)';area.prepend(mark);area.classList.remove('pressed');void area.offsetWidth;area.classList.add('pressed');$('stamped').textContent=++stamps+' extra impression'+(stamps===1?'':'s');
};
document.querySelectorAll('.specimen,#cover-art').forEach(fig=>{
 const nod=()=>{if(reduced.matches)return;fig.classList.remove('nod');void fig.offsetWidth;fig.classList.add('nod')};
 fig.addEventListener('pointerenter',nod);fig.addEventListener('focus',nod);fig.addEventListener('pointerdown',nod);
});
const arrived=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){if(!reduced.matches)e.target.classList.add('arrival');arrived.unobserve(e.target)}}),{threshold:.08});
spreads.forEach(s=>arrived.observe(s));
(function registerPlates(){
 const root=document.documentElement, tag=$('registration');
 const target='<circle cx="27" cy="27" r="17" fill="none"/><circle cx="27" cy="27" r="10" fill="none"/><path d="M2 27h50M27 2v50" fill="none"/>';
 $('target-t').innerHTML=$('target-p').innerHTML=target;
 let x=0,y=0,vx=0,vy=0,mx=0,my=0,impulseX=0,impulseY=0,frame=0,lock=false,drag=null,last=null,active=0,lastScroll=scrollY;
 const clamp=v=>Math.min(12,Math.max(-12,v)),fmt=v=>(v<-.05?'−':'+')+Math.abs(v).toFixed(1);
 const bases=()=>lock?[0,0]:normalOffsets[active];
 function paint(){
   root.style.setProperty('--gx',x.toFixed(2)+'px');root.style.setProperty('--gy',y.toFixed(2)+'px');
   const [bx,by]=bases(),ox=clamp(bx+x),oy=clamp(by+y);
   $('offset').textContent='X '+fmt(ox)+'  Y '+fmt(oy);$('target-p').setAttribute('transform','translate('+ox+' '+oy+')');
 }
 function step(){
   frame=0;impulseX*=.89;impulseY*=.89;const tx=mx+impulseX,ty=my+impulseY;
   vx=(vx+(tx-x)*.127)*.73;vy=(vy+(ty-y)*.127)*.73;x+=vx;y+=vy;
   if(Math.abs(x-mx)+Math.abs(y-my)+Math.abs(vx)+Math.abs(vy)+Math.abs(impulseX)+Math.abs(impulseY)>.025)frame=requestAnimationFrame(step);
   else{x=mx;y=my;vx=vy=0}paint();
 }
 function wake(){if(reduced.matches){cancelAnimationFrame(frame);frame=0;x=mx;y=my;vx=vy=impulseX=impulseY=0;paint()}else if(!frame)frame=requestAnimationFrame(step)}
 function unlock(){if(lock){lock=false;root.classList.remove('perfect')}}
 function align(){cancelAnimationFrame(frame);frame=x=y=vx=vy=mx=my=impulseX=impulseY=0;lock=true;drag=null;root.classList.add('perfect');paint()}
 tag.addEventListener('dblclick',align);
 tag.addEventListener('keydown',e=>{
   if(e.key==='Enter'){e.preventDefault();align();return}
   const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
   if(dir){e.preventDefault();unlock();const s=e.shiftKey?3:.5;mx=clamp(mx+dir[0]*s+bases()[0])-bases()[0];my=clamp(my+dir[1]*s+bases()[1])-bases()[1];wake()}
 });
 tag.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;drag=[e.clientX,e.clientY,mx,my,e.pointerId];tag.setPointerCapture(e.pointerId);tag.focus({preventScroll:true})});
 tag.addEventListener('lostpointercapture',()=>{drag=null});
 document.addEventListener('pointermove',e=>{
   const pos=[e.clientX,e.clientY];const d=last?[pos[0]-last[0],pos[1]-last[1]]:[0,0];last=pos;
   if(!d[0]&&!d[1])return;
   if(drag&&e.pointerId===drag[4]){unlock();mx=clamp(drag[2]+(pos[0]-drag[0])*.36+bases()[0])-bases()[0];my=clamp(drag[3]+(pos[1]-drag[1])*.36+bases()[1])-bases()[1];wake();return}
   if(lock && tag.contains(e.target))return;
   unlock();if(reduced.matches){paint();return}
   impulseX=Math.tanh(d[0]/20)*4;impulseY=Math.tanh(d[1]/20)*4;wake();
 },{passive:true});
 let twoFinger=false,previousTap=0,touchStart=0;
 tag.addEventListener('touchstart',e=>{if(e.touches.length===2){twoFinger=true;touchStart=performance.now();drag=null}},{passive:true});
 tag.addEventListener('touchend',e=>{if(!e.touches.length&&twoFinger){const now=performance.now();if(now-touchStart<360){if(now-previousTap<480)align();previousTap=now}twoFinger=false}},{passive:true});
 let scrollFrame=0;
 window.addEventListener('scroll',()=>{if(scrollFrame)return;scrollFrame=requestAnimationFrame(()=>{
   scrollFrame=0;const dy=scrollY-lastScroll;lastScroll=scrollY;
   const pos=spreads.findIndex(s=>s.getBoundingClientRect().bottom>innerHeight*.45);active=pos<0?5:pos;
   if(!lock&&!reduced.matches){impulseY=Math.tanh(dy/45)*4;wake()}else paint();
 })},{passive:true});
 let tilt=null;
 window.addEventListener('deviceorientation',e=>{if(reduced.matches||lock||e.gamma==null||e.beta==null)return;if(tilt){const dx=e.gamma-tilt[0],dy=e.beta-tilt[1];if(Math.abs(dx)+Math.abs(dy)>.4){impulseX=3*Math.tanh(dx/6);impulseY=3*Math.tanh(dy/6);wake()}}tilt=[e.gamma,e.beta]},{passive:true});
 reduced.addEventListener('change',wake);paint();
})();
const foldObserver=new ResizeObserver(entries=>{
 for(const {target} of entries){
  const cols=target.querySelector('.columns');
  if(!cols||innerWidth>700)continue;
  const rect=target.getBoundingClientRect(),second=cols.children[1].getBoundingClientRect();
  target.style.setProperty('--fold-y',(second.top-rect.top-24)+'px');
 }
});
document.querySelectorAll('.sheet:has(.columns)').forEach(s=>foldObserver.observe(s));
