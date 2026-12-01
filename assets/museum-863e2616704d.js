
(() => {
  const isEnglish = () => document.documentElement.lang === "en";
  const collections = [
    ["overview-grid","数字馆藏"], ["museum-grid","馆群"], ["artifact-grid","馆藏文物"]
  ];
  function arrow(direction) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg","svg");
    svg.setAttribute("viewBox","0 0 28 20");
    svg.setAttribute("aria-hidden","true");
    const path = document.createElementNS(svg.namespaceURI,"path");
    path.setAttribute("d",direction < 0 ? "M26 10H3m7-6-7 6 7 6" : "M2 10h23m-7-6 7 6-7 6");
    path.setAttribute("fill","none");
    path.setAttribute("stroke","currentColor");
    path.setAttribute("stroke-width","1.3");
    svg.append(path);return svg;
  }
  for(const [id,label] of collections) {
    const grid = document.getElementById(id);
    if (!grid || !grid.children.length) continue;
    grid.classList.add("paged-catalog");
    const allCards = [...grid.children];
    let cards = allCards;
    const pager = document.createElement("div");
    pager.className="gallery-pager";pager.setAttribute("role","group");
    pager.setAttribute("aria-label",label+"翻页");
    const previous=document.createElement("button");
    const next=document.createElement("button");
    const range=document.createElement("span");
    range.className="gallery-range";range.setAttribute("aria-live","polite");
    for(const [button,dir] of [[previous,-1],[next,1]]) {
      button.type="button";
      button.setAttribute("aria-controls",id);
      button.append(arrow(dir));
    }
    pager.append(previous,range,next);
    grid.after(pager);
    let first=0,size=0;
    function show(target) {
      size=Math.max(1,parseInt(getComputedStyle(grid).getPropertyValue("--per-page"),10)||3);
      const pages=Math.ceil(cards.length/size);
      const current=Math.max(0,Math.min(pages-1,Math.floor(target/size)));
      first=current*size;
      cards.forEach((card,index)=>{
        const slot=index-first;
        card.hidden=slot<0||slot>=size;
        if(!card.hidden) {
          card.dataset.slot=String(slot);
          card.style.setProperty("--delay",String(slot*80)+"ms");
        }
      });
      range.textContent=String(current+1).padStart(2,"0")+" / "+String(pages).padStart(2,"0");
      previous.disabled=current===0;next.disabled=current===pages-1;
      previous.setAttribute("aria-label",isEnglish()?"Previous group":"上一组"+label);
      next.setAttribute("aria-label",isEnglish()?"Next group":"下一组"+label);
      pager.hidden=pages<=1;
    }
    function turn(direction) {
      const target=first+direction*size;
      if(target<0 || target>=cards.length)return;
      grid.classList.add("browsing-cards");
      show(target);
      if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
        grid.getAnimations().forEach(animation=>animation.cancel());
        grid.animate([
          {opacity:.75,transform:"translateX("+direction*18+"px)"},
          {opacity:1,transform:"translateX(0)"}
        ],{duration:280,easing:"cubic-bezier(.22,.7,.18,1)"});
      }
    }
    previous.addEventListener("click",()=>turn(-1));
    next.addEventListener("click",()=>turn(1));
    if(id==="museum-grid" || id==="artifact-grid"){
      let start=null;
      let blockClickUntil=0;
      grid.addEventListener("pointerdown",e=>{
        if(!e.isPrimary || e.pointerType==="mouse")return;
        start={id:e.pointerId,x:e.clientX,y:e.clientY};
        blockClickUntil=0;
      });
      grid.addEventListener("pointercancel",()=>{start=null;});
      grid.addEventListener("pointerup",e=>{
        if(!start || e.pointerId!==start.id)return;
        const dx=e.clientX-start.x, dy=e.clientY-start.y;
        start=null;
        if(Math.abs(dx)<36 || Math.abs(dx)<Math.abs(dy)*1.4)return;
        blockClickUntil=performance.now()+400;
        turn(dx<0?1:-1);
      });
      grid.addEventListener("click",e=>{
        if(e.detail && performance.now()<blockClickUntil){
          e.preventDefault();
          e.stopPropagation();
        }
      },true);
      window.addEventListener("museum:scenechange",()=>grid.classList.remove("browsing-cards"));
    }
    let queued=0;
    window.addEventListener("resize",()=>{
      cancelAnimationFrame(queued);
      queued=requestAnimationFrame(()=>show(first));
    });
    new MutationObserver(()=>show(first)).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
    if(id==="overview-grid") {
      // The original artifact always lands in its own thumbnail.
      const section=grid.closest("section");
      new MutationObserver(()=>{
        if(section.classList.contains("active"))show(0);
      }).observe(section,{attributes:true,attributeFilter:["class"]});
    }
    if(id==="artifact-grid"){
      const pottery=new Set(["artifact-birds","artifact-plate","artifact-square-bowl","artifact-red-vase","artifact-floral-vase","artifact-green-jar"]);
      const works=new Set(["artifact-book","artifact-scroll-figures","artifact-scroll-landscape","artifact-scroll-plum"]);
      const categories=[["all","全部","All"],["ceramics","陶瓷","Ceramics"],["works","书画","Works on paper"],["other","杂项","Other"]];
      for(const card of allCards){
        const key=card.dataset.detail;
        card.dataset.kind=pottery.has(key)?"ceramics":works.has(key)?"works":"other";
        const [,zh,en]=categories.find(([kind])=>kind===card.dataset.kind);
        const category=document.createElement("small");
        category.className="plate-category";
        category.dataset.zh=zh;category.dataset.en=en;category.textContent=zh;
        card.append(category);
      }
      const filters=document.createElement("div");
      filters.className="collection-filters";filters.setAttribute("role","group");
      filters.setAttribute("aria-label","馆藏类别");
      for(const [key,zh,en] of categories){
        const button=document.createElement("button");button.type="button";
        button.dataset.zh=zh;button.dataset.en=en;button.textContent=zh;
        button.setAttribute("aria-controls",id);
        button.setAttribute("aria-pressed",String(key==="all"));
        button.addEventListener("click",()=>{
          allCards.forEach(card=>{card.hidden=true;});
          cards=key==="all"?allCards:allCards.filter(card=>card.dataset.kind===key);
          for(const choice of filters.children)choice.setAttribute("aria-pressed",String(choice===button));
          show(0);
        });
        filters.append(button);
      }
      const heading=document.querySelector("#collection .section-heading");
      heading.insertBefore(filters,heading.querySelector(".plain-action"));
    }
    show(0);
  }
  const panel=document.querySelector("#news .notices");
  const news=document.querySelector("#news-list");
  const notices=document.querySelector("#notice-list");
  if(panel && news && notices) {
    panel.querySelector("h3")?.remove();
    const tabs=document.createElement("div");
    tabs.className="news-tabs";tabs.setAttribute("role","tablist");
    tabs.setAttribute("aria-label","资讯分类");
    panel.prepend(tabs);panel.append(news);
    [notices,news].forEach(el=>el.setAttribute("role","tabpanel"));
    const buttons=[];
    function activate(idx,focus=false) {
      [notices,news].forEach((content,j)=>{
        content.hidden=idx!==j;
        buttons[j].tabIndex=idx===j?0:-1;
        buttons[j].setAttribute("aria-selected",String(idx===j));
      });
      if(focus)buttons[idx].focus();
    }
    [["通知公告","Notices",notices],["馆内动态","Museum news",news]].forEach(([cn,en,content],idx)=>{
      const b=document.createElement("button");b.type="button";b.dataset.zh=cn;b.dataset.en=en;
      b.textContent=isEnglish()?en:cn;b.id=content.id+"-tab";b.setAttribute("role","tab");
      b.setAttribute("aria-controls",content.id);content.setAttribute("aria-labelledby",b.id);
      b.addEventListener("click",()=>activate(idx));
      b.addEventListener("keydown",event=>{
        if(event.key!=="ArrowLeft"&&event.key!=="ArrowRight")return;
        event.preventDefault();event.stopPropagation();activate(1-idx,true);
      });
      buttons.push(b);tabs.append(b);
    });
    activate(0);
  }
  // Let each heading and its artwork have the full attention of the reader.
  document.querySelectorAll(".section-heading > div > p, #temporary .temporary-content p, #hero .hero-bottom > p").forEach(el=>el.remove());
})();

