(() => {
  const thumbnail = document.getElementById('overview-first-image');
  const gallery = document.getElementById('overview');
  if (!thumbnail || !gallery) return;

  let bounds, snapshot, proxy, probe;
  let mode = 'stage', entered = false, usingProxy = false, sampled = false, proxyFrames = 0;
  let previousY, nearCard = false, approachTravel = 0;

  const invalidate = () => { bounds = null; };
  const observer = new ResizeObserver(invalidate);
  observer.observe(thumbnail);
  observer.observe(gallery);
  observer.observe(document.getElementById('viewport'));
  window.addEventListener('resize', invalidate);
  document.fonts?.addEventListener('loadingdone', invalidate);

  function measure(presentation) {
    if (bounds) return bounds;
    const image = thumbnail.getBoundingClientRect();
    const source = presentation.getBoundingClientRect();
    bounds = {
      documentTop: image.top + window.scrollY,
      centerX: image.left + image.width / 2,
      side: Math.min(image.width, image.height),
      height: image.height,
      sourceCenterX: source.left + source.width / 2,
      sourceWidth: source.width
    };
    return bounds;
  }

  function display(next, stage, presentation) {
    if (mode === next) return;
    mode = next;
    stage.classList.toggle('artifact-in-flight', next === 'flight');
    stage.classList.toggle('artifact-shelved', next === 'shelf');
    stage.classList.toggle('artifact-use-proxy', next === 'flight' && usingProxy);
    gallery.classList.toggle('artifact-receiving', next === 'ready' || next === 'flight');
    if (next !== 'flight') presentation.style.removeProperty('--artifact-flight');
  }

  function prepareProxy(presentation) {
    const src = thumbnail.currentSrc || thumbnail.getAttribute('src');
    if (!src) return false;
    if (!proxy) {
      proxy = document.createElement('img');
      proxy.className = 'artifact-flight-proxy';
      proxy.alt = '';
      proxy.setAttribute('aria-hidden', 'true');
      presentation.append(proxy);
    }
    if (proxy.getAttribute('src') !== src) proxy.src = src;
    return true;
  }

  // Copy only confirmed rendered frames. A tab that was just exposed can still
  // have an empty drawing buffer while the canvas intersection is being updated.
  function hasFrame(canvas) {
    const source = Math.min(canvas.width, canvas.height);
    if (!source) return false;
    const x = (canvas.width - source) / 2, y = (canvas.height - source) / 2;
    try {
      if (!probe) {
        const test = document.createElement('canvas');
        test.width = test.height = 20;
        probe = test.getContext('2d', {willReadFrequently:true});
      }
      if (!probe) return false;
      probe.clearRect(0,0,20,20);
      probe.drawImage(canvas,x,y,source,source,0,0,20,20);
      const pixels = probe.getImageData(0,0,20,20).data;
      return pixels.some((value,index) => index % 4 === 3 && value > 24);
    } catch {
      return false;
    }
  }

  function capture(canvas) {
    if (!bounds?.side || !hasFrame(canvas)) return;
    const source = Math.min(canvas.width, canvas.height);
    const x = (canvas.width - source) / 2, y = (canvas.height - source) / 2;
    try {
      if (!snapshot) {
        const holder = document.createElement('span');
        holder.className = 'artifact-thumbnail';
        thumbnail.before(holder);
        snapshot = document.createElement('canvas');
        snapshot.setAttribute('aria-hidden','true');
        holder.append(thumbnail,snapshot);
      }
      const side = Math.min(960,source);
      snapshot.width = snapshot.height = side;
      const image = snapshot.getContext('2d');
      if (!image) return false;
      image.drawImage(canvas,x,y,source,source,0,0,side,side);
      snapshot.parentElement.classList.add('has-pose');
    } catch { /* The collection image remains available if copying is restricted. */ }
  }

  window.syncMuseumArtifactLanding = ({
    canvas, stage, presentation, progress, visible, rendererState, stageTop,
    stageHeight, viewportHeight, headerHeight, reduced, completedScrollY
  }) => {
    const y = window.scrollY;
    const up = previousY === undefined ? 0 : previousY - y;
    previousY = y;
    const b = measure(presentation);
    const targetTop = b.documentTop - y;
    const cardApproaching = targetTop < viewportHeight * 1.07;
    if (reduced || progress < 1) {
      if (!reduced && visible) entered = true;
      usingProxy = false;
      approachTravel = 0;
      nearCard = false;
      display(!reduced && visible && cardApproaching ? 'ready' : 'stage',stage,presentation);
      return null;
    }

    if (!b.side || !stageHeight) return null;
    // A tall window can show the receiving card before the mesh is complete.
    // Give the fully formed object a short inspection interval on either pass.
    const afterInspection = b.documentTop - completedScrollY - Math.min(110, stageHeight * .16);
    const start = Math.min(viewportHeight * .95, afterInspection);
    const finish = Math.min(headerHeight + (viewportHeight - headerHeight) * .28,
                            start - Math.min(stageHeight * .5, viewportHeight * .32));
    const fraction = (start - targetTop) / (start - finish);
    const live = rendererState === 'live';
    const nearby = targetTop > -b.height && targetTop < start * 1.2;
    if (nearby && nearCard && Math.abs(up) < viewportHeight * .8) {
      approachTravel = Math.max(0,approachTravel + up);
    } else approachTravel = 0;
    nearCard = nearby;
    const fromGallery = approachTravel >= 8;
    if (fromGallery || (visible && fraction <= 0)) entered = true;
    const needRenderer = fromGallery && rendererState === 'waiting' && !document.hidden;

    if (!entered || fraction >= 1) {
      if (entered && !usingProxy && live && mode !== 'shelf') {
        // Render the same final framing used by the miniature, then atomically
        // switch ownership to the snapshot. Freeze this orientation on the shelf.
        return {travel:1, active:true, afterFrame:() => {
          capture(canvas);
          display('shelf',stage,presentation);
          requestAnimationFrame(window.syncDigitalArtifactScroll);
        }};
      }
      display('shelf',stage,presentation);
      return {travel:1,active:false,needRenderer};
    }

    if (fraction <= 0) {
      usingProxy = false;
      sampled = false;
      display(cardApproaching ? 'ready' : 'stage',stage,presentation);
      return null;
    }

    if (mode !== 'flight') {
      usingProxy = !live && prepareProxy(presentation);
      sampled = false;
      proxyFrames = 0;
    }
    if (!live && !usingProxy && prepareProxy(presentation)) {
      usingProxy = true;
      stage.classList.add('artifact-use-proxy');
    }
    display('flight',stage,presentation);
    const travel = fraction * fraction * (3 - 2 * fraction);
    const targetCenterY = targetTop + b.height / 2;
    const x = (b.centerX - b.sourceCenterX) * travel * travel;
    const dy = (targetCenterY - stageTop - stageHeight / 2) * (1 - (1 - travel) ** 2);
    const scale = Math.pow(b.side / Math.min(b.sourceWidth,stageHeight),travel);
    presentation.style.setProperty('--artifact-flight',
      `translate3d(${x.toFixed(2)}px,${dy.toFixed(2)}px,0) scale(${scale.toFixed(6)})`);
    if (usingProxy && live && proxyFrames < 4) {
      // Both layers use the same object pose and square crop. Keep the static
      // layer until a completed WebGL frame is ready, then switch in one paint.
      proxyFrames++;
      return {travel, active:true, afterFrame:() => {
        if (hasFrame(canvas)) {
          usingProxy = false;
          stage.classList.remove('artifact-use-proxy');
        } else if (proxyFrames < 4) requestAnimationFrame(window.syncDigitalArtifactScroll);
      }};
    }
    return {
      travel, active:true, needRenderer,
      afterFrame: !usingProxy && !sampled && travel >= .88
        ? () => {sampled = true;capture(canvas);} : undefined
    };
  };
})();
