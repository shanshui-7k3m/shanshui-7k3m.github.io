

'use strict';
const ASSETS={"poster-contest":"assets/1a6035224d1f39a9.webp","poster-new-era":"assets/163998583b15b6c2.webp","temporary-exhibition":"assets/f078e8fe28cf6412.webp","museum-meilu":"assets/13c510eeece9db20.webp","artifact-scroll-landscape":"assets/20684b9b7e8a306c.webp","museum-zhou":"assets/45b66fb672206212.webp","artifact-square-bowl":"assets/b9e7046f820359f7.webp","museum-lushan":"assets/51445b44de46f49b.webp","poster-finale":"assets/4c277a3a9296ebb6.webp","poster-exchange":"assets/9045b4510de74089.webp","artifact-book":"assets/fb0e96521d57aacc.webp","poster-stars":"assets/3d0dca7c65e9b4d1.webp","artifact-scroll-plum":"assets/68b6cb99d74211d6.webp","poster-luyue":"assets/9b719b39b9f3c7bb.webp","news-museum":"assets/325133da50c2d994.webp","museum-guiyun":"assets/974abd3ef9dd13e2.webp","logo":"assets/7249b8cafe2e9ce7.webp","artifact-green-jar":"assets/bde71dcf2c2545ea.webp","poster-landscape":"assets/eb58c06c7a9e8acc.webp","poster-prologue":"assets/86c8603624d18d08.webp","artifact-floral-vase":"assets/d4b80d72d0020d03.webp","museum-villa":"assets/7d383df58f2c86a9.webp","poster-peaks":"assets/0de2d14d4aeeb190.webp","artifact-red-vase":"assets/b5125d09ef24952d.webp","museum-xiufeng":"assets/72427b235c819511.webp","artifact-inkstone":"assets/5ec6e321580accb4.webp","poster-origins":"assets/e339709ee57e2202.webp","artifact-scroll-figures":"assets/07390b18afac1095.webp","artifact-box":"assets/8e5415f1dc5fd5ab.webp","artifact-plate":"assets/66d81c823cd86b21.webp","artifact-birds":"assets/a0e09da9d2b2b358.webp","hero-art":"assets/5c853d6fb255d17a.webp","landscape-fallback":"assets/a2b6d1c8a0385dfd.webp","lushan-handscroll":"assets/5ac1a0870042f5c5.webp","lushan-mark":"assets/cfab20948bef02db.webp","lushan-pine":"assets/541dd9c9622773e1.webp","visit-building":"assets/0438e16ca9959aad.webp","visit-hall":"assets/eb33d0346b75a920.webp","stage-0":"assets/14195b0fd55cbdf1.webp","stage-1":"assets/529b6c52f46dbe85.webp","stage-2":"assets/75aba81f62023145.webp","stage-3":"assets/71f924e224cd837a.webp","model-0020":"assets/06c3476e188d9e66.webp","model-2198":"assets/f829df7575248a62.webp","visit-hall-720":"assets/6941c33aca19957e.webp","visit-hall-2200":"assets/821cd19ca957e88c.webp","temporary-exhibition-720":"assets/061c872535ef51b6.webp","temporary-exhibition-2200":"assets/612203da892271df.webp","temporary-real":"assets/5aed0c6b70363205.webp","temporary-real-720":"assets/085c335b7b07180e.webp","temporary-real-2200":"assets/41085929bce0dd57.webp","pdf-photo-landscape":"assets/72f27e540f731e21.webp","pdf-photo-peaks":"assets/34e956d0686bbced.webp","pdf-photo-origins":"assets/beabcbf45ed5c32f.webp","pdf-photo-stars":"assets/9c8c9c2c5582f0f7.webp","pdf-photo-contest":"assets/43f17fcb28b42f15.webp","pdf-photo-luyue":"assets/a23c453bb74fd8e4.webp","pdf-photo-exchange":"assets/0b5a06f9a7b33d99.webp","pdf-photo-new-era":"assets/c7652469c273a348.webp"};
const EXTERNAL_MAP='https://uri.amap.com/search?keyword=%E5%BA%90%E5%B1%B1%E5%8D%9A%E7%89%A9%E9%A6%86%20%E4%B8%AD%E5%85%AB%E8%B7%AF6%E5%8F%B7&city=%E5%BA%90%E5%B1%B1%E5%B8%82&view=map';
const museums=[['museum-guiyun','归云境分馆'],['museum-lushan','庐山市博物馆'],['museum-zhou','周恩来纪念室'],['museum-villa','庐山别墅博物馆（李德立别墅）'],['museum-xiufeng','秀峰石刻专题馆'],['museum-meilu','美庐别墅']];
const posters=[['poster-prologue','序厅'],['poster-landscape','奇秀匡庐'],['poster-peaks','云锁高峰'],['poster-origins','绝世而立'],['poster-stars','星耀匡阜'],['poster-contest','重峦竞胜'],['poster-luyue','庐岳之崇'],['poster-exchange','中西汇通'],['poster-new-era','庐蠡新歌'],['poster-finale','庐山天下悠']];
const artifacts=[['artifact-box','木盒'],['artifact-book','书帖'],['artifact-birds','花鸟瓷板'],['artifact-plate','彩绘瓷盘'],['artifact-scroll-figures','人物画轴'],['artifact-scroll-landscape','山水画轴'],['artifact-square-bowl','青花方斗'],['artifact-red-vase','红釉瓶'],['artifact-floral-vase','粉彩花鸟瓶'],['artifact-scroll-plum','梅花画轴'],['artifact-green-jar','绿釉罐'],['artifact-inkstone','圆形砚台']];
const overview=[['stage-3','数字文物',''],['model-0020','数字文物',''],['model-2198','数字文物','']];
const newsItems=[
  ['庐山博物馆亮相第十一届博博会','https://www.lushanmuseum.cn/news_info.asp?id=2936','庐山博物馆展位现场集锦。'],
  ['以名迹酬山灵：两馆联合推出文物短片','https://www.lushanmuseum.cn/news_info.asp?id=2935','九江博物馆与庐山博物馆合作呈现馆藏书画。'],
  ['馆校携手，寻迹匡庐','https://www.lushanmuseum.cn/news_info.asp?id=2931','庐山地质博物馆与高校开展李四光主题科普实践。']
];
const noticeItems=[
  ['庐山博物馆各场馆恢复闭馆公告','https://www.lushanmuseum.cn/news_info.asp?id=2932','馆方公布各场馆常规闭馆安排。'],
  ['庐山博物馆系列场馆国庆节开放公告','https://www.lushanmuseum.cn/news_info.asp?id=2929','查看馆方发布的国庆假期参观安排。'],
  ['庐山博物馆新馆试运行公告','https://jx.ifeng.com/c/8vffCYBlzyG','2026 年 8 月 17 日发布的新馆试运行安排。']
];
const articleIndex=new Map([...newsItems,...noticeItems].map(([title,url,summary])=>[title,{url,summary}]));
const news=newsItems.map(item=>item[0]), notices=noticeItems.map(item=>item[0]);
const sceneNamesEn=['Home','Visitor services','Digital object','Digital collection','Latest news','Museum guide','Permanent exhibitions','Temporary exhibitions','Collection','Site navigation'];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function applyImages(root=document){root.querySelectorAll('[data-asset]').forEach(img=>{img.src=ASSETS[img.dataset.asset];img.decoding=img.closest('#hero')?'sync':'async';});}
function makeButton(asset,title,cls,content){const b=document.createElement('button');b.className=cls+' reveal-item';b.dataset.detail=asset;b.setAttribute('aria-label','查看'+title);b.innerHTML=content;return b;}
overview.forEach(([a,t,id],i)=>{$('#overview-grid').append(makeButton(a,t,'overview-card',`<img class="overview-image" ${i===0?'id="overview-first-image"':''} data-asset="${a}" alt="${t}"><span class="card-label"><span>${t}</span></span>`));});
museums.forEach(([a,t],i)=>{const b=makeButton(a,t,'museum-card',`<figure><img data-asset="${a}" alt="${t}"><figcaption>${t}</figcaption></figure>`);b.style.setProperty('--delay',i*50+'ms');$('#museum-grid').append(b);});
posters.forEach(([a,t],i)=>{const b=makeButton(a,t,'poster-button',`<img data-asset="${a}" alt="${t}展览海报">`);b.style.setProperty('--delay',(i%5)*55+'ms');$('#poster-grid').append(b);});
artifacts.forEach(([a,t],i)=>{const b=makeButton(a,t,'artifact-card',`<img data-asset="${a}" alt="${t}"><p>${t}</p>`);b.style.setProperty('--delay',(i%4)*50+'ms');$('#artifact-grid').append(b);});
function makeArticle(t,type){const b=document.createElement('button');b.className='news-row';b.dataset.article=t;const label=document.createElement('span');label.textContent=t;const note=document.createElement('span');note.textContent=type;b.append(label,note);return b;}
news.forEach((t,i)=>{const row=makeArticle(t,'资讯');row.style.setProperty('--delay',i*85+'ms');$('#news-list').append(row);});notices.forEach((t,i)=>{const row=makeArticle(t,'公告');row.style.setProperty('--delay',i*95+'ms');$('#notice-list').append(row);});
applyImages();['footer-map-link','service-map-link','map-external-link'].forEach(id=>{const link=document.getElementById(id);if(link)link.href=EXTERNAL_MAP;});

