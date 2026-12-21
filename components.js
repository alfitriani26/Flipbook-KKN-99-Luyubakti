/**
 * Komponen antarmuka yang dapat dipakai ulang untuk Flipbook Profil Desa Luyubakti.
 */

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Mengubah teks biasa menjadi HTML aman dan membungkus penanda "[isi]"
 * agar mudah dikenali dan disorot.
 */
function formatText(text) {
  const escaped = escapeHtml(text);
  return escaped.replace(/\[isi\]/gi, '<span class="isi-tag">[isi]</span>');
}

/**
 * Komponen reusable untuk satu profil (Pendidikan, Kesehatan, UMKM, Fasilitas Desa):
 * - nomor badge
 * - nama
 * - info singkat
 * - deskripsi (+ fakta pendukung opsional)
 * - kotak kontak
 * - kotak catatan
 */
function renderProfileCard(profile, compact = false) {
  const chipsHtml = (profile.shortInfo || [])
    .map(
      (item) =>
        `<span class="info-chip"><strong>${escapeHtml(item.label)}:</strong> ${formatText(item.value)}</span>`
    )
    .join("");

  const factsHtml =
    profile.facts && profile.facts.length
      ? `<div class="profile-facts">
          ${profile.facts
            .map(
              (fact) => `
              <div class="fact-box">
                <div class="fact-box-label">${escapeHtml(fact.label)}</div>
                <div class="fact-box-value">${formatText(fact.value)}</div>
              </div>`
            )
            .join("")}
        </div>`
      : "";

  const contactItemsHtml = (profile.contactBox || [])
    .map(
      (item) => `
      <div class="contact-item ${item.full ? "contact-item--full" : ""}">
        <span class="contact-label">${escapeHtml(item.label)}</span>
        <span class="contact-value">${formatText(item.value)}</span>
      </div>`
    )
    .join("");

  const contactTitle = profile.contactTitle || "Kotak Informasi & Kontak";

  return `
    <article class="profile-card ${compact ? "profile-card--compact" : ""}">
      <div class="profile-header">
        <div class="nomor-badge" aria-label="Nomor ${escapeHtml(profile.number)}">${escapeHtml(profile.number)}</div>
        <div class="profile-title-wrap">
          <h3 class="profile-name">${formatText(profile.name)}</h3>
          <div class="profile-short-info">${chipsHtml}</div>
        </div>
      </div>

      <p class="profile-description">${formatText(profile.description)}</p>

      ${factsHtml}

      <section class="contact-box" aria-label="${escapeHtml(contactTitle)}">
        <h4 class="contact-box-title">${escapeHtml(contactTitle)}</h4>
        <div class="contact-grid">
          ${contactItemsHtml}
        </div>
      </section>

      ${
        profile.notes
          ? `<aside class="notes-box" aria-label="Kotak Catatan">
              <div class="notes-box-title">${escapeHtml(profile.notesTitle || "Catatan")}</div>
              <p class="notes-box-text">${formatText(profile.notes)}</p>
            </aside>`
          : ""
      }
    </article>
  `;
}

function renderLeftPanel(page) {
  const left = page.left || {};
  const theme = left.theme || "";
  const themeClass = theme ? `panel-left--dark panel-left--${escapeHtml(theme)}` : "";
  const bigStatHtml = left.bigStat
    ? `
      <div class="big-stat-card">
        <div class="big-stat-label">${escapeHtml(left.bigStat.label)}</div>
        <div class="big-stat-value">${formatText(left.bigStat.value)}</div>
        <div class="big-stat-caption">${formatText(left.bigStat.caption)}</div>
      </div>`
    : "";

  const highlightsClass = left.highlightsSolid
    ? "left-highlights left-highlights--solid"
    : "left-highlights";

  const highlightsHtml =
    left.highlights && left.highlights.length
      ? `
      <div class="${highlightsClass}">
        <h4 class="left-highlights-title">${escapeHtml(left.highlightsTitle || "Ringkasan")}</h4>
        <ul class="left-highlights-list">
          ${left.highlights
            .map(
              (item) => `
              <li>
                <span>${escapeHtml(item.label)}</span>
                <strong>${formatText(item.value)}</strong>
              </li>`
            )
            .join("")}
        </ul>
      </div>`
      : "";

  return `
    <aside class="panel-left ${themeClass}">
      <div class="left-body">
        <div class="left-eyebrow">${escapeHtml(left.eyebrow || page.category)}</div>
        <h2 class="left-title">${formatText(left.title || "")}</h2>
        <p class="left-summary">${formatText(left.summary || "")}</p>
        ${bigStatHtml}
        ${highlightsHtml}
      </div>

      <div class="left-footer">
        <span>Profil Desa Luyubakti</span>
        <span>Edisi 2026</span>
      </div>
    </aside>
  `;
}

