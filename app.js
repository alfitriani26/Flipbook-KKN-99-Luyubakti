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

  const viewport = document.getElementById("book-viewport");
  const btnCover = document.getElementById("btn-cover");
  const btnToc = document.getElementById("btn-toc");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const pageSelect = document.getElementById("page-select");
  const chapterPills = document.getElementById("chapter-pills");
  const progressFill = document.getElementById("progress-fill");
  const bottomIndicator = document.getElementById("bottom-page-indicator");
  const btnHighlightIsi = document.getElementById("btn-highlight-isi");
  const isiCountPill = document.getElementById("isi-count-pill");
  const btnDownloadPdf = document.getElementById("btn-download-pdf");
  const printBook = document.getElementById("print-book");

  const PAPER_SLICES = 14;
  const FLIP_DURATION = 860;

  let currentPage = 0;
  let lastDirection = "next";
  let highlightIsi = true;
  let flipTimer = null;
  let flipRaf = null;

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
    pageSelect.value = String(index);

    const progressRatio = totalPages > 1 ? (index + 1) / totalPages : 1;
    progressFill.style.transform = `scaleX(${progressRatio})`;
    bottomIndicator.textContent = `Halaman ${index + 1} dari ${totalPages}`;

    // Sorot pill bab aktif
    document.querySelectorAll(".chapter-pill").forEach((pill) => {
      const isActive = pill.getAttribute("data-chapter-id") === page.chapterId;
      pill.classList.toggle("chapter-pill--active", isActive);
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

  function renderStatic() {
    cancelActiveFlip();
    const page = pages[currentPage];
    viewport.classList.toggle("book-viewport--single", isSingleCoverType(page));
    viewport.innerHTML = renderBookPage(page, buildCtx(currentPage));
    updateChrome(currentPage);
  }

  function buildPaperLeafChain(leafFrontHtml, leafBackHtml, direction, count = PAPER_SLICES) {
    let innerHtml = "";
    for (let i = count - 1; i >= 0; i--) {
      const frontIdx = direction === "next" ? i : count - 1 - i;
      const backIdx = direction === "next" ? count - 1 - i : i;
      const rootClass = i === 0 ? " paper-joint--root" : "";
      const outerClass = i === count - 1 ? " paper-joint--outer" : "";

      innerHtml = `
        <div class="paper-joint${rootClass}${outerClass}" data-joint="${i}">
          <div class="paper-strip">
            <div class="paper-face paper-face--front">
              <div class="paper-slice" style="--slice-idx: ${frontIdx}">${leafFrontHtml}</div>
              <div class="paper-shade" data-shade-front="${i}"></div>
            </div>
            <div class="paper-face paper-face--back">
              <div class="paper-slice" style="--slice-idx: ${backIdx}">${leafBackHtml}</div>
              <div class="paper-shade" data-shade-back="${i}"></div>
            </div>
          </div>
          ${innerHtml}
        </div>
      `;
    }
    return innerHtml;
  }

  function shadeRgba(net) {
    if (net >= 0) {
      return `rgba(255, 252, 244, ${Math.min(0.22, net).toFixed(3)})`;
    }
    return `rgba(15, 28, 20, ${Math.min(0.3, -net).toFixed(3)})`;
  }

  function applyPaperPose(t, joints, shadesFront, shadesBack, leafEl, underShadow, castShadow, direction, flexScale) {
    const sign = direction === "next" ? -1 : 1;
    const count = joints.length;
    const stepNorm = 7 / Math.max(1, count - 1);
    const spineRatio = Math.pow(Math.sin(0.5 * Math.PI * t), 2.3);
    const theta0 = sign * 180 * spineRatio;

    if (leafEl) {
      const liftZ = Math.sin(Math.PI * t) * 7;
      const tiltZ = sign * Math.sin(Math.PI * t) * 1.15 * flexScale;
      leafEl.style.transform = `translateZ(${liftZ.toFixed(2)}px) rotateZ(${tiltZ.toFixed(3)}deg)`;
    }

    let cum = theta0;
    const cumAngles = new Array(count);
    cumAngles[0] = cum;

    if (joints[0]) {
      joints[0].style.transform = `rotateY(${theta0.toFixed(3)}deg)`;
    }

    for (let i = 1; i < count; i++) {
      const u = i / (count - 1);
      const peelEnd = 0.48 + 0.17 * u;
      const peelPhase = t < peelEnd ? Math.pow(Math.sin(Math.PI * (t / peelEnd)), 1.3) : 0;

      const billowStart = 0.12 + 0.17 * u;
      const billowPhase =
        t > billowStart
          ? Math.pow(Math.sin(Math.PI * ((t - billowStart) / (1 - billowStart))), 1.2)
          : 0;

      const weight = 0.4 + 0.9 * u;
      const rawDelta = (-14.5 * peelPhase + 14.2 * billowPhase) * weight * stepNorm * flexScale;
      const proposed = cum + sign * rawDelta;
      const clampedSigned = Math.max(0, Math.min(180, proposed * sign));
      const clamped = clampedSigned * sign;
      const actualDelta = clamped - cum;

      cum = clamped;
      cumAngles[i] = cum;

      if (joints[i]) {
        joints[i].style.transform = `rotateY(${actualDelta.toFixed(3)}deg)`;
      }
    }

    // Continuous node-interpolated shading across joints (zero seam bands)
    const frontNets = new Array(count + 1).fill(0);
    const backNets = new Array(count + 1).fill(0);
    for (let n = 0; n <= count; n++) {
      const deg =
        n === 0
          ? cumAngles[0] * sign
          : n === count
            ? cumAngles[count - 1] * sign
            : 0.5 * (cumAngles[n - 1] + cumAngles[n]) * sign;
      const bendOffset =
        n === 0
          ? 0
          : n === count
            ? (cumAngles[count - 1] - theta0) * sign
            : (0.5 * (cumAngles[n - 1] + cumAngles[n]) - theta0) * sign;

      if (deg < 92) {
        const sun = Math.sin((deg / 90) * Math.PI) * 0.16 + Math.max(0, -bendOffset) * 0.002;
        const dark = Math.max(0, (deg - 55) / 35) * 0.22 + Math.max(0, bendOffset) * 0.0016;
        frontNets[n] = sun - dark;
      }
      if (deg > 88) {
        const rem = 180 - deg;
        const sun = Math.sin((rem / 90) * Math.PI) * 0.14 + Math.max(0, bendOffset) * 0.0016;
        const dark = Math.max(0, (125 - deg) / 37) * 0.22;
        backNets[n] = sun - dark;
      }
    }

    for (let i = 0; i < count; i++) {
      const sf = shadesFront[i];
      if (sf) {
        const degMid = cumAngles[i] * sign;
        if (degMid < 94) {
          const leftCol = shadeRgba(direction === "next" ? frontNets[i] : frontNets[i + 1]);
          const rightCol = shadeRgba(direction === "next" ? frontNets[i + 1] : frontNets[i]);
          sf.style.background = `linear-gradient(90deg, ${leftCol}, ${rightCol})`;
        } else {
          sf.style.background = "transparent";
        }
      }

      const sb = shadesBack[i];
      if (sb) {
        const degMid = cumAngles[i] * sign;
        if (degMid > 86) {
          const leftCol = shadeRgba(direction === "next" ? backNets[i + 1] : backNets[i]);
          const rightCol = shadeRgba(direction === "next" ? backNets[i] : backNets[i + 1]);
          sb.style.background = `linear-gradient(90deg, ${leftCol}, ${rightCol})`;
        } else {
          sb.style.background = "transparent";
        }
      }
    }

    if (underShadow) {
      underShadow.style.opacity = (Math.sin(Math.PI * t) * 0.88).toFixed(3);
    }
    if (castShadow) {
      const settleRamp = t > 0.18 ? Math.sin(Math.PI * ((t - 0.18) / 0.82)) : 0;
      castShadow.style.opacity = (Math.max(0, settleRamp) * 0.8).toFixed(3);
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
    if (
      (isSingleCoverType(oldPage) && isSingleCoverType(newPage)) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      renderStatic();
      return;
    }

    // Use full spread box during flip so spine aligns smoothly
    viewport.classList.remove("book-viewport--single");

    let stageMod = "";
    let spreadTransparent = false;
    let baseLeft = "";
    let baseRight = "";
    let leafFront = "";
    let leafBack = "";

    if (isOpeningFront) {
      stageMod = "flip-stage--opening";
      spreadTransparent = true;
      baseLeft = '<div class="flip-void"></div>';
      baseRight = renderRightPanel(newPage, newCtx);
      leafFront = renderCoverSingle(oldPage, { interactive: false });
      leafBack = renderLeftHalf(newPage);
    } else if (isClosingFront) {
      stageMod = "flip-stage--closing";
      spreadTransparent = true;
      baseLeft = '<div class="flip-void"></div>';
      baseRight = renderRightPanel(oldPage, oldCtx);
      leafFront = renderLeftHalf(oldPage);
      leafBack = renderCoverSingle(newPage, { interactive: false });
    } else if (isClosingBack) {
      stageMod = "flip-stage--closing-back";
      spreadTransparent = true;
      baseLeft = renderLeftHalf(oldPage);
      baseRight = '<div class="flip-void"></div>';
      leafFront = renderRightPanel(oldPage, oldCtx);
      leafBack = renderBackCoverSingle(newPage, { interactive: false });
    } else if (isOpeningBack) {
      stageMod = "flip-stage--opening-back";
      spreadTransparent = true;
      baseLeft = renderLeftHalf(newPage);
      baseRight = '<div class="flip-void"></div>';
      leafFront = renderBackCoverSingle(oldPage, { interactive: false });
      leafBack = renderRightPanel(newPage, newCtx);
    } else {
      baseLeft = direction === "next" ? renderLeftHalf(oldPage) : renderLeftHalf(newPage);
      baseRight = direction === "next" ? renderRightPanel(newPage, newCtx) : renderRightPanel(oldPage, oldCtx);
      leafFront = direction === "next" ? renderRightPanel(oldPage, oldCtx) : renderLeftHalf(oldPage);
      leafBack = direction === "next" ? renderLeftHalf(newPage) : renderRightPanel(newPage, newCtx);
    }

    const baseClass = spreadTransparent ? "book-spread book-spread--base book-spread--transparent" : "book-spread book-spread--base";
    const castSideClass = direction === "next" ? "flip-cast-shadow--left" : "flip-cast-shadow--right";
    const showCastShadow = !isOpeningFront && !isClosingBack;

    viewport.innerHTML = `
      <div class="flip-stage ${stageMod}" style="--paper-slices: ${PAPER_SLICES}">
        <article class="${baseClass}" aria-label="${escapeHtml(newPage.left?.title || newPage.category)}">
          ${baseLeft}
          ${baseRight}
        </article>
        <div class="flip-under-shadow flip-under-shadow--${direction}" aria-hidden="true"></div>
        ${showCastShadow ? `<div class="flip-cast-shadow ${castSideClass}" aria-hidden="true"></div>` : ""}
        <div class="flip-leaf flip-leaf--${direction}" aria-hidden="true">
          ${buildPaperLeafChain(leafFront, leafBack, direction, PAPER_SLICES)}
        </div>
      </div>
    `;

    updateChrome(toIndex);

    const joints = Array.from(viewport.querySelectorAll(".paper-joint"));
    const shadesFront = Array.from(viewport.querySelectorAll("[data-shade-front]"));
    const shadesBack = Array.from(viewport.querySelectorAll("[data-shade-back]"));
    const leafEl = viewport.querySelector(".flip-leaf");
    const underShadow = viewport.querySelector(".flip-under-shadow");
    const castShadow = viewport.querySelector(".flip-cast-shadow");
    const flexScale = isCoverFlip ? 0.22 : 1.0;

    applyPaperPose(0, joints, shadesFront, shadesBack, leafEl, underShadow, castShadow, direction, flexScale);

    const startTime = performance.now();
    function tick(now) {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / FLIP_DURATION);
      applyPaperPose(t, joints, shadesFront, shadesBack, leafEl, underShadow, castShadow, direction, flexScale);
      if (t < 1) {
        flipRaf = requestAnimationFrame(tick);
      } else {
        flipRaf = null;
        viewport.classList.toggle("book-viewport--single", isSingleCoverType(newPage));
        viewport.innerHTML = renderBookPage(newPage, buildCtx(toIndex));
      }
    }
    flipRaf = requestAnimationFrame(tick);

    // Fallback safety timer in case tab is backgrounded
    flipTimer = setTimeout(() => {
      cancelActiveFlip();
      viewport.classList.toggle("book-viewport--single", isSingleCoverType(newPage));
      viewport.innerHTML = renderBookPage(newPage, buildCtx(toIndex));
    }, FLIP_DURATION + 120);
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

  window.addEventListener("beforeprint", buildPrintBook);

  // Inisialisasi awal
  populatePageSelect();
  populateChapterPills();
  currentPage = readPageFromHash();
  renderStatic();
  buildPrintBook();
})();