const scenes=$$('.scene');
function sceneNumber(target){return /^\d+$/.test(String(target))?Number(target):scenes.findIndex(s=>s.id===target);}
let scene=0, progress=0, language='zh', touch=null;
let detailGroup=[], detailIndex=0, artifactEngine=null, mapController=null, mapView='2d', artifactFrame=null, flight=null;
let dialogTrail=[], dialogOrigin=null;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ARTIFACT_TRANSFER_START=1, ARTIFACT_EXIT=1.4;
let artifactJourney=0,artifactLayoutFrame=0;
const artifactSceneIndex=()=>scenes.indexOf($('#digital'));
const overviewSceneIndex=()=>scenes.indexOf($('#overview'));
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
scenes.forEach((s,i)=>{const b=document.createElement('button');b.dataset.go=i;b.setAttribute('aria-label','前往'+s.dataset.title);b.classList.toggle('active',i===0);$('#progress-track').append(b);});
$$('#overview-grid .overview-card').forEach((el,i)=>el.style.setProperty('--delay',i*65+'ms'));
$$('.footer-column').forEach((el,i)=>el.style.setProperty('--delay',i*90+'ms'));

function fallbackArtifactStage(canvas){
  let ctx=canvas.getContext('2d'),value=0,images=[],dead=false,active=true,travelFraction=0;
  if(!ctx){const replacement=canvas.cloneNode(false);canvas.replaceWith(replacement);canvas=replacement;ctx=canvas.getContext('2d');}
  const ready=Promise.all([0,1,2,3].map(i=>new Promise(resolve=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=()=>resolve(null);image.src=ASSETS['stage-'+i];}))).then(arr=>{images=arr;draw();});
  function resize(){const dpr=Math.min(devicePixelRatio||1,1.25);canvas.width=Math.max(1,Math.round(canvas.clientWidth*dpr));canvas.height=Math.max(1,Math.round(canvas.clientHeight*dpr));draw();}
  function draw(){
    if(dead||!ctx||!active)return;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    const framing=inscriptionFraming(value,canvas.clientWidth,canvas.clientHeight);
    const side=Math.min(canvas.width,canvas.height)*framing.scale;
    const x=(canvas.width*(1+framing.x)-side)/2,y=(canvas.height*(1-framing.y)-side)/2;
    let i=0,t=0;
    if(value<.33)t=clamp(value/.33);
    else if(value<.72){i=1;t=clamp((value-.33)/.39);}
    else{i=2;t=clamp((value-.72)/.28);}
    t=t*(2-t);ctx.globalCompositeOperation='lighter';
    if(images[i]){ctx.globalAlpha=1-t;ctx.drawImage(images[i],x,y,side,side);}
    if(images[i+1]){ctx.globalAlpha=t;ctx.drawImage(images[i+1],x,y,side,side);}
    ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  }
  const api={ready,setProgress(p){value=clamp(p);draw();return api;},setFrame(p,visible,travel=0){value=clamp(p);active=!!visible;travelFraction=clamp(travel);draw();return api;},setPresentation(visible,travel=0){const was=active;active=!!visible;travelFraction=clamp(travel);if(active&&!was)draw();return api;},resize,renderNow(){draw();return api;},getStatus(){return {mode:'image-fallback',progress:value,rotation:0,rotating:false,presentationActive:active,travelFraction};},dispose(){dead=true;}};
  resize();return api;
}