function renderCoverLeftHalf(page) {
  const cover = page.cover;
  return `
    <aside class="panel-left panel-left--dark panel-left--forest panel-left--cover">
      <div class="cover-inner-leaf">
        <div class="left-eyebrow">Dokumen Profil Desa</div>
        <div class="cover-crest cover-crest--logo" aria-hidden="true">${renderLogoCrestHtml()}</div>
        <h2 class="cover-leaf-heading">Desa Luyubakti</h2>
        <p class="cover-leaf-desc">
          Menghimpun gambaran wilayah, sejarah desa, data lembaga pendidikan, fasilitas kesehatan, profil pelaku UMKM, sarana desa, dan dokumentasi kegiatan tahun ${escapeHtml(cover.year)}.
        </p>
        <div class="cover-leaf-meta">
          <span>${escapeHtml(cover.location)}</span>
        </div>
      </div>

      <div class="left-footer">
        <span>Profil Desa Luyubakti</span>
        <span>Tahun ${escapeHtml(cover.year)}</span>
      </div>
    </aside>
  `;
}

function renderCoverRightHalf(page, ctx) {
  const cover = page.cover;
  return `
    <section class="panel-right panel-right--cover" aria-label="Sampul Buku">
      <div class="cover-frame">
        <div>
          <span class="cover-year-badge">Edisi Tahun ${escapeHtml(cover.year)}</span>
          <h1 class="cover-title">${escapeHtml(cover.title)}</h1>
          <p class="cover-subtitle">${formatText(cover.subtitle)}</p>
          <div class="cover-location">${escapeHtml(cover.location)}</div>
        </div>

        <div class="cover-footer">
          <div class="cover-page-num">${formatText(cover.publisher)}</div>
          <div class="cover-page-num">Halaman ${ctx.pageNumber} dari ${ctx.totalPages}</div>
        </div>
      </div>
    </section>
  `;
}

function renderCoverPage(page, ctx) {
  return `
    <article class="book-spread book-spread--cover ${ctx.animClass || ""}" aria-label="Sampul Buku">
      ${renderCoverLeftHalf(page)}
      ${renderCoverRightHalf(page, ctx)}
    </article>
  `;
}

function renderBackCoverLeftHalf(page) {
  const bc = page.backCover;
  return `
    <aside class="panel-left panel-left--dark panel-left--forest panel-left--cover">
      <div class="cover-inner-leaf">
        <div class="left-eyebrow">Tentang Buku Ini</div>
        <h2 class="cover-leaf-heading">${escapeHtml(bc.title)} (${escapeHtml(bc.year)})</h2>
        <p class="cover-leaf-desc">${formatText(bc.blurb)}</p>
        <div class="cover-leaf-meta">
          <span>${formatText(bc.address)}</span>
        </div>
      </div>

      <div class="left-footer">
        <span>Sampul Belakang</span>
        <span>${escapeHtml(bc.year)}</span>
      </div>
    </aside>
  `;
}

function renderBackCoverRightHalf(page, ctx) {
  const bc = page.backCover;
  return `
    <section class="panel-right panel-right--cover" aria-label="Sampul Belakang">
      <div class="cover-frame">
        <div>
          <span class="cover-year-badge">Sampul Belakang</span>
          <div class="cover-crest cover-crest--logo" aria-hidden="true">${renderLogoCrestHtml()}</div>
          <h2 class="cover-title cover-title--back">${escapeHtml(bc.title)}</h2>
          <p class="cover-subtitle">${formatText(bc.contact)}</p>
          <div class="cover-location">${formatText(bc.note)}</div>
        </div>

        <div class="cover-footer">
          <div class="cover-page-num">Halaman ${ctx.pageNumber} dari ${ctx.totalPages}</div>
        </div>
      </div>
    </section>
  `;
}

function renderBackCoverPage(page, ctx) {
  return `
    <article class="book-spread book-spread--cover ${ctx.animClass || ""}" aria-label="Sampul Belakang">
      ${renderBackCoverLeftHalf(page)}
      ${renderBackCoverRightHalf(page, ctx)}
    </article>
  `;
}

