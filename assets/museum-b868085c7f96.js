
(() => {
  const dialog = document.getElementById('map-dialog');
  function followMapLink() {
    if (location.hash !== '#map' || dialog.open) return;
    const trigger = document.querySelector('#header [data-open="map"]');
    openDialog('map', trigger);
  }
  dialog.addEventListener('close', () => {
    if (location.hash === '#map') history.replaceState(null, '', '#' + (document.querySelector('.scene.active')?.id || 'hero'));
  });
  window.addEventListener('hashchange', followMapLink);
  followMapLink();
})();

