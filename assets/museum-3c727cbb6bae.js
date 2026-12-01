
/* Local, input-driven raking light. It never owns scroll, focus or pointer capture. */
(() => {
  'use strict';
  const stage=document.getElementById('digital');
  const layer=stage?.querySelector('.lushan-scenery');
  const image=layer?.querySelector('.lushan-scenery__mountains');
  if(!image||window.museumMountainLight) return;
  const reduce=matchMedia('(prefers-reduced-motion:reduce)');
  const fine=matchMedia('(hover:hover) and (pointer:fine) and (min-width:701px)');
  const canvas=document.createElement('img');
  canvas.alt='';canvas.draggable=false;canvas.decoding='async';
  canvas.className='lushan-scenery__rake';canvas.setAttribute('aria-hidden','true');
  layer.append(canvas);
  const abort=new AbortController(),signal=abort.signal;
  const alternate=document.documentElement.classList.contains('alternate-edition');
  // These three traces follow visible rock crests in the existing 2172×724 handscroll.
  // They guide the light; no line or invented skyline is drawn on top of the image.
  const ridges=[
    [[280,184],[440,151],[545,120],[642,95],[715,98],[768,123],[838,109],[922,126],[980,158],[1054,140],[1123,130],[1166,113],[1208,111],[1246,62],[1288,44],[1354,14],[1417,22],[1463,43],[1519,59],[1561,73],[1631,95],[1691,113],[1757,95],[1820,56],[1874,46],[1913,43],[1962,70],[2020,50],[2075,29],[2172,0]],
    [[340,560],[440,480],[515,433],[610,376],[684,351],[740,285],[777,218],[827,228],[895,284],[970,295],[1050,240],[1113,140],[1159,133],[1200,205],[1235,255],[1290,310],[1330,272],[1430,239],[1510,216],[1610,250],[1690,197],[1740,156],[1800,154],[1840,195],[1890,211],[1950,224],[2000,171],[2080,123],[2172,106]],
    [[250,687],[415,699],[595,714],[724,721],[850,684],[928,632],[1008,609],[1070,556],[1139,556],[1198,602],[1250,610],[1325,546],[1380,510],[1452,480],[1510,476],[1576,499],[1640,530],[1700,570],[1750,637],[1825,655],[1890,674],[1950,690],[2075,715],[2172,712]]
  ];
  let ready=false,loading=false,dead=false,raf=0,measureRaf=0,geometry=null,measures=0,frames=0;
  const points=1182;
  let x=0,y=0,tx=0,ty=0,alpha=0,targetAlpha=0,last=0;
  const allowed=()=>!dead&&fine.matches&&!reduce.matches;
  const visible=()=>stage.classList.contains('active')&&!document.hidden&&!document.querySelector('dialog[open]');
  const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
  function interpolate(trace,sx){
    for(let i=1;i<trace.length;i++) if(sx<=trace[i][0]){
      const a=trace[i-1],b=trace[i],t=clamp((sx-a[0])/(b[0]-a[0]),0,1);
      return a[1]+(b[1]-a[1])*t;
    }
    return trace[trace.length-1][1];
  }
  function measure(){
    measureRaf=0;if(dead)return;
    const r=image.getBoundingClientRect(),s=stage.getBoundingClientRect();
    const position=getComputedStyle(image).objectPosition.split(' ').map(parseFloat);
    const scale=Math.max(r.width/image.naturalWidth,r.height/image.naturalHeight);
    const ox=(r.width-image.naturalWidth*scale)*(position[0]/100);
    const oy=(r.height-image.naturalHeight*scale)*(position[1]/100);
    geometry={left:r.left-s.left,top:r.top-s.top,width:r.width,height:r.height,scale,ox,oy,stageLeft:s.left,stageTop:s.top};
    const radius=clamp(s.width*.155,145,225);
    canvas.style.setProperty('--rake-rx',radius+'px');
    canvas.style.setProperty('--rake-ry',radius*.61+'px');
    measures++;
  }
  function queueMeasure(){if(!measureRaf&&!dead)measureRaf=requestAnimationFrame(measure);}
  function bake(){
    if(dead||ready||loading||!allowed()||!visible()||!image.naturalWidth)return;
    loading=true;canvas.src='assets/8348dd416e757db2.webp';
    canvas.addEventListener('load',()=>{if(dead)return;ready=true;loading=false;measure();},{once:true,signal});
  }
  function paint(now){
    raf=0;if(dead)return;
    const dt=last?Math.min(48,now-last):16;last=now;
    const k=1-Math.exp(-dt/105),ka=1-Math.exp(-dt/(targetAlpha>alpha?150:310));
    x+=(tx-x)*k;y+=(ty-y)*k;alpha+=(targetAlpha-alpha)*ka;
    canvas.style.setProperty('--rake-x',x.toFixed(2)+'px');
    canvas.style.setProperty('--rake-y',y.toFixed(2)+'px');
    canvas.style.opacity=alpha.toFixed(4);frames++;
    if(Math.abs(tx-x)>.12||Math.abs(ty-y)>.12||Math.abs(targetAlpha-alpha)>.002)raf=requestAnimationFrame(paint);
    else{alpha=targetAlpha;canvas.style.opacity=String(alpha);last=0;}
  }
  function wake(){if(!raf&&!dead){last=0;raf=requestAnimationFrame(paint);}}
  function reset(immediate=false){
    targetAlpha=0;
    if(immediate){cancelAnimationFrame(raf);raf=0;last=0;alpha=0;canvas.style.opacity='0';}
    else if(alpha>.001)wake();
  }
  function move(e){
    if(e.pointerType!=='mouse'||e.buttons||!allowed()||!visible()){reset();return;}
    if(e.target.closest('button,a,input')){reset();return;}
    if(!ready)bake();if(!ready||!geometry)return;
    const g=geometry,px=e.clientX-g.stageLeft-g.left,py=e.clientY-g.stageTop-g.top;
    const sx=clamp((px-g.ox)/g.scale,0,image.naturalWidth-1);
    let best=null;
    for(const trace of ridges){
      const cy=interpolate(trace,sx)*g.scale+g.oy,dist=Math.abs(cy-py);
      if(!best||dist<best.dist)best={cy,dist};
    }
    tx=px;ty=best.cy;
    targetAlpha=.94*clamp(1-best.dist/250,0,1)*clamp((sx-360)/280,0,1);
    if(alpha<.003){x=tx;y=ty;}
    wake();
  }
  stage.addEventListener('pointermove',move,{passive:true,signal});
  stage.addEventListener('pointerleave',()=>reset(),{passive:true,signal});
  stage.addEventListener('pointerdown',()=>reset(),{passive:true,signal});
  stage.addEventListener('transitionend',queueMeasure,{passive:true,signal});
  window.addEventListener('resize',queueMeasure,{passive:true,signal});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)reset(true);else queueMeasure();},{signal});
  const observer=new MutationObserver(()=>{if(!visible())reset(true);else{bake();queueMeasure();}});
  observer.observe(stage,{attributes:true,attributeFilter:['class','aria-hidden']});
  document.querySelectorAll('dialog').forEach(d=>observer.observe(d,{attributes:true,attributeFilter:['open']}));
  const ro=new ResizeObserver(queueMeasure);ro.observe(layer);
  function media(){if(!allowed())reset(true);else if(image.complete)bake();queueMeasure();}
  reduce.addEventListener('change',media);fine.addEventListener('change',media);
  image.addEventListener('load',media,{once:true,signal});
  // Mobile and reduced-motion contexts do not bake an extra texture or start a loop.
  if(image.complete)media();
  window.museumMountainLight={
    getState(){return{ready,enabled:allowed(),active:visible(),frames,measures,points,animating:!!raf,alpha,x,y,targetX:tx,targetY:ty,textureSize:[canvas.naturalWidth,canvas.naturalHeight],dead};},
    dispose(){if(dead)return;reset(true);dead=true;abort.abort();observer.disconnect();ro.disconnect();cancelAnimationFrame(measureRaf);reduce.removeEventListener('change',media);fine.removeEventListener('change',media);canvas.remove();}
  };
  window.addEventListener('pagehide',()=>reset(true),{signal});
})();