function renderBookIconSvg() {
  return `
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
      <path d="M8 7h8M8 11h6"></path>
    </svg>
  `;
}

function renderLogoCrestHtml() {
  return `<img class="cover-logo-img" src="logo-kkn99-mark.png" alt="Logo KKN 99 Desa Luyubakti Universitas Siliwangi" />`;
}

function renderCoverSingle(page, opts = {}) {
  const c = page.cover;
  const isInteractive = Boolean(opts.interactive);
  const matchScreen = Boolean(opts.matchScreen);
  const showScreenChrome = isInteractive || matchScreen;
  const wrapperClass = isInteractive
    ? `book-single-cover book-single-cover--front panel-right panel-right--cover ${opts.animClass || ""}`
    : matchScreen
      ? "panel-right panel-right--cover single-cover single-cover--match single-cover--front"
      : "panel-right panel-right--cover single-cover";

  const footerHtml = showScreenChrome
    ? `
      <div class="cover-footer">
        <div class="cover-page-num">Disusun oleh Tim Penyusun</div>
        <div class="cover-page-num">Halaman ${opts.pageNumber} dari ${opts.totalPages}</div>
      </div>`
    : `
      <div class="cover-footer">
        <div class="cover-page-num">Disusun oleh Tim Penyusun</div>
      </div>`;

  return `
    <article class="${wrapperClass}" aria-label="Sampul Depan">
      ${showScreenChrome ? '<div class="book-spine-edge" aria-hidden="true"></div>' : ""}
      <div class="cover-frame">
        <div class="single-cover-top">
          <div class="cover-eyebrow">Dokumen Profil Desa</div>
          <div class="cover-crest cover-crest--logo" aria-hidden="true">${renderLogoCrestHtml()}</div>
          <span class="cover-year-badge">Tahun ${escapeHtml(c.year)}</span>
          <h1 class="cover-title">${escapeHtml(c.title)}</h1>
          <p class="cover-subtitle">${formatText(c.subtitle)}</p>
          <div class="cover-location">${escapeHtml(c.location)}</div>
        </div>

        ${footerHtml}
      </div>
    </article>
  `;
}

function renderBackCoverSingle(page, opts = {}) {
  const bc = page.backCover;
  const isInteractive = Boolean(opts.interactive);
  const matchScreen = Boolean(opts.matchScreen);
  const showScreenChrome = isInteractive || matchScreen;
  const wrapperClass = isInteractive
    ? `book-single-cover book-single-cover--back panel-right panel-right--cover ${opts.animClass || ""}`
    : matchScreen
      ? "panel-right panel-right--cover single-cover single-cover--match single-cover--back"
      : "panel-right panel-right--cover single-cover";

  const footerHtml = showScreenChrome
    ? `
      <div class="cover-footer">
        <div class="cover-page-num">${formatText(bc.note)}</div>
        <div class="cover-page-num">Halaman ${opts.pageNumber} dari ${opts.totalPages}</div>
      </div>`
    : `
      <div class="cover-footer">
        <div class="cover-page-num">${formatText(bc.note)}</div>
      </div>`;

  return `
    <article class="${wrapperClass}" aria-label="Sampul Belakang">
      ${showScreenChrome ? '<div class="book-spine-edge book-spine-edge--right" aria-hidden="true"></div>' : ""}
      <div class="cover-frame">
        <div class="single-cover-top">
          <div class="cover-eyebrow">Tentang Buku Ini</div>
          <div class="cover-crest cover-crest--logo" aria-hidden="true">${renderLogoCrestHtml()}</div>
          <h2 class="cover-title single-back-title">${escapeHtml(bc.title)} (${escapeHtml(bc.year)})</h2>
          <p class="cover-subtitle single-back-blurb">${formatText(bc.blurb)}</p>
          <div class="cover-location">${formatText(bc.address)}</div>
          <p class="single-back-contact">${formatText(bc.contact)}</p>
        </div>

        ${footerHtml}
      </div>
    </article>
  `;
}

