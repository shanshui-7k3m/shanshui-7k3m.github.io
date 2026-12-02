(() => {
  const nav = document.querySelector('.desktop-nav');
  let current = null;
  let switchTimer;
  function show(group) {
    clearTimeout(switchTimer);
    if (current === group) return;
    if (current) {
      current.firstElementChild.setAttribute('aria-expanded','false');
      current.lastElementChild.hidden = true;
    }
    current = group?.querySelector('.nav-shelf') ? group : null;
    if (current) {
      current.lastElementChild.hidden = false;
      current.firstElementChild.setAttribute('aria-expanded','true');
    }
  }
  for (const group of nav.querySelectorAll('.nav-group')) {
    group.addEventListener('pointerenter', event => {
      if (event.pointerType === 'touch') return;
      if (!current || current === group) show(group);
      else {
        clearTimeout(switchTimer);
        switchTimer = setTimeout(() => show(group), 180);
      }
    });
    // The shelf spans the header. A diagonal path to a link may cross multiple
    // other headings; keep the open shelf while the pointer is in transit.
    group.addEventListener('pointermove', event => {
      if (event.pointerType === 'touch' || !current || current === group) return;
      clearTimeout(switchTimer);
      switchTimer = setTimeout(() => show(group), 180);
    });
    group.querySelector('.nav-shelf')?.addEventListener('pointerenter', () => show(group));
  }
  nav.addEventListener('pointermove', event => {
    if (event.target === nav) clearTimeout(switchTimer);
  });
  nav.addEventListener('focusin', event => show(event.target.closest('.nav-group')));
  nav.addEventListener('focusout', event => {
    if (!nav.contains(event.relatedTarget)) show(null);
  });
  nav.addEventListener('pointerleave', () => {
    clearTimeout(switchTimer);
    if (!current?.lastElementChild.contains(document.activeElement)) show(null);
  });
  document.addEventListener('pointerdown', event => {
    if (!nav.contains(event.target)) show(null);
  });
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) show(null);
  });
  nav.addEventListener('keydown', event => {
    const group = event.target.closest('.nav-group');
    if (event.key === 'Escape' && current) {
      const trigger = current.firstElementChild;
      trigger.focus(); show(null);
    } else if (event.key === 'ArrowDown' && group?.querySelector('.nav-shelf')) {
      show(group);
      const items = [...group.lastElementChild.children];
      items[(items.indexOf(event.target)+1)%items.length].focus();
    } else if (event.key === 'ArrowUp' && current) {
      const items = [...current.lastElementChild.children];
      const index = items.indexOf(event.target);
      (index <= 0 ? current.firstElementChild : items[index-1]).focus();
    } else return;
    event.preventDefault(); event.stopPropagation();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') show(null);
  });
  window.addEventListener('museum:scenechange',()=>show(null));
  matchMedia('(max-width:900px)').addEventListener('change',()=>show(null));
})();