(() => {
  'use strict';
  const rail=document.getElementById('poster-grid');
  const section=document.getElementById('permanent');
  if(!rail||!section||rail.dataset.continuousGallery==='ready')return;
  rail.dataset.continuousGallery='ready';
  const cards=[...rail.querySelectorAll('.poster-button')];
  cards.forEach(card=>{card.hidden=false;card.removeAttribute('data-slot');card.querySelectorAll('img').forEach(img=>img.draggable=false);});
  rail.classList.remove('paged-catalog');rail.classList.add('permanent-rail');
  if(rail.nextElementSibling?.classList.contains('gallery-pager'))rail.nextElementSibling.remove();
  rail.tabIndex=0;rail.setAttribute('role','region');rail.setAttribute('aria-label','常设展览海报');
  const gallery=document.createElement('div');gallery.className='permanent-gallery';rail.before(gallery);gallery.append(rail);
  const positionWrap=document.createElement('div');positionWrap.className='permanent-position-wrap';
  const position=document.createElement('input');position.type='range';position.className='permanent-position';position.min='0';position.max='1';position.step='1';position.value='0';position.setAttribute('aria-label','常设展览浏览位置');position.setAttribute('aria-controls',rail.id);
  positionWrap.append(position);gallery.append(positionWrap);
  const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  const max=()=>Math.max(0,rail.scrollWidth-rail.clientWidth);
  const clamp=(value,min=0,maximum=max())=>Math.max(min,Math.min(maximum,value));
  let wheelAt=0,wheelConsumed=false,wheelRelease=0,drag=null,suppressClickUntil=0,frame=0;
  const GESTURE_GAP=260;
  function update(){
    const limit=max(),value=clamp(rail.scrollLeft),percent=limit?Math.round(value/limit*100):0;
    position.max=String(limit||1);position.value=String(value);position.disabled=limit<1;
    position.style.setProperty('--rail-ratio',percent+'%');
    const english=document.documentElement.lang==='en';
    position.setAttribute('aria-label',english?'Permanent exhibition scroll position':'常设展览浏览位置');
    position.setAttribute('aria-valuetext',english?percent+'% through the exhibitions':'展览浏览进度 '+percent+'%');
    rail.setAttribute('aria-label',english?'Permanent exhibition posters':'常设展览海报');
  }
  function requestUpdate(){if(frame)return;frame=requestAnimationFrame(()=>{frame=0;update();});}
  function setPosition(value,behavior='auto'){rail.scrollTo({left:clamp(value),behavior:reduced()?'auto':behavior});requestUpdate();}
  rail.addEventListener('scroll',requestUpdate,{passive:true});
  position.addEventListener('input',()=>setPosition(Number(position.value)));
  position.addEventListener('keydown',event=>{
    const amount=max()/100;let value=null;
    if(event.key==='ArrowLeft'||event.key==='ArrowDown')value=rail.scrollLeft-amount;
    if(event.key==='ArrowRight'||event.key==='ArrowUp')value=rail.scrollLeft+amount;
    if(event.key==='Home')value=0;if(event.key==='End')value=max();
    if(event.key==='PageDown')value=rail.scrollLeft+max()*.15;if(event.key==='PageUp')value=rail.scrollLeft-max()*.15;
    if(value!==null){event.preventDefault();event.stopPropagation();setPosition(value);}
  });
  // Stop at the rail edge for the rest of a wheel gesture. Only a fresh vertical
  // gesture that starts at an outward-facing edge is released to page navigation.
  gallery.addEventListener('wheel',event=>{
    if(event.ctrlKey||!section.classList.contains('active')||document.querySelector('dialog[open]'))return;
    const now=performance.now(),fresh=now-wheelAt>GESTURE_GAP;wheelAt=now;
    if(fresh){wheelConsumed=false;wheelRelease=0;}
    const factor=event.deltaMode===1?18:event.deltaMode===2?rail.clientWidth:1;
    const horizontal=Math.abs(event.deltaX)>Math.abs(event.deltaY);
    const pixels=(horizontal?event.deltaX:event.deltaY)*factor;
    if(!pixels)return;
    const current=rail.scrollLeft,limit=max(),direction=Math.sign(pixels);
    const canMove=direction>0?current<limit-1:current>1;
    if(horizontal){
      event.stopPropagation();
      if(canMove)wheelConsumed=true;
      // Keep native precision scrolling and trackpad inertia on the horizontal axis.
      return;
    }
    if(canMove)wheelRelease=0;
    if(!canMove&&fresh&&!wheelConsumed)wheelRelease=direction;
    if(!canMove&&wheelRelease===direction){
      // Release the whole new gesture, including precision touchpad deltas that
      // individually fall below the page handler's navigation threshold.
      return;
    }
    event.preventDefault();event.stopPropagation();
    if(canMove){wheelConsumed=true;setPosition(current+pixels);}
  },{passive:false});
  function reveal(card,behavior='smooth'){
    const viewport=rail.getBoundingClientRect(),rect=card.getBoundingClientRect(),inset=5;
    if(rect.left<viewport.left+inset)setPosition(rail.scrollLeft+rect.left-viewport.left-inset,behavior);
    else if(rect.right>viewport.right-inset)setPosition(rail.scrollLeft+rect.right-viewport.right+inset,behavior);
  }
  rail.addEventListener('focusin',event=>{if(drag)return;const card=event.target.closest('.poster-button');if(card)reveal(card);});
  rail.addEventListener('keydown',event=>{
    const card=event.target.closest('.poster-button');
    let next=null;
    if(event.key==='Home')next=cards[0];if(event.key==='End')next=cards.at(-1);
    if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
      const direction=event.key==='ArrowLeft'?-1:1;
      if(card)next=cards[clamp(cards.indexOf(card)+direction,0,cards.length-1)];
      else{event.preventDefault();event.stopPropagation();setPosition(rail.scrollLeft+direction*Math.min(rail.clientWidth*.35,320),'smooth');return;}
    }
    if(next){event.preventDefault();event.stopPropagation();next.focus({preventScroll:true});reveal(next);}
  });
  rail.addEventListener('pointerdown',event=>{
    if(event.pointerType!=='mouse'||event.button!==0||document.querySelector('dialog[open]'))return;
    suppressClickUntil=0;drag={id:event.pointerId,startX:event.clientX,startY:event.clientY,startLeft:rail.scrollLeft,moved:false};
  });
  document.addEventListener('pointermove',event=>{
    if(!drag||event.pointerId!==drag.id)return;
    const distance=event.clientX-drag.startX,vertical=event.clientY-drag.startY;
    if(!drag.moved&&Math.abs(distance)>6&&Math.abs(distance)>Math.abs(vertical)*.7){
      drag.moved=true;rail.classList.add('is-dragging');try{rail.setPointerCapture(event.pointerId);}catch(error){}
    }
    if(drag.moved){event.preventDefault();setPosition(drag.startLeft-distance);}
  },{passive:false});
  function finishDrag(event){
    if(!drag||event.pointerId!==drag.id)return;
    if(drag.moved)suppressClickUntil=performance.now()+350;
    const id=drag.id;drag=null;rail.classList.remove('is-dragging');
    try{if(rail.hasPointerCapture(id))rail.releasePointerCapture(id);}catch(error){}
  }
  document.addEventListener('pointerup',finishDrag);
  document.addEventListener('pointercancel',finishDrag);
  rail.addEventListener('lostpointercapture',event=>{if(drag?.id===event.pointerId)finishDrag(event);});
  rail.addEventListener('click',event=>{
    if(performance.now()<suppressClickUntil){event.preventDefault();event.stopImmediatePropagation();}
  },true);
  rail.addEventListener('dragstart',event=>event.preventDefault());
  window.addEventListener('museum:scenechange',event=>{if(event.detail?.id==='permanent'){wheelAt=0;wheelConsumed=false;wheelRelease=0;requestUpdate();}});
  new ResizeObserver(requestUpdate).observe(rail);
  new MutationObserver(requestUpdate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  window.permanentGallery={getState(){return {position:rail.scrollLeft,max:max(),ratio:max()?rail.scrollLeft/max():0,posters:cards.length};},scrollTo:setPosition};
  update();
})();

