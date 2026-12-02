// Both the gallery and the standalone viewer resolve models from this catalog.
window.digitalCollection = [
  {
    id: 'stage-3',
    title: '花口青釉器',
    model: 'assets/collections/original-vessel.glb',
    poster: 'assets/images/stage-3.webp',
    source: '原版数字文物网格',
    orbit: '-110deg 75deg auto'
  },
  ...(window.museumModels || []).map(record => ({
    ...record,
    id: String(record.id),
    model: 'assets/collections/models/' + record.model,
    poster: 'assets/collections/models/' + record.poster,
    source: record.source || '数字化扫描 · ' + record.id
  }))
];
