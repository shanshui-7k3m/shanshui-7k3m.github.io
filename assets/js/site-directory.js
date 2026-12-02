(() => {
  const groups = [
    {id:'home', title:['首页','Home'], items:[]},
    {id:'about', title:['庐博概况','About'], items:[
      ['about','本馆概况','The museum'],['venues','馆群导览','Museum venues'],['map','馆区地图','Museum map']]},
    {id:'exhibitions', title:['展览典藏','Exhibitions'], items:[
      ['exhibitions','展览与典藏','Explore'],['permanent','常设展览','Permanent exhibitions'],['temporary','临时展览','Temporary exhibitions'],['collection','馆藏文物','Collections'],['digital','数字馆藏','Digital collection']]},
    {id:'news', title:['资讯学术','News & research'], items:[
      ['news','馆内动态','Museum news'],['notices','通知公告','Notices'],['research','学术研究','Research']]},
    {id:'education',title:['教育文创','Learning'],items:[
      ['education','文物观察','Object study'],['creative','庐博文创','Museum editions']]},
    {id:'visit',title:['参观服务','Visit'],items:[
      ['visit','参观指南','Plan your visit'],['visitor-info','参观须知','Visitor information'],['guides','讲解服务','Guided visits'],['arrival','到馆交通','Getting here'],['reservation','官方预约','Reservations']]}
  ];
  const booking='https://www.lushanmuseum.cn/service.asp?id=517';
  const page=id=>id==='home'?'index.html':id==='reservation'?booking:'pages.html?view='+encodeURIComponent(id);
  const currentLang=()=>document.documentElement.lang==='en'?'en':'zh';
  function link(id,zh,en) {
    const a=document.createElement('a');
    a.href=page(id);a.dataset.zh=zh;a.dataset.en=en;a.textContent=currentLang()==='en'?en:zh;
    if(id==='reservation'){a.target='_blank';a.rel='noopener noreferrer';}
    return a;
  }
  function desktop(nav) {
    const contents=document.createDocumentFragment();
    for(const group of groups) {
      const wrap=document.createElement('div');wrap.className='nav-group';
      const title=link(group.id,...group.title);wrap.append(title);
      if(group.items.length){
        const shelf=document.createElement('div');shelf.className='nav-shelf';
        shelf.id='subnav-'+group.id;shelf.hidden=true;shelf.setAttribute('aria-label',title.textContent);
        title.setAttribute('aria-controls',shelf.id);title.setAttribute('aria-expanded','false');
        for(const item of group.items)shelf.append(link(...item));
        wrap.append(shelf);
      }
      contents.append(wrap);
    }
    nav.replaceChildren(contents);
  }
  function mobile(nav){
    nav.replaceChildren();
    for(const group of groups){
      const section=document.createElement('section'),h=document.createElement('h3');
      h.append(link(group.id,...group.title));section.append(h);
      for(const item of group.items)section.append(link(...item));
      nav.append(section);
    }
    const search=document.createElement('section');search.append(link('search','站内搜索','Search'));nav.append(search);
  }
  window.museumDirectory={groups,page,booking,desktop,mobile,currentLang};
  const nav=document.querySelector('#header .desktop-nav');
  if(nav)desktop(nav);
  document.querySelectorAll('[data-site-menu]').forEach(mobile);
})();
