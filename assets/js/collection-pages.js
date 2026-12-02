(() => {
  'use strict';
  const im = (id) => `assets/images/${id}.webp`;
  const folio = (id) => `assets/folios/${id}.webp`;
  const modelsURL = (id) => `model.html?id=${encodeURIComponent(id)}`;
  const categoryNames = {
    ceramics: ['陶瓷', 'Ceramics'],
    works: ['书画', 'Painting & calligraphy'],
    bronze: ['铜器', 'Bronzes'],
    seals: ['印章', 'Seals'],
    other: ['杂项', 'Other objects'],
    opening: ['序厅与尾厅', 'Opening & finale'],
    land: ['山岳与自然', 'Mountain landscapes'],
    culture: ['历史与人文', 'History & culture'],
  };
  const pageTitles = {
    collection: ['馆藏文物', 'The collection'],
    digital: ['数字馆藏', 'Digital collection'],
    permanent: ['常设展览', 'Permanent exhibitions'],
    temporary: ['临时展览', 'Temporary exhibitions'],
    exhibitions: ['展览与典藏', 'Exhibitions & collections'],
  };
  const pageNotes = {
    collection: [
      '按类别寻访馆藏，或通过名称、年代与扫描编号检索。',
      'Browse by category, or search for an object, period or scan number.',
    ],
    digital: [
      '转动三维文物，近看器形；打开高清图录，细读器表纹饰。',
      'Rotate a three-dimensional object, or open a catalogue image to examine its surface.',
    ],
    permanent: [
      '从序厅到尾厅，沿十个展陈单元认识庐山。',
      'Discover Lushan through ten displays, from the introductory gallery to the finale.',
    ],
    temporary: [
      '从设计图到展厅实景，观察陈列空间的变化。',
      'Trace the temporary gallery from its design rendering to the furnished space.',
    ],
    exhibitions: [
      '从新馆的常设陈列、临展空间与实景全景出发。',
      'Explore the permanent displays, the temporary gallery and the museum’s panoramic tour.',
    ],
  };
  const objectTitles = {
    'scan-0696-2': 'Famille-rose plate with nine peaches',
    'scan-1779-1': 'Famille-rose landscape vase',
    'scan-0620': 'Relief vase with the Eight Immortals and deer handles',
    'scan-0331-1': 'Green-ground covered box with a Guangxu mark',
    'stage-3': 'Scalloped greenware vessel',
    '0020': 'White open-mouthed vessel',
    2198: 'Radiating commemorative badge',
    '0196': 'Bronze luohan',
    '0082': 'Shoushan-stone seal with a couplet',
  };
  const scanNotes = {
    'scan-0696-2':
      'Follow the dark branches from the rim towards the centre. The pink fruit and narrow leaves draw the eye across the plate.',
    'scan-1779-1':
      'From the long neck down to the body, trees, buildings and distant mountains unfold like a landscape painting.',
    'scan-0620':
      'Deer-shaped handles project from the shoulders. The raised figures stand out against a warm brown ground.',
    'scan-0331-1':
      'This view of the underside shows the central red mark, the white base, the foot ring and the decorated green ground.',
  };
  const catalogueFolios = [
    [
      '0182',
      '青花和合二仙纹胆瓶',
      'Blue-and-white vase with the Hehe Immortals',
      '清',
      'ceramics',
      '青花人物绘在瓶腹，细长的颈部与饱满的器腹相接。',
      'The figures are painted in cobalt blue across the rounded body below a long neck.',
    ],
    [
      '0184.4',
      '宣德年款三足铜炉',
      'Tripod bronze censer with a Xuande mark',
      '明',
      'bronze',
      '从正面看两只方耳，再沿圆腹向下看三足。',
      'Look at the two angular handles and then trace the rounded body down to its feet.',
    ],
    [
      '0206',
      '胡元淮水墨山水画册页',
      'Landscape album by Hu Yuanhuai',
      '清',
      'works',
      '同册两开，一开以山石树木起笔，一开展开水岸。可切换画页比较笔墨。',
      'Compare two leaves from the album and follow the changes in the treatment of trees, rocks and water.',
    ],
    [
      '0181',
      '青花狮纹瓶',
      'Blue-and-white vase with lions',
      '民国',
      'ceramics',
      '弯曲的器腹上，狮纹与周围的青花线条交错。',
      'The lions and surrounding cobalt-blue lines wrap around the curving body.',
    ],
    [
      '0184.2',
      '宣德五年款三足铜炉',
      'Tripod bronze censer with a Xuande fifth-year mark',
      '明',
      'bronze',
      '两耳从器沿上扬，略向内收。器身扁圆，下承三足。',
      'Two rising handles frame the low, rounded vessel above its three feet.',
    ],
  ];
  const originalObjects = [
    ['box', '木盒', 'Wooden box', 'other'],
    ['book', '书帖', 'Calligraphy copybook', 'works'],
    ['birds', '花鸟瓷板', 'Porcelain plaque with birds and flowers', 'ceramics'],
    ['plate', '彩绘瓷盘', 'Painted porcelain plate', 'ceramics'],
    ['scroll-figures', '人物画轴', 'Hanging scroll with figures', 'works'],
    ['scroll-landscape', '山水画轴', 'Landscape hanging scroll', 'works'],
    ['square-bowl', '青花方斗', 'Square blue-and-white bowl', 'ceramics'],
    ['red-vase', '红釉瓶', 'Red-glazed vase', 'ceramics'],
    ['floral-vase', '粉彩花鸟瓶', 'Famille-rose vase with birds and flowers', 'ceramics'],
    ['scroll-plum', '梅花画轴', 'Hanging scroll with plum blossoms', 'works'],
    ['green-jar', '绿釉罐', 'Green-glazed jar', 'ceramics'],
    ['inkstone', '圆形砚台', 'Round inkstone', 'other'],
  ];
  const modelNotes = {
    'stage-3': [
      '沿花瓣形口沿转至侧面，观察外壁卷曲的浮饰与淡青釉面。',
      'Rotate from the scalloped rim to the curled reliefs beneath the pale green glaze.',
      'ceramics',
    ],
    '0020': [
      '转动素白器身，观察敞开的口沿、收束的器壁与底足。',
      'Turn the vessel to see the flared mouth, tapering sides and foot.',
      'other',
    ],
    '0196': [
      '从正面观察罗汉的姿态，再旋转到侧面看衣褶起伏。',
      'Study the figure from the front, then turn it to see the folds of the robe in profile.',
      'bronze',
    ],
    '0082': [
      '放大印体并转至不同侧面，观察石色和轮廓。',
      'Magnify the seal and turn it to compare the colours and profiles of the stone.',
      'seals',
    ],
    2198: [
      '旋转纪念章，比较中央与向外放射的边缘。',
      'Turn the badge to compare its centre and radiating edges.',
      'other',
    ],
  };
  const rooms = [
    [
      'prologue',
      '序厅',
      'Introductory gallery',
      'opening',
      '中央的山水长卷与两侧展墙引导入厅。',
      'A landscape scroll and two display walls draw visitors into the museum.',
    ],
    [
      'landscape',
      '奇秀匡庐',
      'The landscapes of Lushan',
      'land',
      '对照展柜标本与后方图解，观察山石的质地与形状。',
      'Compare the texture of the specimens with the diagrams on the wall.',
    ],
    [
      'peaks',
      '云锁高峰',
      'Peaks among clouds',
      'land',
      '展柜后的山峰轮廓，与顶面开阔的山景相呼应。',
      'A mountain silhouette behind the cases echoes the landscape above.',
    ],
    [
      'origins',
      '绝世而立',
      'A mountain set apart',
      'culture',
      '中央塑像与两侧图文展墙形成一条视线。',
      'A central sculpture lies on a sightline between two illustrated walls.',
    ],
    [
      'stars',
      '星耀匡阜',
      'Stars over Kuangfu',
      'culture',
      '竖向影像屏依次展开，山水画面自一屏延续至下一屏。',
      'Landscape imagery unfolds across a row of vertical screens.',
    ],
    [
      'contest',
      '重峦竞胜',
      'Ridges in succession',
      'land',
      '从前方矮柜看向后墙，对照柜内展品与背景图文。',
      'Look from the low cases to the illustrations and text on the wall behind.',
    ],
    [
      'luyue',
      '庐岳之崇',
      'Reverence for Mount Lu',
      'culture',
      '中央的立式展件与左右两排矮柜形成对照。',
      'A tall central exhibit is flanked by lower display cases.',
    ],
    [
      'exchange',
      '中西汇通',
      'Encounters between East and West',
      'culture',
      '蓝色拱形开口和侧面的人物影像构成展厅的视觉中心。',
      'A blue arched opening meets a projected figure at the centre of the gallery.',
    ],
    [
      'new-era',
      '庐蠡新歌',
      'A new chapter for Lushan',
      'culture',
      '沿红色展板观察图像和文字在墙面的排布。',
      'Follow the images and text along the red display wall.',
    ],
    [
      'finale',
      '庐山天下悠',
      'Lushan at leisure',
      'opening',
      '尾厅海报记录了常设陈列的最后一个单元。',
      'The finale poster marks the last unit of the permanent displays.',
    ],
  ];
  const translatedEra = { 清: 'Qing dynasty', 明: 'Ming dynasty', 民国: 'Republican period' };
  let detach;
  function element(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function image(src, alt = '', eager = false) {
    const e = element('img');
    e.src = src;
    e.alt = alt;
    e.decoding = 'async';
    e.loading = eager ? 'eager' : 'lazy';
    return e;
  }
  function anchor(href, cls, text) {
    const a = element('a', cls, text);
    a.href = href;
    return a;
  }
  function button(cls, text) {
    const e = element('button', cls, text);
    e.type = 'button';
    return e;
  }
  function urlFor(view) {
    const url = new URL(location.href);
    url.pathname = url.pathname.replace(/[^/]*$/, 'pages.html');
    url.searchParams.set('view', view);
    url.searchParams.delete('q');
    url.searchParams.delete('category');
    url.hash = '';
    return url.href;
  }
  function createRecords() {
    const scans = (window.museumCollectionRecords || []).map((s) => ({
      ...s,
      en: objectTitles[s.id],
      note: [s.description, scanNotes[s.id]],
      source: [s.source, 'Museum digitisation inventory · ' + s.code],
      media: [[s.image, s.title, objectTitles[s.id]]],
      small: s.thumbnail,
    }));
    const models = (window.digitalCollection || []).map((s) => {
      const [cn, en, category] = modelNotes[s.id] || ['', '', 'other'];
      return {
        ...s,
        en: objectTitles[s.id] || s.title,
        code: s.id === 'stage-3' ? '' : s.id,
        category,
        note: [cn, en],
        source: [s.source, s.id === 'stage-3' ? 'Original digitised mesh' : 'Museum scan archive · ' + s.id],
        media: [[s.poster, s.title, objectTitles[s.id] || s.title]],
        small: s.poster,
      };
    });
    const folios = catalogueFolios.map(([code, title, en, era, category, zhNote, enNote]) => ({
      id: 'folio-' + code,
      code,
      title,
      en,
      era,
      category,
      source: ['馆藏数字图像 · ' + code, 'Museum digital image archive · ' + code],
      note: [zhNote, enNote],
      small: folio(code === '0206' ? '0206-1' : code),
      media:
        code === '0206'
          ? [
              [folio('0206-1'), '第一开', 'First leaf'],
              [folio('0206-3'), '第二开', 'Second leaf'],
            ]
          : [[folio(code), title, en]],
    }));
    const legacy = originalObjects.map(([key, title, en, category]) => ({
      id: 'artifact-' + key,
      title,
      en,
      category,
      small: im('artifact-' + key),
      media: [[im('artifact-' + key), title, en]],
      source: ['庐山博物馆馆藏图录', 'Lushan Museum collection catalogue'],
    }));
    const exhibits = rooms.map(([key, title, en, category, z, e], i) => {
      const poster = [im('poster-' + key), '展览海报', 'Exhibition poster'];
      const photo = key === 'prologue' ? im('visit-hall-2200') : im('pdf-photo-' + key);
      return {
        id: 'poster-' + key,
        title,
        en,
        category,
        index: i + 1,
        note: [z, e],
        source: ['庐山博物馆常设展览资料', 'Lushan Museum permanent exhibition archive'],
        small: key === 'finale' ? poster[0] : key === 'prologue' ? im('visit-hall-720') : photo,
        media: key === 'finale' ? [poster] : [[photo, '展厅实景', 'Gallery photograph'], poster],
      };
    });
    const temporary = {
      id: 'temporary-gallery',
      title: '临展空间',
      en: 'The temporary gallery',
      note: [
        '沿中央展柜望向展厅尽端，再比较两侧展柜与参观通道的关系。',
        'Look along the central case, then compare the side cases and the walking space in both views.',
      ],
      source: ['庐山博物馆新馆临展空间资料', 'Lushan Museum temporary gallery archive'],
      small: im('temporary-real-720'),
      media: [
        [im('temporary-real-2200'), '展厅实景', 'Gallery photograph'],
        [im('temporary-exhibition-2200'), '空间设计效果图', 'Design rendering'],
      ],
    };
    return {
      scans,
      models,
      objects: [
        ...folios.slice(0, 3),
        scans[0],
        ...folios.slice(3),
        ...scans.slice(1),
        ...models,
        ...legacy,
      ].filter(Boolean),
      exhibits,
      temporary,
    };
  }
  function recordKeywords(record) {
    return [
      record.title,
      record.en,
      record.code,
      record.era,
      translatedEra[record.era],
      ...(categoryNames[record.category] || []),
      ...(record.note || []),
    ]
      .filter(Boolean)
      .join(' ');
  }

  window.getMuseumCollectionSearchItems = function () {
    const corpus = createRecords();
    const result = [];
    for (const [view, entries] of [
      ['collection', corpus.objects],
      ['permanent', corpus.exhibits],
      ['temporary', [corpus.temporary]],
    ]) {
      for (const record of entries) {
        const hit = {
          zh: record.title,
          en: record.en,
          keywords: recordKeywords(record),
          view,
          id: record.id,
        };
        if (record.model) {
          hit.view = 'digital';
          hit.href =
            modelsURL(record.id) + (document.documentElement.lang.startsWith('en') ? '&lang=en' : '');
          hit.keywords += ' 三维模型 数字馆藏 3D model';
        }
        result.push(hit);
      }
    }
    return result;
  };

  window.renderMuseumCollections = function (root, view) {
    if (!pageTitles[view]) return;
    detach?.();
    const cleanup = new AbortController();
    const en = document.documentElement.lang.toLowerCase().startsWith('en');
    const tr = (zh, eng) => (en ? eng : zh);
    const title = (o) => (en ? o.en : o.title);
    const mediaLabel = (m) => (en ? m[2] : m[1]);
    const corpus = createRecords();
    const objects =
      view === 'permanent'
        ? corpus.exhibits
        : view === 'temporary'
          ? [corpus.temporary]
          : view === 'digital'
            ? [...corpus.models, ...corpus.scans]
            : corpus.objects;
    const records = new Map([...corpus.objects, ...corpus.exhibits, corpus.temporary].map((o) => [o.id, o]));
    const page = element('div', 'mc-page mc-' + view);
    root.replaceChildren(page);
    const heading = element('header', 'mc-heading');
    heading.append(element('h1', '', tr(...pageTitles[view])), element('p', '', tr(...pageNotes[view])));
    page.append(heading);
    let listed = objects,
      active = null,
      mediaIndex = 0,
      origin = null;
    const params = new URL(location.href).searchParams;
    const modelHref = (id) => modelsURL(id) + (en ? '&lang=en' : '');
    const detailHash = (id) => '#item-' + encodeURIComponent(id);
    function artLink(record, cls, text) {
      const a = anchor(detailHash(record.id), cls, text);
      a.dataset.mcItem = record.id;
      return a;
    }
    function sectionTitle(zh, eng) {
      return element('h2', 'mc-section-title', tr(zh, eng));
    }
    function meta(o) {
      return [o.era && (en ? translatedEra[o.era] || o.era : o.era), o.code && tr('编号 ', 'No. ') + o.code]
        .filter(Boolean)
        .join(' · ');
    }
    function buttonGroup(label) {
      const g = element('div', 'mc-controls');
      g.setAttribute('role', 'group');
      g.setAttribute('aria-label', label);
      return g;
    }
    function card(o, room = false) {
      const a = artLink(o, 'mc-card' + (room ? ' mc-room' : ''));
      const display = element('span', 'mc-card-art');
      display.dataset.kind = o.id.startsWith('scan-')
        ? 'scan'
        : o.id.startsWith('artifact-')
          ? 'archive'
          : o.id === 'folio-0206'
            ? 'album'
            : 'studio';
      const img = image(o.small);
      display.append(img);
      const label = element('span', 'mc-card-caption');
      const tag = room
        ? tr('展陈单元 ', 'Gallery ') + String(o.index).padStart(2, '0')
        : tr(...(categoryNames[o.category] || ['馆藏图录', 'Catalogue']));
      label.append(element('small', 'mc-class', tag), element('strong', '', title(o)));
      const sub = room ? mediaLabel(o.media[0]) : meta(o);
      if (sub) label.append(element('span', 'mc-meta', sub));
      a.append(display, label);
      return a;
    }
    function board(tiles, isModels = false) {
      const box = element('div', 'mc-board' + (isModels ? ' mc-model-board' : ''));
      for (const tile of tiles) {
        const a = tile.href ? anchor(tile.href, 'mc-swatch') : button('mc-swatch');
        a.dataset.tone = tile.tone;
        a.setAttribute('aria-label', tile.aria || tile.name);
        if (tile.category) a.dataset.mcCategory = tile.category;
        const graphic = image(tile.art, '', true);
        graphic.className = 'mc-swatch-art';
        const text = element('span', 'mc-swatch-name', tile.name);
        const frame = element('span', 'mc-swatch-frame');
        frame.setAttribute('aria-hidden', 'true');
        a.append(graphic, text, frame);
        box.append(a);
      }
      let pressed;
      box.addEventListener('pointerdown', (event) => {
        if (event.pointerType !== 'touch' || !event.isPrimary) return;
        pressed = event.target.closest('.mc-swatch');
        pressed?.classList.add('mc-pressed');
      });
      function clearPress() {
        pressed?.classList.remove('mc-pressed');
        pressed = null;
      }
      box.addEventListener('pointerup', clearPress);
      box.addEventListener('pointercancel', clearPress);
      return box;
    }
    if (view === 'collection') {
      const kinds = [
        ['ceramics', 'folio-0181', 'blue'],
        ['bronze', 'folio-0184.4', 'ochre'],
        ['seals', '0082', 'stone'],
        ['works', 'folio-0206', 'ink'],
        ['other', '2198', 'rust'],
      ];
      page.append(
        board(
          kinds
            .map(([category, id, tone]) => {
              const item = records.get(id);
              return item && { name: tr(...categoryNames[category]), art: item.small, tone, category };
            })
            .filter(Boolean),
        ),
      );
    }
    if (view === 'collection' || view === 'permanent') {
      const isRoom = view === 'permanent';
      const cats = isRoom
        ? ['opening', 'land', 'culture']
        : ['ceramics', 'works', 'bronze', 'seals', 'other'];
      const section = element('section', 'mc-panel');
      section.id = 'mc-catalogue';
      const head = element('div', 'mc-list-heading');
      head.append(sectionTitle(isRoom ? '展厅索引' : '藏品索引', isRoom ? 'Gallery index' : 'Object index'));
      const search = element('label', 'mc-search');
      const input = element('input');
      input.type = 'search';
      input.placeholder = isRoom
        ? tr('搜索展厅名称', 'Search gallery names')
        : tr('搜索名称、年代或编号', 'Search name, period or number');
      input.setAttribute('aria-label', input.placeholder);
      input.value = params.get('q') || '';
      search.append(input);
      head.append(search);
      const filters = buttonGroup(tr('筛选类别', 'Filter categories'));
      let kind = cats.includes(params.get('category')) ? params.get('category') : 'all';
      for (const key of ['all', ...cats]) {
        const b = button('', key === 'all' ? tr('全部', 'All') : tr(...categoryNames[key]));
        b.dataset.mcCategory = key;
        filters.append(b);
      }
      const status = element('p', 'mc-result-count');
      status.setAttribute('aria-live', 'polite');
      const grid = element('div', 'mc-grid' + (isRoom ? ' mc-room-grid' : ''));
      section.append(head, filters, status, grid);
      page.append(section);
      function refresh(syncURL = false) {
        const q = input.value.trim().toLowerCase();
        listed = objects.filter(
          (o) => (kind === 'all' || o.category === kind) && recordKeywords(o).toLowerCase().includes(q),
        );
        status.textContent = en
          ? listed.length + (isRoom ? ' galleries' : ' objects')
          : '共 ' + listed.length + (isRoom ? ' 个展陈单元' : ' 件藏品');
        Array.from(filters.children).forEach((b) =>
          b.setAttribute('aria-pressed', String(b.dataset.mcCategory === kind)),
        );
        if (listed.length) grid.replaceChildren(...listed.map((o) => card(o, isRoom)));
        else {
          const empty = element('div', 'mc-empty');
          empty.append(element('p', '', tr('没有符合条件的结果。', 'No matching entries.')));
          const clear = button('mc-text-button', tr('清除筛选', 'Clear filters'));
          clear.onclick = () => {
            kind = 'all';
            input.value = '';
            refresh(true);
            input.focus();
          };
          empty.append(clear);
          grid.replaceChildren(empty);
        }
        if (syncURL) {
          const u = new URL(location.href);
          if (kind === 'all') u.searchParams.delete('category');
          else u.searchParams.set('category', kind);
          if (input.value.trim()) u.searchParams.set('q', input.value.trim());
          else u.searchParams.delete('q');
          history.replaceState(history.state, '', u);
        }
      }
      input.addEventListener('input', () => refresh(true));
      page.addEventListener('click', (e) => {
        const b = e.target.closest('[data-mc-category]');
        if (!b) return;
        kind = b.dataset.mcCategory;
        refresh(true);
        if (b.classList.contains('mc-swatch')) {
          section.scrollIntoView({ block: 'start', behavior: 'instant' });
          filters.querySelector('[aria-pressed=true]').focus({ preventScroll: true });
        }
      });
      refresh();
    }
    if (view === 'digital') {
      const section = element('section', 'mc-panel');
      section.id = 'mc-models';
      const head = element('div', 'mc-list-heading');
      head.append(
        sectionTitle('三维文物', '3D objects'),
        anchor('#mc-scans', 'mc-jump', tr('查看高清图录 ↓', 'Catalogue images ↓')),
      );
      section.append(head);
      const tiles = [
        ['stage-3', '青釉器', 'Greenware', 'jade'],
        ['0196', '罗汉铜像', 'Bronze luohan', 'ochre'],
        ['0082', '寿山石印', 'Stone seal', 'stone'],
        ['0020', '素白器', 'White vessel', 'blue'],
        ['2198', '纪念章', 'Badge', 'rust'],
      ];
      section.append(
        board(
          tiles
            .map(([id, zh, eng, tone]) => {
              const o = records.get(id);
              return (
                o && {
                  name: tr(zh, eng),
                  art: o.small,
                  tone,
                  href: modelHref(id),
                  aria: tr('旋转模型 · ', 'Rotate model · ') + title(o),
                }
              );
            })
            .filter(Boolean),
          true,
        ),
      );
      page.append(section);
      const photos = element('section', 'mc-panel');
      photos.id = 'mc-scans';
      photos.append(sectionTitle('高清图录', 'Catalogue images'));
      const grid = element('div', 'mc-grid');
      grid.append(...corpus.scans.map((o) => card(o)));
      photos.append(grid);
      page.append(photos);
    }
    if (view === 'exhibitions') {
      const useCover = (href, src, name, summary, link) => {
        const a = anchor(href, 'mc-exhibition-tile');
        const figure = element('div', 'mc-exhibition-art');
        figure.append(image(src, '', true));
        const info = element('div', 'mc-exhibition-copy');
        info.append(
          element('h2', '', name),
          element('p', '', summary),
          element('span', 'mc-exhibition-go', link + ' →'),
        );
        a.append(figure, info);
        return a;
      };
      const cards = element('div', 'mc-exhibitions-index');
      cards.append(
        useCover(
          urlFor('permanent'),
          im('visit-hall-2200'),
          tr('常设展览', 'Permanent exhibitions'),
          tr(
            '十个展陈单元，从奇秀匡庐走向中西汇通。',
            'Ten display units trace Lushan’s landscape and cultural encounters.',
          ),
          tr('查看展厅索引', 'Browse galleries'),
        ),
        useCover(
          urlFor('temporary'),
          im('temporary-real-720'),
          tr('临时展览', 'Temporary exhibitions'),
          tr('以新馆展厅实景对照临展空间设计。', 'Compare the new gallery with its original design.'),
          tr('走进临展空间', 'Explore the space'),
        ),
        useCover(
          'https://www.720yun.com/vr/1c7jesyfuf8',
          im('visit-building'),
          tr('全景看展', 'Panoramic tour'),
          tr(
            '沿入馆路线浏览馆内楼层，或切换至航拍视角。',
            'Follow the entrance route, explore the floors or switch to an aerial view.',
          ),
          tr('进入实景漫游', 'Enter the tour'),
        ),
      );
      page.append(cards);
      const collections = element('nav', 'mc-collection-links');
      collections.setAttribute('aria-label', tr('典藏入口', 'Explore the collection'));
      for (const [key, src, zh, eng] of [
        ['collection', folio('0182'), '按类别查找馆藏文物', 'Browse objects by category'],
        ['digital', im('stage-3'), '查看数字馆藏与三维模型', 'Explore digital records and 3D models'],
      ]) {
        const link = anchor(urlFor(key), '');
        link.append(image(src), element('strong', '', tr(zh, eng)), element('span', '', '→'));
        collections.append(link);
      }
      page.append(collections);
    }
    if (view === 'temporary') {
      const section = element('section', 'mc-temporary-space');
      const top = element('div', 'mc-list-heading');
      top.append(sectionTitle('临展空间', 'Inside the temporary gallery'));
      const choices = buttonGroup(tr('图像对照方式', 'Comparison view'));
      top.append(choices);
      const pair = element('div', 'mc-compare');
      section.append(top, pair);
      page.append(section);
      const opts = [
        ['both', '并排对照', 'Side by side'],
        ['0', '展厅实景', 'Photograph'],
        ['1', '设计效果', 'Rendering'],
      ];
      function compare(which) {
        choices
          .querySelectorAll('button')
          .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.compare === which)));
        pair.classList.toggle('mc-single', which !== 'both');
        pair.replaceChildren();
        corpus.temporary.media.forEach((m, i) => {
          if (which !== 'both' && Number(which) !== i) return;
          const a = artLink(corpus.temporary, 'mc-comparison-image');
          a.dataset.media = String(i);
          const fig = element('figure');
          const cap = element('figcaption');
          cap.append(
            element('strong', '', mediaLabel(m)),
            element('span', '', tr('查看大图 ↗', 'Enlarge ↗')),
          );
          fig.append(
            image(i === 0 ? im('temporary-real-720') : im('temporary-exhibition-720'), mediaLabel(m), true),
            cap,
          );
          a.append(fig);
          pair.append(a);
        });
      }
      for (const [k, zh, eng] of opts) {
        const b = button('', tr(zh, eng));
        b.dataset.compare = k;
        b.onclick = () => compare(k);
        choices.append(b);
      }
      compare('both');
      const note = element('p', 'mc-observe', tr(...corpus.temporary.note));
      section.append(note);
    }
    const dialog = element('dialog', 'mc-detail');
    dialog.setAttribute('aria-labelledby', 'mc-detail-title');
    page.append(dialog);
    function dismiss() {
      if (!active) return;
      if (history.state?.mcDetailEntry && location.hash.startsWith('#item-')) history.back();
      else {
        const u = new URL(location.href);
        u.hash = '';
        history.replaceState(history.state, '', u);
        syncDetail();
      }
    }
    function syncDetail() {
      let id;
      try {
        id = decodeURIComponent(location.hash.slice(6));
      } catch {
        return;
      }
      const o = location.hash.startsWith('#item-') && records.get(id);
      if (!o) {
        active = null;
        if (dialog.open) dialog.close();
        dialog.classList.remove('mc-expanded');
        origin?.focus({ preventScroll: true });
        origin = null;
        return;
      }
      if (active?.id !== o.id) mediaIndex = 0;
      active = o;
      drawDetail();
      if (!dialog.open) dialog.showModal();
    }
    function drawDetail() {
      const o = active;
      if (!o) return;
      const titleText = title(o),
        m = o.media[mediaIndex] || o.media[0],
        wasExpanded = dialog.classList.contains('mc-expanded');
      dialog.replaceChildren();
      const bar = element('div', 'mc-modal-bar');
      bar.append(
        element(
          'span',
          'mc-modal-kind',
          tr(o.index ? '展厅资料' : '图像档案', o.index ? 'Gallery record' : 'Image record'),
        ),
      );
      const close = button('mc-close', tr('关闭 ×', 'Close ×'));
      close.addEventListener('click', dismiss);
      bar.append(close);
      const layout = element('div', 'mc-modal-layout');
      const media = element('div', 'mc-modal-figure');
      const big = image(m[0], titleText + ' · ' + mediaLabel(m), true);
      media.append(big);
      const info = element('div', 'mc-modal-copy');
      const h = element('h2', '', titleText);
      h.id = 'mc-detail-title';
      info.append(h);
      const fields = element('dl', 'mc-fields');
      for (const [k, val] of [
        [tr('类别', 'Category'), categoryNames[o.category] && tr(...categoryNames[o.category])],
        [tr('年代', 'Period'), o.era && (en ? translatedEra[o.era] || o.era : o.era)],
        [tr('编号', 'Number'), o.code],
        [tr('来源', 'Source'), o.source && tr(...o.source)],
      ]) {
        if (val) fields.append(element('dt', '', k), element('dd', '', val));
      }
      info.append(fields);
      if (o.note) info.append(element('p', 'mc-note', tr(...o.note)));
      if (o.media.length > 1) {
        const choices = buttonGroup(tr('切换图像', 'Choose image'));
        o.media.forEach((part, i) => {
          const b = button('', mediaLabel(part));
          b.setAttribute('aria-pressed', String(i === mediaIndex));
          b.addEventListener('click', () => {
            mediaIndex = i;
            drawDetail();
            dialog.querySelector('.mc-controls [aria-pressed=true]')?.focus({ preventScroll: true });
          });
          choices.append(b);
        });
        info.append(choices);
      }
      if (o.model)
        info.append(
          anchor(modelHref(o.id), 'mc-model-link', tr('旋转三维模型 ↗', 'Rotate the 3D model ↗')),
        );
      const expand = button(
        'mc-expand',
        wasExpanded ? tr('返回档案', 'Back to record') : tr('放大图像', 'Enlarge image'),
      );
      expand.setAttribute('aria-pressed', String(wasExpanded));
      expand.addEventListener('click', () => {
        dialog.classList.toggle('mc-expanded');
        drawDetail();
        dialog.querySelector('.mc-expand').focus({ preventScroll: true });
      });
      bar.insertBefore(expand, close);
      const raw = anchor(m[0], 'mc-text-button', tr('打开原图 ↗', 'Open original image ↗'));
      raw.target = '_blank';
      raw.rel = 'noopener';
      info.append(raw);
      layout.append(media, info);
      dialog.append(bar, layout);
      const idx = listed.findIndex((x) => x.id === o.id);
      if (idx >= 0 && listed.length > 1) {
        const nav = element('nav', 'mc-record-nav');
        nav.setAttribute('aria-label', tr('切换记录', 'Browse records'));
        for (const [delta, txt] of [
          [-1, tr('← 上一项', '← Previous')],
          [1, tr('下一项 →', 'Next →')],
        ]) {
          const b = button('', txt);
          b.disabled = !listed[idx + delta];
          b.addEventListener('click', () => {
            const u = new URL(location.href);
            u.hash = detailHash(listed[idx + delta].id);
            history.replaceState(history.state, '', u);
            syncDetail();
            dialog.querySelector('.mc-close').focus({ preventScroll: true });
          });
          nav.append(b);
        }
        dialog.append(nav);
      }
    }
    page.addEventListener('click', (e) => {
      const a = e.target.closest('a[data-mc-item]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      const u = new URL(location.href);
      u.hash = detailHash(a.dataset.mcItem);
      origin = a;
      history.pushState({ ...history.state, mcDetailEntry: true }, '', u);
      syncDetail();
      if (a.dataset.media !== undefined) {
        mediaIndex = Number(a.dataset.media);
        drawDetail();
        dialog.querySelector('.mc-close').focus({ preventScroll: true });
      }
    });
    dialog.addEventListener('cancel', (e) => {
      e.preventDefault();
      if (dialog.classList.contains('mc-expanded')) {
        dialog.classList.remove('mc-expanded');
        drawDetail();
        dialog.querySelector('.mc-expand').focus();
      } else dismiss();
    });
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) {
        const r = dialog.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dismiss();
      }
    });
    window.addEventListener('hashchange', syncDetail, { signal: cleanup.signal });
    window.addEventListener('popstate', syncDetail, { signal: cleanup.signal });
    detach = () => {
      cleanup.abort();
      if (dialog.open) dialog.close();
    };
    syncDetail();
  };
})();
