(() => {
  'use strict';

  // The same four ink transitions run on every object. Text and fallback images
  // belong to the selected scan, so an untextured bronze is never described as glaze.
  const timing = [
    ['cloud', [-.18, -.018], [.37, .50]],
    ['rim', [.44, .60], [.724, .782]],
    ['glaze', [.742, .803], [.963, .999]],
    ['complete', [.953, .998], [1.1, 1.2]]
  ];

  const records = [
    {
      id: 'stage-3', motion: 'original',
      title: {zh: '花口青釉器', en: 'Scalloped greenware vessel'},
      inspect: {zh: '观察口沿与釉面', en: 'Examine the rim and glaze'},
      phases: {zh: ['散片', '聚形', '显釉', '成器'], en: ['Fragments', 'Forming', 'Glaze', 'Complete']},
      text: [
        ['花口深腹', '口沿起伏如花瓣，器腹向下收拢，落在一圈矮足上。',
          'A petalled rim', 'The scalloped lip opens above a deep body that tapers to a low foot.'],
        ['器壁浮饰', '浮饰沿外壁向上翻卷，圆润的末端在侧光下投出浅影。',
          'Relief in profile', 'Curled reliefs rise from the vessel wall. In side light, their rounded tips cast small shadows.'],
        ['青釉开片', '淡青釉面上，褐色细纹交织成片。',
          'Crackled glaze', 'Fine brown lines trace a network across the pale green glaze.'],
        ['花口青釉器', '聚合后的器身呈现出完整的口沿、器壁与圈足。',
          'Scalloped greenware', 'The completed vessel reveals its scalloped rim, curved body and ring foot.']
      ]
    },
    {
      id: '0020', motion: 'wheel',
      title: {zh: '素白敞口器', en: 'White open-mouthed vessel'},
      inspect: {zh: '观察宽口与收拢的器壁', en: 'Examine the open mouth and tapering sides'},
      phases: {zh: ['双旋', '合壁', '显色', '成器'], en: ['Twin spirals', 'Vessel wall', 'Surface colour', 'Complete']},
      text: [
        ['双旋绕身', '两道点列绕着器身的中轴旋转，慢慢收拢。试着循其中一道绕上一圈。',
          'Two spirals', 'Follow one strand of points as the two spirals circle the central axis and draw inward.'],
        ['由足至口', '器壁从足部向上显出轮廓。沿两侧往上看，直到它们向外展成宽口。',
          'From foot to rim', 'Trace the wall upwards from the narrow foot. Its two sides flare out into a broad mouth.'],
        ['素白迎光', '白色沿斜壁向口沿浮现。即使没有强烈的色差，明暗也能勾出器壁的弧度。',
          'White in the light', 'White spreads towards the rim. Light and shade make the curve of the wall visible.'],
        ['素白敞口器', '从侧面转到略高处，可同时看见敞口和内壁。扫描档案编号 0020。',
          'White open-mouthed vessel', 'Turn from the side to a slightly higher view to see inside the open mouth. Scan no. 0020.']
      ]
    },
    {
      id: '2198', motion: 'radial',
      title: {zh: '放射状纪念章', en: 'Radiating commemorative badge'},
      inspect: {zh: '观察章面与外缘的圆结', en: 'Examine the centre and rounded tips of the badge'},
      phases: {zh: ['放射', '展缘', '显纹', '成章'], en: ['Radiating points', 'Outer edge', 'Relief', 'Complete']},
      text: [
        ['从章心出发', '点列从中心向四周发散。跟着其中一束向外看，便能找到章缘的一个尖角。',
          'Out from the centre', 'Lines of points radiate from the centre. Follow one towards a projecting tip on the rim.'],
        ['尖角与圆结', '圆形章面逐渐连成一片。外缘仍有凹凸相间的轮廓，有些尖端还缀着圆结。',
          'Points and knobs', 'A round face forms inside the notched outline. Several projecting tips end in small knobs.'],
        ['章面浅纹', '原色由内向外展开。先看中央圆框内的浅纹，再看它与外围尖角之间的关系。',
          'Shallow relief', 'Colour spreads outwards. Look first at the shallow design inside the circular border, then at the points around it.'],
        ['放射状纪念章', '正面轮廓向四周展开，侧面却很薄。扫描档案编号 2198。',
          'Radiating badge', 'The badge spreads outward in a front view. Turn it sideways to see its thin profile. Scan no. 2198.']
      ]
    },
    {
      id: '0196', motion: 'figure',
      title: {zh: '罗汉铜像', en: 'Bronze luohan'},
      inspect: {zh: '观察罗汉的面容与垂落的衣褶', en: 'Examine the face and folds of the robe'},
      phases: {zh: ['起尘', '立像', '显铜色', '成像'], en: ['Rising points', 'Figure forming', 'Bronze surface', 'Complete']},
      text: [
        ['从袍脚看起', '点从下方向上聚集。先找到垂下的袍脚，再循着这道轮廓向上看。',
          'Begin at the hem', 'The points gather from below. Find the hem of the robe and follow its outline upwards.'],
        ['双臂上举', '衣袍、圆腹与头部渐渐显出。举过头顶的双臂，围出两弯透光的空隙。',
          'Raised arms', 'The robe, rounded belly and head emerge. Look for the curved openings beneath the raised arms.'],
        ['铜色深浅', '面部与腹部微微迎光，褶缝和袖内则显得更深。',
          'Light on bronze', 'The face and belly catch the light, while creases and the insides of the sleeves fall into shadow.'],
        ['罗汉铜像', '清代馆藏铜像。转到侧面，可比较手臂、衣袖和躯干的前后位置。',
          'Bronze luohan', 'A Qing-dynasty bronze. A side view shows how the arms and sleeves stand out from the body.']
      ]
    },
    {
      id: '0082', motion: 'seal',
      title: {zh: '“双眼古今人一肩家国事”寿山石印', en: 'Shoushan-stone seal with a couplet'},
      inspect: {zh: '观察印石的纹色与浮雕', en: 'Examine the colour and relief of the seal stone'},
      phases: {zh: ['错层', '合石', '显石色', '成印'], en: ['Offset bands', 'Stone form', 'Stone surface', 'Complete']},
      text: [
        ['层层错开', '一列列横向的点带向两侧错开。随着点带归拢，印石平直的底边渐渐对齐。',
          'Offset bands', 'Horizontal bands of points are offset from one another. As they slide together, the flat base takes shape.'],
        ['合看石形', '从底边往上看，两侧逐渐收窄。宽面上的凸纹，也随着印体合拢而连成一幅。',
          'The stone takes shape', 'Trace the sides as they narrow above the base. The raised carving joins up across the broad face.'],
        ['石色入纹', '黄褐石色在棱面间接续，深色斑纹穿行其间。请看同一道刻纹怎样跨过两种颜色。',
          'Colour across the carving', 'Warm browns and darker markings meet across the carved face. Follow a ridge as it passes from one colour into the next.'],
        ['寿山石印', '清代寿山石印，馆藏题名为“双眼古今人一肩家国事”。',
          'Shoushan-stone seal', 'This Qing-dynasty seal is catalogued under the couplet “双眼古今人一肩家国事”.']
      ]
    }
  ];

  window.museumStageExhibits = records.map(({id, motion, title, inspect, phases, text}) => ({
    id, motion, title, inspect, phases,
    // Scroll positions used to capture this scan's four preview images.
    frameStops: motion === 'original' ? [0, .36, .69, 1]
      : [.06, motion === 'figure' ? .36 : .30, .69, 1],
    cues: timing.map(([key, enter, exit], index) => ({
      id: key, enter, exit, zh: text[index].slice(0, 2), en: text[index].slice(2)
    })),
    frames: id === 'stage-3'
      ? ['scatter', 'form', 'clay', 'glaze'].map(name => 'assets/digital/' + name + '.webp')
      : ['scatter', 'form', 'surface', 'finished'].map(name => 'assets/digital/' + id + '-' + name + '.webp')
  }));
})();
