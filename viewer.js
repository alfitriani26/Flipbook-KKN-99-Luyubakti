/**
 * StPageFlip PDF-Image Viewer — Profil Desa Luyubakti 2026
 * Single source of truth: 80 single-leaf images rendered directly from
 * Profil-Desa-Luyubakti-2026-Cetak.pdf (41 pages).
 */
(function () {
  const manifest = window.FLIPBOOK_MANIFEST;
  if (!manifest || !Array.isArray(manifest.leaves) || !manifest.leaves.length) {
    console.error("FLIPBOOK_MANIFEST tidak ditemukan.");
    return;
  }

  const leaves = manifest.leaves;
  const totalLeaves = leaves.length; // 80 (0..79)
  const totalPdfPages = manifest.totalPdfPages; // 41 (1..41)
  const pdfToLeaf = manifest.pdfToLeaf || {};
  const data =
    typeof FLIPBOOK_DATA !== "undefined"
      ? FLIPBOOK_DATA
      : window.FLIPBOOK_DATA || { chapters: [], pages: [] };

  // Build chapter -> PDF page (1-based) map from data.js
  const chapterStartPdf = {};
  (data.pages || []).forEach((p, idx) => {
    if (p.chapterId && chapterStartPdf[p.chapterId] === undefined) {
      chapterStartPdf[p.chapterId] = idx + 1;
    }
  });

  // Elements
  const flipbookEl = document.getElementById("flipbook");
  const bookMount = document.getElementById("book-mount");
  const loadingEl = document.getElementById("loading-indicator");
  const stageEl = document.getElementById("stage");
  const zoomViewport = document.getElementById("zoom-viewport");
  const zoomPanLayer = document.getElementById("zoom-pan-layer");
  const panOverlay = document.getElementById("pan-overlay");

  const btnHome = document.getElementById("btn-home");
  const btnToc = document.getElementById("btn-toc");
  const btnCloseToc = document.getElementById("btn-close-toc");
  const tocDrawer = document.getElementById("toc-drawer");
  const tocBackdrop = document.getElementById("toc-backdrop");
  const tocListEl = document.getElementById("toc-list");

  const btnSearch = document.getElementById("btn-search");
  const searchDialog = document.getElementById("search-dialog");
  const btnCloseSearch = document.getElementById("btn-close-search");
  const searchInput = document.getElementById("search-input");
  const searchMeta = document.getElementById("search-meta");
  const searchResults = document.getElementById("search-results");

  const btnZoomOut = document.getElementById("btn-zoom-out");
  const btnZoomIn = document.getElementById("btn-zoom-in");
  const btnZoomReset = document.getElementById("btn-zoom-reset");
  const btnSound = document.getElementById("btn-sound");
  const btnFullscreen = document.getElementById("btn-fullscreen");

  const btnSidePrev = document.getElementById("btn-side-prev");
  const btnSideNext = document.getElementById("btn-side-next");
  const btnFirst = document.getElementById("btn-first");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnLast = document.getElementById("btn-last");

  const slider = document.getElementById("page-slider");
  const rangeWrap = slider.closest(".range-wrap");
  const rangeBubble = document.getElementById("range-bubble");
  const pageReadout = document.getElementById("page-readout");

  // ---------- Build DOM Pages ----------
  const frag = document.createDocumentFragment();
  const imgEls = [];
  leaves.forEach((leaf, idx) => {
    const pageDiv = document.createElement("div");
    pageDiv.className = "pf-page" + (leaf.hard ? " pf-page--hard" : "");
    pageDiv.setAttribute("data-density", leaf.hard ? "hard" : "soft");

    const img = document.createElement("img");
    img.className = "pf-img";
    img.src = leaf.file;
    img.alt =
      leaf.side === "front-cover"
        ? "Sampul Depan — Profil Desa Luyubakti 2026"
        : leaf.side === "back-cover"
          ? "Sampul Belakang — Profil Desa Luyubakti 2026"
          : `Halaman ${leaf.pdfPage} (${leaf.side === "left" ? "kiri" : "kanan"})`;
    img.decoding = "sync";
    img.loading = idx <= 10 || idx >= totalLeaves - 2 ? "eager" : "lazy";
    img.draggable = false;

    pageDiv.appendChild(img);
    frag.appendChild(pageDiv);
    imgEls.push(img);
  });
  flipbookEl.appendChild(frag);

  // Preload & eagerly decode neighboring leaves around active index
  function preloadAround(idx) {
    for (let i = Math.max(0, idx - 6); i <= Math.min(totalLeaves - 1, idx + 8); i++) {
      const el = imgEls[i];
      if (el && el.loading !== "eager") {
        el.loading = "eager";
      }
      if (el && !el.complete) {
        const im = new Image();
        im.src = leaves[i].file;
      }
    }
  }

  // ---------- Sound FX (Web Audio soft paper flip) ----------
  let soundEnabled = true;
  try {
    soundEnabled = localStorage.getItem("flipbook_sound") !== "false";
  } catch {}
  let audioCtx = null;

  function syncSoundBtn() {
    btnSound.classList.toggle("is-muted", !soundEnabled);
    btnSound.setAttribute("aria-pressed", String(soundEnabled));
  }
  syncSoundBtn();

  function playFlipSound() {
    if (!soundEnabled) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});

      const dur = 0.14;
      const sampleCount = Math.floor(audioCtx.sampleRate * dur);
      const buffer = audioCtx.createBuffer(1, sampleCount, audioCtx.sampleRate);
      const ch = buffer.getChannelData(0);
      for (let i = 0; i < sampleCount; i++) {
        const env = Math.sin((i / sampleCount) * Math.PI);
        ch[i] = (Math.random() * 2 - 1) * env * 0.16;
      }

      const src = audioCtx.createBufferSource();
      src.buffer = buffer;

      const filter = audioCtx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1400, audioCtx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(620, audioCtx.currentTime + dur);
      filter.Q.value = 1.2;

      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.32, audioCtx.currentTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      src.start();
    } catch {}
  }

  // ---------- Helpers ----------
  function leafLabel(idx) {
    const clamped = Math.max(0, Math.min(totalLeaves - 1, idx));
    const leaf = leaves[clamped];
    if (leaf.side === "front-cover") return "Sampul";
    if (leaf.side === "back-cover") return "Sampul Belakang";
    return `Hal. ${leaf.pdfPage}`;
  }

  function readoutText(idx) {
    const clamped = Math.max(0, Math.min(totalLeaves - 1, idx));
    const leaf = leaves[clamped];
    if (leaf.side === "front-cover") return `Sampul • 1 / ${totalPdfPages}`;
    if (leaf.side === "back-cover") return `Penutup • ${totalPdfPages} / ${totalPdfPages}`;
    return `Hal. ${leaf.pdfPage} / ${totalPdfPages}`;
  }

  function parseInitialHashLeaf() {
    const m = window.location.hash.match(/^#hal=(\d+)$/i);
    if (!m) return 0;
    const pdfPage = Math.max(1, Math.min(totalPdfPages, parseInt(m[1], 10)));
    return pdfToLeaf[String(pdfPage)] ?? 0;
  }

  function syncHash(idx) {
    const leaf = leaves[Math.max(0, Math.min(totalLeaves - 1, idx))];
    const hash = `#hal=${leaf.pdfPage}`;
    if (window.location.hash !== hash) {
      try {
        history.replaceState(null, "", hash);
      } catch {}
    }
  }

  // ---------- Initialize StPageFlip ----------
  const initialLeaf = parseInitialHashLeaf();
  let pageFlip = null;
  let currentLeaf = initialLeaf;
  let isScrubbing = false;

  const baseW = manifest.leafWidth || 936;
  const baseH = manifest.leafHeight || 1323;

  function computeTargetSize() {
    const rect = stageEl.getBoundingClientRect();
    const isPortrait = rect.width <= 900;
    // Generous breathing margins so book NEVER clips on 1366x768, 125% DPI, or ultrawide
    const padX = isPortrait ? 20 : 148;
    const padY = isPortrait ? 18 : 34;
    const availW = Math.max(240, rect.width - padX);
    const availH = Math.max(300, rect.height - padY);
    const ratio = baseW / baseH;

    if (isPortrait) {
      let h = availH;
      let w = h * ratio;
      if (w > availW) {
        w = availW;
        h = w / ratio;
      }
      return { w: Math.floor(w), h: Math.floor(h), portrait: true };
    }

    // Spread (2 leaves side by side)
    let h = availH;
    let w = h * ratio;
    if (w * 2 > availW) {
      w = availW / 2;
      h = w / ratio;
    }
    return { w: Math.floor(w), h: Math.floor(h), portrait: false };
  }

  function updateUI(idx) {
    currentLeaf = Math.max(0, Math.min(totalLeaves - 1, idx));
    const atStart = currentLeaf === 0;
    const atEnd = currentLeaf >= totalLeaves - 1;

    if (!isScrubbing) slider.value = String(currentLeaf);
    pageReadout.textContent = readoutText(currentLeaf);
    btnPrev.disabled = atStart;
    btnFirst.disabled = atStart;
    btnSidePrev.disabled = atStart;
    btnNext.disabled = atEnd;
    btnLast.disabled = atEnd;
    btnSideNext.disabled = atEnd;

    // Highlight active chapter in TOC drawer
    const activePdf = leaves[currentLeaf].pdfPage;
    let activeChapId = null;
    (data.chapters || []).forEach((ch) => {
      const start = chapterStartPdf[ch.id] ?? 999;
      if (start <= activePdf) activeChapId = ch.id;
    });
    tocListEl.querySelectorAll(".toc-entry").forEach((el) => {
      el.classList.toggle("is-current", el.dataset.chapterId === activeChapId);
    });

    preloadAround(currentLeaf);
    syncHash(currentLeaf);
  }

  function applyMountSize() {
    const dims = computeTargetSize();
    const mountW = dims.portrait ? dims.w : dims.w * 2;
    bookMount.style.width = `${mountW}px`;
    bookMount.style.height = `${dims.h}px`;
    return dims;
  }

  function initFlipbook() {
    const dims = applyMountSize();
    pageFlip = new window.St.PageFlip(flipbookEl, {
      width: dims.w,
      height: dims.h,
      size: "fixed",
      drawShadow: true,
      maxShadowOpacity: 0.42,
      flippingTime: 650,
      usePortrait: true,
      startZIndex: 1,
      autoSize: true,
      showCover: true,
      showPageCorners: true,
      mobileScrollSupport: false,
      startPage: initialLeaf
    });

    pageFlip.loadFromHTML(flipbookEl.querySelectorAll(".pf-page"));

    pageFlip.on("flip", (e) => {
      updateUI(e.data);
      playFlipSound();
    });

    pageFlip.on("changeOrientation", () => {
      preloadAround(pageFlip.getCurrentPageIndex());
    });

    // ResizeObserver keeps book tightly fitted inside stage on any DPI/zoom/resize
    let resizeTimer = null;
    let lastSig = `${dims.w}x${dims.h}x${dims.portrait}`;
    const refit = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const nextDims = applyMountSize();
        const sig = `${nextDims.w}x${nextDims.h}x${nextDims.portrait}`;
        if (sig === lastSig) return;
        lastSig = sig;
        const keepIdx = pageFlip ? pageFlip.getCurrentPageIndex() : initialLeaf;
        try {
          pageFlip.update({
            width: nextDims.w,
            height: nextDims.h,
            size: "fixed"
          });
          pageFlip.turnToPage(keepIdx);
        } catch {}
      }, 100);
    };
    window.addEventListener("resize", refit);
    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(refit).observe(stageEl);
    }

    // Mark ready
    updateUI(initialLeaf);
    requestAnimationFrame(() => {
      bookMount.classList.remove("is-loading");
      loadingEl.classList.add("is-hidden");
    });
  }

  bookMount.classList.add("is-loading");
  initFlipbook();

  function goToLeaf(targetIdx, useTurn = true) {
    if (!pageFlip) return;
    resetZoom();
    const clamped = Math.max(0, Math.min(totalLeaves - 1, targetIdx));
    if (useTurn && Math.abs(clamped - pageFlip.getCurrentPageIndex()) <= 2) {
      pageFlip.flip(clamped, "top");
    } else {
      pageFlip.turnToPage(clamped);
      updateUI(clamped);
      playFlipSound();
    }
  }

  // Expose tiny debug hook for automated QA
  window.__FLIPBOOK__ = {
    getLeaf: () => pageFlip?.getCurrentPageIndex() ?? 0,
    getPdfPage: () => leaves[pageFlip?.getCurrentPageIndex() ?? 0]?.pdfPage ?? 1,
    goToLeaf,
    goToPdfPage: (p) => goToLeaf(pdfToLeaf[String(p)] ?? 0, false),
    flipNext: () => pageFlip?.flipNext("top"),
    flipPrev: () => pageFlip?.flipPrev("top"),
    getOrientation: () => pageFlip?.getOrientation?.() ?? "unknown",
    getTotalLeaves: () => totalLeaves,
    setZoom: (z) => applyZoom(z)
  };

  // ---------- Navigation Controls ----------
  btnHome.addEventListener("click", () => goToLeaf(0, false));
  btnFirst.addEventListener("click", () => goToLeaf(0, false));
  btnLast.addEventListener("click", () => goToLeaf(totalLeaves - 1, false));
  btnPrev.addEventListener("click", () => {
    resetZoom();
    pageFlip?.flipPrev("top");
  });
  btnSidePrev.addEventListener("click", () => {
    resetZoom();
    pageFlip?.flipPrev("top");
  });
  btnNext.addEventListener("click", () => {
    resetZoom();
    pageFlip?.flipNext("top");
  });
  btnSideNext.addEventListener("click", () => {
    resetZoom();
    pageFlip?.flipNext("top");
  });

  // Slider scrubbing
  slider.max = String(totalLeaves - 1);
  slider.value = String(initialLeaf);

  function positionBubble() {
    const min = Number(slider.min);
    const max = Number(slider.max);
    const val = Number(slider.value);
    const pct = max > min ? (val - min) / (max - min) : 0;
    rangeBubble.style.left = `calc(${(pct * 100).toFixed(2)}% + ${8 - pct * 16}px)`;
    rangeBubble.textContent = leafLabel(val);
  }

  slider.addEventListener("input", () => {
    isScrubbing = true;
    rangeWrap.classList.add("is-scrubbing");
    positionBubble();
    pageReadout.textContent = readoutText(Number(slider.value));
  });

  slider.addEventListener("change", () => {
    isScrubbing = false;
    rangeWrap.classList.remove("is-scrubbing");
    goToLeaf(Number(slider.value), false);
  });

  // ---------- TOC Drawer ----------
  (data.chapters || []).forEach((ch) => {
    const pdfPage = chapterStartPdf[ch.id] ?? 1;
    const leafIdx = pdfToLeaf[String(pdfPage)] ?? 0;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "toc-entry";
    btn.dataset.chapterId = ch.id;
    btn.innerHTML = `
      <span class="toc-entry-num">${escapeHtml(ch.number)}</span>
      <span class="toc-entry-title">
        <strong>${escapeHtml(ch.title)}</strong>
        <small>${escapeHtml(ch.description || "")}</small>
      </span>
      <span class="toc-entry-page">${pdfPage}</span>
    `;
    btn.addEventListener("click", () => {
      closeToc();
      goToLeaf(leafIdx, false);
    });
    tocListEl.appendChild(btn);
  });

  function openToc() {
    tocDrawer.hidden = false;
    btnToc.setAttribute("aria-expanded", "true");
  }
  function closeToc() {
    tocDrawer.hidden = true;
    btnToc.setAttribute("aria-expanded", "false");
  }
  btnToc.addEventListener("click", () => (tocDrawer.hidden ? openToc() : closeToc()));
  btnCloseToc.addEventListener("click", closeToc);
  tocBackdrop.addEventListener("click", closeToc);

  // ---------- Search Dialog ----------
  const searchIndex = (data.pages || []).map((p, idx) => {
    const pdfPage = idx + 1;
    const raw = JSON.stringify(p).replace(/<[^>]+>/g, " ").replace(/[{}"[\]:,_]/g, " ");
    return {
      pdfPage,
      leafIdx: pdfToLeaf[String(pdfPage)] ?? 0,
      title: p.title || p.left?.title || p.category || `Halaman ${pdfPage}`,
      category: p.category || "",
      text: raw.replace(/\s+/g, " ").trim(),
      lower: raw.toLowerCase()
    };
  });

  function renderSearch(query) {
    const q = (query || "").trim().toLowerCase();
    searchResults.innerHTML = "";
    if (!q) {
      searchMeta.textContent = `Menelusuri ${totalPdfPages} halaman Profil Desa Luyubakti 2026.`;
      return;
    }
    const hits = searchIndex.filter((item) => item.lower.includes(q));
    searchMeta.textContent = hits.length
      ? `Ditemukan ${hits.length} halaman untuk "${query.trim()}".`
      : `Tidak ditemukan hasil untuk "${query.trim()}".`;

    hits.slice(0, 30).forEach((hit) => {
      const pos = hit.lower.indexOf(q);
      const start = Math.max(0, pos - 40);
      const end = Math.min(hit.text.length, pos + q.length + 70);
      const snippet = (start > 0 ? "…" : "") + hit.text.slice(start, end) + (end < hit.text.length ? "…" : "");

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "search-hit";
      btn.innerHTML = `
        <div>
          <strong>${escapeHtml(hit.title)}</strong>
          <small>${escapeHtml(snippet)}</small>
        </div>
        <span class="search-hit-page">Hal. ${hit.pdfPage}</span>
      `;
      btn.addEventListener("click", () => {
        searchDialog.close();
        goToLeaf(hit.leafIdx, false);
      });
      searchResults.appendChild(btn);
    });
  }

  function openSearch() {
    closeToc();
    if (!searchDialog.open) searchDialog.showModal();
    searchInput.focus();
    searchInput.select();
  }
  btnSearch.addEventListener("click", openSearch);
  btnCloseSearch.addEventListener("click", () => searchDialog.close());
  searchInput.addEventListener("input", () => renderSearch(searchInput.value));
  searchDialog.addEventListener("click", (e) => {
    if (e.target === searchDialog) searchDialog.close();
  });

  // ---------- Zoom & Pan (Header/Footer stay 100% fixed) ----------
  const MIN_ZOOM = 1;
  const MAX_ZOOM = 3;
  let zoom = 1;
  let panX = 0;
  let panY = 0;

  function clampPan() {
    const r = zoomViewport.getBoundingClientRect();
    const maxX = Math.max(0, ((zoom - 1) * r.width) / 2);
    const maxY = Math.max(0, ((zoom - 1) * r.height) / 2);
    panX = Math.max(-maxX, Math.min(maxX, panX));
    panY = Math.max(-maxY, Math.min(maxY, panY));
  }

  function renderTransform() {
    clampPan();
    if (zoom <= 1.01) {
      zoom = 1;
      panX = 0;
      panY = 0;
      zoomPanLayer.style.transform = "";
      panOverlay.classList.remove("is-active");
    } else {
      zoomPanLayer.style.transform = `translate3d(${panX.toFixed(1)}px, ${panY.toFixed(1)}px, 0) scale(${zoom.toFixed(3)})`;
      panOverlay.classList.add("is-active");
    }
    btnZoomReset.textContent = `${Math.round(zoom * 100)}%`;
  }

  function applyZoom(nextZoom) {
    zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, nextZoom));
    renderTransform();
  }

  function resetZoom() {
    zoom = 1;
    panX = 0;
    panY = 0;
    renderTransform();
  }

  btnZoomIn.addEventListener("click", () => applyZoom(zoom + 0.35));
  btnZoomOut.addEventListener("click", () => applyZoom(zoom - 0.35));
  btnZoomReset.addEventListener("click", resetZoom);

  // Drag-pan when zoomed in
  let dragPointerId = null;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragOriginX = 0;
  let dragOriginY = 0;

  panOverlay.addEventListener("pointerdown", (e) => {
    if (zoom <= 1.01) return;
    dragPointerId = e.pointerId;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragOriginX = panX;
    dragOriginY = panY;
    panOverlay.setPointerCapture(e.pointerId);
    panOverlay.classList.add("is-dragging");
  });

  panOverlay.addEventListener("pointermove", (e) => {
    if (e.pointerId !== dragPointerId) return;
    panX = dragOriginX + (e.clientX - dragStartX);
    panY = dragOriginY + (e.clientY - dragStartY);
    renderTransform();
  });

  function endPan(e) {
    if (e.pointerId !== dragPointerId) return;
    dragPointerId = null;
    panOverlay.classList.remove("is-dragging");
  }
  panOverlay.addEventListener("pointerup", endPan);
  panOverlay.addEventListener("pointercancel", endPan);

  // Double-tap / double-click zoom toggle
  let lastTap = 0;
  zoomViewport.addEventListener("dblclick", (e) => {
    if (e.target.closest("button, a")) return;
    applyZoom(zoom > 1.2 ? 1 : 2);
  });
  zoomViewport.addEventListener(
    "touchend",
    (e) => {
      if (e.touches.length !== 0) return;
      const now = Date.now();
      if (now - lastTap < 280 && e.changedTouches.length === 1) {
        applyZoom(zoom > 1.2 ? 1 : 1.9);
      }
      lastTap = now;
    },
    { passive: true }
  );

  // 2-finger pinch zoom (never affects header or footer)
  let pinchStartDist = 0;
  let pinchStartZoom = 1;
  zoomViewport.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        pinchStartDist = Math.hypot(dx, dy);
        pinchStartZoom = zoom;
      }
    },
    { passive: true }
  );

  zoomViewport.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches.length === 2 && pinchStartDist > 0) {
        e.preventDefault();
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.hypot(dx, dy);
        applyZoom(pinchStartZoom * (dist / pinchStartDist));
      }
    },
    { passive: false }
  );

  zoomViewport.addEventListener(
    "wheel",
    (e) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        applyZoom(zoom + (e.deltaY < 0 ? 0.2 : -0.2));
      }
    },
    { passive: false }
  );

  // ---------- Sound & Fullscreen ----------
  btnSound.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    try {
      localStorage.setItem("flipbook_sound", String(soundEnabled));
    } catch {}
    syncSoundBtn();
    if (soundEnabled) playFlipSound();
  });

  function syncFsBtn() {
    const active = Boolean(document.fullscreenElement);
    btnFullscreen.classList.toggle("is-fullscreen", active);
    btnFullscreen.setAttribute("aria-pressed", String(active));
  }
  btnFullscreen.addEventListener("click", () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });
  document.addEventListener("fullscreenchange", syncFsBtn);

  // ---------- Keyboard Shortcuts ----------
  window.addEventListener("keydown", (e) => {
    const inInput = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
      return;
    }
    if (e.key === "Escape") {
      if (!tocDrawer.hidden) closeToc();
      return;
    }
    if (inInput || searchDialog.open) return;

    if (e.key === "/") {
      e.preventDefault();
      openSearch();
    } else if (e.key === "ArrowRight") {
      resetZoom();
      pageFlip?.flipNext("top");
    } else if (e.key === "ArrowLeft") {
      resetZoom();
      pageFlip?.flipPrev("top");
    } else if (e.key === "Home") {
      goToLeaf(0, false);
    } else if (e.key === "End") {
      goToLeaf(totalLeaves - 1, false);
    } else if (e.key === "+" || e.key === "=") {
      applyZoom(zoom + 0.35);
    } else if (e.key === "-") {
      applyZoom(zoom - 0.35);
    } else if (e.key === "0") {
      resetZoom();
    } else if (e.key.toLowerCase() === "f") {
      btnFullscreen.click();
    }
  });

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();
