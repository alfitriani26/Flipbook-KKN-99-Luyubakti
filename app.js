/**
 * Pengendali utama navigasi dan render Flipbook Profil Desa Luyubakti 2026.
 */
(function () {
  const pages = FLIPBOOK_DATA.pages;
  const chapters = FLIPBOOK_DATA.chapters;
  const totalPages = pages.length;

  // Hitung halaman awal setiap bab secara dinamis
  const chapterStartMap = {};
  pages.forEach((page, index) => {
    if (page.chapterId && chapterStartMap[page.chapterId] === undefined) {
      chapterStartMap[page.chapterId] = index;
    }
  });

  const scaleWrap = document.getElementById("book-scale-wrap");
  const viewport = document.getElementById("book-viewport");
  const stageContainer = document.querySelector(".stage");
  const btnZoomOut = document.getElementById("btn-zoom-out");
  const btnZoomIn = document.getElementById("btn-zoom-in");
  const btnResetZoom = document.getElementById("btn-reset-zoom");
  const zoomLevelLabel = document.getElementById("zoom-level-label");
  const btnCover = document.getElementById("btn-cover");
  const btnToc = document.getElementById("btn-toc");
  const btnSearch = document.getElementById("btn-search");
  const btnShareLink = document.getElementById("btn-share-link");
  const shareLinkLabel = document.getElementById("share-link-label");
  const searchDialog = document.getElementById("search-dialog");
  const btnCloseSearch = document.getElementById("btn-close-search");
  const searchInput = document.getElementById("search-input");
  const searchMeta = document.getElementById("search-meta");
  const searchResults = document.getElementById("search-results");
  const lightboxDialog = document.getElementById("lightbox-dialog");
  const btnCloseLightbox = document.getElementById("btn-close-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnMobilePrev = document.getElementById("btn-mobile-prev");
  const btnMobileNext = document.getElementById("btn-mobile-next");
  const pageSelect = document.getElementById("page-select");
  const chapterPills = document.getElementById("chapter-pills");
  const progressFill = document.getElementById("progress-fill");
  const bottomIndicator = document.getElementById("bottom-page-indicator");
  const btnHighlightIsi = document.getElementById("btn-highlight-isi");
  const isiCountPill = document.getElementById("isi-count-pill");
  const btnDownloadPdf = document.getElementById("btn-download-pdf");
  const printBook = document.getElementById("print-book");

  const FLIP_DURATION = 680;
  const BOOK_SPREAD_W = 1140;
  const BOOK_COVER_W = 570;
  const BOOK_H = 720;

  let currentPage = 0;
  let lastDirection = "next";
  let highlightIsi = true;
  let flipTimer = null;
  let flipRaf = null;

  // Interactive book-only zoom state (header & footer stay fixed at 100%)
  const MIN_ZOOM = 1;
  const MAX_ZOOM = 3.5;
  let baseScale = 1;
  let baseBookW = BOOK_SPREAD_W;
  let userZoom = 1;
  let panX = 0;
  let panY = 0;

  function buildCtx(index, animClass = "") {
    return {
      pageNumber: index + 1,
      totalPages,
      chapters,
      chapterStartMap,
      animClass
    };
  }

  function countPlaceholders() {
    const jsonText = JSON.stringify(FLIPBOOK_DATA.pages);
    const matches = jsonText.match(/\[isi\]/gi);
    return matches ? matches.length : 0;
  }

  function populatePageSelect() {
    pageSelect.innerHTML = pages
      .map((page, index) => {
        const label =
          page.type === "cover"
            ? "Sampul Buku"
            : page.type === "back-cover"
              ? "Sampul Belakang"
              : `${page.category} — ${page.left?.title || page.id}`;
        return `<option value="${index}">Hal. ${index + 1}: ${escapeHtml(label)}</option>`;
      })
      .join("");
  }

  function populateChapterPills() {
    const tocIndex = chapterStartMap.toc ?? 3;
    const pills = [
      { id: "cover", label: "Sampul", target: 0 },
      { id: "pendahuluan", label: "Pengantar & Peta", target: chapterStartMap.pendahuluan ?? 1 },
      { id: "toc", label: "Daftar Isi", target: tocIndex },
      ...chapters.map((ch) => ({
        id: ch.id,
        label: ch.title,
        target: chapterStartMap[ch.id] ?? 0
      }))
    ];

    chapterPills.innerHTML = pills
      .map(
        (pill) => `
        <button
          type="button"
          class="chapter-pill"
          data-chapter-id="${escapeHtml(pill.id)}"
          data-goto-page="${pill.target}"
        >
          ${escapeHtml(pill.label)}
        </button>`
      )
      .join("");
  }

  function updateHash(index) {
    const targetHash = `#hal=${index + 1}`;
    if (window.location.hash !== targetHash) {
      history.replaceState(null, "", targetHash);
    }
  }

  function readPageFromHash() {
    const match = window.location.hash.match(/^#hal=(\d+)$/);
    if (!match) return 0;
    const parsed = parseInt(match[1], 10) - 1;
    if (Number.isNaN(parsed)) return 0;
    return Math.max(0, Math.min(totalPages - 1, parsed));
  }

  function updateChrome(index) {
    const page = pages[index];
    btnPrev.disabled = index === 0;
    btnNext.disabled = index === totalPages - 1;
    if (btnMobilePrev) btnMobilePrev.disabled = index === 0;
    if (btnMobileNext) btnMobileNext.disabled = index === totalPages - 1;
    pageSelect.value = String(index);

    const progressRatio = totalPages > 1 ? (index + 1) / totalPages : 1;
    progressFill.style.transform = `scaleX(${progressRatio})`;
    bottomIndicator.textContent = `Halaman ${index + 1} dari ${totalPages}`;

    // Sorot pill bab aktif & pastikan terlihat di layar mobile
    document.querySelectorAll(".chapter-pill").forEach((pill) => {
      const isActive = pill.getAttribute("data-chapter-id") === page.chapterId;
      pill.classList.toggle("chapter-pill--active", isActive);
      if (isActive && window.matchMedia("(max-width: 960px)").matches) {
        pill.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    });

    updateHash(index);
  }

  function isSingleCoverType(page) {
    return page && (page.type === "cover" || page.type === "back-cover");
  }

  function cancelActiveFlip() {
    if (flipTimer) {
      clearTimeout(flipTimer);
      flipTimer = null;
    }
    if (flipRaf) {
      cancelAnimationFrame(flipRaf);
      flipRaf = null;
    }
  }

  function clampPan() {
    if (!scaleWrap) return;
    if (userZoom <= 1.001) {
      panX = 0;
      panY = 0;
      return;
    }
    const baseW = scaleWrap.offsetWidth || 0;
    const baseH = scaleWrap.offsetHeight || 0;
    const stageW = stageContainer ? stageContainer.clientWidth : window.innerWidth;
    const stageH = stageContainer ? stageContainer.clientHeight : window.innerHeight;
    const maxX = Math.max(0, (baseW * userZoom - Math.min(stageW, baseW)) / 2 + 24);
    const maxY = Math.max(0, (baseH * userZoom - Math.min(stageH, baseH)) / 2 + 24);
    panX = Math.max(-maxX, Math.min(maxX, panX));
    panY = Math.max(-maxY, Math.min(maxY, panY));
  }

  function applyZoomTransform(isPanning = false) {
    if (!scaleWrap || !viewport) return;
    if (window.matchMedia("(max-width: 960px)").matches) {
      viewport.style.transform = "none";
      scaleWrap.classList.remove("is-zoomed", "is-panning");
      return;
    }
    clampPan();
    const zoomed = userZoom > 1.02;
    const wrapW = BOOK_SPREAD_W * baseScale;
    const baseW = baseBookW * baseScale;
    const baseH = BOOK_H * baseScale;
    const centerShift = (wrapW - baseW) / 2;
    const offsetX = (baseW * (userZoom - 1)) / 2;
    const offsetY = (baseH * (userZoom - 1)) / 2;
    const effectiveScale = baseScale * userZoom;

    // Single combined scale() on #book-viewport keeps text & vector graphics razor-sharp
    // Constant scaleWrap width prevents nav arrows & stage from jumping when opening/closing cover
    viewport.style.transform = `translate3d(${(centerShift + panX - offsetX).toFixed(1)}px, ${(panY - offsetY).toFixed(1)}px, 0) scale(${effectiveScale.toFixed(4)})`;
    scaleWrap.classList.toggle("is-zoomed", zoomed);
    scaleWrap.classList.toggle("is-panning", isPanning && zoomed);
    if (btnZoomOut) {
      btnZoomOut.disabled = userZoom <= MIN_ZOOM + 0.01;
    }
    if (btnZoomIn) {
      btnZoomIn.disabled = userZoom >= MAX_ZOOM - 0.01;
    }
    if (zoomLevelLabel) {
      zoomLevelLabel.textContent = `${Math.round(userZoom * 100)}%`;
    }
  }

  function resetZoom() {
    userZoom = 1;
    panX = 0;
    panY = 0;
    applyZoomTransform(false);
  }

  function updateBookScale(isSingle = isSingleCoverType(pages[currentPage])) {
    if (!scaleWrap || !viewport) return;
    if (window.matchMedia("(max-width: 960px)").matches) {
      viewport.classList.toggle("book-viewport--single", isSingle);
      viewport.style.width = "";
      viewport.style.height = "";
      viewport.style.transform = "none";
      scaleWrap.style.width = "100%";
      scaleWrap.style.height = "auto";
      scaleWrap.classList.remove("is-zoomed", "is-panning");
      return;
    }
    const isPhone = window.matchMedia("(max-width: 640px)").matches;
    const stageW = stageContainer ? stageContainer.clientWidth : window.innerWidth;
    const sideReserve = isPhone ? 16 : 136;
    const availW = Math.max(240, stageW - sideReserve);
    baseScale = Math.max(0.24, Math.min(1, availW / BOOK_SPREAD_W));
    baseBookW = isSingle ? BOOK_COVER_W : BOOK_SPREAD_W;

    viewport.classList.toggle("book-viewport--single", isSingle);
    viewport.style.width = `${baseBookW}px`;
    viewport.style.height = `${BOOK_H}px`;
    // Always reserve full spread width so opening/closing cover never shakes the layout or arrows
    scaleWrap.style.width = `${Math.round(BOOK_SPREAD_W * baseScale)}px`;
    scaleWrap.style.height = `${Math.round(BOOK_H * baseScale)}px`;
    applyZoomTransform(false);
  }

  function renderStatic(animClass = "") {
    cancelActiveFlip();
    const page = pages[currentPage];
    updateBookScale(isSingleCoverType(page));
    viewport.innerHTML = renderBookPage(page, buildCtx(currentPage, animClass));
    updateChrome(currentPage);
  }

  function easePaperTurn(t) {
    // Smooth natural paper inertia: gentle lift, swift sweep, soft settle
    return t < 0.5
      ? 4 * t * t * t
      : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function applyPaperPose(
    t,
    stageEl,
    leafEl,
    shadeFront,
    shadeBack,
    edgeFront,
    edgeBack,
    underShadow,
    castShadow,
    direction,
    stageFromX,
    stageToX,
    isCoverFlip
  ) {
    const sign = direction === "next" ? -1 : 1;
    const eased = easePaperTurn(t);
    const arc = Math.sin(Math.PI * t);
    const angle = sign * 180 * eased;

    // Sync cover slide with the exact same easing curve as the rotating leaf
    if (stageEl && stageFromX !== stageToX) {
      const sx = stageFromX + (stageToX - stageFromX) * eased;
      stageEl.style.transform = `translate3d(${sx.toFixed(3)}%, 0, 0)`;
    }

    if (leafEl) {
      // Keep hard cover opening/closing rock-solid on its hinge (no wobble/earthquake)
      const liftZ = isCoverFlip ? 0 : arc * 18;
      const tiltZ = isCoverFlip ? 0 : sign * arc * 0.55;
      leafEl.style.transform = `translate3d(0, 0, ${liftZ.toFixed(2)}px) rotateY(${angle.toFixed(3)}deg) rotateZ(${tiltZ.toFixed(3)}deg)`;
    }

    // Dynamic curved-paper lighting & shading sweep
    const absDeg = Math.abs(angle);
    if (shadeFront) {
      if (absDeg <= 92) {
        const shadeStrength = Math.sin((absDeg / 90) * Math.PI) * 0.2;
        const darkCrease = Math.max(0, (absDeg - 40) / 50) * 0.28;
        const gradDir = direction === "next" ? "90deg" : "270deg";
        const alpha = Math.min(0.32, shadeStrength * 0.35 + darkCrease);
        const sheen = Math.max(0, Math.sin((absDeg / 90) * Math.PI) * 0.14);
        shadeFront.style.opacity = "1";
        shadeFront.style.background = `linear-gradient(${gradDir}, rgba(2, 24, 58, ${(alpha * 0.45).toFixed(3)}) 0%, rgba(255, 252, 244, ${sheen.toFixed(3)}) 48%, rgba(2, 24, 58, ${alpha.toFixed(3)}) 100%)`;
      } else {
        shadeFront.style.opacity = "0";
      }
    }

    if (shadeBack) {
      if (absDeg >= 88) {
        const rem = 180 - absDeg;
        const shadeStrength = Math.sin((rem / 90) * Math.PI) * 0.2;
        const darkCrease = Math.max(0, (140 - absDeg) / 52) * 0.26;
        const gradDir = direction === "next" ? "270deg" : "90deg";
        const alpha = Math.min(0.32, shadeStrength * 0.35 + darkCrease);
        const sheen = Math.max(0, Math.sin((rem / 90) * Math.PI) * 0.14);
        shadeBack.style.opacity = "1";
        shadeBack.style.background = `linear-gradient(${gradDir}, rgba(2, 24, 58, ${(alpha * 0.45).toFixed(3)}) 0%, rgba(255, 252, 244, ${sheen.toFixed(3)}) 48%, rgba(2, 24, 58, ${alpha.toFixed(3)}) 100%)`;
      } else {
        shadeBack.style.opacity = "0";
      }
    }

    if (edgeFront) edgeFront.style.opacity = (arc * 0.85).toFixed(3);
    if (edgeBack) edgeBack.style.opacity = (arc * 0.85).toFixed(3);

    if (underShadow) {
      underShadow.style.opacity = (arc * 0.9).toFixed(3);
    }
    if (castShadow) {
      const settleRamp = t > 0.2 ? Math.sin(Math.PI * ((t - 0.2) / 0.8)) : 0;
      castShadow.style.opacity = (Math.max(0, settleRamp) * 0.82).toFixed(3);
    }
  }

  function renderBookFlip(fromIndex, toIndex, direction) {
    cancelActiveFlip();

    const oldPage = pages[fromIndex];
    const newPage = pages[toIndex];
    const oldCtx = buildCtx(fromIndex);
    const newCtx = buildCtx(toIndex);

    const isOpeningFront = oldPage.type === "cover" && direction === "next" && newPage.type !== "back-cover";
    const isClosingFront = newPage.type === "cover" && direction === "prev" && oldPage.type !== "back-cover";
    const isClosingBack = newPage.type === "back-cover" && direction === "next" && oldPage.type !== "cover";
    const isOpeningBack = oldPage.type === "back-cover" && direction === "prev" && newPage.type !== "cover";
    const isCoverFlip = isOpeningFront || isClosingFront || isClosingBack || isOpeningBack;

    // Jumping directly between non-adjacent single covers falls back to crisp static render
    if (isSingleCoverType(oldPage) && isSingleCoverType(newPage)) {
      renderStatic();
      return;
    }

    // Use full spread box during flip so spine aligns smoothly at identical scale
    updateBookScale(false);

    let stageFromX = 0;
    let stageToX = 0;
    let spreadTransparent = false;
    let baseLeft = "";
    let baseRight = "";
    let leafFront = "";
    let leafBack = "";

    if (isOpeningFront) {
      stageFromX = -25;
      stageToX = 0;
      spreadTransparent = true;
      baseLeft = '<div class="flip-void"></div>';
      baseRight = renderRightPanel(newPage, newCtx);
      leafFront = renderCoverSingle(oldPage, { matchScreen: true, pageNumber: oldCtx.pageNumber, totalPages });
      leafBack = renderLeftHalf(newPage);
    } else if (isClosingFront) {
      stageFromX = 0;
      stageToX = -25;
      spreadTransparent = true;
      baseLeft = '<div class="flip-void"></div>';
      baseRight = renderRightPanel(oldPage, oldCtx);
      leafFront = renderLeftHalf(oldPage);
      leafBack = renderCoverSingle(newPage, { matchScreen: true, pageNumber: newCtx.pageNumber, totalPages });
    } else if (isClosingBack) {
      stageFromX = 0;
      stageToX = 25;
      spreadTransparent = true;
      baseLeft = renderLeftHalf(oldPage);
      baseRight = '<div class="flip-void"></div>';
      leafFront = renderRightPanel(oldPage, oldCtx);
      leafBack = renderBackCoverSingle(newPage, { matchScreen: true, pageNumber: newCtx.pageNumber, totalPages });
    } else if (isOpeningBack) {
      stageFromX = 25;
      stageToX = 0;
      spreadTransparent = true;
      baseLeft = renderLeftHalf(newPage);
      baseRight = '<div class="flip-void"></div>';
      leafFront = renderBackCoverSingle(oldPage, { matchScreen: true, pageNumber: oldCtx.pageNumber, totalPages });
      leafBack = renderRightPanel(newPage, newCtx);
    } else {
      baseLeft = direction === "next" ? renderLeftHalf(oldPage) : renderLeftHalf(newPage);
      baseRight = direction === "next" ? renderRightPanel(newPage, newCtx) : renderRightPanel(oldPage, oldCtx);
      leafFront = direction === "next" ? renderRightPanel(oldPage, oldCtx) : renderLeftHalf(oldPage);
      leafBack = direction === "next" ? renderLeftHalf(newPage) : renderRightPanel(newPage, newCtx);
    }

    const baseClass = spreadTransparent
      ? "book-spread book-spread--base book-spread--transparent"
      : "book-spread book-spread--base";
    const castSideClass = direction === "next" ? "flip-cast-shadow--left" : "flip-cast-shadow--right";
    const showCastShadow = !isOpeningFront && !isClosingBack;

    viewport.innerHTML = `
      <div class="flip-stage">
        <article class="${baseClass}" aria-label="${escapeHtml(newPage.left?.title || newPage.category)}">
          ${baseLeft}
          ${baseRight}
        </article>
        <div class="flip-under-shadow flip-under-shadow--${direction}" aria-hidden="true"></div>
        ${showCastShadow ? `<div class="flip-cast-shadow ${castSideClass}" aria-hidden="true"></div>` : ""}
        <div class="flip-leaf flip-leaf--${direction}" aria-hidden="true">
          <div class="flip-face flip-face--front">
            ${leafFront}
            <div class="flip-face-shade" data-shade="front"></div>
            <div class="flip-edge-sheen" data-edge="front"></div>
          </div>
          <div class="flip-face flip-face--back">
            ${leafBack}
            <div class="flip-face-shade" data-shade="back"></div>
            <div class="flip-edge-sheen" data-edge="back"></div>
          </div>
        </div>
      </div>
    `;

    updateChrome(toIndex);

    const stageEl = viewport.querySelector(".flip-stage");
    const leafEl = viewport.querySelector(".flip-leaf");
    const shadeFront = viewport.querySelector('[data-shade="front"]');
    const shadeBack = viewport.querySelector('[data-shade="back"]');
    const edgeFront = viewport.querySelector('[data-edge="front"]');
    const edgeBack = viewport.querySelector('[data-edge="back"]');
    const underShadow = viewport.querySelector(".flip-under-shadow");
    const castShadow = viewport.querySelector(".flip-cast-shadow");

    const finishFlip = () => {
      cancelActiveFlip();
      updateBookScale(isSingleCoverType(newPage));
      viewport.innerHTML = renderBookPage(newPage, buildCtx(toIndex));
    };

    applyPaperPose(
      0,
      stageEl,
      leafEl,
      shadeFront,
      shadeBack,
      edgeFront,
      edgeBack,
      underShadow,
      castShadow,
      direction,
      stageFromX,
      stageToX,
      isCoverFlip
    );

    const startTime = performance.now();
    function tick(now) {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / FLIP_DURATION);
      applyPaperPose(
        t,
        stageEl,
        leafEl,
        shadeFront,
        shadeBack,
        edgeFront,
        edgeBack,
        underShadow,
        castShadow,
        direction,
        stageFromX,
        stageToX,
        isCoverFlip
      );
      if (t < 1) {
        flipRaf = requestAnimationFrame(tick);
      } else {
        finishFlip();
      }
    }
    flipRaf = requestAnimationFrame(tick);

    // Fallback safety timer in case tab is backgrounded
    flipTimer = setTimeout(finishFlip, FLIP_DURATION + 140);
  }

  function renderMobileFlip(fromIndex, toIndex, direction) {
    cancelActiveFlip();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      renderStatic();
      return;
    }

    const oldPage = pages[fromIndex];
    const newPage = pages[toIndex];
    const basePage = direction === "next" ? newPage : oldPage;
    const baseIndex = direction === "next" ? toIndex : fromIndex;
    const sheetPage = direction === "next" ? oldPage : newPage;
    const sheetIndex = direction === "next" ? fromIndex : toIndex;

    // Scroll gently back to top of book when navigating on narrow screens
    if (window.scrollY > 40) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    viewport.classList.toggle("book-viewport--single", isSingleCoverType(newPage));
    viewport.innerHTML = `
      <div class="mobile-flip-stage">
        <div class="mobile-flip-base mobile-flip-base--${direction}">
          ${renderBookPage(basePage, buildCtx(baseIndex))}
        </div>
        <div class="mobile-flip-sheet mobile-flip-sheet--${direction}" aria-hidden="true">
          ${renderBookPage(sheetPage, buildCtx(sheetIndex))}
        </div>
      </div>
    `;

    updateChrome(toIndex);

    flipTimer = setTimeout(() => {
      cancelActiveFlip();
      viewport.classList.toggle("book-viewport--single", isSingleCoverType(newPage));
      viewport.innerHTML = renderBookPage(newPage, buildCtx(toIndex));
    }, 580);
  }

  function goToPage(index) {
    const clamped = Math.max(0, Math.min(totalPages - 1, index));
    if (clamped === currentPage && viewport.innerHTML.trim() !== "") return;

    const prevIndex = currentPage;
    lastDirection = clamped < prevIndex ? "prev" : "next";
    currentPage = clamped;

    const isInitial = viewport.innerHTML.trim() === "";
    const isStackedMobile = window.matchMedia("(max-width: 960px)").matches;
    if (isInitial) {
      renderStatic();
    } else if (isStackedMobile) {
      renderMobileFlip(prevIndex, currentPage, lastDirection);
    } else {
      renderBookFlip(prevIndex, currentPage, lastDirection);
    }
  }

  // Event Listeners
  btnCover.addEventListener("click", () => goToPage(0));
  btnToc.addEventListener("click", () => goToPage(chapterStartMap.toc ?? 1));
  btnPrev.addEventListener("click", () => goToPage(currentPage - 1));
  btnNext.addEventListener("click", () => goToPage(currentPage + 1));
  if (btnMobilePrev) btnMobilePrev.addEventListener("click", () => goToPage(currentPage - 1));
  if (btnMobileNext) btnMobileNext.addEventListener("click", () => goToPage(currentPage + 1));
  if (btnResetZoom) btnResetZoom.addEventListener("click", resetZoom);
  if (btnZoomIn) {
    btnZoomIn.addEventListener("click", () => {
      userZoom = Math.min(MAX_ZOOM, Math.round((userZoom + 0.35) * 100) / 100);
      applyZoomTransform(false);
    });
  }
  if (btnZoomOut) {
    btnZoomOut.addEventListener("click", () => {
      const next = Math.max(MIN_ZOOM, Math.round((userZoom - 0.35) * 100) / 100);
      if (next <= 1.02) {
        resetZoom();
      } else {
        userZoom = next;
        applyZoomTransform(false);
      }
    });
  }

  // Gestur 2-jari (pinch-to-zoom), pan 1-jari saat zoom, double-tap, dan swipe halaman
  // Hanya area buku di dalam .stage yang berubah — header & footer tetap utuh 100%
  let touchStartX = 0;
  let touchStartY = 0;
  let touchTracking = false;
  let isPinching = false;
  let pinchStartDist = 0;
  let pinchStartZoom = 1;
  let pinchStartPanX = 0;
  let pinchStartPanY = 0;
  let pinchStartMidX = 0;
  let pinchStartMidY = 0;
  let panStartX = 0;
  let panStartY = 0;
  let panOriginX = 0;
  let panOriginY = 0;
  let isPanningTouch = false;
  let lastTapTime = 0;

  function touchDistance(t1, t2) {
    return Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
  }

  function touchMidpoint(t1, t2) {
    return {
      x: (t1.clientX + t2.clientX) / 2,
      y: (t1.clientY + t2.clientY) / 2
    };
  }

  function zoomAroundPoint(nextZoom, clientX, clientY) {
    if (!scaleWrap) return;
    const clampedZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, nextZoom));
    if (clampedZoom <= 1.02) {
      resetZoom();
      return;
    }
    const rect = scaleWrap.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const ratio = clampedZoom / userZoom;
    panX = (panX - (clientX - cx)) * ratio + (clientX - cx);
    panY = (panY - (clientY - cy)) * ratio + (clientY - cy);
    userZoom = clampedZoom;
    applyZoomTransform(false);
  }

  if (scaleWrap) {
    scaleWrap.addEventListener(
      "touchstart",
      (event) => {
        if (event.touches.length === 2) {
          event.preventDefault();
          isPinching = true;
          touchTracking = false;
          isPanningTouch = false;
          pinchStartDist = Math.max(10, touchDistance(event.touches[0], event.touches[1]));
          pinchStartZoom = userZoom;
          pinchStartPanX = panX;
          pinchStartPanY = panY;
          const mid = touchMidpoint(event.touches[0], event.touches[1]);
          pinchStartMidX = mid.x;
          pinchStartMidY = mid.y;
          return;
        }

        if (event.touches.length !== 1) return;
        if (event.target.closest("select, button, .chapter-pills, .topbar-actions")) {
          touchTracking = false;
          isPanningTouch = false;
          return;
        }

        const touch = event.touches[0];
        const now = Date.now();
        if (now - lastTapTime < 280) {
          lastTapTime = 0;
          if (userZoom > 1.15) {
            resetZoom();
          } else {
            zoomAroundPoint(2.1, touch.clientX, touch.clientY);
          }
          touchTracking = false;
          isPanningTouch = false;
          return;
        }
        lastTapTime = now;

        if (userZoom > 1.02) {
          isPanningTouch = true;
          touchTracking = false;
          panStartX = touch.clientX;
          panStartY = touch.clientY;
          panOriginX = panX;
          panOriginY = panY;
        } else {
          isPanningTouch = false;
          touchTracking = true;
          touchStartX = touch.clientX;
          touchStartY = touch.clientY;
        }
      },
      { passive: false }
    );

    scaleWrap.addEventListener(
      "touchmove",
      (event) => {
        if (isPinching && event.touches.length === 2) {
          event.preventDefault();
          const dist = Math.max(10, touchDistance(event.touches[0], event.touches[1]));
          const mid = touchMidpoint(event.touches[0], event.touches[1]);
          const nextZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, pinchStartZoom * (dist / pinchStartDist)));
          const ratio = nextZoom / pinchStartZoom;
          userZoom = nextZoom;
          panX = pinchStartPanX * ratio + (mid.x - pinchStartMidX);
          panY = pinchStartPanY * ratio + (mid.y - pinchStartMidY);
          applyZoomTransform(true);
          return;
        }

        if (isPanningTouch && event.touches.length === 1 && userZoom > 1.02) {
          event.preventDefault();
          panX = panOriginX + (event.touches[0].clientX - panStartX);
          panY = panOriginY + (event.touches[0].clientY - panStartY);
          applyZoomTransform(true);
        }
      },
      { passive: false }
    );

    scaleWrap.addEventListener(
      "touchend",
      (event) => {
        if (isPinching && event.touches.length < 2) {
          isPinching = false;
          if (userZoom < 1.05) {
            resetZoom();
          } else {
            applyZoomTransform(false);
          }
          return;
        }

        if (isPanningTouch) {
          isPanningTouch = false;
          applyZoomTransform(false);
          return;
        }

        if (!touchTracking || event.changedTouches.length !== 1) return;
        touchTracking = false;
        const dx = event.changedTouches[0].clientX - touchStartX;
        const dy = event.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) < 44 || Math.abs(dx) <= Math.abs(dy) * 1.4) return;

        if (dx < 0 && currentPage < totalPages - 1) {
          goToPage(currentPage + 1);
        } else if (dx > 0 && currentPage > 0) {
          goToPage(currentPage - 1);
        }
      },
      { passive: true }
    );

    scaleWrap.addEventListener("touchcancel", () => {
      isPinching = false;
      isPanningTouch = false;
      touchTracking = false;
      applyZoomTransform(false);
    });

    // Desktop bonus: Ctrl + Wheel (pinch trackpad) & double-click
    scaleWrap.addEventListener(
      "wheel",
      (event) => {
        if (!event.ctrlKey && !event.metaKey) return;
        event.preventDefault();
        const factor = Math.exp(-event.deltaY * 0.008);
        zoomAroundPoint(userZoom * factor, event.clientX, event.clientY);
      },
      { passive: false }
    );

    scaleWrap.addEventListener("dblclick", (event) => {
      if (event.target.closest("button, select, a")) return;
      if (userZoom > 1.15) {
        resetZoom();
      } else {
        zoomAroundPoint(2, event.clientX, event.clientY);
      }
    });
  }

  pageSelect.addEventListener("change", (event) => {
    goToPage(parseInt(event.target.value, 10));
  });

  // Delegasi klik untuk Daftar Isi, tombol "Buka Flipbook", dan pintasan bab
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-goto-page]");
    if (!trigger) return;
    const target = parseInt(trigger.getAttribute("data-goto-page"), 10);
    if (!Number.isNaN(target)) {
      goToPage(target);
    }
  });

  // Navigasi Keyboard (Panah Kiri/Kanan, Home, End)
  document.addEventListener("keydown", (event) => {
    const tag = event.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (event.key === "ArrowRight") {
      goToPage(currentPage + 1);
    } else if (event.key === "ArrowLeft") {
      goToPage(currentPage - 1);
    } else if (event.key === "Home") {
      goToPage(0);
    } else if (event.key === "End") {
      goToPage(totalPages - 1);
    }
  });

  // Toggle sorotan placeholder [isi]
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get("noisi") === "1") {
    highlightIsi = false;
  }
  document.body.classList.toggle("highlight-isi", highlightIsi);
  btnHighlightIsi.classList.toggle("tool-btn--active", highlightIsi);
  btnHighlightIsi.setAttribute("aria-pressed", String(highlightIsi));
  isiCountPill.textContent = String(countPlaceholders());
  btnHighlightIsi.addEventListener("click", () => {
    highlightIsi = !highlightIsi;
    document.body.classList.toggle("highlight-isi", highlightIsi);
    btnHighlightIsi.classList.toggle("tool-btn--active", highlightIsi);
    btnHighlightIsi.setAttribute("aria-pressed", String(highlightIsi));
  });

  window.addEventListener("hashchange", () => {
    const target = readPageFromHash();
    if (target !== currentPage) {
      goToPage(target);
    }
  });

  function buildPrintBook() {
    if (!printBook) return;
    printBook.innerHTML = pages
      .map((page, index) => {
        if (page.type === "cover") {
          return `<div class="print-sheet print-sheet--single">${renderCoverSingle(page)}</div>`;
        }
        if (page.type === "back-cover") {
          return `<div class="print-sheet print-sheet--single">${renderBackCoverSingle(page)}</div>`;
        }
        const html = renderBookPage(page, buildCtx(index));
        return `<div class="print-sheet">${html}</div>`;
      })
      .join("");
  }

  async function waitForPrintAssets() {
    if (document.fonts && document.fonts.ready) {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 2500))
      ]);
    }

    if (printBook) {
      const imgs = Array.from(printBook.querySelectorAll("img"));
      await Promise.all(
        imgs.map((img) => {
          if (img.complete) {
            return typeof img.decode === "function" ? img.decode().catch(() => {}) : Promise.resolve();
          }
          return new Promise((resolve) => {
            img.addEventListener("load", () => resolve(), { once: true });
            img.addEventListener("error", () => resolve(), { once: true });
          });
        })
      );
    }

    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  }

  if (btnDownloadPdf) {
    btnDownloadPdf.addEventListener("click", async () => {
      const prevLabel = btnDownloadPdf.textContent;
      btnDownloadPdf.disabled = true;
      btnDownloadPdf.textContent = "Menyiapkan PDF...";
      try {
        buildPrintBook();
        await waitForPrintAssets();
        window.print();
      } finally {
        btnDownloadPdf.disabled = false;
        btnDownloadPdf.textContent = prevLabel;
      }
    });
  }

  // Salin link halaman aktif (#hal=X)
  if (btnShareLink) {
    let shareTimer = null;
    btnShareLink.addEventListener("click", async () => {
      const url = `${window.location.origin}${window.location.pathname}#hal=${currentPage + 1}`;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(url);
        } else {
          const temp = document.createElement("textarea");
          temp.value = url;
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          document.body.removeChild(temp);
        }
        if (shareLinkLabel) shareLinkLabel.textContent = "Tersalin!";
      } catch {
        if (shareLinkLabel) shareLinkLabel.textContent = `Hal. ${currentPage + 1}`;
      }
      if (shareTimer) clearTimeout(shareTimer);
      shareTimer = setTimeout(() => {
        if (shareLinkLabel) shareLinkLabel.textContent = "Salin Link";
      }, 1800);
    });
  }

  // Pencarian Cepat di Seluruh Halaman Buku
  function extractPageText(page) {
    const parts = [];
    const walk = (val) => {
      if (typeof val === "string") {
        parts.push(val);
      } else if (Array.isArray(val)) {
        val.forEach(walk);
      } else if (val && typeof val === "object") {
        Object.keys(val).forEach((k) => {
          if (k === "id" || k === "theme" || k === "image" || k === "type") return;
          walk(val[k]);
        });
      }
    };
    walk(page);
    return parts.join(" ").replace(/\s+/g, " ").trim();
  }

  const searchIndex = pages.map((page, index) => ({
    index,
    title:
      page.type === "cover"
        ? "Sampul Buku"
        : page.type === "back-cover"
          ? "Sampul Belakang"
          : `${page.category || "Halaman"} — ${page.left?.title || page.id}`,
    text: extractPageText(page)
  }));

  function renderSearchResults(query) {
    if (!searchResults || !searchMeta) return;
    const q = query.trim().toLowerCase();
    if (!q) {
      searchMeta.textContent = "Ketik kata kunci untuk mencari di seluruh halaman.";
      searchResults.innerHTML = "";
      return;
    }

    const matches = [];
    for (const item of searchIndex) {
      const hay = item.text.toLowerCase();
      const pos = hay.indexOf(q);
      if (pos !== -1) {
        const start = Math.max(0, pos - 36);
        const end = Math.min(item.text.length, pos + q.length + 74);
        const rawSnippet =
          (start > 0 ? "…" : "") +
          item.text.slice(start, end) +
          (end < item.text.length ? "…" : "");
        matches.push({ item, snippet: rawSnippet });
      }
    }

    if (matches.length === 0) {
      searchMeta.textContent = `Tidak ditemukan hasil untuk "${query.trim()}".`;
      searchResults.innerHTML = "";
      return;
    }

    searchMeta.textContent = `Ditemukan ${matches.length} halaman untuk "${query.trim()}".`;
    searchResults.innerHTML = matches
      .map(
        ({ item, snippet }) => `
        <button type="button" class="search-result-item" data-search-goto="${item.index}">
          <span class="search-result-top">
            <span class="search-result-title">${escapeHtml(item.title)}</span>
            <span class="search-result-page">Hal. ${item.index + 1}</span>
          </span>
          <span class="search-result-snippet">${escapeHtml(snippet)}</span>
        </button>`
      )
      .join("");
  }

  function openSearch() {
    if (!searchDialog) return;
    if (typeof searchDialog.showModal === "function") {
      if (!searchDialog.open) searchDialog.showModal();
    } else {
      searchDialog.setAttribute("open", "");
    }
    if (searchInput) {
      searchInput.focus();
      searchInput.select();
    }
  }

  function closeSearch() {
    if (!searchDialog) return;
    if (typeof searchDialog.close === "function" && searchDialog.open) {
      searchDialog.close();
    } else {
      searchDialog.removeAttribute("open");
    }
  }

  if (btnSearch) btnSearch.addEventListener("click", openSearch);
  if (btnCloseSearch) btnCloseSearch.addEventListener("click", closeSearch);
  if (searchDialog) {
    searchDialog.addEventListener("click", (event) => {
      if (event.target === searchDialog) {
        closeSearch();
        return;
      }
      const btn = event.target.closest("[data-search-goto]");
      if (btn) {
        const idx = parseInt(btn.getAttribute("data-search-goto"), 10);
        closeSearch();
        if (!Number.isNaN(idx)) goToPage(idx);
      }
    });
  }
  if (searchInput) {
    searchInput.addEventListener("input", () => renderSearchResults(searchInput.value));
  }

  // Shortcut keyboard Ctrl+K atau / untuk membuka pencarian
  document.addEventListener("keydown", (event) => {
    const tag = event.target.tagName;
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openSearch();
    } else if (event.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
      if (searchDialog && !searchDialog.open) {
        event.preventDefault();
        openSearch();
      }
    }
  });

  // Lightbox Layar Penuh untuk Peta Wilayah
  function openLightbox(src, alt) {
    if (!lightboxDialog || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "Pratinjau gambar";
    if (lightboxCaption) lightboxCaption.textContent = alt || "";
    if (typeof lightboxDialog.showModal === "function") {
      if (!lightboxDialog.open) lightboxDialog.showModal();
    } else {
      lightboxDialog.setAttribute("open", "");
    }
  }

  function closeLightbox() {
    if (!lightboxDialog) return;
    if (typeof lightboxDialog.close === "function" && lightboxDialog.open) {
      lightboxDialog.close();
    } else {
      lightboxDialog.removeAttribute("open");
    }
  }

  if (btnCloseLightbox) btnCloseLightbox.addEventListener("click", closeLightbox);
  if (lightboxDialog) {
    lightboxDialog.addEventListener("click", (event) => {
      if (event.target === lightboxDialog) closeLightbox();
    });
  }
  viewport.addEventListener("click", (event) => {
    const zoomableImg = event.target.closest(".map-img, .photo-img");
    if (zoomableImg && userZoom <= 1.05) {
      openLightbox(zoomableImg.getAttribute("src"), zoomableImg.getAttribute("alt") || "Pratinjau gambar");
    }
  });

  window.addEventListener("beforeprint", buildPrintBook);
  window.addEventListener("resize", () => updateBookScale());
  window.addEventListener("orientationchange", () => updateBookScale());

  // Inisialisasi awal
  populatePageSelect();
  populateChapterPills();
  currentPage = readPageFromHash();
  renderStatic();
  buildPrintBook();
})();