(() => {
  'use strict';
  const root=document;
  const assets=typeof ASSETS==='object'?ASSETS:(window.ASSETS||{});
  const artwork=root.querySelector('#hero .arrival-landscape');
  if(artwork){artwork.src=assets['lushan-handscroll']||assets['landscape-fallback']||artwork.src;artwork.decoding='sync';artwork.fetchPriority='high';}
  const paths={
    ticket:'M4 8h24v6a3 3 0 0 0 0 6v6H4v-6a3 3 0 0 0 0-6V8Zm15 2v3m0 4v3m0 3v1',
    clock:'M28 16a12 12 0 1 1-24 0 12 12 0 0 1 24 0Zm-12-7v8h6',
    map:'M25 13c0 7-9 16-9 16S7 20 7 13a9 9 0 1 1 18 0Zm-5 0a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
    book:'M3 7c5-2 9-1 13 2 4-3 8-4 13-2v19c-5-2-9-1-13 2-4-3-8-4-13-2V7Zm13 2v19',
    people:'M21 10a5 5 0 1 1-10 0 5 5 0 0 1 10 0Zm-14 18v-3a9 9 0 0 1 18 0v3M5 8a4 4 0 0 0 0 8m22-8a4 4 0 0 1 0 8M2 27v-4a6 6 0 0 1 4-6m24 10v-4a6 6 0 0 0-4-6',
    phone:'M5 17v-3a11 11 0 0 1 22 0v3M5 15H3v10h5V15H5Zm22 0h2v10h-5V15h3Zm0 10c0 4-3 5-8 5h-3'
  };
  root.querySelectorAll('[data-arrival-icon]').forEach(el=>{
    const key=el.dataset.arrivalIcon;if(!paths[key])return;
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 32 34');svg.setAttribute('aria-hidden','true');
    const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',paths[key]);svg.append(path);el.append(svg);
  });
  root.querySelectorAll('#hero .arrival-service').forEach((el,i)=>el.style.setProperty('--arrival-delay',i*65+'ms'));
  const info={hours:'09:00–17:00',days:'周二至周日开放，周一闭馆',holiday:'节假日安排以馆方公告为准',address:'中八路6号',phone:'0792-8281331',reservationUrl:'https://www.lushanmuseum.cn/service.asp?id=517',noticeUrl:'https://lushanmuseum.cn/service.asp?id=101',groupText:'团体接待与讲解咨询'};
  function apply(values){
    Object.assign(info,values||{});
    root.querySelectorAll('[data-visit-value]').forEach(el=>{const key=el.dataset.visitValue;if(info[key]!==undefined)el.textContent=info[key];});
    root.querySelectorAll('[data-visit-link="reservation"]').forEach(el=>el.href=info.reservationUrl);
    root.querySelectorAll('[data-visit-link="notice"]').forEach(el=>el.href=info.noticeUrl);
    root.querySelectorAll('[data-visit-link="phone"]').forEach(el=>{el.href='tel:'+String(info.phone).replace(/[^+\d]/g,'');el.setAttribute('aria-label','咨询电话 '+info.phone);});
  }
  window.updateVisitServiceInfo=apply;apply(window.VISIT_SERVICE_INFO||{});
})();