let artifactEngineStarted=false,artifactWarmup=0;
function cancelArtifactWarmup(){if(!artifactWarmup)return;if(window.cancelIdleCallback)cancelIdleCallback(artifactWarmup);else clearTimeout(artifactWarmup);artifactWarmup=0;}
function ensureArtifactEngine(){
  if(artifactEngineStarted)return;artifactEngineStarted=true;cancelArtifactWarmup();
  const canvas=$('#artifact-canvas');
  try{artifactEngine=typeof window.mountArtifactStage==='function'?window.mountArtifactStage(canvas,{quality:matchMedia('(pointer:coarse)').matches?'low':'auto',reducedMotion:reduced,dpr:Math.min(devicePixelRatio||1,1.5)}):fallbackArtifactStage(canvas);}
  catch(error){artifactEngine=fallbackArtifactStage(canvas);}
  Promise.resolve(artifactEngine.ready).then(()=>{if(artifactEngine.getStatus?.().mode==='failed')artifactEngine=fallbackArtifactStage($('#artifact-canvas'));artifactEngine.setProgress(progress);artifactEngine.resize?.();syncInspection();queueArtifactPlacement();}).catch(()=>{artifactEngine=fallbackArtifactStage($('#artifact-canvas'));artifactEngine.setProgress(progress);queueArtifactPlacement();});
}
function prepareArtifactForScene(){
  if(scene===artifactSceneIndex()||scene===overviewSceneIndex()){ensureArtifactEngine();return;}
  if(scene!==artifactSceneIndex()-1||artifactEngineStarted||artifactWarmup||$('dialog[open]'))return;
  const warm=()=>{artifactWarmup=0;if(scene===artifactSceneIndex()-1&&!$('dialog[open]')&&!document.hidden)ensureArtifactEngine();};
  artifactWarmup=window.requestIdleCallback?requestIdleCallback(warm,{timeout:600}):setTimeout(warm,80);
}
function initArtifact(){
  const canvas=$('#artifact-canvas');
  const layer=document.createElement('div');layer.id='artifact-layer';layer.append(canvas);document.body.append(layer);
  $('#digital').classList.remove('dark-scene');$('#overview').classList.remove('dark-scene');
  $('#overview .scene-scroll').addEventListener('scroll',queueArtifactPlacement,{passive:true});
  window.addEventListener('museum:scenechange',prepareArtifactForScene);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelArtifactWarmup();else prepareArtifactForScene();});
  prepareArtifactForScene();
}

const galleryScene = $('#overview');
const galleryThumb = $('#overview-first-image');
let placementMetrics = null;

function queueArtifactPlacement() {
  placementMetrics = null;
  if (artifactLayoutFrame) return;
  artifactLayoutFrame = requestAnimationFrame(() => {
    artifactLayoutFrame = 0;
    renderArtifactPlacement();
  });
}

function renderArtifactPlacement() {
  const layer = $('#artifact-layer'), stageCanvas = $('#artifact-canvas');
  if (!layer) return;
  const inStage = scene === artifactSceneIndex();
  const inCollection = scene === overviewSceneIndex();
  const visible = inStage || inCollection;
  const travel = inCollection ? 1 : clamp((artifactJourney - ARTIFACT_TRANSFER_START) / (ARTIFACT_EXIT - ARTIFACT_TRANSFER_START));
  layer.classList.toggle('artifact-visible', visible);
  document.body.classList.toggle('artifact-scrubbing', inStage);
  galleryScene.classList.toggle('artifact-linked', visible);
  const showGallery = inStage && travel > 0;
  if (galleryScene.classList.contains('artifact-preview') !== showGallery) {
    galleryScene.classList.toggle('artifact-preview', showGallery);
    placementMetrics = null;
  }
  stageCanvas.tabIndex = inStage ? 0 : -1;
  stageCanvas.setAttribute('aria-hidden', String(!inStage));
  artifactEngine?.setPresentation?.(visible && !document.hidden && !$('dialog[open]'), travel);
  if (!visible) return;
  galleryScene.style.setProperty('--artifact-arrival', clamp((travel - .07) / .82));
  stageCanvas.style.opacity = '1';
  if (!travel) {
    stageCanvas.style.transform = 'none';
    return;
  }
  if (!placementMetrics) {
    const box = galleryThumb.getBoundingClientRect();
    const w = stageCanvas.clientWidth, h = stageCanvas.clientHeight;
    placementMetrics = {
      dx: box.left + box.width / 2 - w / 2,
      dy: box.top + box.height / 2 - h / 2,
      scale: Math.min(box.width, box.height) / Math.max(1, Math.min(w, h))
    };
  }
  const {dx, dy, scale} = placementMetrics;
  const t = reduced ? Number(travel >= .5) : travel;
  const size = Math.pow(Math.max(.001, scale), t);
  stageCanvas.style.transform = `translate3d(${dx*t}px,${dy*t}px,0) scale(${size})`;
}
function setArtifactJourney(value) {
  const previous = artifactJourney;
  artifactJourney = clamp(value, 0, ARTIFACT_EXIT);
  progress = clamp(artifactJourney);
  const active = (scene === artifactSceneIndex() || scene === overviewSceneIndex()) && !document.hidden && !$('dialog[open]');
  const travel = clamp((artifactJourney - ARTIFACT_TRANSFER_START) / (ARTIFACT_EXIT - ARTIFACT_TRANSFER_START));
  if (artifactEngine?.setFrame) artifactEngine.setFrame(progress,active,travel);
  else artifactEngine?.setProgress(progress);
  stageInscriptions.paint(progress);
  // Only the flight moves the canvas. Material frames stay on the GPU.
  if (previous > ARTIFACT_TRANSFER_START || artifactJourney >= ARTIFACT_TRANSFER_START) renderArtifactPlacement();
}

