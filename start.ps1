$ErrorActionPreference = "Stop"

$Root = $PSScriptRoot
$ServerDir = Join-Path $Root "server"
$ClientDir = Join-Path $Root "client"

if (-not (Test-Path (Join-Path $ServerDir "node_modules"))) {
  Write-Host "Installing server dependencies..." -ForegroundColor Yellow
  Push-Location $ServerDir
  npm install
  Pop-Location
}

if (-not (Test-Path (Join-Path $ClientDir "node_modules"))) {
  Write-Host "Installing client dependencies..." -ForegroundColor Yellow
  Push-Location $ClientDir
  npm install
  Pop-Location
}

Write-Host "Starting backend (http://localhost:5050) and frontend (http://localhost:3000)..." -ForegroundColor Green
Write-Host "Press Ctrl+C to stop both servers." -ForegroundColor DarkGray

$serverProc = Start-Process -FilePath "npm.cmd" -ArgumentList "run", "dev" -WorkingDirectory $ServerDir -PassThru -NoNewWindow
$clientProc = Start-Process -FilePath "npm.cmd" -ArgumentList "run", "dev" -WorkingDirectory $ClientDir -PassThru -NoNewWindow

try {
  while (-not $serverProc.HasExited -and -not $clientProc.HasExited) {
    Start-Sleep -Milliseconds 500
  }
} finally {
  Write-Host "`nStopping servers..." -ForegroundColor Yellow
  if ($serverProc -and -not $serverProc.HasExited) {
    taskkill /PID $serverProc.Id /T /F 2>$null | Out-Null
  }
  if ($clientProc -and -not $clientProc.HasExited) {
    taskkill /PID $clientProc.Id /T /F 2>$null | Out-Null
  }
  Write-Host "Stopped." -ForegroundColor Green
}
