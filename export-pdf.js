/**
 * Script Node.js untuk mengekspor Flipbook Profil Desa Luyubakti 2026
 * menjadi PDF siap cetak buku fisik:
 *   - Sampul depan & belakang: 148.5 x 209.6 mm (1 halaman penuh)
 *   - Halaman isi & peta: A4 Landscape (297 x 210 mm)
 *
 * Cara pakai di Windows (PowerShell / CMD):
 *   1) Mode standar (dengan sorotan [isi]):
 *      node export-pdf.js
 *   2) Mode cetak bersih (tanpa sorotan kuning [isi]):
 *      node export-pdf.js --no-isi
 *
 * Urutan mesin ekspor: Playwright -> Puppeteer -> Edge/Chrome CLI (--print-to-pdf).
 */
const fs = require("fs");
const path = require("path");
const os = require("os");
const { spawnSync } = require("child_process");
const { pathToFileURL } = require("url");

const ROOT_DIR = __dirname;
const INPUT_HTML = path.join(ROOT_DIR, "book-source.html");
const OUTPUT_PDF = path.join(ROOT_DIR, "Profil-Desa-Luyubakti-2026-Cetak.pdf");
const HIDE_ISI = process.argv.includes("--no-isi");
const BASE_URL = pathToFileURL(INPUT_HTML).href;
const TARGET_URL = HIDE_ISI ? `${BASE_URL}?noisi=1` : BASE_URL;

function tryRequire(name) {
  try {
    return require(name);
  } catch {
    return null;
  }
}

function findBrowserExecutable() {
  const candidates = [
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe"
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  return null;
}

function preparePageScript(hideIsi) {
  return `
    (async () => {
      if (${hideIsi ? "true" : "false"}) {
        document.body.classList.remove("highlight-isi");
      }
      window.dispatchEvent(new Event("beforeprint"));
      if (document.fonts && document.fonts.ready) {
        await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 4000))]);
      }
      const imgs = Array.from(document.querySelectorAll("#print-book img"));
      await Promise.all(imgs.map(img => img.complete ? (img.decode ? img.decode().catch(() => {}) : Promise.resolve()) : new Promise(r => {
        img.addEventListener("load", r, { once: true });
        img.addEventListener("error", r, { once: true });
      })));
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      return document.querySelectorAll("#print-book .print-sheet").length;
    })()
  `;
}

async function exportWithPlaywright(playwright) {
  const browser = await playwright.chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
    await page.goto(TARGET_URL, { waitUntil: "load" });
    await page.emulateMedia({ media: "print" });
    const count = await page.evaluate(preparePageScript(HIDE_ISI));
    await page.pdf({
      path: OUTPUT_PDF,
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: "0mm", right: "0mm", bottom: "0mm", left: "0mm" }
    });
    return { engine: "Playwright", declaredSheets: count };
  } finally {
    await browser.close();
  }
}

async function exportWithPuppeteer(puppeteer) {
  const browser = await puppeteer.launch({ headless: "new" });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1400, height: 900 });
    await page.goto(TARGET_URL, { waitUntil: "load" });
    await page.emulateMediaType("print");
    const count = await page.evaluate(preparePageScript(HIDE_ISI));
    await page.pdf({
      path: OUTPUT_PDF,
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: "0mm", right: "0mm", bottom: "0mm", left: "0mm" }
    });
    return { engine: "Puppeteer", declaredSheets: count };
  } finally {
    await browser.close();
  }
}

function exportWithBrowserCli() {
  const exe = findBrowserExecutable();
  if (!exe) {
    throw new Error(
      "Playwright/Puppeteer tidak terpasang dan Microsoft Edge/Chrome tidak ditemukan. Jalankan: npm install playwright"
    );
  }

  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "flipbook-pdf-"));
  try {
    if (fs.existsSync(OUTPUT_PDF)) {
      fs.unlinkSync(OUTPUT_PDF);
    }

    const args = [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      "--no-pdf-header-footer",
      "--allow-file-access-from-files",
      `--user-data-dir=${userDataDir}`,
      `--print-to-pdf=${OUTPUT_PDF}`,
      TARGET_URL
    ];

    const res = spawnSync(exe, args, {
      encoding: "utf8",
      timeout: 120000,
      windowsHide: true
    });

    if (res.error) {
      throw new Error(`Gagal menjalankan browser CLI: ${res.error.message}`);
    }
    if (!fs.existsSync(OUTPUT_PDF)) {
      throw new Error(
        `Browser CLI keluar dengan kode ${res.status} tanpa membuat PDF. ${res.stderr || ""}`
      );
    }

    return { engine: path.basename(exe), declaredSheets: null };
  } finally {
    fs.rmSync(userDataDir, { recursive: true, force: true });
  }
}

function inspectPdf(pdfPath) {
  if (!fs.existsSync(pdfPath)) {
    throw new Error("File PDF tidak ditemukan setelah ekspor.");
  }

  const buf = fs.readFileSync(pdfPath);
  const sizeBytes = buf.length;
  if (sizeBytes <= 20 * 1024) {
    throw new Error(`Ukuran PDF terlalu kecil (${sizeBytes} byte <= 20 KB).`);
  }

  const header = buf.subarray(0, 5).toString("latin1");
  if (header !== "%PDF-") {
    throw new Error(`Header PDF tidak valid: "${header}"`);
  }

  const tail = buf.subarray(Math.max(0, sizeBytes - 64)).toString("latin1").trimEnd();
  if (!tail.endsWith("%%EOF")) {
    throw new Error("Footer PDF tidak diakhiri dengan %%EOF.");
  }

  const latin = buf.toString("latin1");
  const pageMatches = latin.match(/\/Type\s*\/Page\b(?!s)/g) || [];
  const mediaBoxes = [];
  const mbRegex = /\/MediaBox\s*\[\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\]/g;
  let m;
  while ((m = mbRegex.exec(latin)) !== null) {
    const wMm = (((parseFloat(m[3]) - parseFloat(m[1])) * 25.4) / 72).toFixed(1);
    const hMm = (((parseFloat(m[4]) - parseFloat(m[2])) * 25.4) / 72).toFixed(1);
    mediaBoxes.push(`${wMm}x${hMm}mm`);
  }

  return {
    sizeBytes,
    sizeKB: (sizeBytes / 1024).toFixed(1),
    pageCount: pageMatches.length,
    mediaBoxes
  };
}

(async () => {
  let result;
  const playwright = tryRequire("playwright");
  if (playwright) {
    result = await exportWithPlaywright(playwright);
  } else {
    const puppeteer = tryRequire("puppeteer");
    if (puppeteer) {
      result = await exportWithPuppeteer(puppeteer);
    } else {
      result = exportWithBrowserCli();
    }
  }

  const info = inspectPdf(OUTPUT_PDF);
  console.log("PDF EXPORT BERHASIL:");
  console.log(`- Mesin   : ${result.engine}`);
  console.log(`- File    : ${OUTPUT_PDF}`);
  console.log(`- Ukuran  : ${info.sizeKB} KB (${info.sizeBytes} byte)`);
  console.log(`- Halaman : ${info.pageCount} halaman`);
  if (info.mediaBoxes.length > 0) {
    console.log(`- Hal. 1  : ${info.mediaBoxes[0]}`);
    if (info.mediaBoxes.length > 2) {
      console.log(`- Hal. 2  : ${info.mediaBoxes[1]}`);
    }
    console.log(`- Terakhir: ${info.mediaBoxes[info.mediaBoxes.length - 1]}`);
  }
})().catch((err) => {
  console.error("Gagal mengekspor PDF:", err.message);
  process.exit(1);
});
