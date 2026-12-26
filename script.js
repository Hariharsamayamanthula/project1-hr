/* ==========================================================================
   RK GROUP OF HOTELS — Ambient WebGL, Luxury 3D Menu Book & Dual-Venue Booking
   RK Paradise (Opp. Bus Stand) & RK Family Restaurant (Kennedy Road)
   Machilipatnam, Andhra Pradesh
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. PREVIEW GALLERY DATA
     ------------------------------------------------------------------------ */
  const GALLERY_DATA = [
    {
      image: 'assets/hero-dining.jpg',
      title: 'Main Dining Ambience (Concept Preview)',
      desc: 'Showcase warm lighting, comfortable booths, and spacious family seating across RK Paradise & RK Family Restaurant.'
    },
    {
      image: 'assets/kitchen-craft.jpg',
      title: 'Fresh Kitchen Preparation (Concept Preview)',
      desc: 'Highlight disciplined hygiene, dum cooking, and live culinary craft under RK Group of Hotels.'
    },
    {
      image: 'assets/dish-seafood.jpg',
      title: 'Signature Biryanis & Coastal Curries (Concept Preview)',
      desc: 'Rich photography ready to spotlight Chicken Dum Biryani, Royyala Vepudu, and Teluguinti Pulaos.'
    },
    {
      image: 'assets/dish-dessert.jpg',
      title: 'Desserts & Family Celebrations (Concept Preview)',
      desc: 'Feature house sweets, Double Ka Meetha, Apricot Delight, and RK Sweets & Bakers treats.'
    }
  ];

  /* ------------------------------------------------------------------------
     2. HERO WEBGL ATMOSPHERE (Floating Champagne Embers + Royal Arch Halo)
     ------------------------------------------------------------------------ */
  function initHeroWebGL() {
    const canvas = document.getElementById('hero-webgl');
    if (!canvas || typeof THREE === 'undefined') return;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.set(0, 0, 12);

    const haloGroup = new THREE.Group();
    haloGroup.position.set(3.2, 0.2, -2);
    scene.add(haloGroup);

    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(3.5, 0.02, 16, 120),
      new THREE.MeshBasicMaterial({ color: 0xd8ad56, transparent: true, opacity: 0.3 })
    );
    haloGroup.add(outerRing);

    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.6, 0.014, 16, 96),
      new THREE.MeshBasicMaterial({ color: 0x2e7d6f, transparent: true, opacity: 0.35 })
    );
    innerRing.rotation.x = Math.PI / 4;
    haloGroup.add(innerRing);

    const count = 160;
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 22;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      speeds[i] = 0.004 + Math.random() * 0.01;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const embers = new THREE.Points(
      particleGeo,
      new THREE.PointsMaterial({
        color: 0xf2d289,
        size: 0.075,
        transparent: true,
        opacity: 0.62,
        blending: THREE.AdditiveBlending
      })
    );
    scene.add(embers);

    let mouseX = 0;
    let mouseY = 0;
    window.addEventListener('pointermove', (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    function resize() {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener('resize', resize);

    let time = 0;
    function animate() {
      requestAnimationFrame(animate);
      time += 0.01;

      const posAttr = particleGeo.getAttribute('position');
      for (let i = 0; i < count; i++) {
        let y = posAttr.getY(i) + speeds[i];
        const x = posAttr.getX(i) + Math.sin(time + i) * 0.0025;
        if (y > 7) y = -7;
        posAttr.setXY(i, x, y);
      }
      posAttr.needsUpdate = true;

      outerRing.rotation.z += 0.0018;
      outerRing.rotation.y = Math.sin(time * 0.4) * 0.25;
      innerRing.rotation.z -= 0.0024;
      innerRing.rotation.x += 0.0012;

      camera.position.x += (mouseX * 0.55 - camera.position.x) * 0.04;
      camera.position.y += (-mouseY * 0.35 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    }
    animate();
  }

  /* ------------------------------------------------------------------------
     3. CSS 3D PERSPECTIVE TILT ENGINE
     ------------------------------------------------------------------------ */
  function attachTilt(el) {
    if (!el || el.dataset.tiltBound) return;
    el.dataset.tiltBound = '1';
    const maxTilt = Number(el.dataset.tiltMax || 8);
    const glare = el.querySelector('.tilt-glare');

    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotY = (px - 0.5) * maxTilt * 2;
      const rotX = (0.5 - py) * maxTilt * 2;
      el.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
      if (glare) {
        glare.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(242, 210, 137, 0.22), transparent 60%)`;
      }
    });

    el.addEventListener('pointerleave', () => {
      el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  }

  function initTiltCards() {
    document.querySelectorAll('[data-tilt]').forEach(attachTilt);
  }

  /* ------------------------------------------------------------------------
     4. INTERACTIVE 3D MENU BOOK (Cinematic Flip + Selection Lock + Zero Misleading Photos)
     ------------------------------------------------------------------------ */
  const menuBookOverlay = document.getElementById('menu-book-overlay');
  let closeMenuBookGlobal = () => {};
  let turnBookPageGlobal = () => {};

  function clearAnyTextSelection() {
    const sel = window.getSelection?.();
    if (sel && sel.rangeCount > 0) {
      sel.removeAllRanges();
    }
  }

  function initMenuBook() {
    const sections = Array.isArray(window.RK_MENU_SECTIONS) ? window.RK_MENU_SECTIONS : [];
    const volume = document.getElementById('book-volume');
    const chaptersBar = document.getElementById('book-chapters-bar');
    const spreadLabel = document.getElementById('book-spread-label');
    const sectionLabel = document.getElementById('book-section-label');
    const prevBtn = document.getElementById('book-prev-btn');
    const nextBtn = document.getElementById('book-next-btn');
    const searchInput = document.getElementById('book-search-input');
    const searchResults = document.getElementById('book-search-results');
    const dietBtns = document.querySelectorAll('.book-diet-btn');

    if (!volume || !menuBookOverlay) return;

    // Prevent accidental native drag / selection anywhere on the book
    menuBookOverlay.addEventListener('dragstart', (e) => {
      if (!e.target.closest('input, textarea')) e.preventDefault();
    });
    volume.addEventListener('selectstart', (e) => {
      if (!e.target.closest('input, textarea')) e.preventDefault();
    });

    const CHAPTERS = [
      { id: 'cover', label: 'Cover' },
      { id: 'biryanis', label: 'Biryanis & Pulaos' },
      { id: 'starters', label: 'Starters & Tandoori' },
      { id: 'curries', label: 'Curries' },
      { id: 'breads', label: 'Rotis & Soups' },
      { id: 'chinese', label: 'Chinese Wok' },
      { id: 'desserts', label: 'Beverages & Sweets' }
    ];

    const MAX_ITEMS_PER_PAGE = 14;
    const pages = [];
    const chapterFirstPage = { cover: 0 };
    const searchableItems = [];

    pages.push({
      type: 'cover',
      group: 'cover',
      title: 'RK Group Preview Menu Book',
      subtitle: 'RK Paradise & RK Family Restaurant · Machilipatnam'
    });

    sections.forEach((sec, secIdx) => {
      if (chapterFirstPage[sec.group] === undefined) {
        chapterFirstPage[sec.group] = pages.length;
      }

      const chunks = [];
      for (let i = 0; i < sec.items.length; i += MAX_ITEMS_PER_PAGE) {
        chunks.push(sec.items.slice(i, i + MAX_ITEMS_PER_PAGE));
      }

      chunks.forEach((chunk, chunkIdx) => {
        const pageIdx = pages.length;
        const partTag = chunks.length > 1 ? ` (Part ${chunkIdx + 1}/${chunks.length})` : '';
        const indexedChunk = chunk.map((item, idx) => {
          const itemId = `dish-${secIdx}-${chunkIdx * MAX_ITEMS_PER_PAGE + idx}`;
          searchableItems.push({
            itemId,
            pageIdx,
            name: item.name,
            price: item.price,
            diet: item.diet,
            special: Boolean(item.special),
            sectionTitle: sec.title,
            sectionSubtitle: sec.subtitle
          });
          return { ...item, itemId };
        });

        const hasNonVeg = indexedChunk.some((it) => it.diet === 'non-veg');
        const hasVeg = indexedChunk.some((it) => it.diet === 'veg');

        pages.push({
          type: 'menu',
          group: sec.group,
          title: `${sec.title}${partTag}`,
          subtitle: sec.subtitle,
          isNonVegHead: hasNonVeg && !hasVeg,
          items: indexedChunk
        });
      });
    });

    if (pages.length % 2 === 0) {
      pages.push({
        type: 'heritage',
        group: 'desserts',
        title: 'RK Group Hospitality Promise',
        subtitle: 'Preview Demo Menu · Ready for Official Updates'
      });
    }

    pages.push({
      type: 'back-cover',
      group: 'desserts',
      title: 'Visit Both Machilipatnam Venues',
      subtitle: 'RK Paradise & RK Family Restaurant'
    });

    const totalSheets = pages.length / 2;
    let flippedSheets = 0;
    let mobilePageIdx = 0;
    let mobileLastDir = 1;
    let activeBookDiet = 'all';
    let highlightedItemId = null;
    let suppressRowClick = false;
    let cascadeTimer = null;

    const isMobileView = () => window.innerWidth < 900;

    function createPageElement(page, pageNum) {
      const el = document.createElement('div');
      el.className = 'page-wrapper';
      el.style.display = 'flex';
      el.style.flexDirection = 'column';
      el.style.height = '100%';

      if (page.type === 'cover') {
        el.innerHTML = `
          <div class="page-cover-content">
            <span class="cover-top-tag">RK Group of Hotels · Machilipatnam</span>
            <img src="assets/rk-logo.svg" alt="RK Group Logo" draggable="false" />
            <h2>RK Paradise &amp; Family</h2>
            <p>Interactive Menu Book Preview · ${sections.length} Categories · ${searchableItems.length} Sample Dishes</p>
            <span class="cover-cta-pill">Drag or Click Right Page →</span>
          </div>
        `;
        return el;
      }

      if (page.type === 'back-cover') {
        el.innerHTML = `
          <div class="page-cover-content">
            <span class="cover-top-tag">Two Prime Locations · Machilipatnam</span>
            <img src="assets/rk-logo.svg" alt="RK Group Logo" draggable="false" />
            <h2>Visit Us Today</h2>
            <p><strong>RK Paradise:</strong> Opp. Bus Stand, English Palem · +91 8672 229938<br /><strong>RK Family Restaurant:</strong> Opp. LIC, Kennedy Rd · +91 93900 66464<br />Email: rkgroupofhotels@gmail.com</p>
            <a href="https://www.instagram.com/rkgroupofhotels_official/" target="_blank" rel="noopener" class="cover-cta-pill">@rkgroupofhotels_official ↗</a>
          </div>
        `;
        return el;
      }

      if (page.type === 'heritage') {
        el.innerHTML = `
          <div class="page-gold-band">
            <span>RK GROUP OF HOTELS</span>
            <span>PAGE ${pageNum}</span>
          </div>
          <div class="page-inner" style="display:flex;flex-direction:column;justify-content:center;gap:0.9rem;">
            <h3 class="page-section-title">${page.title}</h3>
            <p class="page-section-sub">${page.subtitle}</p>
            <p style="font-size:0.86rem;line-height:1.65;color:#2c251f;">
              This interactive flipbook is designed so guests can browse every section of <strong>RK Paradise</strong> and <strong>RK Family Restaurant</strong> effortlessly from mobile or desktop—search dishes, filter Veg/Non-Veg, and send pre-orders right with their table booking.
            </p>
            <p style="font-size:0.82rem;line-height:1.6;color:#524438;">
              ★ Indicates Popular Favorites.<br />
              All items &amp; ₹ prices shown here are preview placeholders ready to be updated with your official printed menu card.
            </p>
          </div>
          <div class="page-gold-band bottom">
            <span>rkgroups.co</span>
            <span>Machilipatnam</span>
          </div>
        `;
        return el;
      }

      const listHtml = page.items
        .map((item) => {
          const dimmed = activeBookDiet !== 'all' && item.diet !== 'mixed' && item.diet !== activeBookDiet;
          const highlighted = highlightedItemId === item.itemId;
          const markClass = item.diet === 'non-veg' ? 'non-veg' : item.diet === 'mixed' ? 'mixed' : '';
          return `
            <button type="button" class="book-item-row ${dimmed ? 'dimmed' : ''} ${highlighted ? 'highlighted' : ''}" data-item-id="${item.itemId}">
              <span class="book-item-left">
                <span class="veg-mark ${markClass}"></span>
                <span class="book-item-name">${item.name}${item.special ? '<span class="book-item-star">★</span>' : ''}</span>
              </span>
              <span class="book-item-price">${item.price}</span>
            </button>
          `;
        })
        .join('');

      el.innerHTML = `
        <div class="page-gold-band">
          <span>RK PARADISE &amp; FAMILY</span>
          <span>PAGE ${pageNum}</span>
        </div>
        <div class="page-inner">
          <h3 class="page-section-title ${page.isNonVegHead ? 'non-veg-head' : ''}">${page.title}</h3>
          <p class="page-section-sub">${page.subtitle}</p>
          <div class="page-items-list">${listHtml}</div>
        </div>
        <div class="page-gold-band bottom">
          <span>Tap any dish to request it</span>
          <span>Machilipatnam, AP</span>
        </div>
      `;

      el.querySelectorAll('.book-item-row').forEach((rowBtn) => {
        rowBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (suppressRowClick) return;
          const found = searchableItems.find((x) => x.itemId === rowBtn.dataset.itemId);
          if (found) {
            openDishModal({
              name: found.name,
              diet: found.diet,
              special: found.special,
              price: found.price,
              category: `${found.sectionTitle} · ${found.sectionSubtitle}`,
              desc: `Freshly prepared to order. Tap below to pre-request "${found.name}" when booking your table—dish photography and exact kitchen notes can be added once your official menu is finalized.`,
              venues: 'RK Paradise (Opp. Bus Stand) & RK Family Restaurant (Kennedy Road)'
            });
          }
        });
      });

      return el;
    }

    const sheetElements = [];

    function resetSheetEffects(sheet) {
      if (!sheet) return;
      sheet.style.setProperty('--sheen-opacity', '0');
      sheet.style.setProperty('--page-shadow', '0');
    }

    function applyDynamicTurnShading(sheet, progress) {
      // Peaks smoothly around halfway (0.5) when the page catches the overhead light
      const curve = Math.sin(progress * Math.PI);
      sheet.style.setProperty('--sheen-x', `${(18 + progress * 64).toFixed(1)}%`);
      sheet.style.setProperty('--sheen-opacity', (curve * 0.9).toFixed(3));
      sheet.style.setProperty('--page-shadow', (curve * 0.45).toFixed(3));
    }

    function updateBookVolumeBalance() {
      if (isMobileView()) {
        volume.classList.remove('is-at-cover', 'is-at-back');
        return;
      }
      volume.classList.toggle('is-at-cover', flippedSheets === 0);
      volume.classList.toggle('is-at-back', flippedSheets >= totalSheets);
    }

    function renderAllSheets() {
      volume.innerHTML = '<div class="book-spine" aria-hidden="true"></div>';
      sheetElements.length = 0;

      if (isMobileView()) {
        volume.classList.add('mobile-mode');
        renderMobilePage(0);
        return;
      }

      volume.classList.remove('mobile-mode');
      for (let s = 0; s < totalSheets; s++) {
        const sheet = document.createElement('div');
        sheet.className = 'book-sheet';
        if (s < flippedSheets) sheet.classList.add('flipped');

        const frontPage = pages[s * 2];
        const backPage = pages[s * 2 + 1];

        const frontFace = document.createElement('div');
        frontFace.className = `sheet-face sheet-front ${frontPage.type === 'cover' || frontPage.type === 'back-cover' ? 'page-is-cover' : ''}`;
        frontFace.appendChild(createPageElement(frontPage, s * 2));

        const backFace = document.createElement('div');
        backFace.className = `sheet-face sheet-back ${backPage.type === 'cover' || backPage.type === 'back-cover' ? 'page-is-cover' : ''}`;
        backFace.appendChild(createPageElement(backPage, s * 2 + 1));

        sheet.appendChild(frontFace);
        sheet.appendChild(backFace);
        volume.appendChild(sheet);
        sheetElements.push(sheet);
      }

      updateSheetZIndices();
      updateBookVolumeBalance();
      updateBookHUD();
    }

    function renderMobilePage(direction = 0) {
      volume.querySelectorAll('.mobile-page-card').forEach((n) => n.remove());
      const page = pages[mobilePageIdx];
      const animClass = direction > 0 ? 'flip-next' : direction < 0 ? 'flip-prev' : '';
      const card = document.createElement('div');
      card.className = `mobile-page-card sheet-face ${page.type === 'cover' || page.type === 'back-cover' ? 'page-is-cover' : ''} ${animClass}`;
      card.appendChild(createPageElement(page, mobilePageIdx));
      volume.appendChild(card);
      updateBookVolumeBalance();
      updateBookHUD();
    }

    function updateSheetZIndices(movingSheetIdx = -1) {
      sheetElements.forEach((sheet, idx) => {
        if (idx === movingSheetIdx) sheet.style.zIndex = String(totalSheets + 25);
        else if (idx < flippedSheets) sheet.style.zIndex = String(idx + 1);
        else sheet.style.zIndex = String(totalSheets - idx);
      });
    }

    function goToSheet(target) {
      const clamped = Math.max(0, Math.min(totalSheets, target));
      if (clamped === flippedSheets) return;

      const movingIdx = clamped > flippedSheets ? flippedSheets : flippedSheets - 1;
      const movingSheet = sheetElements[movingIdx];
      flippedSheets = clamped;

      updateSheetZIndices(movingIdx);
      if (movingSheet) {
        movingSheet.classList.add('is-turning');
        applyDynamicTurnShading(movingSheet, 0.5);
        setTimeout(() => {
          movingSheet.classList.remove('is-turning');
          resetSheetEffects(movingSheet);
        }, 640);
      }

      sheetElements.forEach((sheet, idx) => sheet.classList.toggle('flipped', idx < flippedSheets));
      updateBookVolumeBalance();
      setTimeout(() => updateSheetZIndices(), 480);
      updateBookHUD();
    }

    function goToPage(pageIdx) {
      clearTimeout(cascadeTimer);
      const clampedPage = Math.max(0, Math.min(pages.length - 1, pageIdx));
      if (isMobileView()) {
        const dir = clampedPage >= mobilePageIdx ? 1 : -1;
        mobileLastDir = dir;
        mobilePageIdx = clampedPage;
        renderMobilePage(dir);
        return;
      }

      const targetSheets = clampedPage === 0 ? 0 : Math.floor((clampedPage + 1) / 2);
      if (targetSheets === flippedSheets) {
        updateBookHUD();
        return;
      }

      const step = targetSheets > flippedSheets ? 1 : -1;
      function stepNext() {
        if (flippedSheets === targetSheets) return;
        goToSheet(flippedSheets + step);
        if (flippedSheets !== targetSheets) {
          cascadeTimer = setTimeout(stepNext, 95);
        }
      }
      stepNext();
    }

    function updateBookHUD() {
      let currentPageObj;
      if (isMobileView()) {
        currentPageObj = pages[mobilePageIdx];
        if (spreadLabel) spreadLabel.textContent = mobilePageIdx === 0 ? 'Front Cover' : `Page ${mobilePageIdx} of ${pages.length - 1}`;
        if (prevBtn) prevBtn.disabled = mobilePageIdx === 0;
        if (nextBtn) nextBtn.disabled = mobilePageIdx >= pages.length - 1;
      } else {
        if (flippedSheets === 0) {
          currentPageObj = pages[0];
          if (spreadLabel) spreadLabel.textContent = 'Front Cover';
        } else if (flippedSheets === totalSheets) {
          currentPageObj = pages[pages.length - 1];
          if (spreadLabel) spreadLabel.textContent = 'Back Cover';
        } else {
          const leftIdx = flippedSheets * 2 - 1;
          const rightIdx = flippedSheets * 2;
          currentPageObj = pages[leftIdx];
          if (spreadLabel) spreadLabel.textContent = `Pages ${leftIdx}–${rightIdx} of ${pages.length - 1}`;
        }
        if (prevBtn) prevBtn.disabled = flippedSheets === 0;
        if (nextBtn) nextBtn.disabled = flippedSheets >= totalSheets;
      }

      if (sectionLabel && currentPageObj) sectionLabel.textContent = currentPageObj.title;
      const activeGroup = currentPageObj?.group || 'cover';
      chaptersBar?.querySelectorAll('.book-chapter-tab').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.chapter === activeGroup);
      });
    }

    if (chaptersBar) {
      chaptersBar.innerHTML = CHAPTERS.map(
        (ch) => `<button type="button" class="book-chapter-tab" data-chapter="${ch.id}">${ch.label}</button>`
      ).join('');
      chaptersBar.querySelectorAll('.book-chapter-tab').forEach((btn) => {
        btn.addEventListener('click', () => goToPage(chapterFirstPage[btn.dataset.chapter] ?? 0));
      });
    }

    const turnPage = (delta) => isMobileView() ? goToPage(mobilePageIdx + delta) : goToSheet(flippedSheets + delta);
    prevBtn?.addEventListener('click', () => turnPage(-1));
    nextBtn?.addEventListener('click', () => turnPage(1));

    // Real-time Cursor / Touch drag-to-flip physics with zero text selection
    let isPointerDown = false;
    let isDraggingPage = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragStartTime = 0;
    let dragSheetIdx = -1;
    let dragDirection = 0;
    let dragProgress = 0;
    let volumeRect = null;

    volume.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      if (e.target.closest('a, input, textarea')) return;

      // Immediately kill any text selection on press
      clearAnyTextSelection();
      if (!e.target.closest('.book-item-row')) {
        e.preventDefault();
      }

      volumeRect = volume.getBoundingClientRect();
      isPointerDown = true;
      isDraggingPage = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragStartTime = performance.now();
      dragProgress = 0;

      if (isMobileView()) {
        dragSheetIdx = -99;
        dragDirection = 0;
        return;
      }

      const spineX = volumeRect.left + volumeRect.width / 2;
      if (e.clientX >= spineX && flippedSheets < totalSheets) {
        dragSheetIdx = flippedSheets;
        dragDirection = 1;
      } else if (e.clientX < spineX && flippedSheets > 0) {
        dragSheetIdx = flippedSheets - 1;
        dragDirection = -1;
      } else {
        dragSheetIdx = -1;
        dragDirection = 0;
      }
    });

    window.addEventListener('pointermove', (e) => {
      if (!isPointerDown || !volumeRect) return;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;

      if (!isDraggingPage) {
        if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(dy) * 0.8) return;
        isDraggingPage = true;
        clearAnyTextSelection();
        volume.classList.add('dragging');
        if (!isMobileView() && dragSheetIdx >= 0 && sheetElements[dragSheetIdx]) {
          sheetElements[dragSheetIdx].classList.add('dragging');
          updateSheetZIndices(dragSheetIdx);
        }
      }

      clearAnyTextSelection();

      if (isMobileView()) {
        const card = volume.querySelector('.mobile-page-card');
        if (card) {
          const ratio = Math.max(-1, Math.min(1, dx / (volumeRect.width * 0.72)));
          card.style.transition = 'none';
          card.style.transform = `perspective(1200px) rotateY(${ratio * 28}deg)`;
        }
        return;
      }

      if (dragSheetIdx < 0 || !sheetElements[dragSheetIdx]) return;
      const sheet = sheetElements[dragSheetIdx];
      const pageW = volumeRect.width / 2;

      if (dragDirection === 1) {
        dragProgress = Math.max(0, Math.min(1, -dx / (pageW * 0.78)));
        const angle = -180 * dragProgress;
        sheet.style.transform = `rotateY(${angle.toFixed(2)}deg) translateZ(${(Math.sin(dragProgress * Math.PI) * 18).toFixed(1)}px)`;
        applyDynamicTurnShading(sheet, dragProgress);
      } else {
        dragProgress = Math.max(0, Math.min(1, dx / (pageW * 0.78)));
        const angle = -180 + 180 * dragProgress;
        sheet.style.transform = `rotateY(${angle.toFixed(2)}deg) translateZ(${(Math.sin(dragProgress * Math.PI) * 18).toFixed(1)}px)`;
        applyDynamicTurnShading(sheet, 1 - dragProgress);
      }
    });

    function finishPageDrag(e) {
      if (!isPointerDown) return;
      isPointerDown = false;
      if (isDraggingPage) {
        suppressRowClick = true;
        clearAnyTextSelection();
        setTimeout(() => { suppressRowClick = false; }, 120);
      }
      volume.classList.remove('dragging');
      const dx = e ? e.clientX - dragStartX : 0;
      const elapsed = performance.now() - dragStartTime;

      if (isMobileView()) {
        const card = volume.querySelector('.mobile-page-card');
        if (card) {
          card.style.transition = '';
          card.style.transform = '';
        }
        if (isDraggingPage && Math.abs(dx) > 42) turnPage(dx < 0 ? 1 : -1);
        isDraggingPage = false;
        return;
      }

      if (isDraggingPage && dragSheetIdx >= 0) {
        const sheet = sheetElements[dragSheetIdx];
        if (sheet) {
          sheet.classList.remove('dragging');
          sheet.style.transform = '';
          resetSheetEffects(sheet);
        }
        const fastFlick = elapsed < 260 && dragProgress > 0.08;
        if (dragProgress > 0.22 || fastFlick) {
          goToSheet(flippedSheets + dragDirection);
        } else {
          updateSheetZIndices(dragSheetIdx);
          setTimeout(() => updateSheetZIndices(), 420);
        }
      } else if (!isDraggingPage && e && !e.target.closest('.book-item-row') && !e.target.closest('a')) {
        if (dragDirection !== 0) goToSheet(flippedSheets + dragDirection);
      }

      isDraggingPage = false;
      dragSheetIdx = -1;
    }

    window.addEventListener('pointerup', finishPageDrag);
    window.addEventListener('pointercancel', finishPageDrag);

    dietBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        dietBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeBookDiet = btn.dataset.bookDiet;
        highlightedItemId = null;
        renderAllSheets();
      });
    });

    searchInput?.addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      if (!searchResults) return;
      if (!q) {
        searchResults.hidden = true;
        searchResults.innerHTML = '';
        return;
      }

      const matches = searchableItems
        .filter((it) => it.name.toLowerCase().includes(q) || it.sectionTitle.toLowerCase().includes(q))
        .slice(0, 10);

      if (matches.length === 0) {
        searchResults.innerHTML = '<div class="book-search-item"><span>No matching dish found.</span></div>';
        searchResults.hidden = false;
        return;
      }

      searchResults.innerHTML = matches
        .map(
          (m) => `
            <button type="button" class="book-search-item" data-jump-page="${m.pageIdx}" data-item-id="${m.itemId}">
              <span>${m.name}<small>${m.sectionTitle} · Page ${m.pageIdx}</small></span>
              <strong>${m.price}</strong>
            </button>
          `
        )
        .join('');
      searchResults.hidden = false;

      searchResults.querySelectorAll('.book-search-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          highlightedItemId = btn.dataset.itemId;
          searchResults.hidden = true;
          renderAllSheets();
          goToPage(Number(btn.dataset.jumpPage));
        });
      });
    });

    document.addEventListener('click', (e) => {
      if (searchResults && !e.target.closest('.book-search-box')) searchResults.hidden = true;
    });

    function openBook(chapterGroup = null) {
      closeMobileDrawer();
      clearAnyTextSelection();
      menuBookOverlay.classList.add('open');
      menuBookOverlay.setAttribute('aria-hidden', 'false');
      document.body.classList.add('book-open');

      if (chapterGroup && chapterFirstPage[chapterGroup] !== undefined) {
        setTimeout(() => goToPage(chapterFirstPage[chapterGroup]), 220);
      } else if (flippedSheets === 0 && !isMobileView()) {
        setTimeout(() => {
          if (menuBookOverlay.classList.contains('open') && flippedSheets === 0) goToSheet(1);
        }, 480);
      }
    }

    function closeBook() {
      clearTimeout(cascadeTimer);
      menuBookOverlay.classList.remove('open');
      menuBookOverlay.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('book-open');
    }

    closeMenuBookGlobal = closeBook;
    turnBookPageGlobal = turnPage;

    document.querySelectorAll('[data-open-menu-book]').forEach((btn) => btn.addEventListener('click', () => openBook()));
    document.querySelectorAll('[data-open-menu-chapter]').forEach((btn) => btn.addEventListener('click', () => openBook(btn.dataset.openMenuChapter)));
    document.getElementById('close-menu-book')?.addEventListener('click', closeBook);
    document.getElementById('book-reserve-btn')?.addEventListener('click', () => {
      closeBook();
      openReserveModal();
    });

    let lastMobileState = isMobileView();
    window.addEventListener('resize', () => {
      const nowMobile = isMobileView();
      if (nowMobile !== lastMobileState) {
        lastMobileState = nowMobile;
        renderAllSheets();
      }
    });

    renderAllSheets();
  }

  /* ------------------------------------------------------------------------
     5. CLEAN DISH DETAIL MODAL (NO IRRELEVANT IMAGES) & GALLERY LIGHTBOX
     ------------------------------------------------------------------------ */
  const dishModal = document.getElementById('dish-modal');
  let activeModalDish = null;

  function openDishModal(item) {
    if (!dishModal) return;
    activeModalDish = item;

    const dietBadge = document.getElementById('modal-dish-diet');
    if (dietBadge) {
      if (item.diet === 'veg') {
        dietBadge.textContent = 'Vegetarian';
        dietBadge.className = 'diet-pill veg-tag';
      } else if (item.diet === 'mixed') {
        dietBadge.textContent = 'Veg & Non-Veg Options';
        dietBadge.className = 'diet-pill';
      } else {
        dietBadge.textContent = 'Non-Vegetarian';
        dietBadge.className = 'diet-pill non-veg-tag';
      }
    }

    const popularBadge = document.getElementById('modal-dish-popular');
    if (popularBadge) popularBadge.hidden = !item.special;

    document.getElementById('modal-dish-title').textContent = item.name;
    document.getElementById('modal-dish-price').textContent = item.price;
    document.getElementById('modal-dish-category').textContent = item.category || '';
    document.getElementById('modal-dish-desc').textContent = item.desc;
    document.getElementById('modal-dish-spices').textContent = item.venues || 'RK Paradise & RK Family Restaurant';

    dishModal.classList.add('open');
    dishModal.setAttribute('aria-hidden', 'false');
  }

  function closeDishModal() {
    dishModal?.classList.remove('open');
    dishModal?.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('close-dish-modal')?.addEventListener('click', closeDishModal);
  document.getElementById('modal-close-secondary')?.addEventListener('click', closeDishModal);
  dishModal?.addEventListener('click', (e) => { if (e.target === dishModal) closeDishModal(); });
  document.getElementById('modal-reserve-btn')?.addEventListener('click', () => {
    const dishName = activeModalDish ? activeModalDish.name : '';
    closeDishModal();
    closeMenuBookGlobal();
    openReserveModal(dishName ? `Dish Request: ${dishName}` : '');
  });

  const lightboxModal = document.getElementById('lightbox-modal');
  let currentGalleryIdx = 0;

  function renderLightbox(idx) {
    currentGalleryIdx = (idx + GALLERY_DATA.length) % GALLERY_DATA.length;
    const item = GALLERY_DATA[currentGalleryIdx];
    document.getElementById('lightbox-img').src = item.image;
    document.getElementById('lightbox-img').alt = item.title;
    document.getElementById('lightbox-title').textContent = item.title;
    document.getElementById('lightbox-desc').textContent = item.desc;
  }

  function openLightbox(idx) {
    if (!lightboxModal) return;
    renderLightbox(idx);
    lightboxModal.classList.add('open');
    lightboxModal.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    lightboxModal?.classList.remove('open');
    lightboxModal?.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.gallery-card').forEach((card) => {
    const idx = Number(card.dataset.galleryIndex || 0);
    card.addEventListener('click', () => openLightbox(idx));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  document.getElementById('close-lightbox')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev')?.addEventListener('click', () => renderLightbox(currentGalleryIdx - 1));
  document.getElementById('lightbox-next')?.addEventListener('click', () => renderLightbox(currentGalleryIdx + 1));
  lightboxModal?.addEventListener('click', (e) => { if (e.target === lightboxModal) closeLightbox(); });

  /* ------------------------------------------------------------------------
     6. DUAL-VENUE TABLE & ROOM RESERVATION SYSTEM + WHATSAPP PASS
     ------------------------------------------------------------------------ */
  const reserveModal = document.getElementById('reserve-modal');

  function setDefaultDates() {
    const today = new Date();
    const iso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    ['book-date', 'm-date'].forEach((id) => {
      const input = document.getElementById(id);
      if (input) {
        input.min = iso;
        if (!input.value) input.value = iso;
      }
    });
  }

  function openReserveModal(prefillNote = '', prefillVenue = '') {
    if (!reserveModal) return;
    const notesField = document.getElementById('m-notes');
    const venueField = document.getElementById('m-venue');
    const seatingField = document.getElementById('m-seating');
    if (notesField && prefillNote) notesField.value = prefillNote;
    if (venueField && prefillVenue) venueField.value = prefillVenue;
    if (seatingField && prefillVenue.includes('Room')) seatingField.value = 'Double AC Room';
    reserveModal.classList.add('open');
    reserveModal.setAttribute('aria-hidden', 'false');
  }

  function closeReserveModal() {
    reserveModal?.classList.remove('open');
    reserveModal?.setAttribute('aria-hidden', 'true');
  }

  ['open-reserve-header', 'open-reserve-hero', 'open-reserve-mobile'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', () => {
      closeMobileDrawer();
      openReserveModal();
    });
  });

  document.querySelectorAll('[data-book-venue]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const venue = btn.dataset.bookVenue || 'RK Paradise — Opp. Bus Stand';
      openReserveModal('', venue);
    });
  });

  document.getElementById('close-reserve-modal')?.addEventListener('click', closeReserveModal);
  reserveModal?.addEventListener('click', (e) => { if (e.target === reserveModal) closeReserveModal(); });

  function getVenueWhatsAppNumber(venue) {
    if (venue.includes('RK Family Restaurant')) return '919390066464';
    return '919160694343';
  }

  function showConfirmedPass({ venue, name, phone, date, time, guests, seating, notes }) {
    const form = document.getElementById('inline-booking-form');
    const pass = document.getElementById('reservation-pass');
    if (!form || !pass) return;

    const prefix = venue.includes('RK Family') ? 'RKF' : 'RKP';
    const code = `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
    document.getElementById('pass-code').textContent = code;
    document.getElementById('pass-guest-name').textContent = `Ready for ${name}`;
    document.getElementById('pass-summary').textContent =
      `Booking request prepared for ${venue}. Tap below to send this directly via WhatsApp or show pass code ${code}.`;

    document.getElementById('pass-details').innerHTML = `
      <div class="pass-detail-item" style="grid-column: span 2;"><span>Destination</span><strong>${venue}</strong></div>
      <div class="pass-detail-item"><span>Date</span><strong>${date}</strong></div>
      <div class="pass-detail-item"><span>Time</span><strong>${time}</strong></div>
      <div class="pass-detail-item"><span>Guests</span><strong>${guests} Guests</strong></div>
      <div class="pass-detail-item"><span>Preference</span><strong>${seating}</strong></div>
      ${notes ? `<div class="pass-detail-item" style="grid-column: span 2;"><span>Notes</span><strong>${notes}</strong></div>` : ''}
    `;

    const waMsg = [
      `Hello ${venue}!`,
      `Booking Ref: ${code}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Date: ${date} | Time: ${time}`,
      `Guests: ${guests} | Preference: ${seating}`,
      notes ? `Notes: ${notes}` : ''
    ].filter(Boolean).join('\n');

    const waBtn = document.getElementById('pass-whatsapp-btn');
    if (waBtn) {
      waBtn.href = `https://wa.me/${getVenueWhatsAppNumber(venue)}?text=${encodeURIComponent(waMsg)}`;
    }

    form.hidden = true;
    pass.hidden = false;
    attachTilt(pass);
    document.getElementById('visit')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function initBookingControls() {
    setDefaultDates();

    const guestInput = document.getElementById('book-guests');
    document.querySelectorAll('.step-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!guestInput) return;
        const nextVal = Math.max(1, Math.min(30, Number(guestInput.value) + Number(btn.dataset.step)));
        guestInput.value = String(nextVal);
      });
    });

    let selectedTime = '7:30 PM';
    const chips = document.querySelectorAll('#inline-time-slots .time-chip');
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        chips.forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        selectedTime = chip.dataset.time;
      });
    });

    document.getElementById('inline-booking-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      showConfirmedPass({
        venue: document.getElementById('book-venue').value,
        name: document.getElementById('book-name').value.trim(),
        phone: document.getElementById('book-phone').value.trim(),
        date: document.getElementById('book-date').value,
        time: selectedTime,
        guests: document.getElementById('book-guests').value,
        seating: document.getElementById('book-seating').value,
        notes: document.getElementById('book-notes').value.trim()
      });
    });

    document.getElementById('modify-booking-btn')?.addEventListener('click', () => {
      const form = document.getElementById('inline-booking-form');
      const pass = document.getElementById('reservation-pass');
      if (form && pass) {
        pass.hidden = true;
        form.hidden = false;
      }
    });

    document.getElementById('modal-booking-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const payload = {
        venue: document.getElementById('m-venue').value,
        name: document.getElementById('m-name').value.trim(),
        phone: document.getElementById('m-phone').value.trim(),
        date: document.getElementById('m-date').value,
        time: document.getElementById('m-time').value,
        guests: document.getElementById('m-guests').value,
        seating: document.getElementById('m-seating').value,
        notes: document.getElementById('m-notes').value.trim()
      };
      closeReserveModal();
      showConfirmedPass(payload);
    });
  }

  /* ------------------------------------------------------------------------
     7. NAVIGATION, KEYBOARD & REVEAL ANIMATIONS
     ------------------------------------------------------------------------ */
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileToggle = document.getElementById('mobile-menu-toggle');

  function closeMobileDrawer() {
    mobileDrawer?.classList.remove('open');
    mobileDrawer?.setAttribute('aria-hidden', 'true');
    mobileToggle?.setAttribute('aria-expanded', 'false');
  }

  function initNavigationAndReveals() {
    const header = document.getElementById('site-header');
    window.addEventListener('scroll', () => {
      header?.classList.toggle('scrolled', window.scrollY > 36);
    }, { passive: true });

    mobileToggle?.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('open');
      mobileDrawer.setAttribute('aria-hidden', String(!open));
      mobileToggle.setAttribute('aria-expanded', String(open));
    });

    document.querySelectorAll('.mobile-link').forEach((link) => link.addEventListener('click', closeMobileDrawer));

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (dishModal?.classList.contains('open')) closeDishModal();
        else if (lightboxModal?.classList.contains('open')) closeLightbox();
        else if (reserveModal?.classList.contains('open')) closeReserveModal();
        else if (menuBookOverlay?.classList.contains('open')) closeMenuBookGlobal();
        else closeMobileDrawer();
      } else if (lightboxModal?.classList.contains('open')) {
        if (e.key === 'ArrowLeft') renderLightbox(currentGalleryIdx - 1);
        if (e.key === 'ArrowRight') renderLightbox(currentGalleryIdx + 1);
      } else if (menuBookOverlay?.classList.contains('open') && document.activeElement?.tagName !== 'INPUT') {
        if (e.key === 'ArrowLeft') turnBookPageGlobal(-1);
        if (e.key === 'ArrowRight') turnBookPageGlobal(1);
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll('.reveal, .reveal-delay').forEach((el) => observer.observe(el));
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeroWebGL();
    initTiltCards();
    initMenuBook();
    initBookingControls();
    initNavigationAndReveals();
  });
})();
