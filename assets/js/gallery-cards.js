(() => {
  const english = () => document.documentElement.lang === 'en';
  const translated = (zh,en) => english() ? en : zh;
  function label(tag,cs,zh,en) {
    const el=document.createElement(tag);
    el.className=cs; el.dataset.zh=zh; el.dataset.en=en;
    el.textContent=translated(zh,en);
    return el;
  }

  const venues = {
    'museum-guiyun':['分馆','Branch gallery','归云境分馆','Guiyunjing Branch','从展厅实景看空间布局与陈列方式。','Survey the display cases and layout of the gallery.'],
    'museum-lushan':['地方历史','Local history','庐山市博物馆','Lushan City Museum','通过地方历史、石刻与文物陈列了解庐山市。','Explore local history through the city museum’s artefacts and stone carvings.'],
    'museum-zhou':['人物纪念','Memorial','周恩来纪念室','Zhou Enlai Memorial Room','以纪念室为入口，了解周恩来与庐山的联系。','Discover a memorial dedicated to Zhou Enlai and his connection to Lushan.'],
    'museum-villa':['历史建筑','Historic villa','庐山别墅博物馆（李德立别墅）','Lushan Villa Museum (Little’s Villa)','观察李德立别墅的屋面、廊窗与山居建筑形态。','Look at the roof, verandas and windows of Little’s hillside villa.'],
    'museum-xiufeng':['专题陈列','Thematic gallery','秀峰石刻专题馆','Xiufeng Stone Carvings Gallery','从刻字与山石的关系，阅读秀峰的题刻文化。','Read Xiufeng’s inscribed landscape through its stone carvings.'],
    'museum-meilu':['历史建筑','Historic villa','美庐别墅','Meilu Villa','沿石阶观看立面，留意林木与石砌建筑的关系。','Follow the steps to study a stone villa set among the trees.']
  };
  const galleryPhotos=window.museumGalleryPhotos;
  const roomNotes = {
    'poster-prologue':['从中央的山水画面开始，观看两侧展墙如何引导入厅。','The landscape at the centre draws the eye between the two display walls.'],
    'poster-landscape':['对照前排标本和后方图解，观察山石的质地与形状。','Compare the texture and shape of the specimens with the diagrams behind them.'],
    'poster-peaks':['展柜后的山峰轮廓与顶面山景呼应，可从正面看清空间层次。','The mountain silhouette behind the display case echoes the image overhead.'],
    'poster-origins':['中央塑像与两侧图文展墙形成一条视线，帮助辨认展厅的纵深。','The central sculpture and the illustrated walls trace a sightline through the gallery.'],
    'poster-stars':['多块竖向影像屏立在暗色展厅中，山水画面在屏与屏之间延续。','Vertical screens carry landscape imagery across the darkened gallery.'],
    'poster-contest':['由前方的水平展柜看向后墙，比较柜内实物与背景图文。','Look from the low case to the back wall to compare objects with the surrounding interpretation.'],
    'poster-luyue':['中央的立式展件与左右两排矮柜形成对照。','A tall central exhibit is flanked by lower display cases.'],
    'poster-exchange':['拱形开口后的蓝色画面与侧面的人物影像组成展厅中心。','A blue-lit arched opening meets a projected figure at the centre of the display.'],
    'poster-new-era':['从左侧红色展板看到相邻的文字与图像，观察同一面墙上的陈列节奏。','Follow the red display panel into the adjacent sequence of text and images.']
  };
  const posterTitles=new Map(posters);
  const objectTitles=new Map(artifacts);

  const grid=document.querySelector('#museum-grid');
  const feature=document.createElement('article');
  feature.className='venue-feature';
  const cover=document.createElement('img');
  cover.dataset.asset='visit-building';
  cover.src=ASSETS['visit-building'];cover.loading='lazy';cover.alt='庐山博物馆新馆外观';cover.width=680;cover.height=329;
  const lead=document.createElement('div');
  lead.className='venue-feature-copy';
  const tour=document.createElement('a');
  tour.className='gallery-action primary-tour';tour.href='https://www.720yun.com/vr/1c7jesyfuf8';tour.target='_blank';tour.rel='noopener noreferrer';
  searchItems.push({
    title:'庐山博物馆 · 720 云全景',category:'馆群',
    keywords:'中八路6号 实景 展厅 新馆 全景 720 panorama',href:tour.getAttribute('href')
  });
  tour.append(label('span','','进入 720 云全景','Enter the 720° tour'));
  lead.append(label('small','card-type','中八路6号','6 Zhongba Road'),
    label('h3','','庐山博物馆新馆','Lushan Museum · New Museum'),
    label('p','','从航拍看馆舍全貌，再沿入馆路线进入各楼层。','Explore the aerial view, follow the entrance route and visit the museum floors.'),tour);
  feature.append(lead,cover);grid.before(feature);

  for(const card of grid.children){
    const info=venues[card.dataset.detail];if(!info)continue;
    const image=card.querySelector('img');
    image.alt='';
    const copy=document.createElement('span');copy.className='venue-line-copy';
    copy.append(label('small','card-type',info[0],info[1]),
      label('strong','venue-title',info[2],info[3]),
      label('span','venue-summary',info[4],info[5]),
      label('span','card-action','查看场馆图文','View venue'));
    card.replaceChildren(copy,image);
  }

  for(const card of document.querySelectorAll('#poster-grid .poster-button')){
    const key=card.dataset.detail;
    const photo=galleryPhotos[key];
    const im=card.querySelector('img');
    if(photo){
      im.dataset.asset=photo.thumbnail || photo.asset;im.loading='lazy';im.alt=posterTitles.get(key)+'展厅实景';
      if (im.hasAttribute('src')) im.src=ASSETS[im.dataset.asset];
    }
    const caption=document.createElement('span');caption.className='show-caption';
    const title=document.createElement('strong');title.textContent=posterTitles.get(key);
    caption.append(label('small','card-type',photo?'展厅实景':'展览海报',photo?'Gallery photograph':'Exhibition poster'),title,
      label('span','card-action',photo?'查看展厅':'查看海报',photo?'View gallery':'View poster'));
    card.append(caption);
  }

  for(const card of document.querySelectorAll('#artifact-grid .artifact-card')){
    const scan=scanRecords.get(card.dataset.detail);
    const line=document.createElement('span');line.className='object-card-foot';
    const type=card.querySelector('.plate-category');
    if(type)line.append(type);
    if(scan?.code){
      const code=document.createElement('span');
      code.className='object-number';code.textContent=scan.code;line.append(code);
    }
    line.append(label('span','card-action','查看藏品','View object'));
    card.append(line);
  }
  const temp=document.querySelector('#temporary .scene-inner');
  const renderButton=temp.querySelector('.news-feature');
  const realButton=temp.querySelector('.temporary-real-pair button');
  if(renderButton && realButton){
    const pair=document.createElement('div');pair.className='temporary-comparison';
    temp.querySelector('.section-heading').after(pair);
    for(const [button,zh,en] of [[renderButton,'空间设计效果图','Design rendering'],[realButton,'临展空间实景','Gallery photograph']]){
      button.classList.add('temp-card');
      const caption=document.createElement('span');caption.className='show-caption';
      caption.append(label('strong','',zh,en),label('span','card-action','查看大图','View image'));
      button.append(caption);pair.append(button);
    }
    temp.querySelector('.photo-source-note')?.remove();
    temp.querySelector('.temporary-real-pair')?.remove();
    temp.querySelector('.temporary-content')?.remove();
  }

  const dialog=document.querySelector('#detail-dialog');
  const shell=document.querySelector('#detail-shell');
  const image=document.querySelector('#detail-image');
  const note=document.querySelector('#detail-copy');
  const nav=dialog.querySelector('.detail-controls');
  const meta=document.createElement('div');meta.className='detail-catalog-info';
  const kind=document.createElement('small');kind.className='card-type';
  const bodyTitle=document.createElement('h3');
  const actionArea=document.createElement('div');actionArea.className='detail-media-options';
  note.before(meta);meta.append(kind,bodyTitle,note,actionArea);
  let currentKey=null,posterView=false;
  function detailCard(key,initialize=true) {
    const venue=venues[key],exhibit=posterTitles.has(key),scan=scanRecords.get(key),object=objectTitles.has(key);
    const temporary=key==='temporary-exhibition' || key==='temporary-real';
    currentKey=key;
    dialog.classList.toggle('catalog-detail',!!(venue || exhibit || object || temporary));
    if(!(venue || exhibit || object || temporary)){
      kind.textContent='';bodyTitle.textContent='';actionArea.replaceChildren();
      nav.children[0].textContent=translated('上一件','Previous');
      nav.children[1].textContent=translated('下一件','Next');
      return;
    }
    if(initialize)posterView=false;
    actionArea.replaceChildren();
    bodyTitle.textContent=venue ? translated(venue[2],venue[3]) : exhibit ? posterTitles.get(key) : objectTitles.get(key);
    kind.textContent=venue ? translated(venue[0],venue[1]) : exhibit ? translated('常设展览','Permanent exhibition') :
      [scan?.era,scan?.code && translated('编号 ','No. ')+scan.code].filter(Boolean).join(' · ') || translated('馆藏文物','Collection object');
    let modalTitle;
    if(venue){
      modalTitle=translated('场馆图文','Venue details');
      note.hidden=false;note.textContent=translated(venue[4],venue[5]);
    }else if(exhibit){
      modalTitle=translated('展览详情','Exhibition details');
      const room=galleryPhotos[key];
      function displayMedia(usePoster){
        posterView=usePoster;
        image.src=ASSETS[room && !usePoster ? room.asset : key];
        const mediaType=room && !usePoster ? translated('展厅实景','Gallery photograph') : translated('展览海报','Exhibition poster');
        image.alt=bodyTitle.textContent+' · '+mediaType;
        note.hidden=!roomNotes[key];
        note.textContent=roomNotes[key] ? translated(...roomNotes[key]) : '';
        Array.from(actionArea.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(usePoster))));
      }
      if(room){
        for(const [index,pair] of [['展厅实景','Gallery view'],['展览海报','Poster']].entries()){
          const b=label('button','media-choice',...pair); b.type='button';
          b.addEventListener('click',()=>displayMedia(Boolean(index)));actionArea.append(b);
        }
      }
      displayMedia(posterView);
    }else if(temporary){
      modalTitle=translated('展览详情','Exhibition details');
      kind.textContent=translated('临时展览','Temporary gallery');
      bodyTitle.textContent=key==='temporary-real' ? translated('临展空间实景','Gallery photograph') : translated('空间设计效果图','Design rendering');
      note.hidden=false;
      note.textContent=translated('对照两张图，观察中央展柜与两侧陈列的空间关系。','Compare the central case with the displays on either side in the design and the photograph.');
      for(const [id,zh,en] of [['temporary-exhibition','设计效果图','Design'],['temporary-real','展厅实景','Gallery view']]){
        const b=label('button','media-choice',zh,en);b.type='button';b.dataset.detail=id;
        b.setAttribute('aria-pressed',String(id===key));actionArea.append(b);
      }
    }else{
      modalTitle=translated('藏品详情','Object details');
      if(!scan)note.hidden=true;
    }
    dialog.querySelector('#detail-title').textContent=modalTitle;
    const labels=venue ? [['上一场馆','Previous venue'],['下一场馆','Next venue']] : exhibit ? [['上一展览','Previous exhibition'],['下一展览','Next exhibition']] : [['上一件','Previous object'],['下一件','Next object']];
    Array.from(nav.children).forEach((button,i)=>button.textContent=translated(...labels[i]));
    if(initialize)dialog.scrollTop=0;
  }
  document.addEventListener('museum:detail',event=>detailCard(event.detail.key));
  new MutationObserver(()=>{if(currentKey && dialog.open)detailCard(currentKey,false)}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