function updateChrome(){
  document.body.classList.toggle('on-dark',scenes[scene].classList.contains('dark-scene'));
  document.body.classList.toggle('is-artifact',scene===artifactSceneIndex());
  $('#header').classList.toggle('hidden',scene>0);$('#header').inert=scene>0;
  $('#floating-menu').classList.toggle('visible',scene>0&&scene!==artifactSceneIndex());$('#floating-menu').inert=scene===0||scene===artifactSceneIndex();
  $('#progress').classList.toggle('hidden',scene===0||scene===artifactSceneIndex());$('#progress').inert=scene===0||scene===artifactSceneIndex();
  $('#progress-label').textContent=language==='en'?sceneNamesEn[scene]:scenes[scene].dataset.title;
  $$('#progress-track button').forEach((b,i)=>b.classList.toggle('active',i===scene));
  $$('[data-prev]').forEach(b=>b.disabled=scene===0);$$('[data-next]').forEach(b=>b.disabled=scene===scenes.length-1);
  $$('.desktop-nav [data-go]').forEach(b=>b.classList.toggle('active',sceneNumber(b.dataset.go)===scene));
  for(const item of $$('#menu-dialog [data-go]')){
    if(item.dataset.go===scenes[scene].id)item.setAttribute('aria-current','location');
    else item.removeAttribute('aria-current');
  }
  syncInspection();
}
function announce(t){$('#live-status').textContent=t;}
function focusScene(){
  const current=scene,target=scene===0?$('#header .logo-button'):scene===artifactSceneIndex()?$('#artifact-canvas'):activeScroll();
  let attempts=0;
  function focusVisible(){
    if(!target||scene!==current||$('dialog[open]'))return;
    if(getComputedStyle(target).visibility==='hidden'&&attempts++<5){requestAnimationFrame(focusVisible);return;}
    target.focus({preventScroll:true});
  }
  requestAnimationFrame(focusVisible);
}
function restoreFocus(target){
  const visible=target?.isConnected&&!target.closest('[inert],dialog:not([open])')&&target.getClientRects().length&&getComputedStyle(target).visibility!=='hidden';
  if(visible)target.focus({preventScroll:true});else focusScene();
}
function updateDialogBack(d){
  const button=d.querySelector('.close-dialog');if(!button)return;
  if(!button.dataset.closeLabel)button.dataset.closeLabel=button.getAttribute('aria-label')||'关闭';
  const previous=dialogTrail.at(-1)?.dialog;
  const label=previous?.id==='search-dialog'?'返回搜索结果':previous?.id==='menu-dialog'?'返回目录':previous?'返回上一页':button.dataset.closeLabel;
  button.textContent=previous?'←':'×';button.setAttribute('aria-label',label);button.title=label;
}
function closeDialogs(){dialogTrail=[];dialogOrigin=null;$$('dialog[open]').forEach(d=>d.close());}
function returnFromDialog(){
  const current=$('dialog[open]');if(!current)return;current.close();
  const previous=dialogTrail.pop();
  if(previous){previous.dialog.showModal();previous.dialog.scrollTop=previous.scrollTop;updateDialogBack(previous.dialog);restoreFocus(previous.focus);}
  else {const origin=dialogOrigin;dialogOrigin=null;restoreFocus(origin);}
}
function go(n,{fromScroll=false,artifactLinked=false}={}){
  n=clamp(Number(n),0,scenes.length-1);closeDialogs();if(n===scene){updateChrome();focusScene();queueArtifactPlacement();return;}
  const old=scene,di=artifactSceneIndex(),oi=overviewSceneIndex();

  if (!artifactLinked) {
    resetArtifactMotion();
    if (n === di) {
      artifactStep = 0;
      setArtifactJourney(0);
      $('#overview .scene-scroll').scrollTop = 0;
    }
    if (n === oi) {
      artifactStep = 4;
      setArtifactJourney(ARTIFACT_EXIT);
    }
  }
  scenes[old].classList.toggle('leaving-up',n>old);scenes[n].classList.remove('leaving-up');scene=n;
  scenes.forEach((s,i)=>{s.classList.toggle('active',i===scene);s.setAttribute('aria-hidden',i!==scene);s.inert=i!==scene;});
  updateChrome();focusScene();
  if(n===di||n===oi){ensureArtifactEngine();artifactEngine?.resize?.();}
  if (fromScroll && !artifactLinked && old === di-1 && n === di) stepArtifact(1);
  try{history.replaceState(null,'','#'+scenes[n].id);}catch(e){}
  queueArtifactPlacement();
  announce(language==='en'?sceneNamesEn[n]:scenes[n].dataset.title);window.dispatchEvent(new CustomEvent('museum:scenechange',{detail:{scene:n,id:scenes[n].id,previous:old}}));
}
const artifactStops = [0, .33, .72, 1, ARTIFACT_EXIT];
const artifactNames = ['dispersed', 'cloud', 'white', 'textured', 'overview'];
const stepDuration = [510, 620, 1450, 640];
let artifactStep = 0, artifactAnimation = 0, motion = null;
let detailView = false;