function renderPrefaceBody(page) {
  const pr = page.preface || {};
  const parasHtml = (pr.paragraphs || [])
    .map((p) => `<p class="preface-text">${formatText(p)}</p>`)
    .join("");

  return `
    <div class="preface">
      <h3 class="preface-title">${escapeHtml(pr.title || "Kata Pengantar")}</h3>
      ${parasHtml}
      <div class="preface-sign">
        <div class="preface-place">${formatText(pr.place || "")}</div>
        <div class="preface-role">${escapeHtml(pr.role || "")}</div>
        <div class="preface-name">${formatText(pr.name || "")}</div>
      </div>
    </div>
  `;
}

function renderMapCanvas(page, side) {
  const m = page.map || {};
  const canvasClass = side === "right" ? "map-canvas map-canvas--right" : "map-canvas map-canvas--left";
  const imgFallback = m.imageAlt
    ? `if(!this.dataset.triedAlt){this.dataset.triedAlt='1';this.src='${escapeHtml(m.imageAlt)}';}else{this.remove();}`
    : `this.remove();`;

  return `
    <div class="map-clip">
      <div class="${canvasClass}">
        <div class="map-placeholder" aria-hidden="true">
          <div class="map-placeholder-box">
            <div class="map-placeholder-title">${formatText((m.title || "Peta Wilayah Desa Luyubakti") + " [isi]")}</div>
            <div class="map-placeholder-hint">Letakkan berkas <code>${escapeHtml(m.image || "peta-desa.jpg")}</code> di folder yang sama dengan <code>index.html</code></div>
          </div>
        </div>

        <img
          class="map-img"
          src="${escapeHtml(m.image || "peta-desa.jpg")}"
          alt="${escapeHtml(m.title || "Peta Wilayah Desa Luyubakti")}"
          onload="if(this.parentElement){this.parentElement.classList.add('has-map-image');}"
          onerror="${imgFallback}"
        />

        <div class="map-overlay-chip map-overlay-chip--top-left">
          <strong>${escapeHtml(m.title || "")}</strong>
          <span>${escapeHtml(m.subtitle || "")}</span>
        </div>

        <div class="map-north-badge" aria-label="Arah Utara">
          <span class="map-north-arrow" aria-hidden="true">▲</span>
          <span>U</span>
        </div>

        <div class="map-overlay-chip map-overlay-chip--bottom-right">
          ${formatText(m.source || "")}
        </div>

        <div class="map-fold-shadow" aria-hidden="true"></div>
      </div>
    </div>
  `;
}

function renderMapLeftHalf(page) {
  const left = page.left || {};
  return `
    <aside class="panel-left panel-map" aria-label="${escapeHtml(left.title || page.category)}">
      <div class="map-panel-header">
        <div class="left-eyebrow">${escapeHtml(left.eyebrow || page.category)}</div>
        <h2 class="map-panel-title">${formatText(left.title || "")}</h2>
        <p class="map-panel-summary">${formatText(left.summary || "")}</p>
      </div>
      ${renderMapCanvas(page, "left")}
      <div class="left-footer map-panel-footer">
        <span>Profil Desa Luyubakti</span>
        <span>Edisi 2026</span>
      </div>
    </aside>
  `;
}

function renderMapRightHalf(page, ctx) {
  return `
    <section class="panel-right panel-map" aria-label="${escapeHtml(page.category)}">
      <header class="right-top">
        <span class="right-sublabel">${escapeHtml(page.subLabel || page.category)}</span>
        <span class="category-badge">${escapeHtml(page.category)}</span>
      </header>

      ${renderMapCanvas(page, "right")}

      <footer class="right-footer">
        <span>Desa Luyubakti • Kec. Puspahiang</span>
        <span class="page-marker">Halaman ${ctx.pageNumber} dari ${ctx.totalPages}</span>
      </footer>
    </section>
  `;
}

function renderMapPage(page, ctx) {
  return `
    <article class="book-spread book-spread--map ${ctx.animClass || ""}" aria-label="${escapeHtml(page.left?.title || page.category)}">
      ${renderMapLeftHalf(page)}
      ${renderMapRightHalf(page, ctx)}
    </article>
  `;
}

