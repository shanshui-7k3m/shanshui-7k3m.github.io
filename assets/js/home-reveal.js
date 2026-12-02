/* Fallback for engines without native view timelines. Only visible artwork
   participates; read all geometry before compositing the next positions. */
(() => {
  if (CSS.supports('animation-timeline: view()') || !window.IntersectionObserver) return;
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const effects = new Map();
  function register(selector, anchorSelector, from, to, range='cover') {
    for (const target of document.querySelectorAll(selector)) {
      const anchor=target.closest(anchorSelector);
      if(anchor)effects.set(anchor,{target,from,to,range});
    }
  }
  register('.folio-stage', '.museum-folios', 0, 36, 'exit');
  register('.arrival-landscape', '.arrival-masthead', 0, 28, 'exit');
  register('.visit-hall', '.visit-hall', 18, -10);
  register('.visit-building', '.visit-building', 32, -14);
  register('.about-photo,.feature-story,.venue-feature,.temp-card',
    '.about-photo,.feature-story,.venue-feature,.temp-card', 15, -4);
  register('#overview .lushan-scenery__mountains', '.lushan-scenery', 28, -28);
  register('#viewport .section-heading h2,#visit .visit-heading h2',
    '.section-heading,.visit-heading', 16, 0, 'entry');

  const visible = new Set();
  let frame = 0;
  function paint(){
    frame=0;
    const height=document.documentElement.clientHeight;
    const positions=[];
    for(const anchor of visible){
      const effect=effects.get(anchor);
      const box=anchor.getBoundingClientRect();
      const top=box.top-(effect.target===anchor ? effect.shift || 0 : 0);
      let t=(height-top)/(height+box.height);
      if(effect.range==='exit') t=-top/Math.min(height,Math.max(1,box.height));
      if(effect.range==='entry') t/=.36;
      t=Math.min(1,Math.max(0,t));
      positions.push([effect,effect.from+(effect.to-effect.from)*t]);
    }
    for(const [effect,shift] of positions){
      effect.shift=shift;
      effect.target.style.translate='0 '+shift.toFixed(2)+'px';
    }
  }
  function queue(){if(!frame && visible.size)frame=requestAnimationFrame(paint);}
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries) {
      if(entry.isIntersecting)visible.add(entry.target);
      else visible.delete(entry.target);
    }
    queue();
  },{rootMargin:'100px 0px'});
  function configure(){
    observer.disconnect();visible.clear();cancelAnimationFrame(frame);frame=0;
    for(const [anchor,effect] of effects){
      effect.target.style.removeProperty('translate');effect.shift=0;
      if(!preference.matches)observer.observe(anchor);
    }
  }
  window.addEventListener('scroll',queue,{passive:true});
  window.addEventListener('resize',queue);
  preference.addEventListener('change',configure);
  configure();
})();
;(() => {
  if (!window.IntersectionObserver || !Element.prototype.animate) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const targets = new Map();
  for (const el of document.querySelectorAll('#visit .visit-time, #hero .arrival-service [data-visit-value="hours"]')) targets.set(el, 'hours');
  for (const el of document.querySelectorAll('#visit .visit-hall img, #about .about-photo img, #news .feature-story-caption')) targets.set(el, 'left');
  for (const el of document.querySelectorAll('#visit .visit-building img, #about .about-copy, #temporary .temporary-content')) targets.set(el, 'right');
  const playing = new Set();
  const observer = new IntersectionObserver(entries=>{
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (reduced.matches) continue;
      const direction=targets.get(entry.target);
      const frames=direction==='hours'
        ? [{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)'}]
        : [{translate:(direction==='left'?'-20px':'20px')+' 0',opacity:.78},{translate:'0 0',opacity:1}];
      const effect=entry.target.animate(frames,{duration:direction==='hours'?780:540,easing:'cubic-bezier(.2,.68,.3,1)'});
      playing.add(effect);
      effect.finished.catch(()=>{}).finally(()=>playing.delete(effect));
    }
  },{threshold:.16});
  for (const el of targets.keys()) observer.observe(el);
  reduced.addEventListener('change',()=>{if(reduced.matches)for(const effect of playing) effect.cancel();});
})();