function resetArtifactMotion() {
  cancelAnimationFrame(artifactAnimation);
  artifactAnimation = 0;
  motion = null;
  setDetailView(false);
}
function settleArtifact(step) {
  artifactStep = step;
  artifactAnimation = 0;
  motion = null;
  setArtifactJourney(artifactStops[step]);
  if (step === 4) go(overviewSceneIndex(), {fromScroll:true, artifactLinked:true});
  syncInspection();
}
function animateArtifact(target, duration, queued=null) {
  cancelAnimationFrame(artifactAnimation);
  const to = artifactStops[target];
  if (reduced || Math.abs(artifactJourney - to) < .00001) {
    settleArtifact(target);
    if (queued !== null) stepArtifact(Math.sign(queued - target));
    return;
  }
  motion = {from:artifactJourney, to, target, queued, start:performance.now(), duration};
  function frame(now) {
    const active = motion;
    if (!active) return;
    const t = clamp((now - active.start) / active.duration);
    if (t >= 1) {
      settleArtifact(active.target);
      if (active.queued !== null) stepArtifact(Math.sign(active.queued - active.target));
      return;
    }
    const eased = 1 - Math.pow(1 - t, 1.35);
    setArtifactJourney(active.from + (active.to - active.from) * eased);
    artifactAnimation = requestAnimationFrame(frame);
  }
  artifactAnimation = requestAnimationFrame(frame);
  syncInspection();
}
function stepArtifact(dir) {
  if (scene === overviewSceneIndex()) {
    if (dir > 0) return;
    artifactStep = 4;
    go(artifactSceneIndex(), {fromScroll:true, artifactLinked:true});
  }
  if (scene !== artifactSceneIndex()) return;
  setDetailView(false);
  if (motion) {
    if (dir === Math.sign(motion.to - motion.from)) {
      // Finish the current pose quickly and retain the next deliberate intent.
      // The glazed vessel always gets its own viewing stop before the flight.
      const next = motion.target + dir;
      const finishingGlaze = dir > 0 && motion.target === 3;
      const queued = !finishingGlaze && next >= -1 && next <= 3 ? next : null;
      const remaining = Math.max(1, motion.start + motion.duration - performance.now());
      animateArtifact(motion.target, Math.min(remaining, finishingGlaze ? 200 : 100), queued);
    } else {
      // Reverse from the displayed pose without snapping back to an endpoint.
      const target = motion.target + dir;
      const span = Math.abs(artifactStops[motion.target] - artifactStops[target]);
      const portion = Math.abs(artifactJourney - artifactStops[target]) / span;
      animateArtifact(target, Math.max(70, stepDuration[Math.min(target,motion.target)] * portion));
    }
    return;
  }
  const next = artifactStep + dir;
  if (next < 0) { go(scene - 1, {fromScroll:true}); return; }
  if (next < artifactStops.length) animateArtifact(next, stepDuration[Math.min(artifactStep,next)]);
}
function artifactHandlesInput(dir) {
  return scene === artifactSceneIndex() ||
    (scene === overviewSceneIndex() && dir < 0 && !scrollCanConsume(activeScroll(), -1));
}
function advance(dir) {
  if (artifactHandlesInput(dir)) { stepArtifact(dir); return; }
  go(scene + dir, {fromScroll:true});
}

