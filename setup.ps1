# Digital Twin FEUP Setup Script
# Run this script in PowerShell to automatically set up the application

Write-Host "🏗️  Digital Twin FEUP/BUILT_CoLAB Setup Script" -ForegroundColor Cyan
Write-Host "=================================================" -ForegroundColor Cyan

# Check if Node.js is installed
Write-Host "🔍 Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js found: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js not found. Please install Node.js from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Fix PowerShell execution policy
Write-Host "🔧 Configuring PowerShell execution policy..." -ForegroundColor Yellow
try {
    Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser -Force
    Write-Host "✅ PowerShell execution policy configured" -ForegroundColor Green
} catch {
    Write-Host "⚠️  Could not set execution policy. You may need to run as Administrator" -ForegroundColor Yellow
}

# Install dependencies
Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
try {
    # First install with exact versions to avoid conflicts
    npm install --legacy-peer-deps
    Write-Host "✅ Dependencies installed successfully" -ForegroundColor Green
    
    # Verify critical versions are correct
    Write-Host "🔍 Verifying ThatOpen library versions..." -ForegroundColor Yellow
    $threeVersion = npm list three --depth=0 2>$null | Select-String "three@"
    $webIfcVersion = npm list web-ifc --depth=0 2>$null | Select-String "web-ifc@"
    
    if ($threeVersion -match "three@0\.160\.1" -and $webIfcVersion -match "web-ifc@0\.0\.54") {
        Write-Host "✅ Critical library versions verified" -ForegroundColor Green
    } else {
        Write-Host "⚠️  Version mismatch detected, fixing..." -ForegroundColor Yellow
        npm install three@0.160.1 web-ifc@0.0.54 --legacy-peer-deps
        Write-Host "✅ Versions corrected" -ForegroundColor Green
    }
    
    # Copy web-ifc worker files to Public directory
    Write-Host "📁 Copying web-ifc worker files..." -ForegroundColor Yellow
    if (Test-Path "node_modules\web-ifc\web-ifc-mt.worker.js") {
        Copy-Item "node_modules\web-ifc\web-ifc-mt.worker.js" "Public\" -Force
        Copy-Item "node_modules\web-ifc\web-ifc.wasm" "Public\" -Force
        Copy-Item "node_modules\web-ifc\web-ifc-mt.wasm" "Public\" -Force
        Copy-Item "node_modules\web-ifc\web-ifc-api.js" "Public\" -Force
        Write-Host "✅ Web-ifc worker files copied" -ForegroundColor Green
    } else {
        Write-Host "⚠️  Web-ifc worker files not found" -ForegroundColor Yellow
    }
} catch {
    Write-Host "❌ Failed to install dependencies. Try running: npm install --legacy-peer-deps" -ForegroundColor Red
    exit 1
}

# Check .env file
Write-Host "🔍 Checking environment configuration..." -ForegroundColor Yellow
if (Test-Path ".env") {
    Write-Host "✅ .env file found" -ForegroundColor Green
    Write-Host "ℹ️  Remember to update .env with your InfluxDB credentials if needed" -ForegroundColor Blue
} else {
    Write-Host "⚠️  .env file not found. Creating template..." -ForegroundColor Yellow
    @"
REACT_APP_API_URL=your_influxdb_url
REACT_APP_API_TOKEN=your_influxdb_token
REACT_APP_ORG=your_influxdb_organization
"@ | Out-File -FilePath ".env" -Encoding UTF8
    Write-Host "✅ Template .env file created" -ForegroundColor Green
}

Write-Host ""
Write-Host "🎉 Setup completed successfully!" -ForegroundColor Green
Write-Host "🚀 To start the application, run: npm run dev" -ForegroundColor Cyan
Write-Host "🌐 The app will be available at: http://localhost:5000" -ForegroundColor Cyan
Write-Host ""
Write-Host "📖 For more information, see the README.md file" -ForegroundColor Blue
