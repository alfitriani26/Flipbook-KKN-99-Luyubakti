/**
 * Generator Dokumen Buku Microsoft Word (.docx) untuk Profil Desa Luyubakti 2026.
 * Menghasilkan file .docx siap edit, berhalaman rapi (A4 Landscape 2-panel),
 * dengan Daftar Isi yang bisa diklik dan penanda [isi] yang disorot kuning.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const zlib = require("zlib");

const ROOT_DIR = __dirname;
const OUTPUT_DOCX = path.join(ROOT_DIR, "Profil-Desa-Luyubakti-2026.docx");

// Muat FLIPBOOK_DATA dari data.js
const dataCode = fs.readFileSync(path.join(ROOT_DIR, "data.js"), "utf8") + "\nthis.__DATA__ = FLIPBOOK_DATA;";
const sandbox = { console };
vm.runInNewContext(dataCode, sandbox);
const DATA = sandbox.__DATA__;
const pages = DATA.pages;
const chapters = DATA.chapters;
const totalPages = pages.length;

// Pemetaan halaman awal tiap bab & bookmark Word
const chapterStartMap = {};
pages.forEach((p, idx) => {
  if (p.chapterId && chapterStartMap[p.chapterId] === undefined) {
    chapterStartMap[p.chapterId] = idx;
  }
});

let nextBookmarkId = 1;

function escapeXml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// =========================================================
// WordprocessingML Builders (Strict CT Schema Order)
// =========================================================
function wRun(text, opts = {}) {
  const font = opts.font || "Calibri";
  const color = opts.color || "1E2923";
  const sz = opts.sz || 19; // half-points (19 = 9.5pt)
  const rPr = [
    `<w:rFonts w:ascii="${font}" w:hAnsi="${font}" w:cs="${font}"/>`,
    opts.bold ? `<w:b/>` : "",
    opts.italic ? `<w:i/>` : "",
    opts.caps ? `<w:caps/>` : "",
    `<w:color w:val="${color}"/>`,
    `<w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/>`,
    opts.highlight ? `<w:highlight w:val="${opts.highlight}"/>` : "",
    opts.underline ? `<w:u w:val="${opts.underline}"/>` : ""
  ]
    .filter(Boolean)
    .join("");

  return `<w:r><w:rPr>${rPr}</w:rPr><w:t xml:space="preserve">${escapeXml(text)}</w:t></w:r>`;
}

/**
 * Memecah teks yang mengandung "[isi]" menjadi run teks biasa dan run sorotan kuning.
 */
function wRunsWithIsi(text, opts = {}) {
  const raw = String(text ?? "");
  const parts = raw.split(/(\[isi\])/gi);
  return parts
    .filter((part) => part.length > 0)
    .map((part) => {
      if (part.toLowerCase() === "[isi]") {
        return wRun("[isi]", {
          font: opts.font || "Calibri",
          bold: true,
          color: "92400E",
          sz: opts.sz || 19,
          highlight: "yellow"
        });
      }
      return wRun(part, opts);
    })
    .join("");
}

function wPara(runsXml, opts = {}) {
  const bdr = opts.borderBottom
    ? `<w:pBdr><w:bottom w:val="single" w:sz="${opts.borderSize || 6}" w:space="4" w:color="${opts.borderBottom}"/></w:pBdr>`
    : opts.borderLeft
      ? `<w:pBdr><w:left w:val="single" w:sz="${opts.borderSize || 18}" w:space="6" w:color="${opts.borderLeft}"/></w:pBdr>`
      : "";
  const shd = opts.fill ? `<w:shd w:val="clear" w:color="auto" w:fill="${opts.fill}"/>` : "";
  const spacing = `<w:spacing w:before="${opts.before ?? 0}" w:after="${opts.after ?? 60}" w:line="${opts.line ?? 260}" w:lineRule="auto"/>`;
  const ind = opts.leftInd ? `<w:ind w:left="${opts.leftInd}"/>` : "";
  const jc = opts.align ? `<w:jc w:val="${opts.align}"/>` : "";

  const pPr = [
    opts.keepNext ? `<w:keepNext/>` : "",
    opts.keepLines ? `<w:keepLines/>` : "",
    opts.pageBreakBefore ? `<w:pageBreakBefore/>` : "",
    bdr,
    shd,
    spacing,
    ind,
    jc
  ]
    .filter(Boolean)
    .join("");

  return `<w:p><w:pPr>${pPr}</w:pPr>${runsXml}</w:p>`;
}

function wBookmarkStart(name) {
  const id = nextBookmarkId++;
  return { id, xml: `<w:bookmarkStart w:id="${id}" w:name="${escapeXml(name)}"/>` };
}

function wBookmarkEnd(id) {
  return `<w:bookmarkEnd w:id="${id}"/>`;
}

function wHyperlink(anchor, runsXml) {
  return `<w:hyperlink w:anchor="${escapeXml(anchor)}" w:history="1">${runsXml}</w:hyperlink>`;
}

function wBordersXml(b) {
  if (!b) {
    return `<w:tcBorders><w:top w:val="none" w:sz="0" w:space="0" w:color="auto"/><w:left w:val="none" w:sz="0" w:space="0" w:color="auto"/><w:bottom w:val="none" w:sz="0" w:space="0" w:color="auto"/><w:right w:val="none" w:sz="0" w:space="0" w:color="auto"/></w:tcBorders>`;
  }
  const makeSide = (tag, side) =>
    side
      ? `<w:${tag} w:val="${side.val || "single"}" w:sz="${side.sz || 6}" w:space="0" w:color="${side.color || "DFD6C3"}"/>`
      : `<w:${tag} w:val="none" w:sz="0" w:space="0" w:color="auto"/>`;
  return `<w:tcBorders>${makeSide("top", b.top || b.all)}${makeSide("left", b.left || b.all)}${makeSide("bottom", b.bottom || b.all)}${makeSide("right", b.right || b.all)}</w:tcBorders>`;
}