function activeScroll(){return scenes[scene].querySelector('.scene-scroll');}
function scrollCanConsume(el,dir){if(!el||el.scrollHeight<=el.clientHeight+4)return false;return dir>0?el.scrollTop+el.clientHeight<el.scrollHeight-3:el.scrollTop>3;}
function normalizeWheel(e){return e.deltaY*(e.deltaMode===1?18:e.deltaMode===2?innerHeight:1);}
// A wheel burst has one owner. Recognize a fresh impulse after the tail of a
// precision trackpad gesture, even when the OS leaves little time between them.
let wheelStamp = -Infinity, wheelDir = 0, wheelUsed = false, wheelSum = 0;
let wheelPeak = 0, wheelMin = 0, lastStepAt = -Infinity;
window.addEventListener('wheel', e => {
  if ($('dialog[open]') || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
  const pixels = normalizeWheel(e), amount = Math.abs(pixels), dir = Math.sign(pixels);
  if (!dir || amount < .5) return;
  const now = e.timeStamp || performance.now(), gap = now - wheelStamp;
  const opposite = dir !== wheelDir && amount >= 2;
  const newImpulse = wheelUsed && now - lastStepAt > 120 && wheelMin < wheelPeak * .45
    && amount > Math.max(8, wheelMin * 3) && amount > wheelPeak * .30;
  const newNotch = e.deltaMode === 1 && gap > 60 && amount >= 18;
  if (gap > 145 || opposite || newImpulse || newNotch) {
    wheelUsed = false; wheelSum = 0; wheelPeak = 0; wheelMin = Infinity; wheelDir = dir;
  }
  wheelStamp = now;
  if (amount >= wheelPeak) { wheelPeak = amount; wheelMin = amount; }
  else wheelMin = Math.min(wheelMin, amount);
  if (wheelUsed) { e.preventDefault(); return; }
  if (!artifactHandlesInput(dir) && scrollCanConsume(activeScroll(),dir)) {
    const area = activeScroll();
    if (!area.contains(e.target)) { e.preventDefault(); area.scrollBy({top:pixels}); }
    return;
  }
  e.preventDefault();
  wheelSum += pixels;
  const threshold = artifactHandlesInput(dir) ? 5 : 18;
  if (Math.abs(wheelSum) < threshold) return;
  wheelUsed = true; lastStepAt = now;
  advance(dir);
}, {passive:false});

const viewport = $('#viewport');
viewport.addEventListener('touchstart', e => {
  if (e.touches.length !== 1 || $('dialog[open]')) { touch = null; return; }
  const f = e.touches[0], el = activeScroll();
  touch = {x:f.clientX, y:f.clientY, startScene:scene, axis:null, used:false,
    nativeUp:scrollCanConsume(el,1), nativeDown:scrollCanConsume(el,-1)};
}, {passive:true});
function handleSwipe(f, event) {
  if (!touch || touch.used || $('dialog[open]') || scene !== touch.startScene) return;
  const dy = touch.y - f.clientY, dx = touch.x - f.clientX;
  if (!touch.axis && Math.max(Math.abs(dx),Math.abs(dy)) >= 7) {
    if (Math.abs(dy) > Math.abs(dx)*1.18) touch.axis = 'y';
    else if (Math.abs(dx) > Math.abs(dy)*1.18) touch.axis = 'x';
  }
  if (touch.axis !== 'y') return;
  const dir = Math.sign(dy);
  const stage = scene === artifactSceneIndex() ||
    (scene === overviewSceneIndex() && dir < 0 && !touch.nativeDown);
  if (!stage && (dir > 0 ? touch.nativeUp : touch.nativeDown)) return;
  if (event?.cancelable) event.preventDefault();
  if (Math.abs(dy) < (stage ? 13 : 24)) return;
  touch.used = true;
  advance(dir);
}
viewport.addEventListener('touchmove', e => {
  if (!touch || e.touches.length !== 1) return;
  if (touch.used) { if (e.cancelable) e.preventDefault(); return; }
  handleSwipe(e.touches[0], e);
}, {passive:false});
viewport.addEventListener('touchend', e => {
  if (touch && e.changedTouches.length) handleSwipe(e.changedTouches[0]);
  touch = null;
}, {passive:true});
viewport.addEventListener('touchcancel', () => { touch = null; }, {passive:true});

let suppressedKey = '';
document.addEventListener('keyup', () => { suppressedKey = ''; });
document.addEventListener('keydown',e=>{
  if (!e.repeat) suppressedKey = '';
  if ($('dialog[open]')||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.target.isContentEditable)return;
  let dir=0;if(['ArrowDown','PageDown',' '].includes(e.key))dir=e.shiftKey&&e.key===' '?-1:1;if(['ArrowUp','PageUp'].includes(e.key))dir=-1;
  if(dir){if(e.key===' '&&e.target.tagName==='BUTTON')return;e.preventDefault();if(artifactHandlesInput(dir)){if(!e.repeat){suppressedKey=e.code;stepArtifact(dir);}return;}if(e.repeat && suppressedKey === e.code)return;const el=activeScroll();if(scrollCanConsume(el,dir)){el.scrollBy({top:dir*(e.key.startsWith('Arrow')?80:el.clientHeight*.8),behavior:reduced?'instant':'smooth'});return;}advance(dir);}
  if(e.key==='Home'){e.preventDefault();go(0);}if(e.key==='End'){e.preventDefault();go(scenes.length-1);}
});
function mountMap(){if(mapController)return;if(typeof window.mountVisitorMap==='function'){mapController=window.mountVisitorMap($('#visitor-map-mount'));mapController.element.addEventListener('visitormapchange',e=>{mapView=e.detail.view;});}}
function openDialog(id,trigger=document.activeElement){
  const d=document.getElementById(id+'-dialog');if(!d||d.open)return;
  const current=$('dialog[open]');
  if(current){dialogTrail.push({dialog:current,focus:trigger,scrollTop:current.scrollTop});current.close();}
  else {dialogTrail=[];dialogOrigin=trigger;}
  updateDialogBack(d);d.showModal();
  if(id==='map'){cancelArtifactWarmup();mountMap();mapView='2d';mapController?.reset?.();d.querySelector('[data-atlas-title]')?.focus({preventScroll:true});}
  if(id==='search'){renderSearch($('#search-input').value);$('#search-input').focus({preventScroll:true});}
}
function changeMapView(view){mapView=view;mountMap();mapController?.setView(view,!reduced);$$('[data-map-view]').forEach(b=>{b.classList.toggle('selected',b.dataset.mapView===view);b.setAttribute('aria-pressed',b.dataset.mapView===view);});}
const assetTitles=new Map([...museums,...posters,...artifacts,['news-museum','庐山博物馆'],['temporary-exhibition','临展空间'],['stage-3','数字文物'],['model-0020','数字文物'],['model-2198','数字文物']]);
const objectNotes = {
  'stage-3': {
    zh: ['花口青釉器', '器口外撇，瓣状的口沿围出一个开阔的内膛。外壁有向上翻卷的浮饰，内外都覆着淡青色的釉。口沿附近的褐色开片清晰可见。'],
    en: ['Pale green vessel with a scalloped rim', 'A broad, scalloped mouth opens onto a deep interior. Curled ornaments stand out from the outer wall. Pale green glaze covers both sides, with a network of brown lines visible near the lip.']
  },
  'model-0020': {
    zh: ['素白敞口器', '素白的器壁从口沿向下折收，底部由短足承托。细看外壁，可见略微凸起的纹饰。'],
    en: ['White vessel with a flared mouth', 'The white sides narrow sharply below a broad lip and stand on short feet. A faint raised motif can be seen on the outer wall.']
  },
  'model-2198': {
    zh: ['放射状纪念章', '章面四周伸出一圈长短相间的尖芒。中央的浮雕外环绕文字，下方可见两颗五角星。'],
    en: ['Starburst medal', 'Long and short rays alternate around the edge. A band of raised lettering surrounds the central relief, with two five-pointed stars below.']
  }
};
function showObjectNote(asset) {
  const note = objectNotes[asset]?.[language === 'en' ? 'en' : 'zh'];
  const copy = $('#detail-copy');
  copy.hidden = !note;
  copy.textContent = note ? note[1] : '';
  if (note) {
    $('#detail-image').alt = note[0];
    $('#detail-title').textContent = language === 'en' ? 'Digital object' : '数字文物';
  }
}

function detail(a,keepGroup=false){
  const isModel=/stage-|model-/.test(a);
  if(!keepGroup){detailGroup=museums.some(x=>x[0]===a)?museums.map(x=>x[0]):posters.some(x=>x[0]===a)?posters.map(x=>x[0]):artifacts.some(x=>x[0]===a)?artifacts.map(x=>x[0]):isModel?['stage-3','model-0020','model-2198']:[a];detailIndex=detailGroup.indexOf(a);}
  $('#detail-title').textContent=assetTitles.get(a)||'馆藏文物';$('#detail-image').src=a==='stage-3'&&artifactFrame?artifactFrame:ASSETS[a];$('#detail-image').alt=assetTitles.get(a)||'馆藏文物';$('#detail-shell').classList.toggle('model',isModel);showObjectNote(a);$('.detail-controls').hidden=detailGroup.length<2;if(!$('#detail-dialog').open)openDialog('detail');
}
function article(title){
  const item=articleIndex.get(title);if(!item)return;
  $('#text-title').textContent=title;
  const summary=document.createElement('p');summary.textContent=item.summary;
  const source=document.createElement('a');source.className='plain-action';source.href=item.url;
  source.target='_blank';source.rel='noopener';source.textContent='阅读原文 ↗';
  $('#text-body').replaceChildren(summary,source);openDialog('text');
}
function setLanguage(lang){language=lang;document.documentElement.lang=lang==='en'?'en':'zh-CN';$$('[data-zh]').forEach(el=>el.innerHTML=el.dataset[lang]);$$('[data-lang]').forEach(b=>b.classList.toggle('active',b.dataset.lang===lang));updateChrome();}
document.addEventListener('click',e=>{
  const b=e.target.closest('button,a');if(!b)return;
  if(b.classList.contains('close-dialog')){returnFromDialog();return;}
  if(b.dataset.go!==undefined){const next=sceneNumber(b.dataset.go);if(next>=0)go(next);return;}if(b.hasAttribute('data-next')){advance(1,true);return;}if(b.hasAttribute('data-prev')){advance(-1,true);return;}
  if(b.dataset.open){openDialog(b.dataset.open,b);return;}if(b.dataset.detail){detail(b.dataset.detail);return;}if(b.dataset.article){article(b.dataset.article);return;}
  if(b.dataset.mapView){changeMapView(b.dataset.mapView);return;}
  if(b.dataset.edu){$('#education-img').src=ASSETS[b.dataset.edu];$$('[data-edu]').forEach(el=>el.classList.toggle('selected',el===b));return;}if(b.dataset.lang)setLanguage(b.dataset.lang);
});
$('#detail-prev').addEventListener('click',()=>{detailIndex=(detailIndex-1+detailGroup.length)%detailGroup.length;detail(detailGroup[detailIndex],true);});
$('#detail-next').addEventListener('click',()=>{detailIndex=(detailIndex+1)%detailGroup.length;detail(detailGroup[detailIndex],true);});
$$('dialog').forEach(d=>{
  d.addEventListener('cancel',e=>{e.preventDefault();returnFromDialog();});
  d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)returnFromDialog();}});
});
const searchItems=[...scenes.map((s,i)=>({title:s.dataset.title,category:'首页章节',go:i})),...museums.map(([a,t])=>({title:t,category:'馆群',asset:a})),...posters.map(([a,t])=>({title:t,category:'展览',asset:a})),...artifacts.map(([a,t])=>({title:t,category:'馆藏',asset:a}))];
function renderSearch(query){const box=$('#search-results');box.innerHTML='';const q=query.trim().toLowerCase();const found=searchItems.filter(x=>!q||x.title.toLowerCase().includes(q)).slice(0,q?30:9);found.forEach(x=>{const b=document.createElement('button');b.className='search-result';const t=document.createElement('span');t.textContent=x.title;const c=document.createElement('small');c.textContent=x.category;b.append(t,c);if(x.asset)b.dataset.detail=x.asset;else b.dataset.go=x.go;box.append(b);});if(!found.length){const p=document.createElement('p');p.textContent='没有找到相关内容。试试“馆群”“展览”或“文物”。';box.append(p);}}
$('#search-input').addEventListener('input',e=>renderSearch(e.target.value));
window.addEventListener('hashchange',()=>{const i=scenes.findIndex(s=>s.id===location.hash.slice(1));if(i>=0&&i!==scene)go(i);});
window.addEventListener('resize',()=>{artifactEngine?.resize?.();queueArtifactPlacement();});
document.addEventListener('visibilitychange', queueArtifactPlacement);
$$('dialog').forEach(d => new MutationObserver(queueArtifactPlacement).observe(d, {attributes:true, attributeFilter:['open']}));
const digitalStage = $('#digital');
const inspectButton = document.createElement('button');
inspectButton.type = 'button';
inspectButton.className = 'object-lens';
inspectButton.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="13.5" cy="13.5" r="8.1"/><path d="m19.5 19.5 7 7M10 13.5h7"/><path class="lens-plus" d="M13.5 10v7"/></svg>';
inspectButton.hidden = true;
digitalStage.append(inspectButton);
function inspectionAvailable() {
  return scene === artifactSceneIndex() && artifactStep === 3 && !motion && !!artifactEngine?.setDetailView;
}
function syncInspection() {
  const label = language === 'en' ? (detailView ? 'View the whole vessel' : 'Examine the rim and glaze') :
    (detailView ? '查看器物全貌' : '观察口沿与釉面');
  inspectButton.hidden = !inspectionAvailable();
  inspectButton.title = label;
  inspectButton.setAttribute('aria-label', label);
  inspectButton.setAttribute('aria-pressed', String(detailView));
}
function setDetailView(on) {
  if (detailView !== on) {
    detailView = on;
    artifactEngine?.setDetailView?.(on);
  }
  syncInspection();
}
inspectButton.addEventListener('click', () => setDetailView(!detailView));
let orbitDrag = null;
digitalStage.addEventListener('pointerdown', e => {
  if (!inspectionAvailable() || !e.isPrimary || e.button !== 0 || e.target.closest('button')) return;
  orbitDrag = {id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,kind:e.pointerType,active:false};
});
digitalStage.addEventListener('pointermove', e => {
  if (!orbitDrag || e.pointerId !== orbitDrag.id) return;
  if (!inspectionAvailable()) { orbitDrag = null; return; }
  const dx = e.clientX-orbitDrag.x, dy = e.clientY-orbitDrag.y;
  if (!orbitDrag.active) {
    if (orbitDrag.kind === 'touch') {
      // The first direction chooses the action. A direct vertical swipe remains
      // a stage change; after a horizontal orbit begins both axes are available.
      if (Math.abs(dy)>7 && Math.abs(dy)>Math.abs(dx)*1.18) { orbitDrag=null; return; }
      if (Math.abs(dx)<8 || Math.abs(dx)<=Math.abs(dy)*1.18) return;
    } else if (Math.hypot(dx,dy)<5) return;
    orbitDrag.active = true;
    digitalStage.setPointerCapture(e.pointerId);
  }
  if (e.cancelable) e.preventDefault();
  const gain = Math.PI / Math.max(220, Math.min(innerWidth, innerHeight)*.72);
  const yaw = (e.clientX - orbitDrag.lastX)*gain;
  const pitch = -(e.clientY - orbitDrag.lastY)*gain*.72;
  orbitDrag.lastX = e.clientX; orbitDrag.lastY = e.clientY;
  artifactEngine?.orbitBy?.(yaw,pitch);
});
function endOrbit(e) { if (orbitDrag?.id === e.pointerId) orbitDrag = null; }
window.addEventListener('pointerup', endOrbit);
window.addEventListener('pointercancel', endOrbit);
digitalStage.addEventListener('lostpointercapture', endOrbit);
document.addEventListener('keydown', e => {
  if (!inspectionAvailable() || $('dialog[open]')) return;
  if (e.key==='ArrowLeft'||e.key==='ArrowRight') {
    e.preventDefault();
    const direction=e.key==='ArrowLeft'?-1:1;
    if(e.shiftKey) artifactEngine.orbitBy?.(0,direction*.10);
    else artifactEngine.orbitBy?.(direction*.15,0);
  }
});

