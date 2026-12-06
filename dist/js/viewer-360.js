(function () {
  // IDs de productos que tienen secuencia 360° descargada en assets/360/id-<id>/img01..img36.jpg
  const AVAILABLE_IDS = new Set([
    0, 1, 2, 3, 4, 5, 6, 8, 9, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23,
    25, 26, 27, 29, 30, 31, 33, 34, 35, 36, 37, 38, 40, 42, 43, 44,
  ]);

  function resolveConfig(id) {
    if (AVAILABLE_IDS.has(id)) {
      return { frames: 36, folder: `assets/360/id-${id}` };
    }
    return null;
  }

  function mount360Viewer(detailRoot, id, product) {
    const cfg = resolveConfig(id, product);
    if (!cfg || !detailRoot) return false;

    const mediaBox =
      detailRoot.querySelector('.detail-media') ||
      detailRoot.querySelector('.product-media') ||
      detailRoot.firstElementChild;
    if (!mediaBox) return false;

    // Evitar duplicados en re-renderizado
    if (mediaBox.querySelector('.sw-360-container')) return true;

    // Mostrar únicamente este visor 360° y eliminar las demás vistas de la galería
    mediaBox.innerHTML = '';
    mediaBox.style.gridTemplateColumns = '1fr';

    const container = document.createElement('div');
    container.className = 'sw-360-container';
    container.style.cssText = [
      'position:relative',
      'width:100%',
      'max-width:560px',
      'margin:16px auto',
      'background:#fff',
      'border:1px solid #e5e5e5',
      'border-radius:12px',
      'overflow:hidden',
      'user-select:none',
      'touch-action:pan-y',
      'cursor:grab',
    ].join(';');

    const img = document.createElement('img');
    img.alt = `${product.name || 'Sneaker'} 360°`;
    img.draggable = false;
    img.style.cssText = 'display:block;width:100%;height:auto;pointer-events:none;';

    const badge = document.createElement('div');
    badge.textContent = '360° · Arrastra para girar';
    badge.style.cssText = [
      'position:absolute',
      'bottom:12px',
      'left:50%',
      'transform:translateX(-50%)',
      'background:rgba(17,17,17,0.78)',
      'color:#fff',
      'font-size:12px',
      'font-weight:600',
      'letter-spacing:0.04em',
      'padding:6px 12px',
      'border-radius:999px',
      'pointer-events:none',
      'white-space:nowrap',
    ].join(';');

    container.appendChild(img);
    container.appendChild(badge);
    mediaBox.prepend(container);

    const total = cfg.frames;
    const urls = Array.from({ length: total }, (_, i) => {
      const n = String(i + 1).padStart(2, '0');
      return `${cfg.folder}/img${n}.jpg`;
    });

    // Precarga en segundo plano
    urls.forEach((src) => {
      const pre = new Image();
      pre.src = src;
    });

    let frame = 0;
    let dragging = false;
    let startX = 0;
    const sensitivity = 10; // px por frame

    function showFrame(idx) {
      frame = ((idx % total) + total) % total;
      img.src = urls[frame];
    }

    showFrame(0);

    container.addEventListener('pointerdown', (e) => {
      dragging = true;
      startX = e.clientX;
      container.style.cursor = 'grabbing';
      container.setPointerCapture(e.pointerId);
    });

    container.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) >= sensitivity) {
        const steps = Math.trunc(dx / sensitivity);
        startX += steps * sensitivity;
        showFrame(frame - steps);
      }
    });

    const stopDrag = () => {
      dragging = false;
      container.style.cursor = 'grab';
    };
    container.addEventListener('pointerup', stopDrag);
    container.addEventListener('pointercancel', stopDrag);
    return true;
  }

  window.STREETWAR_360_VIEWER = { mount: mount360Viewer };
})();
