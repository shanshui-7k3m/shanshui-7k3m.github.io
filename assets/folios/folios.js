const folioEditions = [
  {
    key: 'porcelain', type: '瓷器', title: '青花入画', english: 'Studies in Blue and White',
    caption: '循着钴蓝的笔触，看狮纹与人物如何绕瓶成画。',
    enCaption: 'Follow the cobalt brushwork around two porcelain vessels.',
    objects: [
      ['0182', '青花和合二仙纹胆瓶', '清', '0182'],
      ['0181', '青花狮纹瓶', '民国', '0181']
    ]
  },
  {
    key: 'ink', type: '书画', title: '山水成册', english: 'Landscapes in Ink',
    caption: '一册两开。在胡元淮笔下，近树与远岫各得其所。',
    enCaption: 'Two views from Hu Yuanhuai’s landscape album.',
    objects: [
      ['0206-3', '胡元淮水墨山水画册页', '清 · 册页局部', '0206'],
      ['0206-1', '胡元淮水墨山水画册页', '清 · 册页局部', '0206']
    ]
  },
  {
    key: 'bronze', type: '铜器', title: '炉上春秋', english: 'Bronze Incense Burners',
    caption: '双耳与三足之间，细读铜炉的两种形态。',
    enCaption: 'Compare the handles and silhouettes of two bronze burners.',
    objects: [
      ['0184.2', '宣德五年款三足铜炉', '明', '0184.2'],
      ['0184.4', '宣德年款三足铜炉', '明', '0184.4']
    ]
  }
];