function wCell(contentXml, widthTwips, opts = {}) {
  const padTop = opts.padTop ?? 90;
  const padBot = opts.padBot ?? 90;
  const padLeft = opts.padLeft ?? 130;
  const padRight = opts.padRight ?? 130;
  const shd = opts.fill ? `<w:shd w:val="clear" w:color="auto" w:fill="${opts.fill}"/>` : "";
  const gridSpan = opts.gridSpan ? `<w:gridSpan w:val="${opts.gridSpan}"/>` : "";
  const vAlign = `<w:vAlign w:val="${opts.vAlign || "top"}"/>`;
  const tcPr = [
    `<w:tcW w:w="${widthTwips}" w:type="dxa"/>`,
    gridSpan,
    wBordersXml(opts.borders),
    shd,
    `<w:tcMar><w:top w:w="${padTop}" w:type="dxa"/><w:left w:w="${padLeft}" w:type="dxa"/><w:bottom w:w="${padBot}" w:type="dxa"/><w:right w:w="${padRight}" w:type="dxa"/></w:tcMar>`,
    vAlign
  ]
    .filter(Boolean)
    .join("");

  let safeContent = contentXml && contentXml.trim() ? contentXml : wPara("", { after: 0 });
  if (safeContent.trim().endsWith("</w:tbl>")) {
    safeContent += `<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="20" w:lineRule="exact"/></w:pPr></w:p>`;
  }
  return `<w:tc><w:tcPr>${tcPr}</w:tcPr>${safeContent}</w:tc>`;
}

function wTable(rowsXml, colWidths, opts = {}) {
  const totalW = colWidths.reduce((a, b) => a + b, 0);
  const tblBorders = opts.borders
    ? `<w:tblBorders>
         <w:top w:val="single" w:sz="${opts.borderSz || 6}" w:space="0" w:color="${opts.borderColor || "DFD6C3"}"/>
         <w:left w:val="single" w:sz="${opts.borderSz || 6}" w:space="0" w:color="${opts.borderColor || "DFD6C3"}"/>
         <w:bottom w:val="single" w:sz="${opts.borderSz || 6}" w:space="0" w:color="${opts.borderColor || "DFD6C3"}"/>
         <w:right w:val="single" w:sz="${opts.borderSz || 6}" w:space="0" w:color="${opts.borderColor || "DFD6C3"}"/>
         <w:insideH w:val="single" w:sz="${opts.insideSz || 4}" w:space="0" w:color="${opts.insideColor || "E7E0D0"}"/>
         <w:insideV w:val="single" w:sz="${opts.insideSz || 4}" w:space="0" w:color="${opts.insideColor || "E7E0D0"}"/>
       </w:tblBorders>`
    : `<w:tblBorders>
         <w:top w:val="none" w:sz="0" w:space="0" w:color="auto"/>
         <w:left w:val="none" w:sz="0" w:space="0" w:color="auto"/>
         <w:bottom w:val="none" w:sz="0" w:space="0" w:color="auto"/>
         <w:right w:val="none" w:sz="0" w:space="0" w:color="auto"/>
         <w:insideH w:val="none" w:sz="0" w:space="0" w:color="auto"/>
         <w:insideV w:val="none" w:sz="0" w:space="0" w:color="auto"/>
       </w:tblBorders>`;

  const gridCols = colWidths.map((w) => `<w:gridCol w:w="${w}"/>`).join("");
  return `<w:tbl><w:tblPr><w:tblW w:w="${totalW}" w:type="dxa"/>${tblBorders}<w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid>${gridCols}</w:tblGrid>${rowsXml}</w:tbl>`;
}

function wRow(cellsXml, opts = {}) {
  const heightXml = opts.minHeight
    ? `<w:trHeight w:val="${opts.minHeight}" w:hRule="${opts.exactHeight ? "exact" : "atLeast"}"/>`
    : "";
  const cantSplit = opts.cantSplit !== false ? `<w:cantSplit/>` : "";
  return `<w:tr><w:trPr>${heightXml}${cantSplit}</w:trPr>${cellsXml}</w:tr>`;
}

// =========================================================
// Page Layout Constants (A4 Landscape: 16838 x 11906 twips)
// Margins: 640 left/right, 560 top/bottom => usable width = 15558 twips, usable height ~ 10786 twips
// Left Panel = 5750 twips, Right Panel = 9808 twips (or 50/50 for cover)
// =========================================================
const LEFT_W = 5600;
const RIGHT_W = 9958;
const RIGHT_INNER_W = RIGHT_W - 440; // accounting for cell padding

function themeColors(theme) {
  switch (theme) {
    case "forest":
      return {
        bg: "163729",
        eyebrow: "E6C477",
        title: "FFFCF5",
        summary: "ECE6DA",
        statBg: "224D3A",
        statText: "E6C477",
        footer: "C5CFC9",
        border: "0E241B",
        isDark: true
      };
    case "terracotta":
      return {
        bg: "6B352A",
        eyebrow: "E6C477",
        title: "FFFCF5",
        summary: "F3E7DE",
        statBg: "7E4135",
        statText: "E6C477",
        footer: "DFC9BF",
        border: "47211A",
        isDark: true
      };
    case "slate":
      return {
        bg: "2B3D4F",
        eyebrow: "E6C477",
        title: "FFFCF5",
        summary: "E3E8EE",
        statBg: "384E64",
        statText: "E6C477",
        footer: "BAC5D1",
        border: "16222E",
        isDark: true
      };
    default:
      return {
        bg: "F3EDE0",
        eyebrow: "2D6A4F",
        title: "1B4332",
        summary: "526158",
        statBg: "1B4332",
        statText: "FFFFFF",
        footer: "75857B",
        border: "DFD6C3",
        isDark: false
      };
  }
}

