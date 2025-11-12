$ErrorActionPreference = "Stop"

Write-Host "Installing backend deps..." -ForegroundColor Cyan
py -m pip install -r "backend/requirements.txt"

Write-Host "Installing frontend deps..." -ForegroundColor Cyan
pushd frontend
if (Test-Path package-lock.json) {
  npm ci
} else {
  npm install
}
popd

Write-Host "Starting backend (http://localhost:8000)..." -ForegroundColor Green
Start-Process powershell -ArgumentList '-NoLogo','-NoProfile','-ExecutionPolicy','Bypass','-Command', 'cd backend; py -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000'

Start-Sleep -Seconds 2
Write-Host "Starting frontend (http://localhost:5173)..." -ForegroundColor Green
Start-Process powershell -ArgumentList '-NoLogo','-NoProfile','-ExecutionPolicy','Bypass','-Command', 'cd frontend; npm run dev'

Write-Host "Both servers launched. Press Ctrl+C in their windows to stop." -ForegroundColor Yellow
