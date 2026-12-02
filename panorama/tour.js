(() => {
  'use strict';
  // All six photographs are full 2:1 panoramas from the new museum building.
  // Angles are local to each photograph; they are not geographical bearings.
  const stops = [
    {id:'entry', title:'入馆廊道', floor:'新馆 · 室外', yaw:-13, pitch:1, spot:[-15,8], subject:'石拱门', note:'沿石拱门的轮廓向上看，再透过门洞望向庭院。回转视角，可以看到廊道另一侧的山墙。'},
    {id:'lobby', title:'一层大厅', floor:'新馆 · 一层', yaw:1, pitch:0, spot:[18,1], subject:'展板与展柜', note:'墙面图文与下方的展柜上下相接。拖动视角，可以沿柜面观察展陈的先后关系。'},
    {id:'lower', title:'负一层展厅', floor:'新馆 · 负一层', yaw:7, pitch:0, spot:[24,0], subject:'展柜通道', note:'通道两侧的独立展柜与顶部照明形成明暗变化。从这里转身，可查看这一展厅的另一侧。'},
    {id:'gallery', title:'一层展厅', floor:'新馆 · 一层', yaw:0, pitch:0, spot:[-8,6], subject:'匾额陈列', note:'展墙中央的匾额置于独立展柜内。放大画面，可以观察文字的笔画和匾额边框。'},
    {id:'upper', title:'二层展厅', floor:'新馆 · 二层', yaw:-5, pitch:0, spot:[-7,0], subject:'拱形展陈', note:'拱形展陈位于展厅中央。环视一周，可以比较中央展台与四周展墙的观看距离。'},
    {id:'terrace', title:'二层观景廊', floor:'新馆 · 二层', yaw:14, pitch:0, spot:[22,2], subject:'窗外山景', note:'透过落地窗可以看到馆外树木与山体。转向走廊一侧，能够看到连续窗框形成的节奏。'}
  ];
  const faces = ['front','right','back','left','up','down'];
  const $ = selector => document.querySelector(selector);
  const stage=$('.stage'), spot=$('.spot'), note=$('#annotation'), viewer=$('.viewer');
  const load=$('.load-state'), retry=$('#retry'), nav=$('#scenes'), prev=$('#prev'), next=$('#next');
  const clamp=(v,min,max)=>Math.max(min,Math.min(max,v)), rad=d=>d*Math.PI/180;
  const indexFromHash=()=>Math.max(0,stops.findIndex(s=>'#'+s.id===location.hash));
  const state={index:-1, wanted:0, yaw:0,pitch:0,fov:68, request:0,frame:0,loading:false};
  const pointers=new Map();
  const renderer=createTourRenderer(stage);
  let pendingImages=[];
  for(const stop of stops){
    const link=document.createElement('a'), image=document.createElement('img'), label=document.createElement('span');
    link.className='station';link.href='#'+stop.id;link.dataset.id=stop.id;
    image.src='scenes/'+stop.id+'/thumb.webp';image.alt='';image.draggable=false;
    label.textContent=stop.title;link.append(image,label);nav.append(link);
  }
  function closeNote(){
    note.hidden=true;spot.setAttribute('aria-expanded','false');
  }
  function paint(){
    state.frame=0;
    if(state.index<0)return;
    const w=stage.clientWidth,h=stage.clientHeight;
    if(!w||!h)return;
    const f=(h/2)/Math.tan(rad(state.fov/2));
    renderer.draw(state.yaw,state.pitch,state.fov);
    const [bearing,elev]=stops[state.index].spot;
    const lon=rad(bearing-state.yaw),lat=rad(elev),p=rad(state.pitch);
    const x=Math.sin(lon)*Math.cos(lat), y=-Math.sin(lat), z=-Math.cos(lon)*Math.cos(lat);
    const depth=-(z*Math.cos(p)+y*Math.sin(p));
    const sx=w/2+x*f/depth,sy=h/2+(y*Math.cos(p)-z*Math.sin(p))*f/depth;
    spot.hidden=state.loading||depth<.05||sx<62||sx>w-62||sy<85||sy>h-95;
    if(!spot.hidden)spot.style.transform='translate('+sx.toFixed(1)+'px,'+sy.toFixed(1)+'px) translate(-50%,-50%)';
  }
  function schedule(){if(!state.frame)state.frame=requestAnimationFrame(paint);}
  function reset(){
    if(state.index<0)return;
    const stop=stops[state.index];
    state.yaw=stop.yaw;state.pitch=stop.pitch;state.fov=68;schedule();updateZoom();
  }
  function updateZoom(){
    $('#zoom-in').disabled=state.fov<=36;
    $('#zoom-out').disabled=state.fov>=98;
  }
  function zoom(fov){state.fov=clamp(fov,36,98);schedule();updateZoom();}
  function pointView(yaw,pitch){state.yaw=((yaw+180)%360+360)%360-180;state.pitch=clamp(pitch,-90,90);schedule();}
  function updateStop(){
    const s=stops[state.index];
    $('#scene-title').textContent=s.title;$('#scene-position').textContent=s.floor;
    $('#ordinal').textContent=(state.index+1)+' / '+stops.length;
    prev.disabled=state.index===0;next.disabled=state.index===stops.length-1;
    spot.querySelector('span').textContent=s.subject;spot.setAttribute('aria-label','查看现场看点：'+s.subject);
    note.querySelector('h3').textContent=s.subject;note.querySelector('p').textContent=s.note;
    for(const a of nav.children){
      if(a.dataset.id===s.id){
        a.setAttribute('aria-current','location');
        if(nav.scrollWidth>nav.clientWidth){
          nav.scrollLeft+=a.getBoundingClientRect().left-nav.getBoundingClientRect().left-(nav.clientWidth-a.offsetWidth)/2;
        }
      }else a.removeAttribute('aria-current');
    }
    document.title=s.title+' · 新馆全景漫游｜庐山博物馆';
  }
  async function go(index,updateHash=true){
    if(index<0||index>=stops.length)return;
    if(state.loading && state.wanted===index)return;
    if(!state.loading&&state.index===index&&retry.hidden)return;
    const token=++state.request,s=stops[index];state.wanted=index;state.loading=true;
    for(const image of pendingImages)image.removeAttribute('src');
    pendingImages=[];closeNote();spot.hidden=true;
    stage.setAttribute('aria-busy','true');load.hidden=false;retry.hidden=true;
    load.querySelector('p').textContent='正在打开'+s.title+'…';
    if(state.index===-1)stage.style.backgroundImage='url("scenes/'+s.id+'/thumb.webp")';
    try{
      const images=await Promise.all(faces.map(async face=>{
        const img=new Image();pendingImages.push(img);img.className='face '+face;img.draggable=false;img.alt='';
        await new Promise((ok,fail)=>{img.onload=ok;img.onerror=fail;img.src='scenes/'+s.id+'/'+face+'.webp';});
        if(img.decode)await img.decode();
        return img;
      }));
      if(token!==state.request)return;
      pendingImages=[];state.index=index;state.loading=false;
      renderer.setImages(images);stage.style.backgroundImage='none';
      updateStop();reset();load.hidden=true;stage.removeAttribute('aria-busy');
      if(updateHash&&location.hash!=='#'+s.id){
        try{history.replaceState(null,'','#'+s.id);}catch{location.replace('#'+s.id);}
      }
    }catch{
      if(token!==state.request)return;
      pendingImages=[];state.loading=false;stage.removeAttribute('aria-busy');
      load.querySelector('p').textContent=s.title+'暂时无法载入';retry.hidden=false;schedule();
    }
  }
  nav.addEventListener('click',e=>{
    const a=e.target.closest('.station');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;
    e.preventDefault();go(stops.findIndex(s=>s.id===a.dataset.id));
  });
  prev.addEventListener('click',()=>go(state.index-1));next.addEventListener('click',()=>go(state.index+1));
  retry.addEventListener('click',()=>go(state.wanted));
  window.addEventListener('hashchange',()=>go(indexFromHash(),false));
  spot.addEventListener('click',()=>{note.hidden=!note.hidden;spot.setAttribute('aria-expanded',String(!note.hidden));});
  $('.close-note').addEventListener('click',()=>{closeNote();if(!spot.hidden)spot.focus();});
  $('#zoom-in').addEventListener('click',()=>zoom(state.fov-10));$('#zoom-out').addEventListener('click',()=>zoom(state.fov+10));
  $('#reset').addEventListener('click',()=>{closeNote();reset();});
  const fullscreen=$('#fullscreen');
  fullscreen.hidden=!document.fullscreenEnabled;
  fullscreen.addEventListener('click',async()=>{
    try{if(document.fullscreenElement)await document.exitFullscreen();else await viewer.requestFullscreen();}catch{fullscreen.hidden=true;}
  });
  document.addEventListener('fullscreenchange',()=>{const active=!!document.fullscreenElement;fullscreen.textContent=active?'退出全屏':'全屏';fullscreen.setAttribute('aria-pressed',String(active));schedule();});
  stage.addEventListener('pointerdown',e=>{
    if(state.index<0||e.button>0||e.target.closest('button'))return;
    e.preventDefault();stage.focus({preventScroll:true});stage.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,[e.clientX,e.clientY]);stage.classList.add('dragging');
  });
  stage.addEventListener('pointermove',e=>{
    const last=pointers.get(e.pointerId);if(!last)return;
    const point=[e.clientX,e.clientY];
    if(pointers.size===2){
      const other=[...pointers].find(([id])=>id!==e.pointerId)[1];
      const old=Math.hypot(last[0]-other[0],last[1]-other[1]),now=Math.hypot(point[0]-other[0],point[1]-other[1]);
      if(old>5&&now>5)zoom(2*Math.atan(Math.tan(rad(state.fov/2))*old/now)*180/Math.PI);
    }else if(pointers.size===1){
      const rate=state.fov/Math.max(220,stage.clientHeight)*1.2;
      pointView(state.yaw-(point[0]-last[0])*rate,state.pitch+(point[1]-last[1])*rate);
    }
    pointers.set(e.pointerId,point);
  });
  const end=e=>{pointers.delete(e.pointerId);if(!pointers.size)stage.classList.remove('dragging');};
  for(const event of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(event,end);
  stage.addEventListener('wheel',e=>{if(state.index<0)return;e.preventDefault();zoom(state.fov+clamp(e.deltaY,-150,150)*.085);},{passive:false});
  stage.addEventListener('keydown',e=>{
    if(e.target!==stage )return;
    if(['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.key)){
      e.preventDefault();pointView(state.yaw+(e.key==='ArrowRight'?8:e.key==='ArrowLeft'?-8:0),state.pitch+(e.key==='ArrowUp'?6:e.key==='ArrowDown'?-6:0));
    }else if(['+','=','-','_','Home'].includes(e.key)){e.preventDefault();if(e.key==='Home')reset();else zoom(state.fov+(['-','_'].includes(e.key)?7:-7));}
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!note.hidden){closeNote();if(!spot.hidden)spot.focus();}});
  new ResizeObserver(schedule).observe(stage);
  $('#return-link').addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||!document.referrer)return;
    try{
      const from=new URL(document.referrer), home=new URL('../index.html',location.href);
      if(from.origin===home.origin && [home.pathname,home.pathname.replace(/index\.html$/,'')].includes(from.pathname) && history.length>1){e.preventDefault();history.back();}
    }catch{}
  });
  go(indexFromHash(),false);
})();