function buildLeftPanelXml(page, bookmarkAnchor) {
  const left = page.left || {};
  const tc = themeColors(left.theme);
  let xml = "";

  const bm = bookmarkAnchor ? wBookmarkStart(bookmarkAnchor) : null;
  const eyebrowRuns =
    (bm ? bm.xml : "") +
    wRun(left.eyebrow || page.category, {
      bold: true,
      caps: true,
      color: tc.eyebrow,
      sz: 16
    }) +
    (bm ? wBookmarkEnd(bm.id) : "");

  xml += wPara(eyebrowRuns, {
    after: 100,
    borderBottom: tc.isDark ? "4F6F60" : "D6CEBC",
    borderSize: 6
  });

  xml += wPara(
    wRunsWithIsi(left.title || "", {
      font: "Georgia",
      bold: true,
      color: tc.title,
      sz: 34
    }),
    { after: 120, line: 280 }
  );

  xml += wPara(
    wRunsWithIsi(left.summary || "", {
      color: tc.summary,
      sz: 18
    }),
    { after: 160, line: 270 }
  );

  if (left.bigStat) {
    const bs = left.bigStat;
    const statContent =
      wPara(wRun(bs.label, { bold: true, caps: true, color: tc.isDark ? "F3DFB0" : "CDE3D7", sz: 15 }), {
        after: 40
      }) +
      wPara(wRunsWithIsi(bs.value, { font: "Georgia", bold: true, color: tc.statText, sz: 44 }), {
        after: 50
      }) +
      wPara(wRunsWithIsi(bs.caption, { color: tc.isDark ? "ECE6DA" : "E6F2EC", sz: 16 }), {
        after: 0,
        line: 240
      });

    xml += wTable(
      wRow(
        wCell(statContent, LEFT_W - 440, {
          fill: tc.statBg,
          padTop: 120,
          padBot: 120,
          padLeft: 140,
          padRight: 140,
          borders: { all: { val: "single", sz: 6, color: tc.isDark ? "E6C477" : "1B4332" } }
        })
      ),
      [LEFT_W - 440]
    );
    xml += wPara("", { after: 80 });
  }

  if (left.highlights && left.highlights.length) {
    const hlW = LEFT_W - 440;
    const colA = Math.round(hlW * 0.44);
    const colB = hlW - colA;
    const headerRow = wRow(
      wCell(
        wPara(wRun(left.highlightsTitle || "Ringkasan", { bold: true, caps: true, color: "1B4332", sz: 15 }), {
          after: 0
        }),
        hlW,
        { gridSpan: 2, fill: "FAF7EF", padTop: 70, padBot: 60, padLeft: 100, padRight: 100 }
      )
    );
    const rows = left.highlights
      .map((h) =>
        wRow(
          wCell(wPara(wRun(h.label, { color: "526158", sz: 16 }), { after: 0 }), colA, {
            fill: "FFFFFF",
            padTop: 55,
            padBot: 55,
            padLeft: 100,
            padRight: 60
          }) +
            wCell(wPara(wRunsWithIsi(h.value, { bold: true, color: "1E2923", sz: 16 }), { after: 0, align: "right" }), colB, {
              fill: "FFFFFF",
              padTop: 55,
              padBot: 55,
              padLeft: 60,
              padRight: 100
            })
        )
      )
      .join("");

    xml += wTable(headerRow + rows, [colA, colB], {
      borders: true,
      borderSz: 6,
      borderColor: "DFD6C3",
      insideSz: 4,
      insideColor: "ECE5D6"
    });
  }

  xml += wPara(
    wRun("Profil Desa Luyubakti • Edisi 2026", { color: tc.footer, sz: 15 }),
    { before: 180, after: 0 }
  );

  return xml;
}

function buildProfileCardXml(profile, compact = false) {
  const w = RIGHT_INNER_W;
  const badgeW = 620;
  const titleW = w - badgeW;

  const badgeCell = wCell(
    wPara(wRun(profile.number, { font: "Georgia", bold: true, color: "FFFFFF", sz: compact ? 20 : 24 }), {
      after: 0,
      align: "center"
    }),
    badgeW,
    { fill: "1B4332", vAlign: "center", padTop: 70, padBot: 70, padLeft: 60, padRight: 60 }
  );

  const infoChipText = (profile.shortInfo || [])
    .map((item) => `${item.label}: ${item.value}`)
    .join("   •   ");

  const titleCell = wCell(
    wPara(wRunsWithIsi(profile.name, { font: "Georgia", bold: true, color: "1B4332", sz: compact ? 21 : 24 }), {
      after: 30
    }) +
      wPara(wRunsWithIsi(infoChipText, { bold: true, color: "526158", sz: compact ? 15 : 16 }), {
        after: 0
      }),
    titleW,
    { fill: "F8F5EC", padTop: 60, padBot: 60, padLeft: 110, padRight: 110 }
  );

  let cardRows = wRow(badgeCell + titleCell);

  // Description + optional facts
  let bodyContent = wPara(
    wRunsWithIsi(profile.description, { color: "1E2923", sz: compact ? 16 : 18 }),
    { after: profile.facts && profile.facts.length ? 70 : 0, line: compact ? 230 : 250 }
  );

  if (profile.facts && profile.facts.length) {
    profile.facts.forEach((f) => {
      bodyContent += wPara(
        wRun(`${f.label}: `, { bold: true, color: "1B4332", sz: 16 }) +
          wRunsWithIsi(f.value, { color: "1E2923", sz: 16 }),
        { after: 35, line: 230 }
      );
    });
  }

  cardRows += wRow(
    wCell(bodyContent, w, {
      gridSpan: 2,
      fill: "FFFFFF",
      padTop: compact ? 65 : 90,
      padBot: compact ? 65 : 90,
      padLeft: 110,
      padRight: 110
    })
  );

  // Contact box
  let contactXml = wPara(
    wRun(profile.contactTitle || "Kotak Informasi & Kontak", {
      bold: true,
      caps: true,
      color: "1B4332",
      sz: 15
    }),
    { after: 40 }
  );
  (profile.contactBox || []).forEach((c) => {
    contactXml += wPara(
      wRun(`${c.label}: `, { bold: true, color: "2D6A4F", sz: compact ? 15 : 16 }) +
        wRunsWithIsi(c.value, { color: "1E2923", sz: compact ? 15 : 16 }),
      { after: 25, line: 220 }
    );
  });

  cardRows += wRow(
    wCell(contactXml, w, {
      gridSpan: 2,
      fill: "E6F0EB",
      padTop: compact ? 60 : 80,
      padBot: compact ? 55 : 75,
      padLeft: 110,
      padRight: 110
    })
  );

  // Notes box
  if (profile.notes) {
    const notesXml =
      wPara(wRun(profile.notesTitle || "Catatan", { bold: true, caps: true, color: "92400E", sz: 14 }), {
        after: 20
      }) +
      wPara(wRunsWithIsi(profile.notes, { color: "5C3A11", sz: compact ? 15 : 16 }), {
        after: 0,
        line: 220
      });

    cardRows += wRow(
      wCell(notesXml, w, {
        gridSpan: 2,
        fill: "FEF7E6",
        padTop: compact ? 55 : 70,
        padBot: compact ? 55 : 70,
        padLeft: 110,
        padRight: 110,
        borders: {
          left: { val: "single", sz: 24, color: "D69E2E" },
          top: { val: "single", sz: 4, color: "EBD49A" },
          right: { val: "single", sz: 4, color: "EBD49A" },
          bottom: { val: "single", sz: 4, color: "EBD49A" }
        }
      })
    );
  }

  return (
    wTable(cardRows, [badgeW, titleW], {
      borders: true,
      borderSz: 6,
      borderColor: "DFD6C3",
      insideSz: 4,
      insideColor: "E5DEC9"
    }) + wPara("", { after: compact ? 50 : 80 })
  );
}

