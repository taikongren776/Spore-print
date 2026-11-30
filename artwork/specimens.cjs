const P='#FF48B0',T='#00838A';
function rng(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296}
let artCount=0;
function botany(kind='cover',seed=10){
 const n='fig'+artCount++,r=rng(seed),dot=(x,y,a,b,fill)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+fill+'"/>',path=(d,f='none',s='none',w=1)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round"/>';
 let p='',t='',defs='';
 function mushroom(tx,ty,scale,ang,shape='agaric'){
 let a='',b='';const id=n+Math.round(tx), cap='M-153 1C-136-36-84-95-20-103C33-110 92-81 146-19Q168 6 150 14C80 39-69 46-147 16Q-160 10-153 1Z';
 const stem='M-12 13C-11 72-5 122-37 196Q-53 222-28 228Q3 237 21 217Q-2 178 16 92L26 15Z';
 defs+='<clipPath id="'+id+'c">'+path(cap,'white')+'</clipPath><clipPath id="'+id+'s">'+path(stem,'white')+'</clipPath>';
 b+=path(stem,'url(#'+n+'light)',T,2);a+=path('M6 25Q2 114-2 158T-21 228Q4 230 15 220Q0 159 18 26Z',P);
 b+='<g clip-path="url(#'+id+'s)">';for(let i=0;i<126;i++){let x=-45+r()*80,y=r()*230;b+=path('M'+x+' '+y+'q8 -18 10 -'+(13+r()*65),'none',T,.5+r()*1.5)}b+='</g>';
 if(shape==='agaric'){const skirt='M-11 41Q-20 72-41 84L-30 84-35 93-21 87-16 94-5 83 3 88 12 79 27 84 23 77 40 76Q20 60 21 36Z';b+=path(skirt,'url(#'+n+'light)',T,1.8);for(let i=0;i<25;i++){let x=-35+72*i/25;b+=path('M'+(x*.28+4)+' 45Q'+(x*.55)+' 69 '+x+' '+(80+6*Math.cos(i/6)),'none',T,.9)}}
 let underside='M-154 6C-98-17 75-27 155 3C145 35 22 49-53 36Q-131 28-154 6Z';
 a+=path(underside,'url(#'+n+'pd)');if(shape!=='bolete')b+='<g transform="translate(0 8) scale(1 .18)"><circle r="79" fill="none" stroke="'+T+'" stroke-width="115" stroke-dasharray=".75 3.6"/></g>';b+=path(underside,'none',T,2);
 if(shape==='bolete'){b+=path(underside,'url(#'+n+'light)',T,2)}else for(let i=0;i<123;i++){let z=(i+.3)*Math.PI*2/123,ex=153*Math.cos(z),ey=7+32*Math.sin(z)-.023*ex;b+=path('M5 8Q'+(ex*.65)+' '+(ey*.82+7)+' '+ex+' '+ey,'none',T,Math.sin(z)>0?1.45:.7)}
 let dome='M-154 5C-119-52-76-98-22-104C48-118 104-71 155 2C106-6 75-14 27-9C-38-7-109 3-154 5Z';
 defs+='<clipPath id="'+id+'d">'+path(dome,'white')+'</clipPath>';
 a+=path(dome,shape==='inkcap'?'url(#'+n+'pd)':P);b+=path(dome,'none',T,1.9);
 b+='<g clip-path="url(#'+id+'d)">';for(let i=0;i<2000;i++){let x=r()*326-162,y=r()*126-112;if(r()<(.16+.53*(x+160)/320+.18*Math.cos(x*.037)))b+=dot(x,y,r()*1.5+.32,r()*1.1+.3,T)}for(let i=0;i<90;i++){let x=i*3.6-158,y=5-8*Math.cos(x*.017);b+=path('M'+x+' '+y+'q'+(-x*.06)+' -5 '+(-x*.1)+' -'+(3+r()*18),'none',T,.6+r()*.7)}b+='</g>';
 if(shape==='agaric'||shape==='inkcap'){let holes='';for(let i=0;i<112;i++){let x=r()*310-155,y=r()*115-109,rad=r()*4.4+1.1,pts=[];for(let k=0;k<8;k++){let v=(.65+r()*.5)*rad;pts.push((x+Math.cos(k*.785)*v*1.5)+' '+(y+Math.sin(k*.785)*v*.72))}holes+=path('M'+pts.join('L')+'Z','white');}defs+='<mask id="'+id+'neg"><rect x="-200" y="-140" width="400" height="200" fill="white"/><g style="filter:brightness(0)">'+holes+'</g></mask>';a=a.replace(path(dome,shape==='inkcap'?'url(#'+n+'pd)':P),'<g mask="url(#'+id+'neg)">'+path(dome,shape==='inkcap'?'url(#'+n+'pd)':P)+'</g>');}
 let transform='translate('+tx+' '+ty+') rotate('+ang+') scale('+scale+')';p+='<g transform="'+transform+'">'+a+'</g>';t+='<g transform="'+transform+'">'+b+'</g>';
 }
 function ground(){for(let i=0;i<320;i++){let x=50+r()*390,y=425+(1-((x-245)/220)**2)*r()*33;bgrass(x,y)}for(let i=0;i<320;i++){let x=45+410*r(),y=427+r()*36;t+=dot(x,y,1+r()*3,.7,T)}}function bgrass(x,y){let h=3+r()**2*43,dx=(r()-.5)*h;t+=path('M'+x+' '+y+'q'+dx*.25+' -'+h*.55+' '+dx+' -'+h+'q'+(-dx*.75)+' '+h*.3+' '+(-dx+2)+' '+h,'none',T,.7)}
 if(kind==='cover'){mushroom(324,327,.55,18);mushroom(224,192,1.14,-13);ground()}
 else if(kind==='top'){p+=dot(250,250,199,175,P);for(let i=0;i<131;i++){let u=i*.048;t+=path('M250 250Q'+(250+90*Math.cos(u+.13))+' '+(250+80*Math.sin(u+.13))+' '+(250+199*Math.cos(u))+' '+(250+175*Math.sin(u)),'none',T,1.2)}for(let i=0;i<160;i++){let u=r()*6.28,d=Math.sqrt(r());t+=dot(250+d*Math.cos(u)*175,250+d*Math.sin(u)*152,r()*6+1,r()*3+1,T)}}
 else if(kind==='inkcap'){
   t+=path('M227 281Q236 336 211 449Q220 461 244 450Q241 389 264 275Z','url(#'+n+'light)',T,2);
   const bell='M141 308Q153 199 177 131Q193 71 231 66Q274 50 295 112Q315 173 340 303Q329 328 308 307L301 326 291 304 278 317 264 302 249 322 236 307 222 327 211 307 191 321 183 306 170 328 162 309Q150 330 141 308Z';
   bbell();
   function bbell(){t+=path(bell,'url(#'+n+'light)',T,2.4);defs+='<clipPath id="'+n+'bell">'+path(bell,'white')+'</clipPath>';t+='<g clip-path="url(#'+n+'bell)">';p+='<g clip-path="url(#'+n+'bell)">';for(let i=0;i<285;i++){let x=140+r()*204,y=83+r()*240,h=3+r()*12;t+=path('M'+x+' '+y+'l-3 '+h+' 7 -4','none',T,1.3);if(y>240||r()<.15)p+=path('M'+x+' '+y+'l-5 '+h+' 8 -4Z',P)}t+='</g>';p+='</g>';for(let i=0;i<13;i++){let x=145+r()*181,y=311+r()*29;t+=path('M'+x+' 301q-2 15 0 '+(y-301),'none',T,2.2)+dot(x,y,2.6,4,T)}}ground()
 }
 else if(kind==='bracket'){t+=path('M174 459Q201 261 155 48L249 32Q286 291 247 462Z','url(#'+n+'light)',T,3);for(let i=0;i<6;i++){let x=225+20*r(),y=110+48*i;for(let j=0;j<5;j++){let w=(84-12*j);(j%2?t+=path('M'+x+' '+y+'q'+w+' -42 '+(w+18)+' 1q-35 36 -'+(w+18)+' 4','url(#'+n+'light)',T):p+=path('M'+x+' '+y+'q'+w+' -33 '+(w+18)+' 1q-35 36 -'+(w+18)+' 4',P))}}}
 else if(kind==='cup'){for(let i=0;i<8;i++){let x=75+r()*330,y=210+r()*165,s=20+26*r();p+=path('M'+(x-s)+' '+y+'q'+s+' '+(s*3)+' '+2*s+' 0Z',P);t+=dot(x,y,s,s*.31,'url(#'+n+'light)')}ground()}
 else if(kind==='ring'){for(let i=0;i<10;i++){let u=i*.628;mushroom(250+165*Math.cos(u),265+99*Math.sin(u),.2,8*Math.cos(u),'bolete')}}
 else{mushroom(240,195,kind==='inkcap'?.98:1.08,kind==='inkcap'?6:-8,kind);ground()}
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" aria-hidden="true"><defs><pattern id="'+n+'light" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(15)"><circle r="1.2" fill="'+T+'"/></pattern><pattern id="'+n+'pd" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(75)"><circle r="1.4" fill="'+P+'"/></pattern>'+defs+'</defs><g class="ink-pink">'+p+'</g><g class="ink-teal">'+t+'</g></svg>';
}
const fs = require('node:fs');
const path = require('node:path');
const out = path.join(__dirname,'../dist/plates');
fs.mkdirSync(out,{recursive:true});
const specimens={cover:707,top:45,bolete:60,inkcap:61,bracket:62,cup:63,ring:64};
for(const [kind,seed] of Object.entries(specimens)){
  const svg=botany(kind,seed);
  const [defs,rest]=svg.split('<g class="ink-pink">');
  const [pink,teal]=rest.split('</g><g class="ink-teal">');
  for(const [ink,body] of [['pink',pink],['teal',teal.replace(/<\/g><\/svg>$/,'')]]){
    const source=defs+body+'</svg>';
    fs.writeFileSync(path.join(out,kind+'-'+ink+'.svg'),source.replace(/-?\d+\.\d{3,}/g,n=>String(Number(Number(n).toFixed(2)))));
  }
}
