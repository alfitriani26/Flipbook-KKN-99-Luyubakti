/**
 * Generator E-Book EPUB 3 (.epub) untuk Profil Desa Luyubakti 2026.
 * Mengubah seluruh data di data.js menjadi file buku digital siap baca di aplikasi e-book.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const zlib = require("zlib");

const ROOT_DIR = __dirname;
const OUTPUT_EPUB = path.join(ROOT_DIR, "Profil-Desa-Luyubakti-2026.epub");

// Muat FLIPBOOK_DATA dari data.js
const dataCode = fs.readFileSync(path.join(ROOT_DIR, "data.js"), "utf8") + "\nthis.__DATA__ = FLIPBOOK_DATA;";
const sandbox = { console };
vm.runInNewContext(dataCode, sandbox);
const DATA = sandbox.__DATA__;
const pages = DATA.pages;
const chapters = DATA.chapters;
const totalPages = pages.length;

// Pemetaan halaman awal tiap bab
const chapterStartMap = {};
pages.forEach((p, idx) => {
  if (p.chapterId && chapterStartMap[p.chapterId] === undefined) {
    chapterStartMap[p.chapterId] = idx;
  }
});

function pageFileName(index) {
  return `page-${String(index + 1).padStart(2, "0")}.xhtml`;
}

function escapeXml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatText(text) {
  return escapeXml(text).replace(/\[isi\]/gi, '<span class="isi-tag">[isi]</span>');
}

const EPUB_CSS = `
@page {
  margin: 12pt;
}
body {
  font-family: Georgia, "Times New Roman", serif;
  color: #1e2923;
  background-color: #fdfbf6;
  margin: 0;
  padding: 10pt;
  line-height: 1.5;
  font-size: 10pt;
}
.page-shell {
  border: 1pt solid #dfd6c3;
  border-radius: 6pt;
  background-color: #fdfbf6;
  padding: 12pt;
}
.topbar-meta {
  display: table;
  width: 100%;
  border-bottom: 1pt solid #dfd6c3;
  padding-bottom: 6pt;
  margin-bottom: 10pt;
}
.topbar-sub {
  display: table-cell;
  font-family: sans-serif;
  font-size: 8pt;
  color: #75857b;
  vertical-align: middle;
}
.topbar-cat-cell {
  display: table-cell;
  text-align: right;
  vertical-align: middle;
}
.category-badge {
  display: inline-block;
  padding: 2pt 8pt;
  border-radius: 99pt;
  background-color: #e8eef7;
  border: 1pt solid #9ec4b0;
  color: #022a67;
  font-family: sans-serif;
  font-size: 7.5pt;
  font-weight: bold;
  text-transform: uppercase;
}
.left-summary-box {
  background-color: #f3ede0;
  border: 1pt solid #dfd6c3;
  border-left: 4pt solid #022a67;
  border-radius: 5pt;
  padding: 10pt 12pt;
  margin-bottom: 12pt;
}
.left-summary-box--forest {
  background-color: #011d4a;
  color: #f6f2e8;
  border-color: #011536;
  border-left-color: #d69e2e;
}
.left-summary-box--terracotta {
  background-color: #174077;
  color: #faf4ec;
  border-color: #0a2040;
  border-left-color: #e6c477;
}
.left-summary-box--slate {
  background-color: #2b3d4f;
  color: #f4f6f8;
  border-color: #16222e;
  border-left-color: #e6c477;
}
.eyebrow {
  font-family: sans-serif;
  font-size: 7.5pt;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #0e4391;
  margin: 0 0 4pt 0;
}
.is-dark .eyebrow {
  color: #e6c477;
}
.page-title {
  font-size: 16pt;
  line-height: 1.22;
  color: #022a67;
  margin: 0 0 6pt 0;
}
.is-dark .page-title {
  color: #fffcf5;
}
.page-summary {
  font-family: sans-serif;
  font-size: 9pt;
  line-height: 1.5;
  color: #435048;
  margin: 0;
}
.is-dark .page-summary {
  color: #ece6da;
}
.big-stat-card {
  margin-top: 9pt;
  padding: 8pt 10pt;
  border-radius: 5pt;
  background-color: #022a67;
  color: #ffffff;
}
.is-dark .big-stat-card {
  background-color: rgba(255, 255, 255, 0.12);
  border: 1pt solid #e6c477;
}
.big-stat-label {
  font-family: sans-serif;
  font-size: 7.5pt;
  text-transform: uppercase;
  color: #cde3d7;
}
.big-stat-value {
  font-size: 20pt;
  font-weight: bold;
  margin: 2pt 0;
  color: #ffffff;
}
.is-dark .big-stat-value {
  color: #e6c477;
}
.big-stat-caption {
  font-family: sans-serif;
  font-size: 8pt;
  color: #e7f0eb;
}
.highlights-box {
  margin-top: 9pt;
  background-color: #ffffff;
  border: 1pt solid #dfd6c3;
  border-radius: 4pt;
  padding: 7pt 9pt;
}
.highlights-title {
  font-family: sans-serif;
  font-size: 7.5pt;
  font-weight: bold;
  text-transform: uppercase;
  color: #022a67;
  margin: 0 0 5pt 0;
}
table.kv-table {
  width: 100%;
  border-collapse: collapse;
  font-family: sans-serif;
  font-size: 8.5pt;
}
table.kv-table td, table.kv-table th {
  padding: 4pt 6pt;
  border-bottom: 0.5pt solid #e5decb;
  vertical-align: top;
}
table.kv-table th {
  background-color: #f6f1e6;
  color: #022a67;
  text-align: left;
  font-size: 8pt;
}
.kv-key {
  color: #526158;
  width: 42%;
}
.kv-val {
  font-weight: bold;
  color: #1e2923;
  text-align: right;
}
.right-section-header {
  border-bottom: 1pt solid #dfd6c3;
  padding-bottom: 5pt;
  margin-bottom: 9pt;
}
.right-section-eyebrow {
  font-family: sans-serif;
  font-size: 7.5pt;
  font-weight: bold;
  text-transform: uppercase;
  color: #b45309;
}
.right-section-title {
  font-size: 13pt;
  margin: 2pt 0 0 0;
  color: #1e2923;
}
/* Cover */
.cover-box {
  background-color: #011d4a;
  color: #f8f5ec;
  border: 2pt solid #d69e2e;
  border-radius: 8pt;
  padding: 26pt 18pt;
  text-align: center;
}
.cover-badge {
  display: inline-block;
  padding: 4pt 12pt;
  border: 1pt solid #e6c477;
  border-radius: 99pt;
  color: #f6e0a5;
  font-family: sans-serif;
  font-size: 8.5pt;
  font-weight: bold;
  text-transform: uppercase;
}
.cover-title {
  font-size: 24pt;
  color: #fffcf4;
  margin: 18pt 0 10pt 0;
}
.cover-subtitle {
  font-family: sans-serif;
  font-size: 10pt;
  color: #e9e4d7;
  margin: 0 auto 14pt auto;
}
.cover-loc {
  font-family: sans-serif;
  font-size: 8.5pt;
  color: #e6c477;
  text-transform: uppercase;
  margin-bottom: 24pt;
}
.cover-pub {
  font-family: sans-serif;
  font-size: 8.5pt;
  color: #d6d0c0;
}
/* TOC */
.toc-card {
  display: block;
  text-decoration: none;
  color: #1e2923;
  background-color: #ffffff;
  border: 1pt solid #dfd6c3;
  border-radius: 5pt;
  padding: 7pt 9pt;
  margin-bottom: 6pt;
}
.toc-row {
  display: table;
  width: 100%;
}
.toc-num-cell {
  display: table-cell;
  width: 26pt;
  vertical-align: middle;
}
.toc-num {
  display: inline-block;
  background-color: #022a67;
  color: #ffffff;
  font-family: sans-serif;
  font-weight: bold;
  font-size: 8.5pt;
  padding: 3pt 6pt;
  border-radius: 4pt;
}
.toc-info-cell {
  display: table-cell;
  vertical-align: middle;
  padding-left: 6pt;
}
.toc-title {
  font-family: sans-serif;
  font-weight: bold;
  font-size: 9.5pt;
  color: #022a67;
  display: block;
}
.toc-desc {
  font-family: sans-serif;
  font-size: 8pt;
  color: #526158;
  display: block;
}
.toc-page-cell {
  display: table-cell;
  width: 52pt;
  text-align: right;
  vertical-align: middle;
  font-family: sans-serif;
  font-size: 8pt;
  font-weight: bold;
  color: #0e4391;
}
/* Cards & Reusable Profile */
.data-card {
  background-color: #ffffff;
  border: 1pt solid #dfd6c3;
  border-radius: 6pt;
  padding: 9pt 10pt;
  margin-bottom: 9pt;
}
.data-card h3 {
  font-family: sans-serif;
  font-size: 9pt;
  text-transform: uppercase;
  color: #022a67;
  margin: 0 0 6pt 0;
}
.profile-card {
  background-color: #ffffff;
  border: 1pt solid #dfd6c3;
  border-radius: 6pt;
  padding: 10pt 11pt;
  margin-bottom: 9pt;
  page-break-inside: avoid;
}
.profile-head {
  display: table;
  width: 100%;
  margin-bottom: 6pt;
}
.badge-cell {
  display: table-cell;
  width: 28pt;
  vertical-align: top;
}
.nomor-badge {
  display: inline-block;
  min-width: 22pt;
  text-align: center;
  padding: 4pt 4pt;
  border-radius: 5pt;
  background-color: #022a67;
  color: #ffffff;
  font-weight: bold;
  font-size: 10pt;
}
.title-cell {
  display: table-cell;
  vertical-align: top;
  padding-left: 7pt;
}
.profile-name {
  margin: 0 0 4pt 0;
  font-size: 11.5pt;
  color: #022a67;
}
.info-chip {
  display: inline-block;
  padding: 2pt 6pt;
  margin: 0 4pt 3pt 0;
  border-radius: 99pt;
  background-color: #f6f1e6;
  border: 0.5pt solid #dfd6c3;
  font-family: sans-serif;
  font-size: 7.5pt;
  color: #1e2923;
}
.profile-description {
  font-family: sans-serif;
  font-size: 8.8pt;
  line-height: 1.48;
  margin: 0 0 7pt 0;
}
.fact-box {
  background-color: #fdfbf6;
  border: 0.5pt solid #dfd6c3;
  border-radius: 4pt;
  padding: 5pt 7pt;
  margin-bottom: 5pt;
  font-family: sans-serif;
  font-size: 8pt;
}
.fact-label {
  font-size: 7pt;
  font-weight: bold;
  text-transform: uppercase;
  color: #75857b;
}
.contact-box {
  background-color: #e8eef7;
  border: 1pt solid #b9d6c6;
  border-radius: 5pt;
  padding: 7pt 9pt;
  margin-bottom: 6pt;
  font-family: sans-serif;
  font-size: 8.2pt;
}
.contact-box-title {
  font-size: 7.5pt;
  font-weight: bold;
  text-transform: uppercase;
  color: #022a67;
  margin: 0 0 4pt 0;
}
.contact-row {
  margin-bottom: 3pt;
}
.contact-label {
  font-size: 7pt;
  font-weight: bold;
  text-transform: uppercase;
  color: #0e4391;
  display: block;
}
.notes-box {
  background-color: #fef7e6;
  border: 1pt solid #ebd49a;
  border-left: 3pt solid #d69e2e;
  border-radius: 4pt;
  padding: 6pt 9pt;
  font-family: sans-serif;
  font-size: 8pt;
  color: #5c3a11;
}
.notes-box-title {
  font-size: 7pt;
  font-weight: bold;
  text-transform: uppercase;
  color: #92400e;
  margin-bottom: 2pt;
}
.isi-tag {
  background-color: #fff1c9;
  color: #92400e;
  border: 0.5pt dashed #d97706;
  padding: 0 3pt;
  border-radius: 2pt;
  font-weight: bold;
}
/* Timeline */
.timeline-item {
  border-left: 2pt solid #0e4391;
  padding: 3pt 0 6pt 9pt;
  margin-bottom: 6pt;
}
.timeline-period {
  font-family: sans-serif;
  font-size: 7.5pt;
  font-weight: bold;
  color: #b7791f;
  text-transform: uppercase;
}
.timeline-name {
  font-family: sans-serif;
  font-size: 9pt;
  font-weight: bold;
  color: #1e2923;
}
.timeline-note {
  font-family: sans-serif;
  font-size: 8pt;
  color: #526158;
}
/* Gallery 2x3 */
table.gallery-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 6pt;
}
td.photo-cell {
  width: 50%;
  background-color: #ffffff;
  border: 1pt solid #dfd6c3;
  border-radius: 5pt;
  vertical-align: top;
  padding: 0;
}
.photo-placeholder {
  background-color: #e7efe9;
  border-bottom: 1pt solid #dfd6c3;
  padding: 18pt 6pt;
  text-align: center;
  font-family: sans-serif;
  font-size: 8pt;
  font-weight: bold;
  color: #0e4391;
}
.photo-meta {
  padding: 6pt 8pt;
  font-family: sans-serif;
}
.photo-caption {
  font-size: 8pt;
  font-weight: bold;
  margin-bottom: 2pt;
}
.photo-date {
  font-size: 7.5pt;
  color: #75857b;
}
/* Footer */
.page-footer {
  border-top: 1pt solid #dfd6c3;
  margin-top: 10pt;
  padding-top: 6pt;
  display: table;
  width: 100%;
  font-family: sans-serif;
  font-size: 7.5pt;
  color: #75857b;
}
.footer-left {
  display: table-cell;
  vertical-align: middle;
}
.footer-right {
  display: table-cell;
  text-align: right;
  vertical-align: middle;
}
.page-marker {
  display: inline-block;
  background-color: #f6f1e6;
  border: 1pt solid #dfd6c3;
  color: #022a67;
  font-weight: bold;
  padding: 2pt 8pt;
  border-radius: 99pt;
}
`;

function renderProfileXhtml(profile) {
  const chips = (profile.shortInfo || [])
    .map((item) => `<span class="info-chip"><strong>${escapeXml(item.label)}:</strong> ${formatText(item.value)}</span>`)
    .join(" ");

  const facts =
    profile.facts && profile.facts.length
      ? profile.facts
          .map(
            (f) => `<div class="fact-box"><div class="fact-label">${escapeXml(f.label)}</div><div>${formatText(f.value)}</div></div>`
          )
          .join("")
      : "";

  const contacts = (profile.contactBox || [])
    .map(
      (c) => `<div class="contact-row"><span class="contact-label">${escapeXml(c.label)}</span><span>${formatText(c.value)}</span></div>`
    )
    .join("");

  const notes = profile.notes
    ? `<div class="notes-box"><div class="notes-box-title">${escapeXml(profile.notesTitle || "Catatan")}</div><div>${formatText(profile.notes)}</div></div>`
    : "";

  return `
    <div class="profile-card">
      <div class="profile-head">
        <div class="badge-cell"><span class="nomor-badge">${escapeXml(profile.number)}</span></div>
        <div class="title-cell">
          <h3 class="profile-name">${formatText(profile.name)}</h3>
          <div>${chips}</div>
        </div>
      </div>
      <p class="profile-description">${formatText(profile.description)}</p>
      ${facts}
      <div class="contact-box">
        <div class="contact-box-title">${escapeXml(profile.contactTitle || "Kotak Informasi & Kontak")}</div>
        ${contacts}
      </div>
      ${notes}
    </div>
  `;
}

function renderLeftSummaryXhtml(page) {
  const left = page.left || {};
  const theme = left.theme ? ` left-summary-box--${escapeXml(left.theme)} is-dark` : "";

  const bigStat = left.bigStat
    ? `<div class="big-stat-card">
         <div class="big-stat-label">${escapeXml(left.bigStat.label)}</div>
         <div class="big-stat-value">${formatText(left.bigStat.value)}</div>
         <div class="big-stat-caption">${formatText(left.bigStat.caption)}</div>
       </div>`
    : "";

  const highlights =
    left.highlights && left.highlights.length
      ? `<div class="highlights-box">
           <div class="highlights-title">${escapeXml(left.highlightsTitle || "Ringkasan")}</div>
           <table class="kv-table">
             ${left.highlights
               .map((h) => `<tr><td class="kv-key">${escapeXml(h.label)}</td><td class="kv-val">${formatText(h.value)}</td></tr>`)
               .join("")}
           </table>
         </div>`
      : "";

  return `
    <div class="left-summary-box${theme}">
      <p class="eyebrow">${escapeXml(left.eyebrow || page.category)}</p>
      <h1 class="page-title">${formatText(left.title || "")}</h1>
      <p class="page-summary">${formatText(left.summary || "")}</p>
      ${bigStat}
      ${highlights}
    </div>
  `;
}

function renderKVCard(title, rows) {
  return `
    <div class="data-card">
      <h3>${escapeXml(title)}</h3>
      <table class="kv-table">
        ${rows.map((r) => `<tr><td class="kv-key">${escapeXml(r.label)}</td><td class="kv-val">${formatText(r.value)}</td></tr>`).join("")}
      </table>
    </div>
  `;
}

function renderBodyXhtml(page, pageIndex) {
  switch (page.type) {
    case "toc":
      return chapters
        .map((ch) => {
          const idx = chapterStartMap[ch.id] ?? 0;
          const href = pageFileName(idx);
          return `
            <a class="toc-card" href="${href}">
              <span class="toc-row">
                <span class="toc-num-cell"><span class="toc-num">${escapeXml(ch.number)}</span></span>
                <span class="toc-info-cell">
                  <span class="toc-title">${escapeXml(ch.title)}</span>
                  <span class="toc-desc">${escapeXml(ch.description)}</span>
                </span>
                <span class="toc-page-cell">Hal. ${idx + 1}</span>
              </span>
            </a>
          `;
        })
        .join("");

    case "general-profile":
      return (
        renderKVCard("Letak & Luas Wilayah", page.data.geography) +
        renderKVCard("Batas Wilayah", page.data.boundaries) +
        renderKVCard("Data Penduduk", page.data.demographics) +
        renderKVCard("Pembagian Dusun / RW / RT", page.data.administration)
      );

    case "history": {
      const storyCards = page.story
        ? `<div class="data-card">
            <h3>${escapeXml(page.story.originTitle)}</h3>
            <p class="profile-description">${formatText(page.story.originText)}</p>
          </div>
          <div class="data-card">
            <h3>${escapeXml(page.story.foundersTitle)}</h3>
            <p class="profile-description">${formatText(page.story.foundersText)}</p>
          </div>`
        : "";
      return `
        ${storyCards}
        <div class="data-card">
          <h3>${escapeXml(page.timelineTitle)}</h3>
          ${page.timeline
            .map(
              (item) => `
              <div class="timeline-item">
                <div class="timeline-period">${formatText(item.period)}</div>
                <div class="timeline-name">${formatText(item.name)}</div>
                <div class="timeline-note">${formatText(item.note)}</div>
              </div>`
            )
            .join("")}
        </div>
      `;
    }

    case "profiles": {
      const heading = page.rightHeading
        ? `<div class="right-section-header">
             <div class="right-section-eyebrow">${escapeXml(page.rightEyebrow || "")}</div>
             <h2 class="right-section-title">${formatText(page.rightHeading)}</h2>
           </div>`
        : "";
      const cards = (page.profiles || []).map(renderProfileXhtml).join("");
      const pNote = page.pageNote
        ? `<div class="notes-box"><div class="notes-box-title">${escapeXml(page.pageNote.title || "Catatan")}</div><div>${formatText(page.pageNote.text)}</div></div>`
        : "";
      return heading + cards + pNote;
    }

    case "umkm-summary":
      return `
        ${page.groups
          .map(
            (g) => `
            <div class="data-card">
              <div class="right-section-eyebrow">${escapeXml(g.badge)}</div>
              <h3>${escapeXml(g.title)}</h3>
              <p class="profile-description">${escapeXml(g.text)}</p>
            </div>`
          )
          .join("")}
        <div class="data-card">
          <h3>Gambaran Umum Lapangan</h3>
          ${(page.summaryFindings || [])
            .map(
              (f) => `<div class="fact-box"><div class="fact-label">${escapeXml(f.label)}</div><div>${formatText(f.text)}</div></div>`
            )
            .join("")}
        </div>
        <div class="notes-box">
          <div class="notes-box-title">Catatan Data UMKM</div>
          <div>${formatText(page.summaryNote || "")}</div>
        </div>
      `;

    case "gallery": {
      const rows = [];
      for (let i = 0; i < page.photos.length; i += 2) {
        const leftPhoto = page.photos[i];
        const rightPhoto = page.photos[i + 1];
        const renderCell = (ph) =>
          ph
            ? `<td class="photo-cell">
                 <div class="photo-placeholder">${escapeXml(ph.number)} • [isi]</div>
                 <div class="photo-meta">
                   <div class="photo-caption">${formatText(ph.caption)}</div>
                   <div class="photo-date">Tanggal: ${formatText(ph.date)}</div>
                 </div>
               </td>`
            : `<td class="photo-cell"></td>`;
        rows.push(`<tr>${renderCell(leftPhoto)}${renderCell(rightPhoto)}</tr>`);
      }
      return `<table class="gallery-table">${rows.join("")}</table>`;
    }

    case "kkn-group": {
      const gp = page.groupPhoto || {};
      return `
        <div class="data-card">
          <div class="photo-placeholder">${escapeXml(gp.title || "Foto Bersama KKN 99")} • [${escapeXml(gp.image || "foto-kkn-bersama.jpg")}]</div>
          <p class="profile-description">${formatText(gp.caption || "")}</p>
          <p class="photo-date">${escapeXml(gp.date || "Desember 2026")} • ${escapeXml(gp.location || "Desa Luyubakti")}</p>
        </div>
        <div class="notes-box"><div class="notes-box-title">Catatan Dokumentasi</div><div>${formatText(gp.note || "")}</div></div>
      `;
    }

    case "kkn-members": {
      return (page.members || [])
        .map(
          (m) => `
          <div class="data-card">
            <h3>${escapeXml(m.number)}. ${formatText(m.name)}</h3>
            <p class="profile-description"><strong>Jabatan:</strong> ${formatText(m.role)} • <strong>Jurusan:</strong> ${formatText(m.major)} • <strong>Asal:</strong> ${formatText(m.origin)}</p>
            <p class="photo-date"><strong>Pesan &amp; Kesan:</strong> ${formatText(m.message)}</p>
          </div>`
        )
        .join("");
    }

    case "closing":
      return `
        <div class="data-card">
          <h3>${escapeXml(page.thanks.title)}</h3>
          <p class="profile-description">${formatText(page.thanks.body)}</p>
        </div>
        <div class="data-card">
          <h3>Tim Penyusun Profil Desa Luyubakti 2026</h3>
          <table class="kv-table">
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
                  (m) => `<tr><td>${escapeXml(m.role)}</td><td>${formatText(m.name)}</td><td>${formatText(m.unit)}</td></tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      `;

    default:
      return "";
  }
}

