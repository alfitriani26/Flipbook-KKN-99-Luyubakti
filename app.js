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
  const btnSound = document.getElementById("btn-sound");
  const btnHudToggle = document.getElementById("btn-hud-toggle");
  const hudPageChip = document.getElementById("hud-page-chip");
  const btnHzToc = document.getElementById("btn-hz-toc");
  const btnHzSearch = document.getElementById("btn-hz-search");
  const btnHzZoom = document.getElementById("btn-hz-zoom");
  const btnHzSound = document.getElementById("btn-hz-sound");
  const btnFullscreen = document.getElementById("btn-fullscreen");
  const hzSlider = document.getElementById("hz-slider");
  const hzSliderBubble = document.getElementById("hz-slider-bubble");
  const hzPageLabel = document.getElementById("hz-page-label");
  const btnHzFirst = document.getElementById("btn-hz-first");
  const btnHzLast = document.getElementById("btn-hz-last");
  const bookDepthLeft = document.getElementById("book-depth-left");
  const bookDepthRight = document.getElementById("book-depth-right");
  const btnDownloadPdf = document.getElementById("btn-download-pdf");
  const printBook = document.getElementById("print-book");

  const FLIP_DURATION = 680;
  const CURL_DURATION = 600;
  const BOOK_SPREAD_W = 1140;
  const BOOK_COVER_W = 570;
  const BOOK_LEAF_W = 570;
  const BOOK_H = 720;

  // Build sequential single-leaf list for fixed book mode on mobile (<= 960px)
  const mobileLeaves = [];
  pages.forEach((page, pageIndex) => {
    if (page.type === "cover") {
      mobileLeaves.push({ pageIndex, side: "cover" });
    } else if (page.type === "back-cover") {
      mobileLeaves.push({ pageIndex, side: "back-cover" });
    } else {
      mobileLeaves.push({ pageIndex, side: "left" });
      mobileLeaves.push({ pageIndex, side: "right" });
    }
  });
  const totalLeaves = mobileLeaves.length;

  let currentPage = 0;
  let currentLeaf = 0;
  let lastDirection = "next";
  let highlightIsi = true;
  let lastModeMobile = window.matchMedia("(max-width: 960px)").matches;
  let flipTimer = null;
  let flipRaf = null;

  // Web Audio API paper flip sound (zero external MP3 dependency)
  let soundEnabled = true;
  try {
    soundEnabled = localStorage.getItem("flipbook_sound") !== "false";
  } catch {}
  let audioCtx = null;

  function ensureAudioCtx() {
    if (!soundEnabled) return null;
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        audioCtx = new AC();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    } catch {
      return null;
    }
  }

  function playPageFlipSound(direction = "next") {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const dur = 0.28;
      const sampleCount = Math.floor(ctx.sampleRate * dur);
      const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
      const data = buffer.getChannelData(0);

      // Soft pink-ish paper noise burst with micro-flutter
      let b0 = 0;
      for (let i = 0; i < sampleCount; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.88 * b0 + white * 0.24;
        const env = Math.pow(Math.sin((i / sampleCount) * Math.PI), 0.72);
        const flutter = 0.86 + 0.14 * Math.sin(i / (ctx.sampleRate * 0.011));
        data[i] = (b0 * 0.72 + white * 0.28) * env * flutter;
      }

      const src = ctx.createBufferSource();
      src.buffer = buffer;

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = "bandpass";
      bandpass.Q.value = 1.15;
      if (direction === "next") {
        bandpass.frequency.setValueAtTime(920, now);
        bandpass.frequency.exponentialRampToValueAtTime(2550, now + dur * 0.42);
        bandpass.frequency.exponentialRampToValueAtTime(1180, now + dur);
      } else {
        bandpass.frequency.setValueAtTime(1150, now);
        bandpass.frequency.exponentialRampToValueAtTime(2350, now + dur * 0.46);
        bandpass.frequency.exponentialRampToValueAtTime(860, now + dur);
      }

      const highpass = ctx.createBiquadFilter();
      highpass.type = "highpass";
      highpass.frequency.value = 420;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.24, now + 0.032);
      gain.gain.exponentialRampToValueAtTime(0.11, now + dur * 0.58);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

      src.connect(bandpass);
      bandpass.connect(highpass);
      highpass.connect(gain);
      gain.connect(ctx.destination);
      src.start(now);
      src.stop(now + dur + 0.02);

      // Gentle soft page-settle flick near end of turn
      const flickDur = 0.06;
      const flickSamples = Math.floor(ctx.sampleRate * flickDur);
      const flickBuf = ctx.createBuffer(1, flickSamples, ctx.sampleRate);
      const fData = flickBuf.getChannelData(0);
      for (let i = 0; i < flickSamples; i++) {
        fData[i] = (Math.random() * 2 - 1) * Math.sin((i / flickSamples) * Math.PI);
      }
      const fSrc = ctx.createBufferSource();
      fSrc.buffer = flickBuf;
      const fFilter = ctx.createBiquadFilter();
      fFilter.type = "bandpass";
      fFilter.frequency.value = 1800;
      fFilter.Q.value = 1.6;
      const fGain = ctx.createGain();
      fGain.gain.setValueAtTime(0.001, now + 0.16);
      fGain.gain.linearRampToValueAtTime(0.065, now + 0.175);
      fGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      fSrc.connect(fFilter);
      fFilter.connect(fGain);
      fGain.connect(ctx.destination);
      fSrc.start(now + 0.16);
      fSrc.stop(now + 0.23);
    } catch {}
  }

  function updateSoundButton() {
    if (btnSound) {
      btnSound.classList.toggle("tool-btn--active", soundEnabled);
      btnSound.classList.toggle("is-muted", !soundEnabled);
      btnSound.setAttribute("aria-pressed", String(soundEnabled));
      btnSound.title = soundEnabled ? "Matikan suara balik kertas" : "Nyalakan suara balik kertas";
    }
    if (btnHzSound) {
      btnHzSound.classList.toggle("is-muted", !soundEnabled);
      btnHzSound.setAttribute("aria-pressed", String(soundEnabled));
      btnHzSound.title = soundEnabled ? "Matikan suara balik kertas" : "Nyalakan suara balik kertas";
    }
  }

  function isMobileBookMode() {
    return window.matchMedia("(max-width: 960px)").matches;
  }

  function findLeafIndexForPage(pageIndex, preferSide = "left") {
    const exact = mobileLeaves.findIndex((l) => l.pageIndex === pageIndex && l.side === preferSide);
    if (exact >= 0) return exact;
    const first = mobileLeaves.findIndex((l) => l.pageIndex === pageIndex);
    return first >= 0 ? first : 0;
  }

  function renderSingleLeafContent(leaf) {
    const page = pages[leaf.pageIndex];
    const ctx = buildCtx(leaf.pageIndex);
    let inner = "";
    if (leaf.side === "cover") {
      inner = renderCoverSingle(page, { matchScreen: true, pageNumber: ctx.pageNumber, totalPages });
    } else if (leaf.side === "back-cover") {
      inner = renderBackCoverSingle(page, { matchScreen: true, pageNumber: ctx.pageNumber, totalPages });
    } else if (leaf.side === "left") {
      inner = renderLeftHalf(page);
    } else {
      inner = renderRightPanel(page, ctx);
    }
    return `<div class="mobile-leaf-book mobile-leaf-book--${leaf.side}">${inner}</div>`;
  }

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
              : `${page.category}: ${page.left?.title || page.id}`;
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

  function updateChrome(index, leafIndex = null) {
    const page = pages[index];
    const mobile = isMobileBookMode();
    const activeLeafIdx = leafIndex !== null ? leafIndex : currentLeaf;
    const activeLeaf = mobileLeaves[activeLeafIdx] || { pageIndex: index, side: "cover" };

    if (mobile) {
      btnPrev.disabled = activeLeafIdx === 0;
      btnNext.disabled = activeLeafIdx === totalLeaves - 1;
      if (btnMobilePrev) btnMobilePrev.disabled = activeLeafIdx === 0;
      if (btnMobileNext) btnMobileNext.disabled = activeLeafIdx === totalLeaves - 1;
      if (btnHzFirst) btnHzFirst.disabled = activeLeafIdx === 0;
      if (btnHzLast) btnHzLast.disabled = activeLeafIdx === totalLeaves - 1;
      const progressRatio = totalLeaves > 1 ? (activeLeafIdx + 1) / totalLeaves : 1;
      progressFill.style.transform = `scaleX(${progressRatio})`;
      const sideLabel =
        activeLeaf.side === "left"
          ? " (Kiri)"
          : activeLeaf.side === "right"
            ? " (Kanan)"
            : "";
      bottomIndicator.textContent = `Hal. ${index + 1}${sideLabel} • ${activeLeafIdx + 1}/${totalLeaves}`;
      if (hudPageChip) hudPageChip.textContent = `${activeLeafIdx + 1}/${totalLeaves}`;
      if (hzSlider) {
        hzSlider.max = String(totalLeaves);
        hzSlider.value = String(activeLeafIdx + 1);
        const pct = totalLeaves > 1 ? (activeLeafIdx / (totalLeaves - 1)) * 100 : 0;
        hzSlider.style.setProperty("--hz-pct", `${pct.toFixed(2)}%`);
        if (hzSliderBubble) hzSliderBubble.style.setProperty("--hz-pct", `${pct.toFixed(2)}%`);
      }
      if (hzPageLabel) hzPageLabel.textContent = `${activeLeafIdx + 1} / ${totalLeaves}`;
    } else {
      btnPrev.disabled = index === 0;
      btnNext.disabled = index === totalPages - 1;
      if (btnMobilePrev) btnMobilePrev.disabled = index === 0;
      if (btnMobileNext) btnMobileNext.disabled = index === totalPages - 1;
      if (btnHzFirst) btnHzFirst.disabled = index === 0;
      if (btnHzLast) btnHzLast.disabled = index === totalPages - 1;
      const progressRatio = totalPages > 1 ? (index + 1) / totalPages : 1;
      progressFill.style.transform = `scaleX(${progressRatio})`;
      bottomIndicator.textContent = `Halaman ${index + 1} dari ${totalPages}`;
      if (hudPageChip) hudPageChip.textContent = `${index + 1}/${totalPages}`;
      if (hzSlider) {
        hzSlider.max = String(totalPages);
        hzSlider.value = String(index + 1);
        const pct = totalPages > 1 ? (index / (totalPages - 1)) * 100 : 0;
        hzSlider.style.setProperty("--hz-pct", `${pct.toFixed(2)}%`);
        if (hzSliderBubble) hzSliderBubble.style.setProperty("--hz-pct", `${pct.toFixed(2)}%`);
      }
      if (hzPageLabel) hzPageLabel.textContent = `${index + 1} / ${totalPages}`;
    }

    // Dynamic stacked paper-edge thickness (Heyzine show_depth: 1)
    if (bookDepthLeft && bookDepthRight) {
      const showDepth = !mobile && !isSingleCoverType(page);
      if (!showDepth) {
        bookDepthLeft.style.opacity = "0";
        bookDepthRight.style.opacity = "0";
      } else {
        const t = totalPages > 1 ? index / (totalPages - 1) : 0.5;
        const maxDepth = 12;
        const leftW = Math.max(2, Math.round(t * maxDepth));
        const rightW = Math.max(2, Math.round((1 - t) * maxDepth));
        bookDepthLeft.style.setProperty("--depth-w", `${leftW}px`);
        bookDepthRight.style.setProperty("--depth-w", `${rightW}px`);
        bookDepthLeft.style.opacity = "1";
        bookDepthRight.style.opacity = "1";
      }
    }

    pageSelect.value = String(index);

    // Sorot pill bab aktif & pastikan terlihat di layar mobile
    document.querySelectorAll(".chapter-pill").forEach((pill) => {
      const isActive = pill.getAttribute("data-chapter-id") === page.chapterId;
      pill.classList.toggle("chapter-pill--active", isActive);
      if (isActive && mobile) {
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
    clampPan();
    const zoomed = userZoom > 1.02;
    const isMobile = isMobileBookMode();
    const wrapW = (isMobile ? BOOK_LEAF_W : BOOK_SPREAD_W) * baseScale;
    const baseW = baseBookW * baseScale;
    const baseH = BOOK_H * baseScale;
    const centerShift = (wrapW - baseW) / 2;
    const offsetX = (baseW * (userZoom - 1)) / 2;
    const offsetY = (baseH * (userZoom - 1)) / 2;
    const effectiveScale = baseScale * userZoom;

    // Integer-snapped translation keeps text rock-steady with zero subpixel jitter during flips
    const txPx = Math.round(centerShift + panX - offsetX);
    const tyPx = Math.round(panY - offsetY);
    viewport.style.transform = `translate3d(${txPx}px, ${tyPx}px, 0) scale(${effectiveScale.toFixed(4)})`;
    scaleWrap.classList.toggle("is-zoomed", zoomed);
    scaleWrap.classList.toggle("is-panning", isPanning && zoomed);
    if (btnZoomOut) {
      btnZoomOut.disabled = userZoom <= MIN_ZOOM + 0.01;
    }
    if (btnZoomIn) {
      btnZoomIn.disabled = userZoom >= MAX_ZOOM - 0.01;
    }
    if (btnHzZoom) {
      btnHzZoom.classList.toggle("is-zoomed", zoomed);
      btnHzZoom.title = zoomed ? "Reset zoom (100%)" : "Perbesar buku";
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
    const stageW = stageContainer ? stageContainer.clientWidth : window.innerWidth;
    const stageH = stageContainer ? stageContainer.clientHeight : window.innerHeight;

    if (isMobileBookMode()) {
      // Fixed single-leaf book proportions scaled cleanly to fit phone screen (no vertical page scroll!)
      const availW = Math.max(220, stageW - 18);
      const availH = Math.max(260, stageH - 16);
      baseScale = Math.max(0.32, Math.min(1, availW / BOOK_LEAF_W, availH / BOOK_H));
      baseBookW = BOOK_LEAF_W;

      viewport.classList.add("book-viewport--single", "book-viewport--mobile-leaf");
      viewport.style.width = `${BOOK_LEAF_W}px`;
      viewport.style.height = `${BOOK_H}px`;
      scaleWrap.style.width = `${Math.round(BOOK_LEAF_W * baseScale)}px`;
      scaleWrap.style.height = `${Math.round(BOOK_H * baseScale)}px`;
      applyZoomTransform(false);
      return;
    }

    const isPhone = window.matchMedia("(max-width: 640px)").matches;
    const sideReserve = isPhone ? 16 : 136;
    const availW = Math.max(240, stageW - sideReserve);
    baseScale = Math.max(0.24, Math.min(1, availW / BOOK_SPREAD_W));
    baseBookW = isSingle ? BOOK_COVER_W : BOOK_SPREAD_W;

    viewport.classList.remove("book-viewport--mobile-leaf");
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
    if (isMobileBookMode()) {
      const leaf = mobileLeaves[currentLeaf] || mobileLeaves[0];
      currentPage = leaf.pageIndex;
      updateBookScale(true);
      viewport.innerHTML = `<div class="mobile-leaf-wrap ${animClass}">${renderSingleLeafContent(leaf)}</div>`;
      updateChrome(currentPage, currentLeaf);
      return;
    }
    const page = pages[currentPage];
    updateBookScale(isSingleCoverType(page));
    viewport.innerHTML = renderBookPage(page, buildCtx(currentPage, animClass));
    updateChrome(currentPage);
  }

  function renderSimpleTransition(direction) {
    cancelActiveFlip();
    playPageFlipSound(direction);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const animClass = reduced
      ? ""
      : direction === "next"
        ? "page-turn-next"
        : "page-turn-prev";
    renderStatic(animClass);
  }

  function goToLeaf(leafIndex) {
    const clamped = Math.max(0, Math.min(totalLeaves - 1, leafIndex));
    if (clamped === currentLeaf && viewport.innerHTML.trim() !== "") return;
    const prevLeaf = currentLeaf;
    lastDirection = clamped < prevLeaf ? "prev" : "next";
    currentLeaf = clamped;
    currentPage = mobileLeaves[currentLeaf].pageIndex;

    if (viewport.innerHTML.trim() === "") {
      renderStatic();
    } else {
      renderSimpleTransition(lastDirection);
    }
  }

  function goToPage(index, preferSide = "left") {
    const clamped = Math.max(0, Math.min(totalPages - 1, index));

    if (isMobileBookMode()) {
      const targetLeaf = findLeafIndexForPage(clamped, preferSide);
      goToLeaf(targetLeaf);
      return;
    }

    if (clamped === currentPage && viewport.innerHTML.trim() !== "") return;

    const prevIndex = currentPage;
    lastDirection = clamped < prevIndex ? "prev" : "next";
    currentPage = clamped;
    currentLeaf = findLeafIndexForPage(currentPage, "left");

    const isInitial = viewport.innerHTML.trim() === "";
    if (isInitial) {
      renderStatic();
    } else {
      renderSimpleTransition(lastDirection);
    }
  }

  function stepPrev() {
    if (isMobileBookMode()) {
      goToLeaf(currentLeaf - 1);
    } else {
      goToPage(currentPage - 1);
    }
  }

  function stepNext() {
    if (isMobileBookMode()) {
      goToLeaf(currentLeaf + 1);
    } else {
      goToPage(currentPage + 1);
    }
  }

  // Event Listeners
  btnCover.addEventListener("click", () => goToPage(0));
  btnToc.addEventListener("click", () => goToPage(chapterStartMap.toc ?? 1));
  btnPrev.addEventListener("click", stepPrev);
  btnNext.addEventListener("click", stepNext);
  if (btnMobilePrev) btnMobilePrev.addEventListener("click", stepPrev);
  if (btnMobileNext) btnMobileNext.addEventListener("click", stepNext);
  if (btnSound) {
    updateSoundButton();
    btnSound.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      try { localStorage.setItem("flipbook_sound", String(soundEnabled)); } catch {}
      updateSoundButton();
      if (soundEnabled) playPageFlipSound("next");
    });
  }
  // Collapsible HUD (topbar + bottombar) — default CLOSED on both desktop and mobile
  function setHudOpen(open) {
    document.body.classList.toggle("hud-hidden", !open);
    if (btnHudToggle) {
      btnHudToggle.setAttribute("aria-expanded", String(open));
      btnHudToggle.title = open ? "Tutup menu navigasi (Esc)" : "Buka menu navigasi";
    }
    requestAnimationFrame(() => {
      updateBookScale(isMobileBookMode() ? true : isSingleCoverType(pages[currentPage]));
    });
  }
  if (btnHudToggle) {
    btnHudToggle.addEventListener("click", () => {
      setHudOpen(document.body.classList.contains("hud-hidden"));
    });
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !document.body.classList.contains("hud-hidden")) {
      if ((searchDialog && searchDialog.open) || (lightboxDialog && lightboxDialog.open)) return;
      setHudOpen(false);
    }
  });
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
  // Hanya area buku di dalam .stage yang berubah (header & footer tetap utuh 100%)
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

        if (dx < 0) {
          stepNext();
        } else if (dx > 0) {
          stepPrev();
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
      stepNext();
    } else if (event.key === "ArrowLeft") {
      stepPrev();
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
          return `<div class="print-sheet print-sheet--single">${renderCoverSingle(page, { pageNumber: index + 1, totalPages })}</div>`;
        }
        if (page.type === "back-cover") {
          return `<div class="print-sheet print-sheet--single">${renderBackCoverSingle(page, { pageNumber: index + 1, totalPages })}</div>`;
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

  // Tombol Unduh PDF kini langsung mengunduh file Profil-Desa-Luyubakti-2026-Cetak.pdf via tautan <a>.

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
          : `${page.category || "Halaman"}: ${page.left?.title || page.id}`,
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

  // Heyzine-style Floating Pill Dock & Bottom Slider Scrubber
  if (btnHzToc) {
    btnHzToc.addEventListener("click", () => goToPage(chapterStartMap.toc ?? 1));
  }
  if (btnHzSearch) {
    btnHzSearch.addEventListener("click", () => openSearch());
  }
  if (btnHzZoom) {
    btnHzZoom.addEventListener("click", () => {
      if (userZoom > 1.15) {
        resetZoom();
      } else {
        userZoom = 1.85;
        applyZoomTransform(false);
      }
    });
  }
  if (btnHzSound) {
    btnHzSound.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      try {
        localStorage.setItem("flipbook_sound", String(soundEnabled));
      } catch {}
      updateSoundButton();
      if (soundEnabled) playPageFlipSound("next");
    });
  }
  if (btnFullscreen) {
    const syncFsIcon = () => {
      const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      btnFullscreen.classList.toggle("is-fullscreen", isFs);
      btnFullscreen.setAttribute("aria-pressed", String(isFs));
      btnFullscreen.title = isFs ? "Keluar layar penuh" : "Layar penuh";
    };
    btnFullscreen.addEventListener("click", () => {
      const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      if (isFs) {
        const exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (exit) Promise.resolve(exit.call(document)).catch(() => {});
      } else {
        const el = document.documentElement;
        const req = el.requestFullscreen || el.webkitRequestFullscreen;
        if (req) Promise.resolve(req.call(el)).catch(() => {});
      }
    });
    document.addEventListener("fullscreenchange", syncFsIcon);
    document.addEventListener("webkitfullscreenchange", syncFsIcon);
    syncFsIcon();
  }
  if (btnHzFirst) {
    btnHzFirst.addEventListener("click", () => {
      if (isMobileBookMode()) goToLeaf(0);
      else goToPage(0);
    });
  }
  if (btnHzLast) {
    btnHzLast.addEventListener("click", () => {
      if (isMobileBookMode()) goToLeaf(totalLeaves - 1);
      else goToPage(totalPages - 1);
    });
  }
  if (hzSlider) {
    const updateBubble = () => {
      const maxVal = parseInt(hzSlider.max, 10) || totalPages;
      const val = parseInt(hzSlider.value, 10) || 1;
      const pct = maxVal > 1 ? ((val - 1) / (maxVal - 1)) * 100 : 0;
      hzSlider.style.setProperty("--hz-pct", `${pct.toFixed(2)}%`);
      if (hzSliderBubble) {
        hzSliderBubble.style.setProperty("--hz-pct", `${pct.toFixed(2)}%`);
        if (isMobileBookMode()) {
          const leaf = mobileLeaves[val - 1];
          const p = leaf ? pages[leaf.pageIndex] : null;
          const shortTitle = p?.type === "cover" ? "Sampul" : p?.type === "back-cover" ? "Belakang" : p?.category || "";
          hzSliderBubble.textContent = shortTitle ? `Lbr. ${val} • ${shortTitle}` : `Lembar ${val}`;
        } else {
          const p = pages[val - 1];
          const shortTitle = p?.type === "cover" ? "Sampul" : p?.type === "back-cover" ? "Sampul Belakang" : p?.category || "";
          hzSliderBubble.textContent = shortTitle ? `Hal. ${val} • ${shortTitle}` : `Hal. ${val}`;
        }
        hzSliderBubble.hidden = false;
      }
      if (hzPageLabel) hzPageLabel.textContent = `${val} / ${maxVal}`;
    };
    const commitSlider = () => {
      const val = parseInt(hzSlider.value, 10) || 1;
      if (hzSliderBubble) hzSliderBubble.hidden = true;
      if (isMobileBookMode()) {
        goToLeaf(val - 1);
      } else {
        goToPage(val - 1);
      }
    };
    hzSlider.addEventListener("input", updateBubble);
    hzSlider.addEventListener("change", commitSlider);
    hzSlider.addEventListener("pointerup", () => {
      if (hzSliderBubble) hzSliderBubble.hidden = true;
    });
    hzSlider.addEventListener("mouseleave", () => {
      if (hzSliderBubble) hzSliderBubble.hidden = true;
    });
  }

  function handleViewportChange() {
    const nowMobile = isMobileBookMode();
    if (nowMobile !== lastModeMobile) {
      lastModeMobile = nowMobile;
      userZoom = 1;
      panX = 0;
      panY = 0;
      currentLeaf = findLeafIndexForPage(currentPage, "left");
      renderStatic();
    } else {
      updateBookScale(nowMobile ? true : isSingleCoverType(pages[currentPage]));
    }
  }
  window.addEventListener("resize", handleViewportChange);
  window.addEventListener("orientationchange", () => setTimeout(handleViewportChange, 120));

  viewport.addEventListener("dragstart", (event) => {
    event.preventDefault();
  });

  // Inisialisasi awal
  populatePageSelect();
  populateChapterPills();
  currentPage = readPageFromHash();
  currentLeaf = findLeafIndexForPage(currentPage, "left");
  renderStatic();
  buildPrintBook();
})();
