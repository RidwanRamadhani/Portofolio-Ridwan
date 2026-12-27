$ErrorActionPreference = "Stop"

$repoRoot = Split-Path -Parent $PSScriptRoot
Set-Location $repoRoot

Write-Host "==================================================" -ForegroundColor Cyan
Write-Host " Auto-Push Watcher aktif untuk Portofolio Ridwan" -ForegroundColor Cyan
Write-Host " Setiap perubahan tersimpan akan diverifikasi build," -ForegroundColor Gray
Write-Host " lalu otomatis di-commit & push ke GitHub (Vercel)." -ForegroundColor Gray
Write-Host " Tekan Ctrl+C untuk berhenti." -ForegroundColor Gray
Write-Host "==================================================" -ForegroundColor Cyan

$lastSnapshot = ""
$lastChangeTime = $null
$debounceSeconds = 5

while ($true) {
  $statusLines = git -c safe.directory="*" status --porcelain 2>$null
  $currentSnapshot = ($statusLines -join "`n").Trim()

  if ([string]::IsNullOrWhiteSpace($currentSnapshot)) {
    $lastSnapshot = ""
    $lastChangeTime = $null
    Start-Sleep -Seconds 3
    continue
  }

  if ($currentSnapshot -ne $lastSnapshot) {
    $lastSnapshot = $currentSnapshot
    $lastChangeTime = Get-Date
    Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Perubahan terdeteksi, menunggu file selesai disimpan..." -ForegroundColor Yellow
    Start-Sleep -Seconds 2
    continue
  }

  $elapsed = ((Get-Date) - $lastChangeTime).TotalSeconds
  if ($elapsed -lt $debounceSeconds) {
    Start-Sleep -Seconds 1
    continue
  }

  Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Menjalankan npm run build sebelum push..." -ForegroundColor Cyan
  npm run build
  if ($LASTEXITCODE -ne 0) {
    Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Build gagal! Push dibatalkan sampai error diperbaiki." -ForegroundColor Red
    $lastChangeTime = Get-Date
    Start-Sleep -Seconds 5
    continue
  }

  $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
  git -c safe.directory="*" add -A
  git -c safe.directory="*" commit -m "Update portfolio ($timestamp)"
  if ($LASTEXITCODE -eq 0) {
    Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Mengirim ke GitHub (origin/main)..." -ForegroundColor Green
    git -c safe.directory="*" push origin main
    if ($LASTEXITCODE -eq 0) {
      Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Berhasil push ke GitHub! Vercel akan deploy otomatis." -ForegroundColor Green
    } else {
      Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Push ke GitHub gagal. Periksa koneksi atau login Git Anda." -ForegroundColor Red
    }
  }

  $lastSnapshot = ""
  $lastChangeTime = $null
  Start-Sleep -Seconds 3
}
