(() => {
  'use strict';
  const panorama = 'https://www.720yun.com/vr/1c7jesyfuf8';
  const directorySource = 'https://www.lushan.gov.cn/bmxzxxgk/bumeng/whgdxwcbj/fdzdgknr_195359/ggwh/202507/t20250730_6983718.html';
  const areas = {hill:['牯岭与东谷','Guling and the East Valley'],lake:['芦林湖','Lulin Lake'],foot:['山麓及城区','Foothills and city']};
  const photos = 'assets/venues/';
  // OSM node references identify the named venue itself (not a bus stop or interpretive sign).
  // Main museum uses the footprint registered in visitor-map.js. Address-only venues are searchable.
  const records = [
    ['main','hill','庐山博物馆新馆','Lushan Museum · New Building','中八路6号','6 Zhongba Road','穿过庭院，在新馆序厅开始参观。馆区模型可以切换平面与立体视角。','Begin your visit in the courtyard and entrance gallery. Explore the museum buildings in plan or in 3D.','main',[115.97344964,29.56107882]],
    ['city','foot','庐山市博物馆','Lushan City Museum','南康镇紫阳路','Ziyang Road, Nankang','在庐山市城区，通过地方历史与文物陈列了解庐山山南。','Discover the history of the southern foothills in the city museum.','assets/images/museum-lushan.webp'],
    ['guizong','foot','归宗展厅','Guizong Exhibition Hall','归宗景区 · 归云境','Guiyunjing, Guizong scenic area','环形展厅沿墙布展，参观前可按归宗景区名称查询交通。','The exhibition follows a circular gallery. Look up the Guizong scenic area when planning your journey.','assets/images/museum-guiyun.webp'],
    ['old','lake','庐山博物馆旧馆','Former Lushan Museum','芦林路1号 · 芦林一号','1 Lulin Road, Lulin No. 1','芦林湖畔的旧馆藏在林间，可从步道观察庭院和石砌馆舍。','On the shore of Lulin Lake, a wooded approach leads to the stone buildings of the former museum.','old',[115.9727981,29.5532256],12870420535],
    ['meilu','hill','美庐别墅','Meilu Villa','河东路180号','180 Hedong Road','循林荫路到别墅外，观察石墙、临院门廊与山地庭园。','Follow the tree-lined approach to see the stone facade, veranda and hillside garden.','meilu',[115.9790709,29.5672321],2726641690],
    ['zhou','hill','周恩来纪念室','Zhou Enlai Memorial Room','河西路442号','442 Hexi Road','从临路的石阶接近纪念室，馆舍与庭院共同保留了山居尺度。','Stone steps connect the street with this memorial and its garden.','zhou',[115.9781647,29.5676739],12870420538],
    ['stones','hill','庐山石刻博物馆','Lushan Stone Carvings Museum','河西路29号','29 Hexi Road','庐山文博苑专题场馆，展示山中题刻及其文化。','A gallery in the museum quarter dedicated to inscriptions carved into Lushan’s rocks.','stones'],
    ['geology','hill','庐山地质博物馆','Lushan Geology Museum','河西路29号附房','Annex, 29 Hexi Road','在河西路的地质专题场馆，了解庐山岩石与山地景观。','Visit the geology gallery on Hexi Road to explore the rocks and landforms of Lushan.','geology'],
    ['poetry','hill','庐山诗词博物馆','Lushan Poetry Museum','河西路25号附房','Annex, 25 Hexi Road','文博苑的诗词专题场馆，从历代诗文走近庐山。','An introduction to Lushan through the poetry and writing it inspired.','poetry'],
    ['religion','hill','庐山宗教文化博物馆','Lushan Museum of Religious Culture','河西路25号','25 Hexi Road','在文博苑的宗教文化专题场馆，了解庐山的宗教传统。','Explore Lushan’s religious traditions in a historic building in the museum quarter.','religion'],
    ['villa','hill','庐山别墅博物馆','Lushan Villa Museum','牯岭 · 李德立别墅','Little’s Villa, Guling','从路旁可观察木构山墙和树木掩映的屋顶。','From the street, look for the timber gable and the roof among the trees.','villa',[115.9843882,29.5672099],12870420578],
    ['songmen','hill','松门别墅','Songmen Villa','河南路602号','602 Henan Road','沿庭园步道可以看到红色立面、台阶与临山回廊。','A garden path leads past the red facade, stone steps and hillside veranda.','songmen',[115.9729245,29.5672657],12870420564],
    ['xiufeng','foot','秀峰石刻专题馆','Xiufeng Stone Carvings Gallery','庐山市秀峰景区内','Xiufeng scenic area, Lushan City','庐山市博物馆的石刻专题馆，结合游览秀峰阅读山石题刻。','A specialist gallery of Lushan City Museum, within the Xiufeng scenic area.','assets/images/museum-xiufeng.webp']
  ];
  const venues = records.map(([id,area,zh,en,street,address,note,description,photo,point,osm])=>({id,area,zh,en,street,address,note,description,photo,point,osm}));
  function keywords(v){
    return [v.street,v.address,...areas[v.area],v.id==='guizong'?'归宗馆 归云境分馆 Guiyunjing':''].filter(Boolean).join(' ');
  }
  window.getMuseumVenueSearchItems=()=>venues.map(v=>({id:v.id,zh:v.zh,en:v.en,keywords:keywords(v)}));
  const streets = [['中八路',529,733],['河西路',395,776],['河东路',723,465],['河南路',534,425],['中四路',627,645]];
  const maps = new WeakMap();
  let enginePromise,previousRoot;
  function loadAtlas() {
    if(window.mountVisitorMap)return Promise.resolve();
    if(!enginePromise)enginePromise=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src='assets/js/visitor-map.js';
      script.onload=resolve;
      script.onerror=()=>{enginePromise=null;script.remove();reject(new Error('map'));};
      document.head.append(script);
    });
    return enginePromise;
  }
  const escape = s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const external = (url,text,cls='')=>'<a class="'+cls+'" href="'+escape(url)+'" target="_blank" rel="noopener noreferrer">'+text+' <span aria-hidden="true">↗</span></a>';
  function imageFor(v,kind='card') {
    const derived=!v.photo.includes('/');
    const path=derived?photos+v.photo+'.webp':v.photo;
    const caption=v.id==='guizong'?'展厅内景':'馆址实景';
    const label=document.documentElement.lang==='en'?(v.en+(v.id==='guizong'?' interior':' exterior')):(v.zh+' · '+caption);
    const sizes=kind==='card'?'(max-width:620px) 46vw, (max-width:960px) 46vw, 32vw':'(max-width:680px) 90vw, 380px';
    return '<img src="'+path+'" '+(derived?'srcset="'+photos+v.photo+'-480.webp 480w, '+path+' 1120w" sizes="'+sizes+'" ':'')+'width="'+(derived?1120:364)+'" height="'+(derived?748:242)+'" alt="'+escape(label)+'" decoding="async" loading="'+(kind==='card'?'lazy':'eager')+'">';
  }
  function directions(v) {
    if(v.point)return 'https://uri.amap.com/marker?position='+v.point.join(',')+'&coordinate=wgs84&name='+encodeURIComponent(v.zh);
    const query=v.id==='guizong'?'庐山归云境':v.zh;
    return 'https://uri.amap.com/search?keyword='+encodeURIComponent(query)+'&city='+encodeURIComponent('庐山市')+'&view=map';
  }
  const projected = ([lon,lat])=>[(lon-115.96)*38500,(29.578-lat)*44300];
  function mountDistribution(el,english,select) {
    const text=(a,b)=>english?b:a;
    el.tabIndex=0;el.setAttribute('role','group');el.setAttribute('aria-label',text('山上馆址地图，方向键移动地图，Home 查看全图。','Hillside venue map. Arrow keys pan the map. Home fits all venues.'));
    el.innerHTML='<svg class="vd-cartography" aria-hidden="true"><image x="0" y="0" width="1360" height="1560" href="'+photos+'mountain-streets.svg"/></svg><div class="vd-streets" aria-hidden="true"></div><div class="vd-pins"></div><div class="vd-map-scale"><button type="button" data-zoom="1" aria-label="'+text('放大地图','Zoom in')+'">＋</button><button type="button" data-zoom="-1" aria-label="'+text('缩小地图','Zoom out')+'">−</button><button type="button" data-zoom="0">'+text('全图','Fit map')+'</button></div><span class="vd-north" aria-label="'+text('北','North')+'">↑ N</span><div class="vd-osm">'+external('https://www.openstreetmap.org/copyright','© OpenStreetMap')+'</div>';
    const svg=el.querySelector('svg'),pinbox=el.querySelector('.vd-pins'),streetbox=el.querySelector('.vd-streets');
    const points=venues.filter(v=>v.point).map(v=>{
      const btn=document.createElement('button');btn.type='button';btn.className='vd-pin';btn.dataset.place=v.id;
      btn.setAttribute('aria-label',english?v.en:v.zh);
      const tag=document.createElement('span');tag.textContent=english?v.en:v.zh;btn.append(tag);pinbox.append(btn);
      btn.addEventListener('click',()=>select(v.id,false));
      return {v,btn,p:projected(v.point)};
    });
    const lettering=streets.map(([name,x,y])=>{
      const span=document.createElement('span');span.textContent=name;streetbox.append(span);return {span,x,y};
    });
    const full=[(Math.min(...points.map(x=>x.p[0]))+Math.max(...points.map(x=>x.p[0])))/2,(Math.min(...points.map(x=>x.p[1]))+Math.max(...points.map(x=>x.p[1])))/2];
    let center=full.slice(),zoom=1,k=1,selected='main';
    function draw(){
      const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;
      const spreadX=Math.max(...points.map(x=>x.p[0]))-Math.min(...points.map(x=>x.p[0]));
      const spreadY=Math.max(...points.map(x=>x.p[1]))-Math.min(...points.map(x=>x.p[1]));
      k=zoom*Math.min((w-Math.min(155,w*.33))/spreadX,(h-138)/spreadY);
      const x0=center[0]-w/2/k,y0=center[1]-(h/2-15)/k;
      svg.setAttribute('viewBox',[x0,y0,w/k,h/k].join(' '));
      const pos=(node,x,y)=>{node.style.left=(x-x0)*k+'px';node.style.top=(y-y0)*k+'px';};
      const labels=[];
      for(const item of points){
        if(!item.width){item.width=item.btn.firstElementChild.offsetWidth;item.height=item.btn.firstElementChild.offsetHeight;}
      }
      for(const item of lettering){if(!item.width)item.width=item.span.offsetWidth;}
      for(const {v,btn,p,width,height} of points){
        pos(btn,...p);btn.setAttribute('aria-pressed',String(v.id===selected));
        btn.classList.toggle('vd-main-pin',v.id==='main');
        const px=(p[0]-x0)*k,py=(p[1]-y0)*k;
        const left=v.id==='zhou'||v.id==='songmen'?px-width/2:v.id==='villa'?px-4-width:px+9;
        const top=v.id==='zhou'||v.id==='songmen'?py-8-height:v.id==='villa'?py+6:py-14;
        labels.push([left-4,top-3,left+width+4,top+height+3],[px-10,py-10,px+10,py+10]);
      }
      for(const {span,x,y,width} of lettering){
        const px=(x-x0)*k,py=(y-y0)*k;
        const offset=[[0,0],[0,16],[0,-17],[10,21],[-15,19]].find(([dx,dy])=>{
          const left=px+dx,top=py+dy;
          return !labels.some(([a,b,c,d])=>left<c&&left+width>a&&top<d&&top+15>b);
        });
        span.style.visibility=offset?'visible':'hidden';
        if(offset){span.style.left=(px+offset[0])+'px';span.style.top=(py+offset[1])+'px';labels.push([px+offset[0],py+offset[1],px+offset[0]+width,py+offset[1]+15]);}
      }
      el.querySelector('[data-zoom="1"]').disabled=zoom>=3;
      el.querySelector('[data-zoom="-1"]').disabled=zoom<=.8;
    }
    el.querySelector('.vd-map-scale').addEventListener('click',e=>{
      const n=e.target.closest('[data-zoom]');if(!n)return;
      const step=Number(n.dataset.zoom);
      if(!step){center=full.slice();zoom=1;}else zoom=Math.min(3,Math.max(.8,zoom*(step>0?1.35:1/1.35)));
      draw();
    });
    el.addEventListener('keydown',e=>{
      if(e.target!==el)return;
      const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
      if(delta){center=[Math.max(80,Math.min(1290,center[0]+delta[0]*48/k)),Math.max(80,Math.min(1470,center[1]+delta[1]*48/k))];}
      else if(e.key==='Home'){center=full.slice();zoom=1;}
      else return;
      e.preventDefault();draw();
    });
    let drag;
    el.addEventListener('pointerdown',e=>{if(e.target.closest('a,button')||e.button!==0)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,c:center.slice(),active:false};});
    el.addEventListener('pointermove',e=>{
      if(!drag||e.pointerId!==drag.id)return;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(!drag.active){if(e.pointerType==='touch'&&Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>7){drag=null;return;}if(Math.hypot(dx,dy)<6)return;el.setPointerCapture(e.pointerId);drag.active=true;}
      center=[Math.max(80,Math.min(1290,drag.c[0]-dx/k)),Math.max(80,Math.min(1470,drag.c[1]-dy/k))];draw();
    });
    for(const event of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(event,()=>{drag=null;});
    const observer=new ResizeObserver(draw);observer.observe(el);draw();
    return {select(id,focus){selected=id;const item=points.find(p=>p.v.id===id);if(focus&&item){center=item.p.slice();zoom=1.65;}else if(!item){center=full.slice();zoom=1;}draw();},resize:draw,dispose:()=>observer.disconnect()};
  }
  window.renderMuseumVenues=function(root,view='venues') {
    if(previousRoot&&previousRoot!==root&&!previousRoot.isConnected)maps.get(previousRoot)?.();
    maps.get(root)?.();
    const english=document.documentElement.lang.toLowerCase().startsWith('en');
    const text=(zh,en)=>english?en:zh;
    const initial=new URLSearchParams(location.search).get('venue');
    const embedded=root.id==='about-venues',mapFirst=view==='map'||venues.some(v=>v.id===initial);
    const titleTag=embedded?'h2':'h1', sectionTag=embedded?'h3':'h2', placeTag=embedded?'h4':'h3';
    const title=view==='map'?text('馆区地图','Museum map'):text('馆群导览','Museum venues');
    const section=document.createElement('div');
    section.className='venue-directory'+(embedded?' vd-embedded':'');
    let selected=venues.find(v=>v.id===initial)||venues[0], group='all', mode='', lastCard, controller, proximity, removed=false, atlasGeneration=0;
    const linkTo=(view,label)=>'<a href="pages.html?view='+view+'">'+label+' <span aria-hidden="true">↗</span></a>';
    const head='<div class="vd-head"><div><'+titleTag+'>'+title+'</'+titleTag+'><p>'+text('从牯岭街区、芦林湖畔到山麓，查找馆址与到馆路线。','Find museum buildings in Guling, by Lulin Lake and in the foothills.')+'</p></div><nav aria-label="'+text('馆区服务','Museum services')+'">'+linkTo(mapFirst?'venues':'map',mapFirst?text('场馆一览','Venue directory'):text('打开馆区地图','Open museum map'))+external(panorama,text('庐山博物馆 · 720 云全景','Lushan Museum · 720yun panorama'),'vd-tour-link')+'</nav></div>';
    const atlas='<section class="vd-map-section" aria-label="'+text('地图与馆址','Map and location')+'"><div class="vd-bar"><'+sectionTag+' tabindex="-1">'+text('地图导览','Map guide')+'</'+sectionTag+'><div class="vd-modes" role="group" aria-label="'+text('选择地图','Choose map')+'"><button type="button" data-mode="area">'+text('山上馆址','Hillside venues')+'</button><button type="button" data-mode="2d">'+text('主馆平面','Main site · 2D')+'</button><button type="button" data-mode="3d">'+text('主馆立体','Main site · 3D')+'</button></div></div><div class="vd-spread"><div class="vd-map-surface"><div class="vd-distribution"></div><div class="vd-atlas" hidden></div><div class="vd-map-busy" role="status" hidden></div></div><article class="vd-current" aria-live="polite"></article></div></section>';
    const catalog='<section class="vd-catalog" aria-label="'+text('查找场馆','Find a venue')+'"><div class="vd-bar"><'+sectionTag+'>'+text('场馆一览','Venue directory')+'</'+sectionTag+'><label class="vd-search"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8" cy="8" r="5.6"/><path d="m12.2 12.2 5 5"/></svg><input type="search" aria-label="'+text('按馆名或地址搜索','Search by name or address')+'" placeholder="'+text('搜索馆名或地址','Search name or address')+'"></label></div><div class="vd-filter" role="group" aria-label="'+text('按区域筛选','Filter by area')+'">'+Object.entries({all:['全部','All areas'],...areas}).map(([id,n])=>'<button type="button" data-area="'+id+'" aria-pressed="'+(id==='all')+'">'+n[english?1:0]+'</button>').join('')+'<span class="vd-count" role="status"></span></div><div class="vd-cards"></div></section>';
    section.innerHTML=head+(mapFirst?atlas+catalog:catalog+atlas)+'<p class="vd-sources">'+text('馆址参考','Address reference')+' · '+external(directorySource,text('庐山市政府博物馆名录','Municipal museum directory'))+'</p>';
    root.replaceChildren(section);
    const q=selector=>section.querySelector(selector), distribution=q('.vd-distribution'), atlasMount=q('.vd-atlas'), busy=q('.vd-map-busy'), aside=q('.vd-current');
    const diagram=mountDistribution(distribution,english,(id,focus)=>show(id,focus,false));
    function detail(){
      const v=selected;
      aside.innerHTML=imageFor(v,'feature')+'<div><span class="vd-area">'+areas[v.area][english?1:0]+'</span><'+placeTag+'>'+text(v.zh,v.en)+'</'+placeTag+'><p class="vd-address">'+text(v.street,v.address)+'</p><p>'+text(v.note,v.description)+'</p><div class="vd-detail-actions">'+external(directions(v),text('高德地图查址','Find on Amap'),'vd-route')+(v.point?'<button type="button" data-find>'+text('定位馆址','Locate on map')+'</button>':'')+'</div></div>';
      if(!v.point)aside.querySelector('.vd-detail-actions').insertAdjacentHTML('beforebegin','<p class="vd-location-note">'+text('可使用下方地图入口按馆名与地址查询。','Search for this venue by name and address using the link below.')+'</p>');
      if(lastCard)aside.querySelector('.vd-detail-actions').insertAdjacentHTML('afterend','<button type="button" class="vd-back" data-back-to-list>'+text('返回场馆清单','Back to venue list')+'</button>');
    }
    function catalogView(){
      const query=q('input').value.trim().toLowerCase();
      const results=venues.filter(v=>(group==='all'||v.area===group)&&[v.zh,v.en,keywords(v)].join(' ').toLowerCase().includes(query));
      q('.vd-count').textContent=english?results.length+' venues':results.length+' 处场馆';
      q('.vd-cards').innerHTML=results.length?results.map(v=>'<button type="button" class="vd-card" data-venue="'+v.id+'" aria-label="'+escape(text('查看'+v.zh+'馆址','View '+v.en+' location'))+'">'+imageFor(v)+'<span class="vd-card-area">'+areas[v.area][english?1:0]+'</span><strong>'+text(v.zh,v.en)+'</strong><span class="vd-card-address">'+text(v.street,v.address)+'</span></button>').join(''):'<div class="vd-empty"><p>'+text('未找到相符的场馆。','No matching venues.')+'</p><button type="button" data-clear>'+text('清除搜索与筛选','Clear search and filters')+'</button></div>';
    }
    function setFilters(){
      section.querySelectorAll('[data-area]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.area===group)));catalogView();
    }
    function updateAtlasUI(){
      if(!controller||mode==='area')return;
      const state=controller.getState();
      section.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(state.level===4&&b.dataset.mode===state.view)));
      if(!english)return;
      const el=controller.element;
      const names=['China','Jiangxi','Jiujiang','Lushan','Lushan Museum'];
      el.querySelectorAll('[data-atlas-level]').forEach((b,i)=>b.textContent=names[i]);
      el.querySelector('.atlas-path').setAttribute('aria-label','Geographic scale');
      el.querySelector('.atlas-paint').setAttribute('aria-label','Map of the main museum site and its geographic setting');
      el.querySelector('.atlas-orbit-surface').setAttribute('aria-label','3D museum map. Drag or use the arrow keys to rotate. Home resets the view.');
      const reset=el.querySelector('[data-atlas-orbit-reset]');
      reset.textContent='Reset';reset.setAttribute('aria-label','Reset 3D view');
      if(state.level<4){
        el.querySelector('[data-atlas-next]').firstChild.nodeValue='Locate '+names[state.level+1]+' ';
        el.querySelector('[data-atlas-target-label]').textContent='Lushan Museum';
        el.querySelector('[data-atlas-target]').setAttribute('aria-label','Lushan Museum · locate '+names[state.level+1]);
      }
      const marker=el.querySelector('.atlas-venue-label strong');
      if(marker)marker.textContent='Lushan Museum';
      el.querySelector('.atlas-venue-label').setAttribute('aria-label','Find Lushan Museum on Amap (opens a new tab)');
      const directions=el.querySelector('.atlas-link-action');if(directions)directions.textContent='Directions ↗';
      const hint=el.querySelector('.atlas-orbit-hint');if(hint)hint.textContent='Drag to rotate · Pinch or scroll to zoom';
      const title=el.querySelector('[data-atlas-title]');if(title)title.textContent=names[state.level];
    }
    async function changeMap(next){
      proximity?.disconnect();
      mode=next;const generation=++atlasGeneration;
      section.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
      distribution.hidden=mode!=='area';atlasMount.hidden=mode==='area';busy.hidden=true;
      if(mode==='area'){controller?.stop();diagram.resize();return;}
      if(!controller){busy.hidden=false;busy.textContent=text('正在打开主馆地图…','Opening the main museum map…');}
      try {
        await loadAtlas();
        if(removed||generation!==atlasGeneration)return;
        if(!controller){
          controller=window.mountVisitorMap(atlasMount);
          controller.element.querySelectorAll('.atlas-venue-label,.atlas-directions').forEach(link=>link.href=directions(venues[0]));
          controller.element.addEventListener('visitormapchange',updateAtlasUI);
        }
        await controller.goToLevel(4,false);
        if(removed||generation!==atlasGeneration)return;
        controller.setView(mode,false);updateAtlasUI();busy.hidden=true;
      } catch {
        if(removed||generation!==atlasGeneration)return;
        busy.hidden=false;busy.innerHTML=text('主馆地图暂未载入。','The museum map could not load.')+' <button type="button" data-retry>'+text('重试','Retry')+'</button>';
      }
    }
    function syncLocation(){
      if(embedded)return;
      const url=new URL(location.href);url.searchParams.set('venue',selected.id);
      try{history.replaceState(history.state,'',url.href);}catch{/* Local file URLs may restrict changes to the query. */}
    }
    function show(id,focus,scroll){
      if(scroll)lastCard=id;
      selected=venues.find(v=>v.id===id)||venues[0];detail();
      diagram.select(selected.id,Boolean(focus&&selected.point));
      if(!selected.point){
        // These venues have an address or a named area, but no verified point.
        changeMap('area');
      }else if(selected.id!=='main'||focus)changeMap('area');
      if(scroll){const el=q('.vd-map-section');el.scrollIntoView({block:'start',behavior:'instant'});q('.vd-map-section [tabindex="-1"]').focus({preventScroll:true});}
      syncLocation();
    }
    section.addEventListener('click',e=>{
      const b=e.target.closest('button');if(!b||!section.contains(b))return;
      if(b.hasAttribute('data-mode')){
        if(b.dataset.mode!=='area'&&selected.id!=='main'){
          selected=venues[0];detail();diagram.select('main',false);syncLocation();
        }
        changeMap(b.dataset.mode);
      }else if(b.hasAttribute('data-area')){group=b.dataset.area;setFilters();}
      else if(b.hasAttribute('data-clear')){q('input').value='';group='all';setFilters();q('input').focus();}
      else if(b.hasAttribute('data-venue'))show(b.dataset.venue,true,true);
      else if(b.hasAttribute('data-back-to-list')){
        const card=q('[data-venue="'+lastCard+'"]')||q('.vd-search input');
        card.scrollIntoView({block:'center',behavior:'instant'});card.focus({preventScroll:true});
      }
      else if(b.hasAttribute('data-find'))show(selected.id,true,false);
      else if(b.hasAttribute('data-retry'))changeMap(mode);
    });
    q('input').addEventListener('input',catalogView);
    detail();setFilters();diagram.select(selected.id,Boolean(initial&&selected.point));
    if(embedded&&selected.id==='main'&&'IntersectionObserver' in window){
      changeMap('area');
      proximity=new IntersectionObserver(entries=>{
        if(entries.some(entry=>entry.isIntersecting))changeMap('2d');
      },{rootMargin:'200px'});
      proximity.observe(q('.vd-map-section'));
    }else changeMap(mapFirst&&selected.id==='main'?'2d':'area');
    const onPageHide=e=>{if(!e.persisted)dispose();};
    const dispose=()=>{
      if(removed)return;
      removed=true;atlasGeneration++;proximity?.disconnect();diagram.dispose();controller?.destroy();
      window.removeEventListener('pagehide',onPageHide);maps.delete(root);
      if(previousRoot===root)previousRoot=null;
    };
    previousRoot=root;maps.set(root,dispose);window.addEventListener('pagehide',onPageHide);
    return dispose;
  };
})();
