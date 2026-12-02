(async () => {
  'use strict';
  const {groups,page}=window.museumDirectory;
  const params=new URLSearchParams(location.search);
  const view=params.get('view')||'about';
  const root=document.getElementById('content');
  const label=(zh,en)=>english?en:zh;
  let savedLang;
  try {savedLang=sessionStorage.getItem('lushan-language');} catch {}
  const english=(params.get('lang')||savedLang)==='en';
  document.documentElement.lang=english?'en':'zh-CN';
  if (['en','zh'].includes(params.get('lang'))) {
    try {sessionStorage.setItem('lushan-language',english?'en':'zh');} catch {}
  }
  function fragment(tag,cls,text) {
    const el=document.createElement(tag);
    if(cls)el.className=cls;
    if(text!==undefined)el.textContent=text;
    return el;
  }
  function anchor(url,name,cls) {
    const a=fragment('a',cls,name);a.href=url;
    if(/^https?:/.test(url)){a.target='_blank';a.rel='noopener noreferrer';}
    return a;
  }
  const categories=new Set(['collection','digital','exhibitions','permanent','temporary']);
  const services=new Set(['visit','visitor-info','guides','arrival','education','creative']);
  const newsViews=new Set(['news','notices','research']);
  const isMap=view==='venues'||view==='map';
  const titles=new Map(groups.flatMap(g=>[[g.id,g.title],...g.items.map(([key,zh,en])=>[key,[zh,en]])]));
  titles.set('search',['站内搜索','Site search']);
  const group=groups.find(g=>g.id===view||g.items.some(i=>i[0]===view));
  const name=titles.has(view)?label(...titles.get(view)):label('找不到此栏目','Page not found');
  document.title=name+' · '+label('庐山博物馆','Lushan Museum');
  document.querySelectorAll('#header .nav-shelf a, [data-site-menu] a').forEach(a=>{
    if (a.getAttribute('href')===page(view)) a.setAttribute('aria-current','page');
  });
  document.querySelectorAll('[data-zh]').forEach(el=>{el.textContent=el.dataset[english?'en':'zh'];});
  document.querySelectorAll('[data-lang]').forEach(b=>{
    b.setAttribute('aria-pressed',String(b.dataset.lang===(english?'en':'zh')));
    b.onclick=()=>{const lang=b.dataset.lang;try{sessionStorage.setItem('lushan-language',lang);}catch{}
      const url=new URL(location.href);url.searchParams.set('lang',lang);location.replace(url);};
  });
  document.querySelector('.mobile-open').onclick=()=>document.getElementById('menu-dialog').showModal();
  document.querySelector('.menu-heading button').onclick=()=>document.getElementById('menu-dialog').close();
  const crumbs=document.getElementById('breadcrumbs');
  crumbs.append(anchor(page('home'),label('首页','Home')));
  if(group&&group.id!==view)crumbs.append(anchor(page(group.id),label(...group.title)));
  const here=fragment('span',null,name);here.setAttribute('aria-current','page');crumbs.append(here);
  function heading(title,blurb) {
    const header=fragment('header','inside-heading');
    header.append(fragment('h1',null,title));if(blurb)header.append(fragment('p',null,blurb));root.append(header);
  }
  function subnav(items) {
    const nav=fragment('nav','topic-nav');nav.setAttribute('aria-label',label('同栏目页面','Related pages'));
    for(const id of items){const a=anchor(page(id),label(...titles.get(id)));if(id===view)a.setAttribute('aria-current','page');nav.append(a);}
    root.append(nav);
  }
  function about(){
    heading(label('庐博概况','About Lushan Museum'));
    const feature=fragment('section','about-feature'),text=fragment('div','about-copy');
    const pic=fragment('img');
    pic.srcset='assets/images/visit-hall-720.webp 720w, assets/images/visit-hall.webp 1280w, assets/images/visit-hall-2200.webp 2200w';
    pic.sizes='(max-width:700px) 92vw, (max-width:1467px) 56vw, 810px';
    pic.src='assets/images/visit-hall.webp';pic.alt=label('庐山博物馆新馆序厅山水壁画','Landscape mural in the new museum entrance hall');
    const featureTitle=fragment('h2',null,label('从芦林湖畔，到中八路','From Lulin Lake to Zhongba Road'));
    text.append(featureTitle,fragment('p',null,label('陶瓷的釉色、书画里的山色，以及散布在牯岭街巷的别墅，共同讲述庐山。今天可以从中八路的新馆开始，也可以沿着山上的馆址，走进庐山不同的历史现场。','Porcelain glazes, painted landscapes and the villas of Guling offer different ways to read Lushan. Begin at the new museum on Zhongba Road, then explore the historic venues across the mountain.')),anchor(page('venues'),label('浏览全部场馆','Explore the venues'),'text-link'));
    const figure=fragment('figure');figure.append(pic,fragment('figcaption',null,label('庐山博物馆新馆 · 序厅','New museum · Entrance hall')));feature.append(figure,text);root.append(feature);
    const split=fragment('div','about-notes'),timeline=fragment('section','history-list');
    timeline.append(fragment('h2',null,label('建馆沿革','Museum history')));
    for(const [year,zh,en] of [['1956','大林路的庐山文物陈列室开放，陶瓷和书画是早期展出的两类藏品。','The first display room opened on Dalin Road with ceramics and paintings.'],['1972','陈列室更名为庐山博物馆，迁入火莲院原庐山图书馆旧址。','The museum took its present name and moved to the former library at Huolianyuan.'],['1985','博物馆迁至芦林一号。地方历史、别墅建筑与第四纪地质在这里并置展出。','The museum moved to Lulin No. 1, bringing together local history, villa architecture and Quaternary geology.']]){
      const row=fragment('div');row.append(fragment('time',null,year),fragment('p',null,label(zh,en)));timeline.append(row);
    }
    timeline.append(anchor('https://www.lushanmuseum.cn/gaikuang.asp?id=326',label('查阅馆史原文','Read the museum history'),'text-link'));
    const contact=fragment('aside','contact-panel');contact.append(fragment('h2',null,label('联系与到访','Visit and contact')),fragment('p',null,label('新馆 · 庐山中八路6号','New museum · 6 Zhongba Road')),fragment('small',null,label('参观咨询','Visitor enquiries')),anchor('tel:07928281331','0792-8281331','contact-phone'),anchor(page('visit'),label('查看参观指南','Plan your visit'),'text-link'));
    split.append(timeline,contact);root.append(split);
    const venues=fragment('section');venues.id='about-venues';root.append(venues);window.renderMuseumVenues(venues,'map');
  }
  const categoryOf=id=>label(...titles.get(id));
  function newsPage(){
    const story=params.get('story');
    const all=window.museumArticles,record=all.find(a=>a.view===view&&a.id===story);
    if(record){
      const name=label(record.zh,record.en);document.title=name+' · '+label('庐山博物馆','Lushan Museum');
      const article=fragment('article','reading-note');article.append(anchor(page(view),categoryOf(view),'text-link'),fragment('h1',null,name));
      if(record.date)article.append(fragment('time',null,record.date));
      article.append(fragment('p',null,label(record.summary,record.summaryEn)),anchor(record.url,label('阅读原文','Read original article'),'ink-button'));
      root.append(article);return;
    }
    heading(categoryOf(view));subnav(['news','notices','research']);
    const list=fragment('section','reading-list');
    for(const item of all.filter(a=>a.view===view)){
      const card=anchor(page(view)+'&story='+item.id,'','reading-row');
      card.append(fragment('span','reading-kind',item.date||categoryOf(view)),fragment('h2',null,label(item.zh,item.en)),fragment('p',null,label(item.summary,item.summaryEn)),fragment('span','read-label',label('阅读全文','Read article')));list.append(card);
    }
    root.append(list);
  }
  function search(){
    heading(label('站内搜索','Site search'));
    const records=groups.flatMap(g=>g.items.filter(i=>i[0]!=='reservation').map(([id,zh,en])=>({zh,en,href:page(id),kind:label(...g.title),keywords:''})));
    for(const a of window.museumArticles)records.push({...a,keywords:a.summary,kind:categoryOf(a.view),href:page(a.view)+'&story='+a.id});
    for(const a of window.getMuseumCollectionSearchItems())records.push({...a,kind:categoryOf(a.view),href:a.href||page(a.view)+'#item-'+encodeURIComponent(a.id)});
    for(const a of window.getMuseumVenueSearchItems())records.push({...a,kind:categoryOf('venues'),href:page('venues')+'&venue='+encodeURIComponent(a.id)});
    const form=fragment('form','site-search-form');form.setAttribute('role','search');
    const input=fragment('input');input.type='search';input.id='site-query';input.value=params.get('q')||'';
    const caption=fragment('label',null,label('搜索馆名、藏品、展览或文物编号','Search venues, objects, exhibitions or inventory numbers'));caption.htmlFor=input.id;
    const submit=fragment('button',null,label('搜索','Search'));submit.type='submit';form.append(caption,input,submit);
    const status=fragment('p','search-status'),list=fragment('ul','site-results');status.setAttribute('role','status');
    function update() {
      const value=input.value.trim().toLowerCase(),terms=value.split(/\s+/).filter(Boolean);
      const url=new URL(location.href);if(value)url.searchParams.set('q',input.value.trim());else url.searchParams.delete('q');history.replaceState(null,'',url);
      const results=terms.length?records.filter(r=>terms.every(t=>[r.zh,r.en,r.keywords].join(' ').toLowerCase().includes(t))):records.slice(0,7);
      status.textContent=terms.length?label('找到 '+results.length+' 条结果',results.length+' results'):label('常用入口','Frequently visited');
      list.replaceChildren();
      for(const r of results){const li=fragment('li'),a=anchor(r.href,label(r.zh,r.en));a.append(fragment('small',null,r.kind));li.append(a);list.append(li);}
      if(!results.length)list.append(fragment('li','empty-search',label('请换一个馆名、器名或编号再试。','Try a different name or inventory number.')));
    }
    form.onsubmit=e=>{e.preventDefault();update();};input.oninput=update;root.append(form,status,list);update();
  }
  const modules=new Map();
  function load(src) {
    if(!modules.has(src))modules.set(src,new Promise((resolve,reject)=>{
      const script=document.createElement('script');script.onload=resolve;script.onerror=reject;script.src=src;document.head.append(script);
    }));return modules.get(src);
  }
  function style(href){const sheet=document.createElement('link');sheet.rel='stylesheet';sheet.href=href;document.head.append(sheet);}
  async function loadCollection(){
    await Promise.all([load('assets/collection-records.js'),load('assets/collections/models/index.js')]);
    await load('assets/collections/catalog.js');await load('assets/js/collection-pages.js');
  }
  try{
    if(categories.has(view)){style('assets/collection-pages.css');await loadCollection();window.renderMuseumCollections(root,view);}
    else if(services.has(view)){style('assets/visit-learning.css');await load('assets/js/visit-learning.js');window.renderMuseumVisitLearning(root,view);}
    else if(isMap||view==='about'){style('assets/venue-directory.css');await load('assets/js/venue-directory.js');if(isMap)window.renderMuseumVenues(root,view);else about();}
    else if(newsViews.has(view)){await load('assets/js/site-articles.js');newsPage();}
    else if(view==='search'){await Promise.all([loadCollection(),load('assets/js/site-articles.js'),load('assets/js/venue-directory.js')]);search();}
    else{heading(name);root.append(anchor(page('home'),label('返回首页','Return home'),'text-link'));}
  }catch(error){console.error(error);const msg=fragment('p','page-error',label('此页暂时未能载入。','This page could not be loaded.'));msg.append(' ',anchor(location.href,label('重试','Retry')));root.append(msg);}
})();