function mountStageInscriptions() {
  const lines = [
    {id:'cloud', enter:[-.18,-.018], exit:[.37,.50],
     zh:['花口深腹','口沿起伏如花瓣，器腹向下收拢，落在一圈矮足上。'],
     en:['A petalled rim','The scalloped lip opens above a deep body that tapers to a low foot.']},
    {id:'rim', enter:[.44,.60], exit:[.724,.782],
     zh:['器壁浮饰','浮饰沿外壁向上翻卷，圆润的末端在侧光下投出浅影。'],
     en:['Relief in profile','Curled reliefs rise from the vessel wall. In side light, their rounded tips cast small shadows.']},
    {id:'glaze', enter:[.742,.803], exit:[.963,.999],
     zh:['青釉开片','淡青釉面上，褐色细纹交织成片。'],
     en:['Crackled glaze','Fine brown lines trace a network across the pale green glaze.']}
  ];
  const root=document.createElement('div');
  root.className='artifact-inscription';root.hidden=true;root.setAttribute('role','region');
  const canvas=document.createElement('canvas');
  canvas.className='inscription-dust';canvas.setAttribute('aria-hidden','true');
  const cues=lines.map(line=>{
    const block=document.createElement('div'),title=document.createElement('h2'),body=document.createElement('p');
    block.className='inscription-cue';block.dataset.cue=line.id;block.setAttribute('aria-hidden','true');
    block.append(title,body);root.append(block);
    return {...line,element:title,body,block,origin:{x:0,y:0}};
  });
  root.append(canvas);document.body.append(root);
  const dust=window.mountInscriptionDust?.(canvas);
  const motionPref=matchMedia('(prefers-reduced-motion: reduce)');
  let active=false, lang='', introFrame=0, started=null, lastP=0, shown=null, needsLayout=true;
  const smooth = (a,b,x) => {const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
  function setLanguage() {
    lang=language;
    root.setAttribute('aria-label',lang==='en'?'About the digital object':'数字文物解读');
    for(const cue of cues){[cue.element.textContent,cue.body.textContent]=cue[lang==='en'?'en':'zh'];}
    needsLayout=true;
  }
  function measure() {
    const w=root.clientWidth,h=root.clientHeight,wide=w>=540 && w/h>=1.2;
    const origins=wide?[[.53,.52],[.55,.40],[.48,.44]]:[[.48,.44],[.54,.57],[.55,.49]];
    cues.forEach((cue,i)=>{cue.origin.x=origins[i][0]*w;cue.origin.y=origins[i][1]*h;});
    dust?.invalidate();needsLayout=false;
  }
  function paint(realP) {
    if (lang!==language) setLanguage();
    if (!active || document.hidden) return;
    const offset=started===null ? 0 : -.18*(1-smooth(0,630,performance.now()-started));
    const p=realP+offset;
    lastP=p;
    if(realP>=.99999) {
      root.hidden=true;shown=null;dust?.clear();return;
    }
    if(root.hidden){root.hidden=false;needsLayout=true;}
    if(needsLayout)measure();
    let best=.02;shown=null;
    for(const cue of cues) {
      const [a,b]=cue.enter,[c,d]=cue.exit;
      const ink=smooth(a+(b-a)*.54,b,p)*(1-smooth(c,c+(d-c)*.57,p));
      const copy=smooth(a+(b-a)*.62,b,p)*(1-smooth(c,c+(d-c)*.55,p));
      cue.element.style.opacity=String(ink);
      cue.body.style.opacity=String(copy);
      if(ink>best){best=ink;shown=cue.id;}
    }
    for(const cue of cues)cue.block.setAttribute('aria-hidden',String(cue.id!==shown));
    dust?.render(p,cues,motionPref.matches);
  }
  function finishEntry(){if(introFrame)cancelAnimationFrame(introFrame);introFrame=0;started=null;}
  function activate() {
    finishEntry();active=scene===artifactSceneIndex();shown=null;
    if (!active){root.hidden=true;dust?.clear();return;}
    if(artifactJourney===0 && !motionPref.matches && !document.hidden){
      started=performance.now();
      function intro(now){
        if(now-started>=630){introFrame=0;started=null;paint(progress);return;}
        if(!motion)paint(progress);introFrame=requestAnimationFrame(intro);
      }
      introFrame=requestAnimationFrame(intro);
    }
    paint(progress);
  }
  function invalidate(){needsLayout=true;paint(progress);}
  new MutationObserver(invalidate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  window.addEventListener('museum:scenechange',activate);
  window.addEventListener('resize',invalidate);
  document.fonts?.ready.then(invalidate);
  document.addEventListener('visibilitychange',()=>{finishEntry();if(!document.hidden)invalidate();});
  motionPref.addEventListener?.('change',()=>{finishEntry();invalidate();});
  return {
    paint,invalidate,
    status:()=>({active:active&&!root.hidden,cue:shown,progress:lastP,dust:dust?.getStatus()||null})
  };
}
const stageInscriptions=mountStageInscriptions();

initArtifact();updateChrome();const start=scenes.findIndex(s=>s.id===location.hash.slice(1));if(start>0)go(start);
window.previewState=()=>({scene,progress,artifactJourney,inscription:stageInscriptions.status(),artifactPhase:artifactNames[artifactStep],artifactAnimating:!!artifactAnimation,artifactHoldRemaining:0,artifactTarget:motion?artifactNames[motion.target]:null,artifactQueued:motion?.queued!=null?artifactNames[motion.queued]:null,artifactTransfer:clamp((artifactJourney-ARTIFACT_TRANSFER_START)/(ARTIFACT_EXIT-ARTIFACT_TRANSFER_START)),activeScene:scenes[scene].id,mapView,language,engine:artifactEngine?.getStatus?.()||null,dialog:$('dialog[open]')?.id||null});