function buildKVTableXml(title, rows, width) {
  const colA = Math.round(width * 0.44);
  const colB = width - colA;
  const header = wRow(
    wCell(wPara(wRun(title, { bold: true, caps: true, color: "1B4332", sz: 16 }), { after: 0 }), width, {
      gridSpan: 2,
      fill: "F6F1E6",
      padTop: 70,
      padBot: 70,
      padLeft: 100,
      padRight: 100
    })
  );
  const body = rows
    .map((r) =>
      wRow(
        wCell(wPara(wRun(r.label, { color: "526158", sz: 16 }), { after: 0 }), colA, {
          fill: "FFFFFF",
          padTop: 60,
          padBot: 60,
          padLeft: 100,
          padRight: 60
        }) +
          wCell(wPara(wRunsWithIsi(r.value, { bold: true, color: "1E2923", sz: 16 }), { after: 0, align: "right" }), colB, {
            fill: "FFFFFF",
            padTop: 60,
            padBot: 60,
            padLeft: 60,
            padRight: 100
          })
      )
    )
    .join("");

  return wTable(header + body, [colA, colB], {
    borders: true,
    borderSz: 6,
    borderColor: "DFD6C3",
    insideSz: 4,
    insideColor: "EAE3D3"
  });
}

function buildRightBodyXml(page) {
  const w = RIGHT_INNER_W;

  switch (page.type) {
    case "toc": {
      const colNum = 650;
      const colPage = 1350;
      const colInfo = w - colNum - colPage;
      const rows = chapters
        .map((ch) => {
          const idx = chapterStartMap[ch.id] ?? 0;
          const anchor = `ch_${ch.id}`;
          const infoRuns =
            wHyperlink(
              anchor,
              wRun(ch.title, { bold: true, color: "1B4332", sz: 19, underline: "single" })
            ) + wRun(`\n`, { sz: 10 });
          return wRow(
            wCell(
              wPara(wRun(ch.number, { bold: true, color: "FFFFFF", sz: 17 }), { after: 0, align: "center" }),
              colNum,
              { fill: "1B4332", vAlign: "center", padTop: 70, padBot: 70, padLeft: 50, padRight: 50 }
            ) +
              wCell(
                wPara(infoRuns.replace("\n", ""), { after: 20 }) +
                  wPara(wRun(ch.description, { color: "526158", sz: 16 }), { after: 0 }),
                colInfo,
                { fill: "FFFFFF", vAlign: "center", padTop: 65, padBot: 65, padLeft: 100, padRight: 80 }
              ) +
              wCell(
                wPara(
                  wHyperlink(
                    anchor,
                    wRun(`Hal. ${idx + 1}`, { bold: true, color: "2D6A4F", sz: 17 })
                  ),
                  { after: 0, align: "right" }
                ),
                colPage,
                { fill: "F6F1E6", vAlign: "center", padTop: 65, padBot: 65, padLeft: 60, padRight: 100 }
              )
          );
        })
        .join("");

      return wTable(rows, [colNum, colInfo, colPage], {
        borders: true,
        borderSz: 6,
        borderColor: "DFD6C3",
        insideSz: 6,
        insideColor: "E7E0D0"
      });
    }

    case "general-profile": {
      const half = Math.floor((w - 140) / 2);
      const gap = w - half * 2;
      const d = page.data;
      const row1 = wRow(
        wCell(buildKVTableXml("Letak & Luas Wilayah", d.geography, half), half, { padTop: 0, padBot: 0, padLeft: 0, padRight: 0 }) +
          wCell("", gap, { padTop: 0, padBot: 0, padLeft: 0, padRight: 0 }) +
          wCell(buildKVTableXml("Batas Wilayah", d.boundaries, half), half, { padTop: 0, padBot: 0, padLeft: 0, padRight: 0 })
      );
      const row2 = wRow(
        wCell(buildKVTableXml("Data Penduduk", d.demographics, half), half, { padTop: 110, padBot: 0, padLeft: 0, padRight: 0 }) +
          wCell("", gap, { padTop: 110, padBot: 0, padLeft: 0, padRight: 0 }) +
          wCell(buildKVTableXml("Pembagian Dusun / RW / RT", d.administration, half), half, { padTop: 110, padBot: 0, padLeft: 0, padRight: 0 })
      );
      return wTable(row1 + row2, [half, gap, half]);
    }

    case "history": {
      const half = Math.floor((w - 140) / 2);
      const gap = w - half * 2;
      const storyTable = page.story
        ? wTable(
            wRow(
              wCell(
                wPara(wRun(page.story.originTitle, { bold: true, color: "1B4332", sz: 17 }), { after: 40 }) +
                  wPara(wRunsWithIsi(page.story.originText, { color: "1E2923", sz: 16 }), { after: 0, line: 230 }),
                half,
                { fill: "FFFFFF", borders: { all: { val: "single", sz: 6, color: "DFD6C3" } }, padTop: 80, padBot: 80, padLeft: 100, padRight: 100 }
              ) +
                wCell("", gap, { padTop: 0, padBot: 0, padLeft: 0, padRight: 0 }) +
                wCell(
                  wPara(wRun(page.story.foundersTitle, { bold: true, color: "1B4332", sz: 17 }), { after: 40 }) +
                    wPara(wRunsWithIsi(page.story.foundersText, { color: "1E2923", sz: 16 }), { after: 0, line: 230 }),
                  half,
                  { fill: "FFFFFF", borders: { all: { val: "single", sz: 6, color: "DFD6C3" } }, padTop: 80, padBot: 80, padLeft: 100, padRight: 100 }
                )
            ),
            [half, gap, half]
          ) + wPara("", { after: 80 })
        : "";

      const tlHeader = wRow(
        wCell(wPara(wRun(page.timelineTitle, { bold: true, caps: true, color: "1B4332", sz: 16 }), { after: 0 }), w, {
          fill: "F6F1E6",
          padTop: 70,
          padBot: 70,
          padLeft: 100,
          padRight: 100
        })
      );
      const tlRows = page.timeline
        .map((item) =>
          wRow(
            wCell(
              wPara(wRunsWithIsi(item.period, { bold: true, color: "B7791F", sz: 15 }), { after: 15 }) +
                wPara(wRunsWithIsi(item.name, { bold: true, color: "1E2923", sz: 17 }), { after: 15 }) +
                wPara(wRunsWithIsi(item.note, { color: "526158", sz: 16 }), { after: 0 }),
              w,
              {
                fill: "FFFFFF",
                padTop: 65,
                padBot: 65,
                padLeft: 120,
                padRight: 100,
                borders: {
                  left: { val: "single", sz: 18, color: "2D6A4F" },
                  bottom: { val: "single", sz: 4, color: "EAE3D3" }
                }
              }
            )
          )
        )
        .join("");

      return storyTable + wTable(tlHeader + tlRows, [w], { borders: true, borderSz: 6, borderColor: "DFD6C3" });
    }

    case "profiles": {
      let xml = "";
      if (page.rightHeading) {
        xml += wPara(wRun(page.rightEyebrow || "", { bold: true, caps: true, color: "B45309", sz: 15 }), { after: 20 });
        xml += wPara(wRunsWithIsi(page.rightHeading, { font: "Georgia", bold: true, color: "1E2923", sz: 26 }), {
          after: 80,
          borderBottom: "DFD6C3",
          borderSize: 6
        });
      }
      xml += (page.profiles || []).map((prof) => buildProfileCardXml(prof, Boolean(page.compactCards))).join("");
      if (page.pageNote) {
        xml += wTable(
          wRow(
            wCell(
              wPara(wRun(page.pageNote.title || "Catatan", { bold: true, caps: true, color: "92400E", sz: 15 }), { after: 25 }) +
                wPara(wRunsWithIsi(page.pageNote.text, { color: "5C3A11", sz: 16 }), { after: 0 }),
              w,
              {
                fill: "FEF7E6",
                padTop: 75,
                padBot: 75,
                padLeft: 120,
                padRight: 120,
                borders: {
                  left: { val: "single", sz: 24, color: "D69E2E" },
                  top: { val: "single", sz: 4, color: "EBD49A" },
                  right: { val: "single", sz: 4, color: "EBD49A" },
                  bottom: { val: "single", sz: 4, color: "EBD49A" }
                }
              }
            )
          ),
          [w]
        );
      }
      return xml;
    }

    case "umkm-summary": {
      const col3 = Math.floor((w - 160) / 3);
      const gGap = 80;
      const g3 = w - col3 * 2 - gGap * 2;
      const groupRow = wRow(
        wCell(
          wPara(wRun(page.groups[0].badge, { bold: true, caps: true, color: "1B4332", sz: 14 }), { after: 30 }) +
            wPara(wRun(page.groups[0].title, { bold: true, color: "1B4332", sz: 17 }), { after: 30 }) +
            wPara(wRun(page.groups[0].text, { color: "526158", sz: 15 }), { after: 0, line: 220 }),
          col3,
          { fill: "FFFFFF", borders: { all: { val: "single", sz: 6, color: "DFD6C3" } } }
        ) +
          wCell("", gGap, { padLeft: 0, padRight: 0 }) +
          wCell(
            wPara(wRun(page.groups[1].badge, { bold: true, caps: true, color: "1B4332", sz: 14 }), { after: 30 }) +
              wPara(wRun(page.groups[1].title, { bold: true, color: "1B4332", sz: 17 }), { after: 30 }) +
              wPara(wRun(page.groups[1].text, { color: "526158", sz: 15 }), { after: 0, line: 220 }),
            col3,
            { fill: "FFFFFF", borders: { all: { val: "single", sz: 6, color: "DFD6C3" } } }
          ) +
          wCell("", gGap, { padLeft: 0, padRight: 0 }) +
          wCell(
            wPara(wRun(page.groups[2].badge, { bold: true, caps: true, color: "1B4332", sz: 14 }), { after: 30 }) +
              wPara(wRun(page.groups[2].title, { bold: true, color: "1B4332", sz: 17 }), { after: 30 }) +
              wPara(wRun(page.groups[2].text, { color: "526158", sz: 15 }), { after: 0, line: 220 }),
            g3,
            { fill: "FFFFFF", borders: { all: { val: "single", sz: 6, color: "DFD6C3" } } }
          )
      );

      const fHeader = wRow(
        wCell(wPara(wRun("Gambaran Umum Lapangan", { bold: true, caps: true, color: "1B4332", sz: 16 }), { after: 0 }), w, {
          fill: "F6F1E6"
        })
      );
      const fRows = (page.summaryFindings || [])
        .map((f) =>
          wRow(
            wCell(
              wPara(wRun(f.label, { bold: true, color: "1B4332", sz: 16 }), { after: 25 }) +
                wPara(wRunsWithIsi(f.text, { color: "1E2923", sz: 16 }), { after: 0, line: 230 }),
              w,
              { fill: "FFFFFF" }
            )
          )
        )
        .join("");

      const noteBox = wTable(
        wRow(
          wCell(
            wPara(wRun("Catatan Data UMKM", { bold: true, caps: true, color: "92400E", sz: 15 }), { after: 25 }) +
              wPara(wRunsWithIsi(page.summaryNote || "", { color: "5C3A11", sz: 16 }), { after: 0 }),
            w,
            {
              fill: "FEF7E6",
              borders: {
                left: { val: "single", sz: 24, color: "D69E2E" },
                top: { val: "single", sz: 4, color: "EBD49A" },
                right: { val: "single", sz: 4, color: "EBD49A" },
                bottom: { val: "single", sz: 4, color: "EBD49A" }
              }
            }
          )
        ),
        [w]
      );

      return (
        wTable(groupRow, [col3, gGap, col3, gGap, g3]) +
        wPara("", { after: 80 }) +
        wTable(fHeader + fRows, [w], { borders: true, borderSz: 6, borderColor: "DFD6C3" }) +
        wPara("", { after: 80 }) +
        noteBox
      );
    }

    case "gallery": {
      const half = Math.floor((w - 140) / 2);
      const gap = w - half * 2;
      const rows = [];
      for (let i = 0; i < page.photos.length; i += 2) {
        const makePhotoCell = (ph) => {
          if (!ph) return wCell("", half);
          const inner = wTable(
            wRow(
              wCell(
                wPara(wRun(`${ph.number} • [Tempel Foto di Sini]`, { bold: true, color: "2D6A4F", sz: 16 }), {
                  after: 0,
                  align: "center"
                }),
                half,
                { fill: "E7EFE9", vAlign: "center", padTop: 260, padBot: 260 }
              ),
              { minHeight: 1150 }
            ) +
              wRow(
                wCell(
                  wPara(wRunsWithIsi(ph.caption, { bold: true, color: "1E2923", sz: 16 }), { after: 30, line: 220 }) +
                    wPara(wRun("Tanggal: ", { color: "75857B", sz: 15 }) + wRunsWithIsi(ph.date, { color: "75857B", sz: 15 }), {
                      after: 0
                    }),
                  half,
                  { fill: "FFFFFF", padTop: 70, padBot: 70, padLeft: 90, padRight: 90 }
                )
              ),
            [half],
            { borders: true, borderSz: 6, borderColor: "DFD6C3" }
          );
          return wCell(inner, half, { padTop: 0, padBot: 80, padLeft: 0, padRight: 0 });
        };

        rows.push(
          wRow(makePhotoCell(page.photos[i]) + wCell("", gap, { padTop: 0, padBot: 0, padLeft: 0, padRight: 0 }) + makePhotoCell(page.photos[i + 1]))
        );
      }
      return wTable(rows.join(""), [half, gap, half]);
    }

    case "kkn-group": {
      const gp = page.groupPhoto || {};
      const box = wTable(
        wRow(
          wCell(
            wPara(wRun(`${gp.title || "Foto Bersama KKN 99"} • [Tempel Foto ${gp.image || "foto-kkn-bersama.jpg"}]`, { bold: true, color: "2D6A4F", sz: 18 }), {
              align: "center",
              before: 900,
              after: 900
            }),
            w,
            { fill: "EBF1EC", padTop: 80, padBot: 80, padLeft: 100, padRight: 100 }
          )
        ) +
          wRow(
            wCell(
              wPara(wRunsWithIsi(gp.caption || "", { color: "1E2923", sz: 17 }), { after: 40 }) +
                wPara(wRun(`Periode: ${gp.date || "Desember 2026"} • Lokasi: ${gp.location || "Desa Luyubakti"}`, { color: "526158", sz: 15 }), { after: 0 }),
              w,
              { fill: "FFFFFF", padTop: 80, padBot: 80, padLeft: 100, padRight: 100 }
            )
          ),
        [w],
        { borders: true, borderSz: 6, borderColor: "DFD6C3" }
      );
      const note = gp.note
        ? wPara("", { after: 70 }) +
          wTable(
            wRow(
              wCell(
                wPara(wRun("Catatan Dokumentasi", { bold: true, color: "B7791F", sz: 16 }), { after: 20 }) +
                  wPara(wRunsWithIsi(gp.note, { color: "526158", sz: 15 }), { after: 0 }),
                w,
                { fill: "FDF8EC", borders: { all: { val: "single", sz: 6, color: "EBD49A" } }, padTop: 70, padBot: 70, padLeft: 100, padRight: 100 }
              )
            ),
            [w]
          )
        : "";
      return box + note;
    }

    case "kkn-members": {
      const mRows = (page.members || [])
        .map((m) =>
          wRow(
            wCell(
              wPara(wRun(`Foto ${m.number}`, { bold: true, color: "2D6A4F", sz: 14 }), { align: "center", before: 140, after: 140 }),
              1100,
              { fill: "EBF1EC", borders: { all: { val: "single", sz: 4, color: "DFD6C3" } }, padTop: 40, padBot: 40, padLeft: 40, padRight: 40 }
            ) +
              wCell(
                wPara(wRunsWithIsi(`${m.number}. ${m.name}`, { bold: true, color: "1B4332", sz: 16 }), { after: 15 }) +
                  wPara(wRunsWithIsi(`Jabatan: ${m.role} • Jurusan: ${m.major}`, { color: "1E2923", sz: 14 }), { after: 10 }) +
                  wPara(wRunsWithIsi(`Asal: ${m.origin} • Pesan & Kesan: ${m.message}`, { color: "526158", sz: 14 }), { after: 0 }),
                w - 1100,
                { fill: "FFFFFF", borders: { all: { val: "single", sz: 4, color: "DFD6C3" } }, padTop: 55, padBot: 55, padLeft: 90, padRight: 80 }
              )
          )
        )
        .join("");
      return wTable(mRows, [1100, w - 1100], { borders: true, borderSz: 6, borderColor: "DFD6C3" });
    }

    case "closing": {
      const thanksBox = wTable(
        wRow(
          wCell(
            wPara(wRun(page.thanks.title, { font: "Georgia", bold: true, color: "1B4332", sz: 22 }), { after: 60 }) +
              wPara(wRunsWithIsi(page.thanks.body, { color: "1E2923", sz: 17 }), { after: 0, line: 250 }),
            w,
            { fill: "FFFFFF", borders: { all: { val: "single", sz: 6, color: "DFD6C3" } }, padTop: 100, padBot: 100, padLeft: 120, padRight: 120 }
          )
        ),
        [w]
      );

      const c1 = Math.round(w * 0.36);
      const c2 = Math.round(w * 0.32);
      const c3 = w - c1 - c2;
      const tHeader =
        wRow(
          wCell(wPara(wRun("Tim Penyusun Profil Desa Luyubakti 2026", { bold: true, caps: true, color: "1B4332", sz: 16 }), { after: 0 }), w, {
            gridSpan: 3,
            fill: "F6F1E6"
          })
        ) +
        wRow(
          wCell(wPara(wRun("Peran / Divisi", { bold: true, color: "1B4332", sz: 16 }), { after: 0 }), c1, { fill: "FAF7EF" }) +
            wCell(wPara(wRun("Nama", { bold: true, color: "1B4332", sz: 16 }), { after: 0 }), c2, { fill: "FAF7EF" }) +
            wCell(wPara(wRun("Keterangan", { bold: true, color: "1B4332", sz: 16 }), { after: 0 }), c3, { fill: "FAF7EF" })
        );

      const tRows = page.team
        .map((m) =>
          wRow(
            wCell(wPara(wRun(m.role, { color: "1E2923", sz: 16 }), { after: 0 }), c1, { fill: "FFFFFF" }) +
              wCell(wPara(wRunsWithIsi(m.name, { bold: true, color: "1E2923", sz: 16 }), { after: 0 }), c2, { fill: "FFFFFF" }) +
              wCell(wPara(wRunsWithIsi(m.unit, { color: "526158", sz: 16 }), { after: 0 }), c3, { fill: "FFFFFF" })
          )
        )
        .join("");

      return thanksBox + wPara("", { after: 100 }) + wTable(tHeader + tRows, [c1, c2, c3], { borders: true, borderSz: 6, borderColor: "DFD6C3" });
    }

    default:
      return "";
  }
}

