/* The centre spread is drawn afresh for the shape of the folded sheet. */
(() => {
  let edition = 0;
  const teal = '#00838A', pink = '#FF48B0';
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const installed = new WeakMap();

  function generator(seed) {
    return () => {
      seed = (1664525 * seed + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  window.drawForest = function drawForest(host) {
    if (!host || installed.has(host)) return;
    const id = 'woodcut-' + ++edition;
    let layout, visible = false;
    host.style.position = 'relative';
    const grow = () => {
      if (!visible || motion.matches) return;
      host.querySelectorAll('.hypha').forEach((line, i) => {
        if (line.dataset.grown) return;
        line.dataset.grown = 'yes';
        line.animate([{strokeDashoffset: 1}, {strokeDashoffset: 0}], {
          duration: 1200 + i % 9 * 140, delay: i % 21 * 17, easing: 'ease-out',
          fill: 'both'
        });
      });
    };
    function draw() {
      const narrow = host.clientWidth < 590;
      if (narrow === layout) return;
      layout = narrow;
      const W = narrow ? 480 : 1200, H = narrow ? 650 : 480;
      const horizon = narrow ? 260 : 190;
      const rand = generator(31419 + Number(narrow));
      const between = (a,b) => a + rand() * (b-a);
      const f = n => n.toFixed(1);
      const ground = x => horizon + 9*Math.sin(x/84) + 5*Math.cos(x/24);
      const terrain = Array.from({length: Math.ceil(W/4)+1}, (_,i) => [i*4, ground(i*4)]);
      const d = points => 'M'+points.map(([x,y])=>f(x)+' '+f(y)).join(' L');
      const path = (shape, width = 1, fill = 'none', extra = '') =>
        '<path d="'+shape+'" stroke="currentColor" stroke-width="'+width+'" fill="'+fill+'" '+extra+'/>';
      const stroke = (points,width,extra) => path(d(points),width,'none',extra);
      const dot = (x,y,r) => '<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'" fill="currentColor"/>';
      const plate = {p:[], t:[]};
      const add = (k, s) => plate[k].push(s);
      const defs = '<defs><pattern id="'+id+'-dots" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(15)"><circle cx="1" cy="1" r=".95" fill="'+pink+'"/></pattern><pattern id="'+id+'-grain" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(75)"><path d="M0 0v5" stroke="'+teal+'" stroke-width="1.8"/></pattern></defs>';
      const screen = name => 'url(#'+id+'-'+name+')';

      // Damp soil is printed in loose clods. Pale patches between them reveal the net.
      add('p',path(d(terrain)+' L'+W+' '+H+' L0 '+H+' Z',0,screen('dots'),'opacity=".31"'));
      add('t',stroke(terrain,2.7));
      for (let i=0; i<W*.43; i++) {
        const x=between(0,W), y=between(ground(x)+5,H);
        const len=between(2,11);
        add(i%4?'t':'p',stroke([[x,y],[x+len*.5,y-1.1],[x+len,y-.7]],between(.6,1.8),'opacity=".58"'));
      }
      for (let i=0; i<W*.22; i++) {
        const x=between(0,W), y=between(0,horizon-40), len=between(3,13);
        add(i%6?'t':'p',stroke([[x,y],[x-len*.36,y+len]],.85,'opacity=".64"'));
      }
      const rootTips = [];
      function root(x,y,vx,vy,radius,steps,depth) {
        const spine=[[x,y]], left=[],right=[];
        for(let i=0; i<=steps; i++){
          const size=radius*(1-i/(steps+1));
          left.push([x-vy*.15*size,y+vx*.15*size]);
          right.push([x+vy*.15*size,y-vx*.15*size]);
          vx=Math.max(-9,Math.min(9,vx+between(-1.25,1.25)));
          vy=Math.max(.5,Math.min(6,vy+between(-1.4,1.4)));
          x+=vx; y+=vy; spine.push([x,y]);
          if(depth<2 && (i===Math.floor(steps*.35)||i===Math.floor(steps*.68))) {
            root(x,y,vx*.35+between(-4,4),vy*.6+1,radius*.38,Math.floor(steps*.67),depth+1);
          }
        }
        add('t',path(d([...left,...right.reverse()])+'Z',.85,'currentColor','opacity=".8"'));
        if (depth===0) add('p',stroke(spine,1.9));
        if (x>12&&x<W-12&&y<H-25) rootTips.push([x,y]);
      }
      function tree(x,size) {
        const base=ground(x);
        const outline='M'+f(x-size*.57)+' -10 C'+f(x-size*.48)+' 40 '+f(x-size*.54)+' '+f(base-40)+' '+f(x-size*.64)+' '+f(base-14)+' Q'+f(x-size*.74)+' '+base+' '+f(x-size*1.25)+' '+f(base+11)+' Q'+x+' '+f(base-4)+' '+f(x+size*1.12)+' '+f(base+13)+' Q'+f(x+size*.48)+' '+f(base-7)+' '+f(x+size*.45)+' '+f(base-27)+' L'+f(x+size*.56)+' -10 Z';
        add('p',path(outline,2,screen('dots')));
        add('t',path(outline,2.5,screen('grain')));
        for(let i=0;i<26;i++) {
          const start=x+between(-.45,.42)*size, pts=[];
          for(let j=0;j<18;j++) pts.push([start+3*Math.sin(j*.57+i)+1.8*Math.sin(j*1.4),j*base/18]);
          add('t',stroke(pts,between(.6,1.8)));
        }
        for(const dir of [-1,1]) root(x+dir*size*.25,base-4,dir*5,2.8,size*.14,narrow?29:34,0);
      }
      tree(W*.12,narrow?51:85); tree(W*.84,narrow?43:67);
      if(!narrow) tree(W*.955,39);

      // Grass, fallen needles and bracken sit across the cut edge, above their roots.
      for(let i=0;i<W*.33;i++) {
        const x=between(0,W),y=ground(x)+between(-1,4),h=between(2,14);
        add(i%4?'t':'p',stroke([[x,y],[x-h*.35,y-h*.6],[x-h*.28,y-h]],between(.6,1.6)));
      }
      function fern(x,height,lean) {
        const y=ground(x);
        const pts=[];
        for(let i=0;i<=13;i++) {
          const t=i/13, bx=x+lean*t*t, by=y-height*t;
          pts.push([bx,by]);
          const w=height*.2*Math.sin(Math.PI*t);
          for(const s of [-1,1]){
            add('t',path(d([[bx,by],[bx+w*s,by-w*.55],[bx+w*s*.61,by-w*.13],[bx,by+1]])+'Z',.6,'currentColor'));
          }
        }
        add('p',stroke(pts,2.4)); add('t',stroke(pts,1));
      }
      [0.03,.22,.29,.735,.91].forEach((v,i)=>fern(v*W,between(25,63),i%2?16:-13));

      function mushroom(x,y,s) {
        const g=(pieces)=>'<g transform="translate('+f(x)+' '+f(y)+') scale('+f(s)+')">'+pieces+'</g>';
        const cap='M-24 -29 Q-19 -45 -4 -50 Q4 -53 13 -44 Q22 -37 27 -30 Q5 -23 -24 -29Z';
        add('p',g(path(cap,1,'currentColor')+path('M-3 -30Q0 -15 -4 0L4 1Q6 -10 4 -31Z',1,screen('dots'))));
        let detail=path(cap,1.1,screen('grain'))+path('M-3 -30Q0 -15 -4 0L4 1Q6 -10 4 -31',1.4);
        for(let j=-21;j<26;j+=3) detail+=path('M2 -31 Q'+j*.7+' -26 '+j+' -29',.6);
        add('t',g(detail));
      }
      [.19,.244,.67,.706,.93].forEach((v,i)=>mushroom(v*W,ground(v*W),[.72,.38,.9,.51,.41][i]));
      function boot(x,y,s,tilt) {
        const wrap=art=>'<g transform="translate('+f(x)+' '+f(y)+') rotate('+tilt+') scale('+s+')">'+art+'</g>';
        const upper='M-23 -111Q-5 -117 22 -110L17 -51Q17 -37 29 -30L49 -20Q57 -17 54 -9Q31 -3 -6 -7L-26 -11L-23 -45Z';
        const sole='M-26 -13Q13 -5 55 -12L56 -4Q43 3 9 3L-27 -2Z';
        add('p',wrap(path(upper,2,screen('dots'))+path(sole,2,'currentColor')));
        let art=path(upper,2.6,screen('grain'))+path(sole,2.2)+path('M-23 -103Q-3 -108 21 -101 M-22 -99Q-4 -102 20 -97 M-18 -12Q-20 -33 -8 -38L14 -43 M17 -32Q9 -21 6 -9 M-21 -49Q-5 -55 13 -53',1.7);
        for(let j=-24;j<52;j+=5) art+=path('M'+j+' -4l1 5',1.6);
        for(let j=0;j<6;j++)art+=path('M'+(-16+j*4)+' -91q-3 21 -1 35',.85);
        add('t',wrap(art));
      }
      const bootScale=narrow?.71:.99;
      boot(W*.46,ground(W*.46)-3,bootScale*.92,-7);
      boot(W*.54,ground(W*.54)+1,bootScale,3);

      // Link nearby root tips with wavering threads, then add lateral hyphae.
      rootTips.sort((a,b)=>a[0]-b[0]);
      function thread(a,b,amp,k) {
        const n=16, pts=[], phase=rand()*9;
        for(let j=0;j<=n;j++){
          const t=j/n;
          pts.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t+Math.sin(Math.PI*t)*(amp*Math.sin(phase+t*7)+between(-3,3))]);
        }
        add(k,stroke(pts,between(.8,1.7),'class="hypha" pathLength="1" stroke-dasharray="1 1"'));
      }
      const knots=[...rootTips];
      for (let i=0;i<(narrow?100:170);i++) knots.push([between(0,W),between(horizon+55,H-8)]);
      knots.forEach((a,i)=>{
        const nearby=knots.filter(b=>b!==a && b[0]>=a[0]).sort((u,v)=>Math.hypot(u[0]-a[0],u[1]-a[1])-Math.hypot(v[0]-a[0],v[1]-a[1])).slice(0,3);
        nearby.forEach((b,j)=>{ if(Math.hypot(a[0]-b[0],a[1]-b[1])<W*.23)thread(a,b,between(4,16),j===1?'t':'p'); });
        if(i%3===0)add('t',dot(...a,1.6));
      });
      function label(x,y,title,anchorX,anchorY) {
        const width=title.length*7.1+17;
        const text='<text x="'+(x+8)+'" y="'+(y+14)+'" font-family="Courier New,monospace" font-size="12" font-weight="bold" fill="'+teal+'">'+title+'</text>';
        add('p',path('M'+(x-2)+' '+(y+4)+'h'+width+'v18h-'+width+'Z',0,'currentColor'));
        add('t',stroke([[x+width*.7,y+18],[x+width*.82,y+31],[anchorX,anchorY]],1.2)+dot(anchorX,anchorY,2.5)+'<rect x="'+x+'" y="'+y+'" width="'+width+'" height="19" fill="#F4EFE2" stroke="'+teal+'" stroke-width="1.3"/>'+text);
      }
      label(W*.28,horizon*.08,'RAIN / 06:40',W*.36,horizon*.44);
      label(W*.56,H*.54,'ROOT TIPS',W*.79,H*.63);
      label(W*.21,H*.83,'MYCELIUM',W*.41,H*.79);
      const layer=(key,cls,color,hidden)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" '+(hidden?'aria-hidden="true"':'role="img" aria-label="Forest floor cutaway with rain, boots, fungi, tree roots and filaments of mycelium"')+' style="width:100%;height:auto;display:block;overflow:hidden;'+(hidden?'position:absolute;inset:0;mix-blend-mode:multiply;':'')+'">'+(!hidden?defs:'')+'<g class="'+cls+'" style="color:'+color+';mix-blend-mode:multiply" stroke-linejoin="round" stroke-linecap="round">'+plate[key].join('')+'</g></svg>';
      host.innerHTML=layer('p','ink-pink',pink,false)+layer('t','ink-teal',teal,true);
      if (!visible && !motion.matches) host.querySelectorAll('.hypha').forEach(line=>line.style.strokeDashoffset=1);
      grow();
    }
    const resize = new ResizeObserver(draw);
    const enter = new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){visible=true;grow();enter.disconnect();}
    },{threshold:.08});
    const changeMotion=()=>{
      host.querySelectorAll('.hypha').forEach(line=>{
        if(motion.matches){line.getAnimations().forEach(a=>a.cancel()); line.style.strokeDashoffset=0;}
      });
      grow();
    };
    motion.addEventListener('change',changeMotion);
    installed.set(host, {resize,enter});
    draw(); resize.observe(host); enter.observe(host);
  };
})();