function buildPageXhtml(page, index) {
  const pageNumber = index + 1;
  const docTitle =
    page.type === "cover"
      ? page.cover.title
      : page.type === "back-cover"
        ? `${page.backCover.title} — Sampul Belakang`
        : `${page.category} — ${page.left?.title || page.id}`;

  if (page.type === "cover") {
    const c = page.cover;
    return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="id" lang="id">
<head>
  <meta charset="UTF-8" />
  <title>${escapeXml(docTitle)}</title>
  <link rel="stylesheet" type="text/css" href="epub.css" />
</head>
<body>
  <div class="cover-box">
    <div><span class="cover-badge">Edisi Tahun ${escapeXml(c.year)}</span></div>
    <h1 class="cover-title">${escapeXml(c.title)}</h1>
    <p class="cover-subtitle">${formatText(c.subtitle)}</p>
    <div class="cover-loc">${escapeXml(c.location)}</div>
    <div class="cover-pub">${formatText(c.publisher)}</div>
    <div class="cover-pub" style="margin-top: 10pt;">Halaman ${pageNumber} dari ${totalPages}</div>
  </div>
</body>
</html>
`;
  }

  if (page.type === "back-cover") {
    const bc = page.backCover;
    return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="id" lang="id">
<head>
  <meta charset="UTF-8" />
  <title>${escapeXml(docTitle)}</title>
  <link rel="stylesheet" type="text/css" href="epub.css" />
</head>
<body>
  <div class="cover-box">
    <div><span class="cover-badge">Sampul Belakang</span></div>
    <h1 class="cover-title" style="font-size: 20pt;">${escapeXml(bc.title)} (${escapeXml(bc.year)})</h1>
    <p class="cover-subtitle">${formatText(bc.blurb)}</p>
    <div class="cover-loc">${formatText(bc.address)}</div>
    <div class="cover-pub">${formatText(bc.contact)}</div>
    <div class="cover-pub" style="margin-top: 10pt;">Halaman ${pageNumber} dari ${totalPages}</div>
  </div>
</body>
</html>
`;
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="id" lang="id">
<head>
  <meta charset="UTF-8" />
  <title>${escapeXml(docTitle)}</title>
  <link rel="stylesheet" type="text/css" href="epub.css" />
</head>
<body>
  <div class="page-shell">
    <div class="topbar-meta">
      <div class="topbar-sub">${escapeXml(page.subLabel || page.category)}</div>
      <div class="topbar-cat-cell"><span class="category-badge">${escapeXml(page.category)}</span></div>
    </div>

    ${renderLeftSummaryXhtml(page)}
    ${renderBodyXhtml(page, index)}

    <div class="page-footer">
      <div class="footer-left">Profil Desa Luyubakti • Kec. Puspahiang</div>
      <div class="footer-right"><span class="page-marker">Halaman ${pageNumber} dari ${totalPages}</span></div>
    </div>
  </div>
</body>
</html>
`;
}

function buildNavXhtml() {
  const navItems = [
    `<li><a href="${pageFileName(0)}">Sampul Buku</a></li>`,
    `<li><a href="${pageFileName(chapterStartMap.toc ?? 1)}">Daftar Isi</a></li>`,
    ...chapters.map((ch) => {
      const idx = chapterStartMap[ch.id] ?? 0;
      return `<li><a href="${pageFileName(idx)}">${escapeXml(ch.number)}. ${escapeXml(ch.title)}</a></li>`;
    })
  ].join("\n      ");

  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="id" lang="id">
<head>
  <meta charset="UTF-8" />
  <title>Daftar Isi — Profil Desa Luyubakti 2026</title>
  <link rel="stylesheet" type="text/css" href="epub.css" />
</head>
<body>
  <nav epub:type="toc" id="toc">
    <h1>Daftar Isi</h1>
    <ol>
      ${navItems}
    </ol>
  </nav>
</body>
</html>
`;
}

function buildTocNcx() {
  const entries = [
    { id: "nav-cover", label: "Sampul Buku", src: pageFileName(0) },
    { id: "nav-toc", label: "Daftar Isi", src: pageFileName(chapterStartMap.toc ?? 1) },
    ...chapters.map((ch) => ({
      id: `nav-${ch.id}`,
      label: `${ch.number}. ${ch.title}`,
      src: pageFileName(chapterStartMap[ch.id] ?? 0)
    }))
  ];

  const navPoints = entries
    .map(
      (entry, i) => `
    <navPoint id="${escapeXml(entry.id)}" playOrder="${i + 1}">
      <navLabel><text>${escapeXml(entry.label)}</text></navLabel>
      <content src="${escapeXml(entry.src)}" />
    </navPoint>`
    )
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1">
  <head>
    <meta name="dtb:uid" content="urn:uuid:luyubakti-profil-desa-2026" />
    <meta name="dtb:depth" content="1" />
    <meta name="dtb:totalPageCount" content="${totalPages}" />
    <meta name="dtb:maxPageNumber" content="${totalPages}" />
  </head>
  <docTitle><text>${escapeXml(DATA.meta.title)} ${escapeXml(DATA.meta.year)}</text></docTitle>
  <navMap>${navPoints}
  </navMap>
</ncx>
`;
}

function buildCoverSvg() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1100" viewBox="0 0 800 1100">
  <rect width="800" height="1100" fill="#011d4a" />
  <rect x="36" y="36" width="728" height="1028" rx="18" fill="none" stroke="#d69e2e" stroke-width="4" />
  <rect x="275" y="130" width="250" height="44" rx="22" fill="#0e4391" stroke="#e6c477" stroke-width="2" />
  <text x="400" y="159" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#f6e0a5">EDISI TAHUN 2026</text>
  <text x="400" y="420" text-anchor="middle" font-family="Georgia, serif" font-size="58" font-weight="bold" fill="#fffcf4">Profil Desa</text>
  <text x="400" y="495" text-anchor="middle" font-family="Georgia, serif" font-size="62" font-weight="bold" fill="#e6c477">Luyubakti</text>
  <text x="400" y="575" text-anchor="middle" font-family="sans-serif" font-size="22" fill="#e8e2d5">Potensi Pendidikan, Ekonomi Masyarakat (UMKM),</text>
  <text x="400" y="610" text-anchor="middle" font-family="sans-serif" font-size="22" fill="#e8e2d5">Fasilitas, dan Gambaran Umum Wilayah</text>
  <text x="400" y="920" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#e6c477">KECAMATAN PUSPAHIANG</text>
  <text x="400" y="952" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#d6d0c0">KABUPATEN TASIKMALAYA • JAWA BARAT</text>
</svg>
`;
}

function buildContentOpf() {
  const modifiedIso = "2026-12-19T00:00:00Z";
  const pageManifestItems = pages
    .map(
      (p, i) =>
        `    <item id="page-${String(i + 1).padStart(2, "0")}" href="${pageFileName(i)}" media-type="application/xhtml+xml" />`
    )
    .join("\n");

  const spineItems = pages
    .map((p, i) => `    <itemref idref="page-${String(i + 1).padStart(2, "0")}" />`)
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" unique-identifier="BookId" version="3.0" xml:lang="id">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:identifier id="BookId">urn:uuid:luyubakti-profil-desa-2026</dc:identifier>
    <dc:title>${escapeXml(DATA.meta.title)} (${escapeXml(DATA.meta.year)})</dc:title>
    <dc:language>id</dc:language>
    <dc:creator>Tim Penyusun Profil Desa Luyubakti</dc:creator>
    <dc:date>2026</dc:date>
    <dc:description>${escapeXml(DATA.meta.subtitle)}</dc:description>
    <meta property="dcterms:modified">${modifiedIso}</meta>
  </metadata>
  <manifest>
    <item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav" />
    <item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml" />
    <item id="css" href="epub.css" media-type="text/css" />
    <item id="cover-svg" href="cover.svg" media-type="image/svg+xml" properties="cover-image" />
${pageManifestItems}
  </manifest>
  <spine toc="ncx">
${spineItems}
  </spine>
</package>
`;
}

// =========================================================
// Minimal Standard ZIP Builder (supports STORE method 0 for mimetype + DEFLATE method 8)
// =========================================================
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function buildZipBuffer(entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBuf = Buffer.from(entry.name, "utf8");
    const rawBuf = Buffer.isBuffer(entry.data) ? entry.data : Buffer.from(entry.data, "utf8");
    const method = entry.store ? 0 : 8;
    const compBuf = entry.store ? rawBuf : zlib.deflateRawSync(rawBuf);
    const crc = crc32(rawBuf);

    // Local file header (30 bytes + filename)
    const lh = Buffer.alloc(30);
    lh.writeUInt32LE(0x04034b50, 0);
    lh.writeUInt16LE(20, 4); // version needed
    lh.writeUInt16LE(0x0800, 6); // UTF-8 flag
    lh.writeUInt16LE(method, 8);
    lh.writeUInt16LE(0, 10); // mod time
    lh.writeUInt16LE(0x5421, 12); // mod date
    lh.writeUInt32LE(crc, 14);
    lh.writeUInt32LE(compBuf.length, 18);
    lh.writeUInt32LE(rawBuf.length, 22);
    lh.writeUInt16LE(nameBuf.length, 26);
    lh.writeUInt16LE(0, 28); // extra len

    localParts.push(lh, nameBuf, compBuf);

    // Central directory header (46 bytes + filename)
    const ch = Buffer.alloc(46);
    ch.writeUInt32LE(0x02014b50, 0);
    ch.writeUInt16LE(20, 4);
    ch.writeUInt16LE(20, 6);
    ch.writeUInt16LE(0x0800, 8);
    ch.writeUInt16LE(method, 10);
    ch.writeUInt16LE(0, 12);
    ch.writeUInt16LE(0x5421, 14);
    ch.writeUInt32LE(crc, 16);
    ch.writeUInt32LE(compBuf.length, 20);
    ch.writeUInt32LE(rawBuf.length, 24);
    ch.writeUInt16LE(nameBuf.length, 28);
    ch.writeUInt16LE(0, 30);
    ch.writeUInt16LE(0, 32);
    ch.writeUInt16LE(0, 34);
    ch.writeUInt16LE(0, 36);
    ch.writeUInt32LE(0, 38);
    ch.writeUInt32LE(offset, 42);

    centralParts.push(ch, nameBuf);
    offset += lh.length + nameBuf.length + compBuf.length;
  }

  const centralDirBuf = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralDirBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, centralDirBuf, eocd]);
}

const containerXml = `<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml" />
  </rootfiles>
</container>
`;

const zipEntries = [
  { name: "mimetype", data: "application/epub+zip", store: true },
  { name: "META-INF/container.xml", data: containerXml },
  { name: "OEBPS/content.opf", data: buildContentOpf() },
  { name: "OEBPS/toc.ncx", data: buildTocNcx() },
  { name: "OEBPS/nav.xhtml", data: buildNavXhtml() },
  { name: "OEBPS/epub.css", data: EPUB_CSS },
  { name: "OEBPS/cover.svg", data: buildCoverSvg() },
  ...pages.map((page, index) => ({
    name: `OEBPS/${pageFileName(index)}`,
    data: buildPageXhtml(page, index)
  }))
];

const epubBuffer = buildZipBuffer(zipEntries);
fs.writeFileSync(OUTPUT_EPUB, epubBuffer);
console.log("EPUB GENERATED:", OUTPUT_EPUB, "bytes:", epubBuffer.length, "entries:", zipEntries.length);