function buildSpreadXml(page, index) {
  const pageNumber = index + 1;
  const pageBreak = index > 0;
  const leadingBreak = pageBreak ? wPara("", { pageBreakBefore: true, after: 0, line: 40 }) : "";

  // Bookmark for chapter start if this is the first page of a chapter
  let bookmarkAnchor = null;
  if (page.chapterId && chapterStartMap[page.chapterId] === index) {
    bookmarkAnchor = `ch_${page.chapterId}`;
  }

  if (page.type === "cover") {
    const c = page.cover;
    const halfW = Math.floor((LEFT_W + RIGHT_W) / 2);
    const leftCover =
      wPara(wRun("DOKUMEN PROFIL DESA", { bold: true, caps: true, color: "E6C477", sz: 16 }), {
        after: 260,
        align: "center"
      }) +
      wPara(wRun("Desa Luyubakti", { font: "Georgia", bold: true, color: "FFFCF5", sz: 38 }), {
        after: 120,
        align: "center"
      }) +
      wPara(
        wRun(
          `Menghimpun gambaran wilayah, sejarah desa, data lembaga pendidikan, fasilitas kesehatan, profil pelaku UMKM, sarana desa, dan dokumentasi kegiatan tahun ${c.year}.`,
          { color: "E8E2D5", sz: 19 }
        ),
        { after: 280, align: "center", line: 280 }
      ) +
      wPara(wRun(c.location, { bold: true, caps: true, color: "E6C477", sz: 16 }), {
        after: 0,
        align: "center"
      });

    const rightCover =
      wPara(wRun(`EDISI TAHUN ${c.year}`, { bold: true, caps: true, color: "F6E0A5", sz: 18 }), {
        after: 240,
        align: "center"
      }) +
      wPara(wRun(c.title, { font: "Georgia", bold: true, color: "FFFCF5", sz: 54 }), {
        after: 140,
        align: "center",
        line: 340
      }) +
      wPara(wRunsWithIsi(c.subtitle, { color: "EAE4D7", sz: 20 }), {
        after: 200,
        align: "center",
        line: 290
      }) +
      wPara(wRun(c.location, { bold: true, caps: true, color: "E6C477", sz: 16 }), {
        after: 420,
        align: "center"
      }) +
      wPara(wRunsWithIsi(c.publisher, { color: "D4CEBF", sz: 17 }), {
        after: 40,
        align: "center"
      }) +
      wPara(wRun(`Halaman ${pageNumber} dari ${totalPages}`, { color: "B8C5BE", sz: 16 }), {
        after: 0,
        align: "center"
      });

    const spread = wTable(
      wRow(
        wCell(leftCover, halfW, {
          fill: "163729",
          vAlign: "center",
          padTop: 320,
          padBot: 320,
          padLeft: 320,
          padRight: 320,
          borders: {
            top: { val: "single", sz: 18, color: "D69E2E" },
            left: { val: "single", sz: 18, color: "D69E2E" },
            bottom: { val: "single", sz: 18, color: "D69E2E" },
            right: { val: "dashed", sz: 8, color: "E6C477" }
          }
        }) +
          wCell(rightCover, halfW, {
            fill: "1B4332",
            vAlign: "center",
            padTop: 320,
            padBot: 320,
            padLeft: 320,
            padRight: 320,
            borders: {
              top: { val: "single", sz: 18, color: "D69E2E" },
              right: { val: "single", sz: 18, color: "D69E2E" },
              bottom: { val: "single", sz: 18, color: "D69E2E" }
            }
          }),
        { minHeight: 10200, cantSplit: true }
      ),
      [halfW, halfW]
    );

    return leadingBreak + spread;
  }

  if (page.type === "back-cover") {
    const bc = page.backCover;
    const halfW = Math.floor((LEFT_W + RIGHT_W) / 2);
    const leftBack =
      wPara(wRun("TENTANG BUKU INI", { bold: true, caps: true, color: "E6C477", sz: 16 }), {
        after: 220,
        align: "center"
      }) +
      wPara(wRun(`${bc.title} (${bc.year})`, { font: "Georgia", bold: true, color: "FFFCF5", sz: 34 }), {
        after: 140,
        align: "center"
      }) +
      wPara(wRunsWithIsi(bc.blurb, { color: "E8E2D5", sz: 18 }), {
        after: 260,
        align: "center",
        line: 270
      }) +
      wPara(wRunsWithIsi(bc.address, { bold: true, color: "E6C477", sz: 16 }), {
        after: 0,
        align: "center"
      });

    const rightBack =
      wPara(wRun("SAMPUL BELAKANG", { bold: true, caps: true, color: "F6E0A5", sz: 18 }), {
        after: 280,
        align: "center"
      }) +
      wPara(wRun(bc.title, { font: "Georgia", bold: true, color: "FFFCF5", sz: 44 }), {
        after: 140,
        align: "center"
      }) +
      wPara(wRunsWithIsi(bc.contact, { color: "EAE4D7", sz: 18 }), {
        after: 200,
        align: "center"
      }) +
      wPara(wRunsWithIsi(bc.note, { bold: true, caps: true, color: "E6C477", sz: 16 }), {
        after: 380,
        align: "center"
      }) +
      wPara(wRun(`Halaman ${pageNumber} dari ${totalPages}`, { color: "B8C5BE", sz: 16 }), {
        after: 0,
        align: "center"
      });

    const spread = wTable(
      wRow(
        wCell(leftBack, halfW, {
          fill: "163729",
          vAlign: "center",
          padTop: 320,
          padBot: 320,
          padLeft: 320,
          padRight: 320,
          borders: {
            top: { val: "single", sz: 18, color: "D69E2E" },
            left: { val: "single", sz: 18, color: "D69E2E" },
            bottom: { val: "single", sz: 18, color: "D69E2E" },
            right: { val: "dashed", sz: 8, color: "E6C477" }
          }
        }) +
          wCell(rightBack, halfW, {
            fill: "1B4332",
            vAlign: "center",
            padTop: 320,
            padBot: 320,
            padLeft: 320,
            padRight: 320,
            borders: {
              top: { val: "single", sz: 18, color: "D69E2E" },
              right: { val: "single", sz: 18, color: "D69E2E" },
              bottom: { val: "single", sz: 18, color: "D69E2E" }
            }
          }),
        { minHeight: 10200, cantSplit: true }
      ),
      [halfW, halfW]
    );

    return leadingBreak + spread;
  }

  const tc = themeColors(page.left?.theme);
  const leftXml = buildLeftPanelXml(page, bookmarkAnchor);

  const rightHeaderRow = wTable(
    wRow(
      wCell(
        wPara(wRun(page.subLabel || page.category, { color: "75857B", sz: 15 }), { after: 0 }),
        Math.round(RIGHT_INNER_W * 0.68),
        { padTop: 0, padBot: 40, padLeft: 0, padRight: 40 }
      ) +
        wCell(
          wPara(wRun(page.category, { bold: true, caps: true, color: "1B4332", sz: 15 }), {
            after: 0,
            align: "right"
          }),
          RIGHT_INNER_W - Math.round(RIGHT_INNER_W * 0.68),
          { fill: "E6F0EB", padTop: 40, padBot: 40, padLeft: 80, padRight: 80 }
        )
    ),
    [Math.round(RIGHT_INNER_W * 0.68), RIGHT_INNER_W - Math.round(RIGHT_INNER_W * 0.68)]
  );

  const rightFooter = wPara(
    wRun("Desa Luyubakti • Kec. Puspahiang          ", { color: "75857B", sz: 15 }) +
      wRun(`Halaman ${pageNumber} dari ${totalPages}`, { bold: true, color: "1B4332", sz: 16 }),
    { before: 100, after: 0, align: "right" }
  );

  const rightXml =
    rightHeaderRow +
    wPara("", { after: 60, borderBottom: "DFD6C3", borderSize: 6 }) +
    buildRightBodyXml(page) +
    rightFooter;

  const spread = wTable(
    wRow(
      wCell(leftXml, LEFT_W, {
        fill: tc.bg,
        padTop: 220,
        padBot: 200,
        padLeft: 220,
        padRight: 220,
        borders: {
          top: { val: "single", sz: 8, color: tc.border },
          left: { val: "single", sz: 8, color: tc.border },
          bottom: { val: "single", sz: 8, color: tc.border },
          right: { val: "single", sz: 8, color: "DFD6C3" }
        }
      }) +
        wCell(rightXml, RIGHT_W, {
          fill: "FDFBF6",
          padTop: 200,
          padBot: 180,
          padLeft: 220,
          padRight: 220,
          borders: {
            top: { val: "single", sz: 8, color: "DFD6C3" },
            right: { val: "single", sz: 8, color: "DFD6C3" },
            bottom: { val: "single", sz: 8, color: "DFD6C3" }
          }
        }),
      { minHeight: 10200, cantSplit: true }
    ),
    [LEFT_W, RIGHT_W]
  );

  return leadingBreak + spread;
}

