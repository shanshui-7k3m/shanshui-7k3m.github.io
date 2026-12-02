(() => {
  'use strict';

  const museum = 'https://www.lushanmuseum.cn/';
  const sources = {
    rules: museum + 'service.asp?id=101',
    guides: museum + 'service.asp?id=59',
    booking: museum + 'service.asp?id=517',
    editions: museum + 'wccy.asp',
    notices: museum + 'news.asp?id=62',
    newMuseum: museum + 'news_info.asp?id=2924',
    former: museum + 'dsj.asp?id=507'
  };
  const newHall = 'assets/images/visit-hall.webp';
  const sections = ['visit', 'visitor-info', 'guides', 'arrival', 'education', 'creative'];
  const phone = number => `<a class="vl-phone" href="tel:+86${number.slice(1).replace('-', '')}">${number}</a>`;
  const internal = id => 'pages.html?view=' + id;
  const arrow = symbol => `<span class="vl-arrow" aria-hidden="true">${symbol}</span>`;
  const pageLink = (id, label) => `<a class="vl-link" href="${internal(id)}">${label} ${arrow('→')}</a>`;
  const external = (href, label, primary = false) => `<a class="${primary ? 'vl-primary' : 'vl-link'}" href="${href}" target="_blank" rel="noopener noreferrer">${label} ${arrow('↗')}</a>`;
  const heading = (title, description) => `<header class="vl-heading"><h1>${title}</h1><p>${description}</p></header>`;
  const figure = (src, alt, caption, eager = false) => `<figure class="vl-figure"><img src="${src}"${src === newHall ? ' srcset="assets/images/visit-hall-720.webp 720w, assets/images/visit-hall.webp 1280w, assets/images/visit-hall-2200.webp 2200w" sizes="(max-width: 690px) 95vw, (max-width: 1350px) 53vw, 740px"' : ''} alt="${alt}" loading="${eager ? 'eager' : 'lazy'}" decoding="async"><figcaption>${caption}</figcaption></figure>`;

  function openHours(t) {
    return `<section class="vl-hours"><h2>${t('常规开放时间', 'Regular opening hours')}</h2>
      <p class="vl-time" data-vl-reveal="time"><time datetime="09:00">09:00</time><span aria-hidden="true">—</span><span class="vl-sr">${t('至', 'to')}</span><time datetime="17:00">17:00</time></p>
      <p><strong>${t('周二至周日', 'Tuesday to Sunday')}</strong><br>${t('周一闭馆检修。节假日和临时开放安排以馆方公告为准。', 'Closed on Mondays for maintenance. Check museum notices for holidays and temporary changes.')}</p></section>`;
  }
  function visit(t) {
    const services = [
      ['visitor-info', t('参观须知', 'Visitor information'), t('免费开放、摄影及展厅礼仪。', 'Free admission, photography and gallery etiquette.')],
      ['guides', t('讲解服务', 'Guided visits'), t('查看定时讲解，电话咨询团体参观。', 'Find scheduled talks and enquire about a group visit.')],
      ['arrival', t('到馆交通', 'Getting here'), t('区分中八路新馆与芦林一号旧址。', 'Choose between the new museum and the former site.')]
    ];
    return heading(t('参观指南', 'Plan your visit'), t('从牯岭中八路走进新馆。出发前，可以在这里核对开放时间、预约方式和目的地。', 'The new museum is on Zhongba Road in Guling. Check the hours, booking information and address before you set out.')) +
      `<div class="vl-visit-split"><div>${openHours(t)}<div class="vl-actions">${external(sources.booking, t('官方预约指引', 'Official booking information'), true)}${external(sources.notices, t('查看馆方公告', 'Check museum notices'))}</div></div>
      ${figure(newHall, t('庐山博物馆序厅，中间设有山水画面，两侧陈列展品', 'Landscape display and exhibits inside the museum entrance hall'), t('新馆序厅', 'Entrance hall, new museum'), true)}</div>
      <nav class="vl-index" aria-label="${t('参观服务', 'Visitor services')}">${services.map(([id, title, desc]) => `<a href="${internal(id)}"><span><strong>${title}</strong><small>${desc}</small></span>${arrow('→')}</a>`).join('')}</nav>`;
  }
  function visitorInfo(t) {
    const rules = [
      [t('入馆与预约', 'Admission and reservations'), t('基本陈列免费开放。请按官方预约指引选择日期与场馆，出发前核对开馆安排和入馆所需凭证。', 'Admission to the permanent displays is free. Consult the official booking information for your date, venue and entry documents.'), external(sources.booking, t('官方预约指引', 'Official booking information'))],
      [t('展厅里可以拍照吗？', 'Can I take photographs?'), t('请先看展厅现场标识。参观须知要求关闭闪光灯，不使用三脚架和摄像设备。', 'Check the signs in each gallery. Museum guidelines exclude flash, tripods and video equipment.')],
      [t('如何近看展品？', 'How can I study an object up close?'), t('请和展柜留出距离，不触摸展品或玻璃。带孩子观展时，可以一起找出一处纹饰，轻声交流。', 'Leave space around the cases and keep your hands off the glass and objects. With children, try spotting a decorative detail together and discussing it quietly.')],
      [t('哪些物品不宜带入？', 'What should I leave behind?'), t('请勿携带宠物、易燃物或其他危险物品。馆内请保持安静，团队讲解避免使用扩音设备。', 'Pets, flammable materials and other hazardous items may not enter. Keep voices low and leave loudspeakers outside the galleries.')]
    ];
    return heading(t('参观须知', 'Visitor information'), t('从预约入馆到近看文物，这几件事可以在行前准备好。', 'Plan your entry and find out how to enjoy the displays while protecting the objects.')) +
      `<div class="vl-columns"><aside class="vl-aside">${openHours(t)}${external(sources.rules, t('馆方参观须知', 'Official visitor guidelines'))}</aside>
      <div class="vl-rules">${rules.map(([title, body, action], i) => `<details${i === 0 ? ' open' : ''}><summary>${title}</summary><p>${body}</p>${action || ''}</details>`).join('')}</div></div>
      <div class="vl-related">${pageLink('arrival', t('查找到馆地址', 'Find the museum address'))}${pageLink('guides', t('查看讲解时间', 'See guided tour times'))}</div>`;
  }
  function guides(t) {
    return heading(t('讲解服务', 'Guided visits'), t('随讲解员走进展厅，也可以提前为团队联系讲解。', 'Join a scheduled tour or contact the museum to discuss a group visit.')) +
      `<div class="vl-visit-split"><div class="vl-guide-times"><h2>${t('定时讲解', 'Scheduled tours')}</h2>
      <dl><div><dt>${t('上午', 'Morning')}</dt><dd><time datetime="10:00">10:00</time></dd></div><div><dt>${t('下午', 'Afternoon')}</dt><dd><time datetime="15:00">15:00</time></dd></div></dl>
      <p>${t('集合地点和当日安排，请在出发前与馆方确认。', 'Confirm the meeting point and the day’s schedule with the museum before travelling.')}</p>${external(sources.guides, t('馆方讲解说明', 'Official tour information'))}</div>
      ${figure('assets/images/pdf-photo-landscape.webp', t('岩石标本置于玻璃展柜中，后方可见地质说明展板', 'A case of rock specimens with geological interpretation panels in the gallery'), t('常设展实景 · 奇秀匡庐', 'Permanent gallery · The Landscape of Lushan'), true)}</div>
      <section class="vl-contact"><div><h2>${t('团体讲解咨询', 'Arrange a group visit')}</h2><p>${t('联系时可告知到馆日期、人数、拟参观的场馆，以及是否需要语言或通行方面的协助。由馆方确认场次与集合地点。', 'When calling, give your date, group size and intended venue. Mention any language or access needs and confirm the meeting point with museum staff.')}</p></div><div class="vl-phones">${phone('0792-8288062')}${phone('0792-8281331')}</div></section>
      <div class="vl-related">${pageLink('visitor-info', t('阅读参观须知', 'Read the visitor guidelines'))}${pageLink('education', t('参观前做一次文物观察', 'Try an object study before visiting'))}</div>`;
  }

  const venues = [
    { zh: '庐山博物馆新馆', en: 'Lushan Museum · New museum', address: '中八路6号', enAddress: '6 Zhongba Road, Guling', query: '庐山博物馆 中八路6号' },
    { zh: '庐山博物馆旧址', en: 'Former museum site', address: '芦林一号', enAddress: 'No. 1 Lulin, by Lulin Lake', query: '庐山毛泽东旧居 芦林一号' }
  ];
  const mapURL = name => 'https://uri.amap.com/search?keyword=' + encodeURIComponent(name) + '&amp;city=' + encodeURIComponent('庐山市') + '&amp;view=map';
  function arrival(t) {
    return heading(t('到馆交通', 'Getting here'), t('先核对预约凭证或活动通知上的场馆名称，再选择导航目的地。', 'Match the venue on your booking or event notice to the correct destination before setting out.')) +
      `<div class="vl-destinations">${venues.map((v, i) => `<section class="vl-address-card"><img class="vl-destination-photo" src="assets/venues/${i === 0 ? 'main' : 'old'}.webp" srcset="assets/venues/${i === 0 ? 'main' : 'old'}-480.webp 480w, assets/venues/${i === 0 ? 'main' : 'old'}.webp 1120w" sizes="(max-width:690px) 92vw, (max-width:1350px) 46vw, 600px" alt="${i === 0 ? t('草坪旁，新馆红色屋檐下成排的石拱窗', 'The red roof and arched windows of the new museum beside the lawn') : t('旧馆林间步道和带廊柱的庭院建筑', 'The tree-lined path and covered walkway at the former museum')}" decoding="async" loading="${i === 0 ? 'eager' : 'lazy'}"><h2>${t(v.zh, v.en)}</h2><p class="vl-address">${t(v.address, v.enAddress)}</p>
      <p>${i === 0 ? t('新馆位于牯岭。地图搜索时请同时输入“庐山博物馆”和“中八路6号”。', 'For the new museum in Guling, search for the museum name together with 6 Zhongba Road.') : t('旧址在芦林湖畔，原为毛泽东旧居。前往此处时可用“庐山毛泽东旧居”核对地点。', 'The former museum beside Lulin Lake was Mao Zedong’s residence. Look for 庐山毛泽东旧居 on maps.')}</p>
      <div class="vl-actions">${external(mapURL(v.query), t('在高德地图查找', 'Find on Amap'), true)}<button class="vl-link" data-vl-copy="${i}" type="button">${t('复制中文地址', 'Copy Chinese address')}</button></div></section>`).join('')}</div>
      <p class="vl-live" data-vl-copy-status role="status"></p>
      <section class="vl-contact"><div><h2>${t('出发前确认', 'Before setting out')}</h2><p>${t('乘坐景区交通或包车时，请向运营方报出具体馆址，确认当日班次及下车点。参观旧址前可致电核对开放安排。', 'Give your operator the specific street address and confirm the day’s service and drop-off point. Call ahead to check visiting arrangements at the former site.')}</p></div><div class="vl-phones">${phone('0792-8281331')}</div></section>
      <div class="vl-related">${pageLink('map', t('浏览新馆馆区地图', 'Explore the new museum map'))}${external(sources.newMuseum, t('馆方新馆地址公告', 'Museum notice on the new site'))}${external(sources.former, t('馆方旧址说明', 'Museum record of the former site'))}</div>`;
  }

  const studies = [
    {
      label: ['瓷器', 'Porcelain'], title: ['青花和合二仙纹胆瓶', 'Blue-and-white vase with the Hehe Immortals'], date: ['清', 'Qing dynasty'], id: '0182', image: '0182',
      alt: ['白地青花瓷瓶，颈部细长，器腹下部圆鼓', 'White porcelain vase with blue decoration, a tall slender neck and rounded body'],
      question: ['沿着瓶口向下看，哪一处轮廓最宽？', 'Trace the outline from the rim downward. Where is the vase widest?'],
      options: [['瓶口', 'At the rim'], ['瓶腹', 'At the belly'], ['瓶颈', 'At the neck']], answer: 1,
      hint: ['用目光沿两侧向下走，看看两条边线在哪里离得最远。', 'Follow both outer edges downward. Where are they farthest apart?'],
      explanation: ['瓶口向下是一段细长的颈，到了腹部才明显鼓起。这条从细到宽的轮廓，是观察胆瓶器形的起点。', 'The slender neck gives way to a swelling belly. That change in width is a good starting point for identifying the form.']
    },
    {
      label: ['书画', 'Painting'], title: ['胡元淮水墨山水画册页', 'Landscape album leaf by Hu Yuanhuai'], date: ['清', 'Qing dynasty'], id: '0206', image: '0206-3',
      alt: ['水墨山水册页，前景有大树和亭屋，远方山峰淡淡起伏', 'Ink landscape with trees and a pavilion in front of distant mountains'],
      question: ['画家用什么让近树和远山显出距离？', 'What helps separate the foreground trees from the distant hills?'],
      options: [['树与山用完全相同的笔墨', 'Identical brushwork throughout'], ['用鲜艳的红色勾出远山', 'Bright red outlines around the hills'], ['墨色的浓淡与线条的疏密', 'Differences in ink tone and the density of marks']], answer: 2,
      hint: ['先看亭子旁的树干，再看左后方的山。哪一处线条更清楚？', 'Look at the tree by the pavilion, then the hills behind it. Where are the marks more distinct?'],
      explanation: ['近处的树枝线条清楚、墨色有深浅；远山的轮廓较淡。可以顺着这层变化，把平面上的景物读出前后。', 'The branches are crisply drawn, while the distant hills have softer outlines. Following that change leads the eye back into the picture.']
    },
    {
      label: ['铜器', 'Bronze'], title: ['宣德五年款三足铜炉', 'Tripod bronze burner with a Xuande fifth-year mark'], date: ['明', 'Ming dynasty'], id: '0184.2', image: '0184.2',
      alt: ['深褐色三足铜炉，宽腹上方可见两个拱形炉耳', 'Dark bronze burner with a broad body and two arched handles'],
      question: ['视线移到炉口的上方，最先看到哪一种轮廓？', 'What shapes rise above the rim of the burner?'],
      options: [['两道拱形的炉耳', 'Two arched handles'], ['细长的瓶颈', 'A tall, slender neck'], ['圆珠形盖钮', 'A round knob on a lid']], answer: 0,
      hint: ['只看器身上沿以上的部分，留意两个开口。', 'Look just above the upper edge of the body and trace the two openings.'],
      explanation: ['两道铜耳从炉身向上拱起。先描出外轮廓，再看耳内留出的空隙，两个拱形会更鲜明。', 'The two handles arch above the body. Trace their outside edges, then look at the openings each one frames.']
    }
  ];
  function studyPanel(t, i) {
    const s = studies[i], local = pair => t(...pair);
    return `<div class="vl-study-layout"><figure class="vl-object"><div class="vl-object-stage"><img src="assets/folios/${s.image}.webp" alt="${local(s.alt)}"></div>
      <figcaption><strong>${local(s.title)}</strong><small>${local(s.date)} · ${t('馆藏编号', 'Collection no.')} ${s.id}</small></figcaption></figure>
      <div class="vl-question"><h2>${local(s.question)}</h2><div class="vl-choices" role="group" aria-label="${t('选择观察结果', 'Choose your observation')}">${s.options.map((o, j) => `<button type="button" data-vl-answer="${j}" aria-pressed="false">${local(o)}</button>`).join('')}</div>
      <p class="vl-feedback" role="status"></p></div></div>`;
  }
  function education(t) {
    return heading(t('文物观察', 'Object study'), t('从一件瓷瓶、一页山水或一尊铜炉开始。先看图，再试着把眼睛找到的线索说出来。', 'Start with a vase, a landscape or a bronze burner. Study the image, then choose the detail you can see.')) +
      `<div class="vl-study-selector" role="group" aria-label="${t('选择文物', 'Choose an object')}">${studies.map((s, i) => `<button type="button" aria-pressed="${i === 0}" data-vl-study="${i}">${t(...s.label)}</button>`).join('')}</div>
      <div data-vl-panel>${studyPanel(t, 0)}</div><div class="vl-related">${pageLink('collection', t('继续浏览馆藏文物', 'Explore the collection'))}${pageLink('creative', t('阅读馆方出版物', 'Browse museum publications'))}</div>`;
  }

  const editions = [
    { id: 325, title: ['五百罗汉图', 'The Five Hundred Arhats'], type: ['绘画图录', 'Painting catalogue'], body: ['图册逐幅解说馆藏《五百罗汉图》，并收录研究文章。可以从人物的手势、衣褶入手，对照图注细读。', 'An annotated guide to the museum’s Arhat paintings, with research on their history. Look closely at a gesture or a fold of cloth, then turn to the corresponding commentary.'], src: 'assets/images/hero-art.webp', caption: ['题材图像 · 馆藏《五百罗汉图》局部', 'Subject detail · The Five Hundred Arhats, museum collection'] },
    { id: 324, title: ['墨浓纸香——对联·条屏', 'Ink and Paper: Couplets and Hanging Scrolls'], type: ['书法与题句', 'Calligraphy'], body: ['馆藏条屏上的文字，有的取自古人诗文，有的用来劝勉读者。这册出版物为展品中的文字配上注释。', 'This volume annotates texts on hanging scrolls in the collection, including literary passages and words of advice.'], caption: ['题材排印 · 对联与条屏', 'Typographic study · Couplets and hanging scrolls'] },
    { id: 323, title: ['庐山魂——名人与庐山纪念邮册', 'The Spirit of Lushan: A Commemorative Stamp Album'], type: ['纪念邮册', 'Philately'], body: ['从历代人物与庐山的交往出发，把山水人文放进邮册的小幅画面里。', 'A stamp album exploring the mountain through people who visited or wrote about it over the centuries.'], src: 'assets/images/lushan-handscroll.webp', caption: ['题材配图 · 庐山山水意象', 'Thematic illustration · A Lushan landscape'] },
    { id: 322, title: ['牯岭上的石头屋——庐山别墅', 'Stone Houses of Guling: The Villas of Lushan'], type: ['建筑与地方史', 'Architecture and local history'], body: ['从别墅群的来历、时代背景到建筑风格，书中沿着牯岭的一座座房屋梳理庐山的近代历史。', 'An introduction to the origins and architectural styles of Lushan’s villas, and the history of the community that grew around them.'], src: 'assets/venues/villa.webp', caption: ['建筑实景 · 庐山别墅博物馆（李德立别墅）', 'Related site · Lushan Villa Museum (Little’s villa)'] }
  ];
  function creative(t) {
    return heading(t('庐博文创', 'Museum editions'), t('四种馆方出版物，把庐山的画卷、墨迹、人物与建筑带到书页之间。', 'Four museum publications explore Lushan through paintings, calligraphy, people and architecture.')) +
      `<div class="vl-editions">${editions.map((e, i) => `<article class="vl-edition">
      <div class="vl-edition-art" data-vl-reveal="${i % 2 ? 'right' : 'left'}">${e.src ? figure(e.src, t(...e.caption), t(...e.caption), i === 0) : `<figure class="vl-figure"><div class="vl-calligraphy" aria-hidden="true"><span>对联</span><span>条屏</span></div><figcaption>${t(...e.caption)}</figcaption></figure>`}</div>
      <div class="vl-edition-copy" data-vl-reveal="${i % 2 ? 'left' : 'right'}"><p class="vl-type">${t(...e.type)}</p><h2>${t(...e.title)}</h2><p>${t(...e.body)}</p>${external(museum + 'wccy_info.asp?id=' + e.id, t('阅读馆方介绍', 'Read the museum entry'))}</div>
      </article>`).join('')}</div><div class="vl-related">${external(sources.editions, t('馆方文创目录', 'Official publications list'))}${pageLink('education', t('体验文物观察', 'Try an object study'))}</div>`;
  }

  const renderers = { visit, 'visitor-info': visitorInfo, guides, arrival, education, creative };
  const watchers = new WeakMap();
  function reveal(container) {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
    const items = container.querySelectorAll('[data-vl-reveal]');
    if (!items.length) return null;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('vl-entered');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });
    items.forEach(item => observer.observe(item));
    return observer;
  }
  window.renderMuseumVisitLearning = (root, view) => {
    if (!root || !sections.includes(view)) return false;
    const en = /^en\b/i.test(document.documentElement.lang);
    const t = (zh, english) => en ? english : zh;
    watchers.get(root)?.disconnect();
    const container = document.createElement('div');
    container.className = 'vl-page vl-' + view;
    container.innerHTML = renderers[view](t);
    root.replaceChildren(container);
    const observer = reveal(container);
    if (observer) watchers.set(root, observer);
    let currentStudy = 0;
    container.addEventListener('click', async event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.hasAttribute('data-vl-study')) {
        currentStudy = Number(button.dataset.vlStudy);
        container.querySelectorAll('[data-vl-study]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        container.querySelector('[data-vl-panel]').innerHTML = studyPanel(t, currentStudy);
      }
      if (button.hasAttribute('data-vl-answer')) {
        const s = studies[currentStudy], correct = Number(button.dataset.vlAnswer) === s.answer;
        container.querySelectorAll('[data-vl-answer]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        const response = container.querySelector('.vl-feedback');
        response.classList.toggle('vl-correct', correct);
        response.textContent = correct ? t(...s.explanation) : t(...s.hint);
      }
      if (button.hasAttribute('data-vl-copy')) {
        const v = venues[Number(button.dataset.vlCopy)], text = v.zh + '，江西省九江市庐山市' + v.address;
        const status = container.querySelector('[data-vl-copy-status]');
        try {
          await navigator.clipboard.writeText(text);
          status.textContent = t('已复制地址：', 'Address copied: ') + text;
        } catch {
          status.textContent = t('可选择并复制此地址：', 'Select and copy this address: ') + text;
          const selection = window.getSelection();
          const range = document.createRange();
          range.selectNodeContents(status);
          selection?.removeAllRanges();
          selection?.addRange(range);
        }
      }
    });
    return true;
  };
})();
