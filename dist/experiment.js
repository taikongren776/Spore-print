function setupExperiment(host) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  host.innerHTML = '<div class="lab-note"><i class="tape"></i><small>SPECIMEN SHEET &nbsp; / &nbsp; <span class="serial">001</span></small><div class="lab-sky" aria-hidden="true">✧ &nbsp; · &nbsp; ☾</div><div class="print-bed"><canvas width="600" height="600" aria-label="Radial spore deposit"></canvas><button class="cap-button" aria-label="Press the cap to make a spore print">'+botany('top',45)+'</button></div><p class="hand lab-caption" aria-live="polite">Press the cap. We’ll wait a little night.</p><div class="lab-key">CAP STUDY &nbsp; · &nbsp; 1 : 1</div></div>';
  const button=host.querySelector('button'),canvas=host.querySelector('canvas'),ctx=canvas.getContext('2d');
  const caption=host.querySelector('.lab-caption'), note=host.firstElementChild;
  let stage='ready', serial=1, points=[], cursor=0, frame;
  function scatter() {
    const random=rng(crypto.getRandomValues(new Uint32Array(1))[0]), count=65+Math.floor(random()*65);
    const phase=random()*Math.PI*2, lobes=3+Math.floor(random()*6), bend=(random()-.5)*.34, wind=random()*6.283;
    points=[];
    function dust(angle,start,end,weight) {
      const limit=Math.floor((end-start)*weight);
      for(let k=0;k<limit;k++) {
        const f=start+(end-start)*random();
        const a=angle+bend*f*f+(random()-.5)*.014;
        const drift=random()<.065?random()*random()*25:0;
        const radius=(220+12*Math.sin(lobes*a+phase)+6*Math.cos(3*a-phase))*f;
        points.push([f,300+Math.cos(a)*radius+Math.cos(wind)*drift,300+Math.sin(a)*radius*.91+Math.sin(wind)*drift,.55+random()*1.7,.32+.65*random()]);
      }
    }
    for(let i=0;i<count;i++){
      const a=phase+Math.PI*2*(i+random()*.35)/count,density=100+50*Math.cos(lobes*a+phase);
      dust(a,.055,1,density); dust(a+2.9/count,.28,1,density*.7); dust(a+4.7/count,.65,1,density*.65);
    }
    points.sort((a,b)=>a[0]-b[0]); cursor=0;
  }
  function deposit(f) {
    ctx.fillStyle='#00838A';
    while(cursor<points.length && points[cursor][0]<=f) {
      const [,x,y,size,alpha]=points[cursor++];ctx.globalAlpha=alpha;ctx.fillRect(x,y,size,size);
    }
    ctx.globalAlpha=1;
  }
  function finish() {
    cancelAnimationFrame(frame);note.classList.add('lifted');deposit(1);stage='printed';
    caption.textContent='A night on paper. Press the cap for a fresh sheet.';
    button.setAttribute('aria-label','Place the cap on fresh paper');
  }
  function tick(start,time) {
    if(stage!=='settling')return;
    const elapsed=time-start;
    if(elapsed>1500)note.classList.add('lifted');
    deposit(Math.min(1,Math.max(0,(elapsed-1600)/5400)));
    if(elapsed>=7000 || reduced.matches)finish();else frame=requestAnimationFrame(t=>tick(start,t));
  }
  reduced.addEventListener('change',()=>{if(reduced.matches&&stage==='settling')finish()});
  button.onclick=()=>{
    if(stage==='settling')return;
    if(stage==='printed') {
      ctx.clearRect(0,0,600,600);note.classList.remove('lifted','night');stage='ready';
      host.querySelector('.serial').textContent=String(++serial).padStart(3,'0');
      caption.textContent='Fresh paper. Press the cap for another night.';button.setAttribute('aria-label','Press the cap to make a spore print');return;
    }
    stage='settling';scatter();note.classList.add('night');caption.textContent='The moon is up. Spores are settling…';
    if(reduced.matches)finish();else {const start=performance.now();frame=requestAnimationFrame(t=>tick(start,t))}
  };
}
