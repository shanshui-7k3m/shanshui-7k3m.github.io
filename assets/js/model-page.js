(async () => {
  const query = new URLSearchParams(location.search);
  const id = query.get('id');
  let savedLang;
  try { savedLang = sessionStorage.getItem('lushan-language'); } catch {}
  const english = (query.get('lang') || savedLang) === 'en';
  const tr = (zh,en) => english ? en : zh;
  const titles = {'stage-3':'Scalloped greenware vessel','0020':'White open-mouthed vessel','2198':'Radiating commemorative badge','0196':'Bronze luohan','0082':'Shoushan-stone seal with a couplet'};
  if (english) {
    document.documentElement.lang = 'en';
    const back = document.querySelector('#return');
    back.href = 'pages.html?view=digital&lang=en';
    back.textContent = '← Digital collection';
    const home = document.querySelector('header a');
    home.setAttribute('aria-label','Lushan Museum homepage');
    home.querySelector('img').alt = 'Lushan Museum';
    document.querySelector('.eyebrow').textContent = 'Digital collection';
    document.querySelector('#load-state').textContent = 'Opening the digital object…';
    document.querySelector('#gesture').textContent = 'Drag to rotate · Scroll or pinch to zoom';
    document.querySelector('.viewer-tools').setAttribute('aria-label','Model controls');
    document.querySelector('#smaller').setAttribute('aria-label','Zoom out');
    document.querySelector('#larger').setAttribute('aria-label','Zoom in');
    document.querySelector('#reset').textContent = 'Reset';
  }
  const record = window.digitalCollection.find(item => item.id === id);
  const name = document.querySelector('#name');
  const status = document.querySelector('#load-state');
  const poster = document.querySelector('#poster');
  if (!record) {
    name.textContent = tr('未找到这件数字文物','Object not found');
    status.textContent = tr('请返回数字馆藏选择展品。','Return to the digital collection to choose an object.');
    document.querySelector('.viewer-tools').hidden = true;
    return;
  }
  const title = english ? titles[id] || record.title : record.title;
  document.title = title + tr(' · 庐山博物馆数字馆藏',' · Lushan Museum Digital Collection');
  name.textContent = title;
  const terms = {清:'Qing dynasty',铜:'Bronze',寿山石:'Shoushan stone'};
  document.querySelector('#meta').textContent = [record.era,record.material].filter(Boolean).map(value => english ? terms[value] || value : value).join(' · ');
  document.querySelector('#source').textContent = tr(record.source,id==='stage-3'?'Original digitised mesh':'Museum scan archive · '+id);
  poster.src = record.poster;
  poster.alt = title + tr('预览',' preview');
  poster.hidden = false;
  const controls = [...document.querySelectorAll('.viewer-tools button')];
  let viewer;
  function fallback(message) {
    viewer?.remove();
    poster.hidden = false;
    status.hidden = false;
    status.textContent = message;
    controls.forEach(button => button.disabled = true);
    document.querySelector('#gesture').textContent = tr('展品图像','Object image');
  }
  try {
    if (location.protocol === 'file:') {
      fallback(tr('请通过项目的本机预览网址打开，以旋转三维模型。','Open the project’s local preview address to rotate the model.'));
      return;
    }
    await import('../vendor/model-viewer/model-viewer.min.js');
    viewer = document.createElement('model-viewer');
    viewer.alt = title + tr('三维模型',' 3D model');
    viewer.setAttribute('camera-controls','');
    viewer.setAttribute('touch-action','none');
    viewer.setAttribute('disable-pan','');
    viewer.setAttribute('interaction-prompt','none');
    viewer.setAttribute('loading','eager');
    viewer.setAttribute('camera-orbit',record.orbit || '15deg 76deg auto');
    viewer.setAttribute('shadow-intensity','0.28');
    viewer.addEventListener('error', () => fallback(tr('当前设备未能打开三维模型，已显示展品图像。','This device could not open the model. The object image is shown.')));
    viewer.addEventListener('load', () => {
      status.hidden = true;
      poster.hidden = true;
      controls.forEach(button => button.disabled = false);
    });
    viewer.src = record.model;
    document.querySelector('.object-stage').insertBefore(viewer,status);
    document.querySelector('#reset').addEventListener('click', () => {
      viewer.cameraOrbit = record.orbit || '15deg 76deg auto';
      viewer.fieldOfView = 'auto';
      viewer.jumpCameraToGoal();
    });
    function zoom(factor) {
      const orbit = viewer.getCameraOrbit();
      viewer.cameraOrbit = orbit.theta + 'rad ' + orbit.phi + 'rad ' + orbit.radius * factor + 'm';
    }
    document.querySelector('#larger').addEventListener('click', () => zoom(0.8));
    document.querySelector('#smaller').addEventListener('click', () => zoom(1.25));
  } catch {
    fallback(tr('三维查看器未能打开，已显示展品图像。','The viewer could not open. The object image is shown.'));
  }
})();
