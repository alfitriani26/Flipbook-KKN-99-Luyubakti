@echo off
setlocal
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js belum terpasang di komputer ini.
  echo Silakan unduh dan pasang Node.js dari https://nodejs.org/
  pause
  exit /b 1
)

echo Membuat PDF siap cetak Profil Desa Luyubakti 2026...
node export-pdf.js %*
if errorlevel 1 (
  echo.
  echo [GAGAL] Ekspor PDF tidak berhasil. Periksa pesan galat di atas.
  pause
  exit /b 1
)

echo.
echo [SELESAI] File PDF berhasil dibuat: Profil-Desa-Luyubakti-2026-Cetak.pdf
pause
