
$ErrorActionPreference = "Stop"

# Check node_modules
if (!(Test-Path "node_modules")) {
    Write-Host "node_modules not found. Installing dependencies..." -ForegroundColor Yellow

    if (Test-Path "package-lock.json") {
        npm ci
    } else {
        npm install
    }

    if ($LASTEXITCODE -ne 0) {
        Write-Host "Dependency installation failed!" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "node_modules already exists." -ForegroundColor Green
}

# Verify Next.js
if (!(Test-Path "node_modules/.bin/next.cmd")) {
    Write-Host "Next.js is missing. Installing dependencies again..." -ForegroundColor Yellow
    npm install

    if ($LASTEXITCODE -ne 0) {
        exit 1
    }
}

Start-Process "http://localhost:3000"
# Start development server
npm run dev