function renderTOCBody(ctx) {
  return `
    <div class="toc-list">
      ${ctx.chapters
        .map((chapter) => {
          const targetIndex = ctx.chapterStartMap[chapter.id] ?? 0;
          const isReady = chapter.status === "Data Tersedia";
          return `
            <button type="button" class="toc-item" data-goto-page="${targetIndex}">
              <span class="toc-num">${escapeHtml(chapter.number)}</span>
              <span class="toc-info">
                <strong>${escapeHtml(chapter.title)}</strong>
                <small>${escapeHtml(chapter.description)}</small>
              </span>
              <span class="toc-status ${isReady ? "toc-status--ready" : "toc-status--draft"}">
                ${escapeHtml(chapter.status)}
              </span>
              <span class="toc-page">Hal. ${targetIndex + 1}</span>
            </button>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderKeyValueCard(title, rows) {
  return `
    <div class="data-card">
      <h3>${escapeHtml(title)}</h3>
      <ul class="kv-list">
        ${rows
          .map(
            (row) => `
            <li>
              <span>${escapeHtml(row.label)}</span>
              <strong>${formatText(row.value)}</strong>
            </li>`
          )
          .join("")}
      </ul>
    </div>
  `;
}

function renderGeneralProfileBody(page) {
  const d = page.data;
  return `
    <div class="info-grid-2">
      ${renderKeyValueCard("Letak & Luas Wilayah", d.geography)}
      ${renderKeyValueCard("Batas Wilayah", d.boundaries)}
      ${renderKeyValueCard("Data Penduduk", d.demographics)}
      ${renderKeyValueCard("Pembagian Dusun / RW / RT", d.administration)}
    </div>
  `;
}

function renderHistoryBody(page) {
  const isCompact = Boolean(page.compact);
  const itemsHtml = page.timeline
    .map(
      (item) => `
      <div class="timeline-item">
        <div class="timeline-period">${formatText(item.period)}</div>
        <div class="timeline-name">${formatText(item.name)}</div>
        <div class="timeline-note">${formatText(item.note)}</div>
      </div>`
    )
    .join("");

  const storyHtml = page.story
    ? `<div class="info-grid-2${isCompact ? " history-compact-stories" : ""}">
        <div class="story-card">
          <h3>${escapeHtml(page.story.originTitle)}</h3>
          <p>${formatText(page.story.originText)}</p>
        </div>
        <div class="story-card">
          <h3>${escapeHtml(page.story.foundersTitle)}</h3>
          <p>${formatText(page.story.foundersText)}</p>
        </div>
      </div>`
    : "";

  return `
    ${storyHtml}

    <div class="data-card${isCompact ? " history-compact-card" : ""}">
      <h3>${escapeHtml(page.timelineTitle)}</h3>
      <div class="timeline${isCompact ? " timeline--compact" : ""}">
        ${itemsHtml}
      </div>
    </div>
  `;
}

function renderUmkmSummaryBody(page) {
  const findingsHtml =
    page.summaryFindings && page.summaryFindings.length
      ? `<div class="data-card">
          <h3>Gambaran Umum Lapangan</h3>
          <ul class="kv-list">
            ${page.summaryFindings
              .map(
                (item) => `
                <li class="kv-stack">
                  <span>${escapeHtml(item.label)}</span>
                  <p class="finding-text">${formatText(item.text)}</p>
                </li>`
              )
              .join("")}
          </ul>
        </div>`
      : "";

  return `
    <div class="summary-grid">
      ${page.groups
        .map(
          (g) => `
          <div class="group-card">
            <span class="group-card-badge">${escapeHtml(g.badge)}</span>
            <h4>${escapeHtml(g.title)}</h4>
            <p>${escapeHtml(g.text)}</p>
          </div>`
        )
        .join("")}
    </div>

    ${findingsHtml}

    <aside class="notes-box">
      <div class="notes-box-title">Catatan Data UMKM</div>
      <p class="notes-box-text">${formatText(page.summaryNote || "")}</p>
    </aside>
  `;
}

function renderGalleryBody(page) {
  return `
    <div class="gallery-grid-2x3">
      ${page.photos
        .map((photo) => {
          const mediaHtml = photo.image
            ? `<div class="photo-media">
                <img class="photo-img" src="${escapeHtml(photo.image)}" alt="${escapeHtml(photo.caption || photo.number || "Foto dokumentasi")}" loading="lazy" />
              </div>`
            : `<div class="photo-placeholder">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2"></rect>
                  <circle cx="8.5" cy="10.5" r="1.5"></circle>
                  <path d="M21 16l-5-5L5 19"></path>
                </svg>
                <span>${escapeHtml(photo.number)} • [isi]</span>
              </div>`;
          return `
          <figure class="photo-card">
            ${mediaHtml}
            <figcaption class="photo-meta">
              <div class="photo-caption">${formatText(photo.caption)}</div>
              <div class="photo-date">Tanggal: ${formatText(photo.date)}</div>
            </figcaption>
          </figure>`;
        })
        .join("")}
    </div>
  `;
}

function renderClosingBody(page) {
  return `
    <div class="closing-box">
      <h3>${escapeHtml(page.thanks.title)}</h3>
      <p>${formatText(page.thanks.body)}</p>
    </div>

    <div class="data-card">
      <h3>Tim Penyusun Profil Desa Luyubakti 2026</h3>
      <div class="table-scroll">
        <table class="team-table">
          <thead>
            <tr>
              <th>Peran / Divisi</th>
              <th>Nama</th>
              <th>Keterangan</th>
            </tr>
          </thead>
          <tbody>
            ${page.team
              .map(
                (member) => `
                <tr>
                  <td>${escapeHtml(member.role)}</td>
                  <td>${formatText(member.name)}</td>
                  <td>${formatText(member.unit)}</td>
                </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderRightBody(page, ctx) {
  switch (page.type) {
    case "toc":
      return renderTOCBody(ctx);
    case "preface":
      return renderPrefaceBody(page);
    case "general-profile":
      return renderGeneralProfileBody(page);
    case "history":
      return renderHistoryBody(page);
    case "profiles": {
      const headerHtml = page.rightHeading
        ? `<div class="right-section-header">
            <div class="right-section-eyebrow">${escapeHtml(page.rightEyebrow || "")}</div>
            <h3 class="right-section-title">${formatText(page.rightHeading)}</h3>
          </div>`
        : "";
      const cardsHtml = (page.profiles || [])
        .map((profile) => renderProfileCard(profile, Boolean(page.compactCards)))
        .join("");
      const pageNoteHtml = page.pageNote
        ? `<aside class="notes-box" aria-label="${escapeHtml(page.pageNote.title || "Catatan")}">
            <div class="notes-box-title">${escapeHtml(page.pageNote.title || "Catatan")}</div>
            <p class="notes-box-text">${formatText(page.pageNote.text)}</p>
          </aside>`
        : "";
      return `${headerHtml}${cardsHtml}${pageNoteHtml}`;
    }
    case "umkm-summary":
      return renderUmkmSummaryBody(page);
    case "gallery":
      return renderGalleryBody(page);
    case "closing":
      return renderClosingBody(page);
    default:
      return "";
  }
}

function renderRightPanel(page, ctx) {
  if (page.type === "cover") {
    return renderCoverRightHalf(page, ctx);
  }
  if (page.type === "back-cover") {
    return renderBackCoverRightHalf(page, ctx);
  }
  if (page.type === "map") {
    return renderMapRightHalf(page, ctx);
  }

  return `
    <section class="panel-right">
      <header class="right-top">
        <span class="right-sublabel">${escapeHtml(page.subLabel || page.category)}</span>
        <span class="category-badge">${escapeHtml(page.category)}</span>
      </header>

      <div class="right-body">
        ${renderRightBody(page, ctx)}
      </div>

      <footer class="right-footer">
        <span>Desa Luyubakti • Kec. Puspahiang</span>
        <span class="page-marker">Halaman ${ctx.pageNumber} dari ${ctx.totalPages}</span>
      </footer>
    </section>
  `;
}

function renderLeftHalf(page) {
  if (page.type === "cover") {
    return renderCoverLeftHalf(page);
  }
  if (page.type === "back-cover") {
    return renderBackCoverLeftHalf(page);
  }
  if (page.type === "map") {
    return renderMapLeftHalf(page);
  }
  return renderLeftPanel(page);
}

function renderBookPage(page, ctx) {
  if (page.type === "cover") {
    return renderCoverSingle(page, {
      interactive: true,
      pageNumber: ctx.pageNumber,
      totalPages: ctx.totalPages,
      animClass: ctx.animClass
    });
  }
  if (page.type === "back-cover") {
    return renderBackCoverSingle(page, {
      interactive: true,
      pageNumber: ctx.pageNumber,
      totalPages: ctx.totalPages,
      animClass: ctx.animClass
    });
  }
  if (page.type === "map") {
    return renderMapPage(page, ctx);
  }

  return `
    <article class="book-spread ${ctx.animClass || ""}" aria-label="${escapeHtml(page.left?.title || page.category)}">
      ${renderLeftHalf(page)}
      ${renderRightPanel(page, ctx)}
    </article>
  `;
}
