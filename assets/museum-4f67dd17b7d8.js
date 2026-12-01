

(() => {
  const assets = typeof ASSETS==='object' ? ASSETS : window.ASSETS;
  if(!assets) return;
  const main = {"visit-hall": {"file": "prologue-real", "alt": "庐山博物馆序厅实景，山水长卷与两侧陈列", "label": "序厅 · 实景"}, "temporary-exhibition": {"file": "temporary-render", "alt": "庐山博物馆临展空间设计效果图，中央展柜与两侧陈列", "label": "临展空间 · 设计效果图"}, "temporary-real": {"file": "temporary-real", "alt": "庐山博物馆临展空间实景，中央展柜与两侧陈列", "label": "临展空间 · 实景"}};
  const detailPhotos = {"poster-prologue": {"asset": "visit-hall-2200", "title": "序厅", "kind": "real"}, "poster-landscape": {"asset": "pdf-photo-landscape", "title": "奇秀匡庐", "kind": "real"}, "poster-peaks": {"asset": "pdf-photo-peaks", "title": "云锁高峰", "kind": "real"}, "poster-origins": {"asset": "pdf-photo-origins", "title": "绝世而立", "kind": "real"}, "poster-stars": {"asset": "pdf-photo-stars", "title": "星耀匡阜", "kind": "real"}, "poster-contest": {"asset": "pdf-photo-contest", "title": "重峦竞胜", "kind": "real"}, "poster-luyue": {"asset": "pdf-photo-luyue", "title": "庐岳之崇", "kind": "real"}, "poster-exchange": {"asset": "pdf-photo-exchange", "title": "中西汇通", "kind": "real"}, "poster-new-era": {"asset": "pdf-photo-new-era", "title": "庐蠡新歌", "kind": "real"}, "temporary-exhibition": {"asset": "temporary-exhibition-2200", "title": "临展空间", "kind": "render"}, "temporary-real": {"asset": "temporary-real-2200", "title": "临展空间", "kind": "real-temporary"}};
  const english = () => document.documentElement.lang.toLowerCase().startsWith('en');
  const temporary=document.querySelector('#temporary .temporary-image')?.closest('button');
  if(temporary){
    let pair=document.querySelector('#temporary .temporary-real-pair');
    if(!pair){
      pair=document.createElement('figure');pair.className='temporary-real-pair';
      pair.innerHTML='<button data-detail="temporary-real" aria-label="查看临展空间实景"><img data-asset="temporary-real" loading="lazy" alt=""></button><figcaption data-zh="临展空间 · 实景" data-en="Temporary gallery · Gallery view">临展空间 · 实景</figcaption>';
      temporary.after(pair);
    }
    const action=document.querySelector('#temporary .temporary-content [data-detail]');
    if(action){action.dataset.detail='temporary-real';action.dataset.zh='查看对应实景';action.dataset.en='View the gallery';action.textContent=english()?action.dataset.en:action.dataset.zh;}
  }
  const responsive=[];
  Object.entries(main).forEach(([key,meta])=>{
    document.querySelectorAll('img[data-asset="'+key+'"]').forEach(img=>{
      img.classList.add('pdf-photo-main');
      img.alt=meta.alt;img.decoding='async';
      if(!img.getAttribute('src'))img.src=assets[key];
      img.srcset=assets[key+'-720']+' 720w, '+assets[key]+' 1280w, '+assets[key+'-2200']+' 2200w';
      responsive.push(img);
    });
  });
  const sizeImages=()=>responsive.forEach(img=>{const width=Math.ceil(img.getBoundingClientRect().width||innerWidth);img.sizes=width+'px';});
  sizeImages();window.addEventListener('resize',sizeImages,{passive:true});
  window.addEventListener('museum:scenechange',sizeImages);
  const caption=document.querySelector('#visit .visit-hall figcaption');
  if(caption){caption.dataset.zh='序厅 · 实景';caption.dataset.en='Prologue · Gallery view';caption.textContent=english()?caption.dataset.en:caption.dataset.zh;}
  if(temporary){
    temporary.setAttribute('aria-label',english()?'View temporary gallery design rendering':'查看临展空间设计效果图');
    let note=document.querySelector('#temporary .photo-source-note');
    if(!note){note=document.createElement('p');note.className='photo-source-note';temporary.after(note);}
    note.dataset.zh='临展空间 · 设计效果图';note.dataset.en='Temporary gallery · Design rendering';
    note.textContent=english()?note.dataset.en:note.dataset.zh;
  }
  function refreshDetail(key){
    const info=detailPhotos[key],dialog=document.querySelector('#detail-dialog');
    dialog?.classList.toggle('has-gallery-photo',!!info);
    if(!info)return;
    const img=document.querySelector('#detail-image');
    img.src=assets[info.asset];img.decoding='async';
    const real=info.kind.startsWith('real');
    const label=real?(english()?'Gallery view':'展厅实景'):(english()?'Design rendering':'设计效果图');
    img.alt=info.title+' · '+label;
    document.querySelector('#detail-title').textContent=info.title+' · '+label;
    document.querySelector('#detail-copy').textContent=real
      ?(info.kind==='real-temporary'?(english()?'An interior view of the temporary gallery.':'临展空间的展厅实景。'):(english()?'An interior view of this permanent exhibition.':'同名常设展览的展厅实景。'))
      :(english()?'Design rendering of the temporary gallery.':'临展空间设计效果图。');
  }
  if(typeof detail==='function'){
    const originalDetail=detail;
    detail=function(key,keepGroup=false){originalDetail(key,keepGroup);refreshDetail(key);};
  }
  // The existing next/previous, close, search return and language handlers stay
  // authoritative. Only the chosen photograph and its truthful label change.
})();