const bodyContent = pages.map((page, idx) => buildSpreadXml(page, idx)).join("\n");

const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <w:body>
${bodyContent}
    <w:sectPr>
      <w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/>
      <w:pgMar w:top="560" w:right="640" w:bottom="560" w:left="640" w:header="360" w:footer="360" w:gutter="0"/>
      <w:cols w:space="720"/>
      <w:docGrid w:linePitch="360"/>
    </w:sectPr>
  </w:body>
</w:document>`;

const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
  <Override PartName="/word/settings.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml"/>
</Types>`;

const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

const documentRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings" Target="settings.xml"/>
</Relationships>`;

const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>
        <w:sz w:val="19"/><w:szCs w:val="19"/>
      </w:rPr>
    </w:rPrDefault>
    <w:pPrDefault>
      <w:pPr>
        <w:spacing w:after="60" w:line="260" w:lineRule="auto"/>
      </w:pPr>
    </w:pPrDefault>
  </w:docDefaults>
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal">
    <w:name w:val="Normal"/>
  </w:style>
</w:styles>`;

const settingsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:settings xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:defaultTabStop w:val="720"/>
</w:settings>`;

// =========================================================
// Standard ZIP Writer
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
    const compBuf = zlib.deflateRawSync(rawBuf);
    const crc = crc32(rawBuf);

    const lh = Buffer.alloc(30);
    lh.writeUInt32LE(0x04034b50, 0);
    lh.writeUInt16LE(20, 4);
    lh.writeUInt16LE(0x0800, 6);
    lh.writeUInt16LE(8, 8);
    lh.writeUInt16LE(0, 10);
    lh.writeUInt16LE(0x5421, 12);
    lh.writeUInt32LE(crc, 14);
    lh.writeUInt32LE(compBuf.length, 18);
    lh.writeUInt32LE(rawBuf.length, 22);
    lh.writeUInt16LE(nameBuf.length, 26);
    lh.writeUInt16LE(0, 28);

    localParts.push(lh, nameBuf, compBuf);

    const ch = Buffer.alloc(46);
    ch.writeUInt32LE(0x02014b50, 0);
    ch.writeUInt16LE(20, 4);
    ch.writeUInt16LE(20, 6);
    ch.writeUInt16LE(0x0800, 8);
    ch.writeUInt16LE(8, 10);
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

const docxBuffer = buildZipBuffer([
  { name: "[Content_Types].xml", data: contentTypesXml },
  { name: "_rels/.rels", data: rootRelsXml },
  { name: "word/document.xml", data: documentXml },
  { name: "word/_rels/document.xml.rels", data: documentRelsXml },
  { name: "word/styles.xml", data: stylesXml },
  { name: "word/settings.xml", data: settingsXml }
]);

fs.writeFileSync(OUTPUT_DOCX, docxBuffer);
console.log("DOCX GENERATED:", OUTPUT_DOCX, "bytes:", docxBuffer.length, "pages:", totalPages);
