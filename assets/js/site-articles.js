(() => {
  const base='https://www.lushanmuseum.cn/';
  // Titles, subjects and links are shared by the homepage, reading pages and search.
  const rows=[
    ['expo','news','庐山博物馆亮相第十一届博博会','Lushan Museum at the Museums Expo','从馆方的展位现场集锦，看庐山如何在一场博物馆交流会上呈现自己的收藏。','Visit the Lushan stand through the museum’s photographs from the expo.',base+'news_info.asp?id=2936'],
    ['film','news','以名迹酬山灵：两馆联合推出文物短片','Two museums present a film on their collections','九江博物馆与庐山博物馆以馆藏书画为题材合作制作短片，馆方报道收录了这次创作。','Jiujiang Museum and Lushan Museum draw on their paintings and calligraphy for a joint film.',base+'news_info.asp?id=2935'],
    ['geology','news','馆校携手，寻迹匡庐','Learning geology together in Lushan','庐山地质博物馆与高校围绕李四光开展科普实践，带学生在庐山的地质景观中学习。','A university and the geological museum explore Lushan through the work of geologist Li Siguang.',base+'news_info.asp?id=2931'],
    ['regular','notices','庐山博物馆各场馆恢复闭馆公告','Regular closure arrangements','馆方在节假日开放结束后发布了各场馆的闭馆安排。计划走访多家场馆时，可查阅公告原文。','Read the museum’s notice on closures across its venues after the holiday opening period.',base+'news_info.asp?id=2932'],
    ['holiday','notices','庐山博物馆系列场馆国庆节开放公告','National Day holiday opening notice','该公告记录国庆假期的开放安排。查阅时请留意文内的适用日期和场馆名称。','An archived notice for the National Day holiday. Check the dates and venues named in the original.',base+'news_info.asp?id=2929'],
    ['trial','notices','庐山博物馆新馆试运行公告','Trial opening of the new museum','查阅新馆试运行阶段的公告，了解中八路新馆的参观安排。','Consult the trial-opening announcement for the museum on Zhongba Road.',base+'news_info.asp?id=2924'],
    ['network','research','庐山“博物馆群”让你体验文化之美！','Exploring Lushan’s museum network','从石刻、地质到诗词，胡玮沿庐山馆群介绍山地文化如何进入不同的展陈空间。','Hu Wei introduces how stone inscriptions, geology and poetry are interpreted across Lushan’s museums.',base+'xsyd_info.asp?id=2736','2022-08-26'],
    ['inkstone','research','论陈銮《传砚图》的文史价值','Reading Chen Luan’s inkstone album','胡玮从砚拓与诗文入手，讨论陈銮《传砚图》如何保存清代文人的交往和时代记忆。','Hu Wei studies the inkstone rubbings and verse in Chen Luan’s album as records of Qing literary life.',base+'xsyd_info.asp?id=383','2015-06-01']
  ];
  window.museumArticles=rows.map(([id,view,zh,en,summary,summaryEn,url,date])=>({id,view,zh,en,summary,summaryEn,url,date}));
})();