(() => {
  const root = document.querySelector('.museum-folios');
  if(!root)return;
  const stage = root.querySelector('.folio-stage');
  const buttons = [...root.querySelectorAll('.folio-tabs button')];
  const sheet = document.querySelector('#folio-dialog');
  const field = root.querySelector('.folio-field');
  let images = [...stage.querySelectorAll('img')];
  const bronzeButtons = document.createElement('div');
  bronzeButtons.className = 'folio-bronze-choices';
  bronzeButtons.setAttribute('role','group');
  field.append(bronzeButtons);
  const wide = matchMedia('(min-width:821px)');
  let current = 0;
  let bronzeIndex = 0;
  const imgUrl = code => 'assets/folios/' + code + '.webp';

  function showBronze(index,animate=false) {
    const changed=index!==bronzeIndex;
    bronzeIndex = index;
    stage.dataset.selected = String(index);
    [...bronzeButtons.children].forEach((button,i) => {
      button.setAttribute('aria-pressed', String(i === index));
      images[i].setAttribute('aria-hidden',String(wide.matches && i !== index));
    });
    if(changed && animate)playEditionMotion('bronze');
  }

  function renderBronzeChoices(en) {
    const names = en ? ['Xuande fifth-year mark','Xuande reign mark'] : ['宣德五年款','宣德年款'];
    const choices = folioEditions[2].objects.map(([code,title],i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'folio-bronze-slip';
      button.setAttribute('aria-label',(en ? 'Show ' : '查看') + (en ? names[i] : title));
      const name = document.createElement('span');
      name.textContent = names[i];
      const id = document.createElement('small');
      id.textContent = code;
      button.append(name,id);
      button.addEventListener('click',() => showBronze(i,true));
      return button;
    });
    bronzeButtons.setAttribute('aria-label',en ? 'Choose a bronze burner' : '选择题签，对照两件铜炉');
    bronzeButtons.replaceChildren(...choices);
    showBronze(bronzeIndex);
  }

  const firstPair=images;
  const readyEditions=new Map();
  let requested=0, requestNumber=0;
  function prepare(index,priority='auto'){
    if(readyEditions.has(index))return readyEditions.get(index);
    const pair=index===0?firstPair:folioEditions[index].objects.map(([code,title],i)=>{
      const image=new Image();
      image.className=i?'folio-near':'folio-far';
      image.alt=title;
      image.decoding='async';
      image.fetchPriority=priority;
      image.src=imgUrl(code);
      return image;
    });
    const ready=Promise.all(pair.map(image=>image.decode().catch(error=>{
      if(!image.naturalWidth)throw error;
    }))).then(()=>pair,()=>{readyEditions.delete(index);return null;});
    readyEditions.set(index,ready);
    return ready;
  }
  function render(index){
    requested=index;
    const token=++requestNumber;
    if(!images[0].hasAttribute('src') || index===current){
      draw(index);
      return;
    }
    prepare(index).then(pair=>{
      if(token!==requestNumber)return;
      if(!pair){requested=current;return;}
      draw(index,pair);
    });
  }
  function draw(index,pair) {
    const entering=index!==current;
    if(entering){
      stage.pairEntrance?.cancel();
      finishEditionMotion();
      // Swap the decoded photographs in one turn so a slow image cannot
      // appear underneath another edition's reveal.
      if(pair){images.forEach((image,i)=>image.replaceWith(pair[i]));images=pair;}
    }
    current = index;
    const data = folioEditions[index];
    const en = document.documentElement.lang === 'en';
    root.dataset.page = data.key;
    root.querySelector('.folio-kicker').textContent = en ? 'LUSHAN MUSEUM COLLECTION' : '庐山博物馆藏　 /　' + data.type;
    root.querySelector('.folio-title').textContent = data.title;
    root.querySelector('.folio-english').textContent = data.english;
    root.querySelector('.folio-caption').textContent = en ? data.enCaption : data.caption;
    root.querySelector('.folio-pagination b').textContent = '0' + (index + 1);
    buttons.forEach((button,i) => button.setAttribute('aria-pressed', String(i === index)));
    data.objects.forEach(([code,title],i) => {
      const img = images[i];
      if (img.getAttribute('src')!==imgUrl(code)) img.src=imgUrl(code);
      img.alt = title;
      img.removeAttribute('aria-hidden');
    });
    if (data.key === 'bronze') renderBronzeChoices(en);
    if (entering && data.key === 'porcelain') stage.pairEntrance?.play();
    else if(entering)playEditionMotion(data.key);
  }

  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let activeReveal=null;
  function finishEditionMotion(){
    if(!activeReveal)return;
    const {animations,layers}=activeReveal;
    activeReveal=null;
    animations.forEach(animation=>animation.cancel());
    layers.forEach(layer=>layer.remove());
    delete stage.dataset.reveal;
  }
  function playEditionMotion(key){
    finishEditionMotion();
    if(preference.matches || !stage.animate)return;
    const reveal={animations:[],layers:[]};
    activeReveal=reveal;
    stage.dataset.reveal=key;
    function animate(element,frames,timing){
      reveal.animations.push(element.animate(frames,{fill:'both',...timing}));
    }
    function layer(className){
      const element=document.createElement('span');
      element.className=className;
      element.setAttribute('aria-hidden','true');
      stage.append(element);
      reveal.layers.push(element);
      return element;
    }
    if(key==='ink'){
      const timing={duration:1760,easing:'cubic-bezier(.25,.66,.22,1)'};
      if(wide.matches){
        const half=stage.clientWidth*.49;
        animate(stage,[{clipPath:'inset(-12px 48% -26px)'},{clipPath:'inset(-12px -12px -26px)'}],timing);
        for(const side of ['left','right']){
          const rod=layer('folio-roll-rod folio-roll-'+side);
          const start=side==='left'?half:-half;
          animate(rod,[{translate:start+'px 0'},{translate:'0px 0'}],timing);
        }
      }else{
        // On a phone the two album leaves are mounted separately. Open each
        // from its inner edge, with a fine band of paper travelling with it.
        images.forEach((image,i)=>{
          const edge=layer('folio-paper-edge');
          const w=image.offsetWidth;
          edge.style.top=image.offsetTop+'px';
          edge.style.height=image.offsetHeight+'px';
          edge.style.left=(i?image.offsetLeft+w:image.offsetLeft)+'px';
          const start=i?-w*.92:w*.92;
          const origin=i?'inset(-4px 92% -8px -4px)':'inset(-4px -4px -8px 92%)';
          const t={...timing,delay:i*130};
          animate(image,[{clipPath:origin},{clipPath:'inset(-4px -4px -8px -4px)'}],t);
          animate(edge,[{translate:start+'px 0',opacity:.86},{translate:'0px 0',opacity:0}],t);
        });
      }
    }else{
      // A second rendering of the same alpha photograph carries the light:
      // the beam cannot illuminate the empty space inside a handle.
      const visible=wide.matches?[images[bronzeIndex]]:images;
      visible.forEach((image,i)=>{
        const light=layer('folio-metal-light');
        Object.assign(light.style,{
          left:image.offsetLeft+'px',top:image.offsetTop+'px',
          width:image.offsetWidth+'px',height:image.offsetHeight+'px',
          backgroundImage:'url("'+image.src+'")',zIndex:image===images[0]?'2':'4'
        });
        animate(light,[
          {maskPosition:'100% 50%',opacity:0},{maskPosition:'78% 50%',opacity:.76,offset:.23},
          {maskPosition:'30% 50%',opacity:.68,offset:.68},{maskPosition:'0% 50%',opacity:0}
        ],{duration:1850,delay:i*190,easing:'cubic-bezier(.3,.12,.44,.98)'});
      });
    }
    Promise.allSettled(reveal.animations.map(animation=>animation.finished)).then(()=>{
      if(activeReveal===reveal)finishEditionMotion();
    });
  }
  const playButton = root.querySelector('[data-folio-play]');
  const turns = [...root.querySelectorAll('[data-folio-step]')];
  let paused = preference.matches;
  let onScreen = false;
  let pointerInside = false;
  let timer = 0, preloadTimer=0;
  const interval = 6500;

  function setControlLabels(){
    const en=document.documentElement.lang==='en';
    const label=paused?(en?'Play slideshow':'播放轮播'):(en?'Pause slideshow':'暂停轮播');
    playButton.setAttribute('aria-label',label);
    playButton.title=label;
    playButton.dataset.paused=String(paused);
    turns[0].setAttribute('aria-label',en?'Previous poster':'上一幅海报');
    turns[1].setAttribute('aria-label',en?'Next poster':'下一幅海报');
  }
  function schedule(){
    clearTimeout(timer);
    clearTimeout(preloadTimer);
    timer=0;
    if(paused || !onScreen || pointerInside || document.hidden || document.querySelector('dialog[open]'))return;
    const next=(requested+1)%folioEditions.length;
    if(!navigator.connection?.saveData)preloadTimer=setTimeout(()=>prepare(next,'low'),interval*.58);
    timer=setTimeout(()=>{
      render(next);
      schedule();
    },interval);
  }
  function choose(index){
    paused=true;
    setControlLabels();
    render((index+folioEditions.length)%folioEditions.length);
    schedule();
  }
  buttons.forEach((button,index)=>button.addEventListener('click',()=>choose(index)));
  turns.forEach(button=>button.addEventListener('click',()=>choose(requested+Number(button.dataset.folioStep))));
  playButton.addEventListener('click',()=>{
    paused=!paused;
    pointerInside=false;
    setControlLabels();
    schedule();
  });
  let swipeStart=null;
  field.addEventListener('pointerdown',e=>{
    if(e.isPrimary && e.pointerType==='touch' && !e.target.closest('button,a')) {
      swipeStart={id:e.pointerId,x:e.clientX,y:e.clientY};
    }
  });
  field.addEventListener('pointerup',e=>{
    if(swipeStart?.id!==e.pointerId)return;
    const dx=e.clientX-swipeStart.x,dy=e.clientY-swipeStart.y;
    swipeStart=null;
    if(Math.abs(dx)>=38 && Math.abs(dx)>Math.abs(dy)*1.45)choose(requested+(dx<0?1:-1));
  });
  field.addEventListener('pointercancel',()=>{swipeStart=null;});
  root.addEventListener('pointerenter',e=>{
    if(e.pointerType==='mouse'){pointerInside=true;schedule();}
  });
  root.addEventListener('pointerleave',()=>{pointerInside=false;schedule();});
  root.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();
      choose(requested+(e.key==='ArrowLeft'?-1:1));
    }
  });
  root.addEventListener('focusin',e=>{
    if(e.target!==playButton && e.target.matches(':focus-visible')){
      paused=true;setControlLabels();schedule();
    }
  });
  new IntersectionObserver(([entry])=>{
    onScreen=entry.isIntersecting&&entry.intersectionRatio>=.2;
    schedule();
  },{threshold:[0,.2]}).observe(root);
  const modalObserver=new MutationObserver(schedule);
  document.querySelectorAll('dialog').forEach(d=>modalObserver.observe(d,{attributes:true,attributeFilter:['open']}));
  document.addEventListener('visibilitychange',schedule);
  window.addEventListener('pagehide',()=>{clearTimeout(timer);clearTimeout(preloadTimer);timer=0;});
  window.addEventListener('pageshow',schedule);
  preference.addEventListener('change',()=>{
    if(preference.matches)finishEditionMotion();
    if(preference.matches)paused=true;
    setControlLabels();schedule();
  });
  root.querySelector('.folio-read').addEventListener('click', event => {
    const data = folioEditions[current];
    sheet.querySelector('h2').textContent = data.title;
    const figures = data.objects.map(([code,title,era,id]) => {
      const f = document.createElement('figure');
      const img = new Image();
      img.src = imgUrl(code); img.alt = title;
      const cap = document.createElement('figcaption');
      cap.textContent = title;
      const line = document.createElement('small');
      line.textContent = era + '　·　藏品编号 ' + id;
      cap.append(line); f.append(img,cap);
      return f;
    });
    sheet.querySelector('.folio-pair').replaceChildren(...figures);
    openDialog('folio',event.currentTarget);
  });

  const refresh = () => {render(requested);setControlLabels();};
  wide.addEventListener('change',()=>{finishEditionMotion();refresh();});
  new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  refresh();
})();
