@echo off
echo.
echo ================================================================
echo   Digital Twin FEUP/BUILT_CoLAB Setup Script (Command Prompt)
echo ================================================================
echo.

echo Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js not found. Please install from https://nodejs.org/
    pause
    exit /b 1
)
echo ✓ Node.js found

echo.
echo Installing dependencies...
npm install --legacy-peer-deps
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)
echo ✓ Dependencies installed

echo.
echo Copying web-ifc worker files...
if exist "node_modules\web-ifc\web-ifc-mt.worker.js" (
    copy "node_modules\web-ifc\web-ifc-mt.worker.js" "Public\" >nul
    copy "node_modules\web-ifc\web-ifc.wasm" "Public\" >nul
    copy "node_modules\web-ifc\web-ifc-mt.wasm" "Public\" >nul
    copy "node_modules\web-ifc\web-ifc-api.js" "Public\" >nul
    echo ✓ Web-ifc worker files copied
) else (
    echo WARNING: Web-ifc worker files not found
)

echo.
echo Checking .env file...
if not exist ".env" (
    echo Creating template .env file...
    echo REACT_APP_API_URL=your_influxdb_url > .env
    echo REACT_APP_API_TOKEN=your_influxdb_token >> .env
    echo REACT_APP_ORG=your_influxdb_organization >> .env
    echo ✓ Template .env file created
) else (
    echo ✓ .env file found
)

echo.
echo ================================================================
echo   Setup completed successfully!
echo ================================================================
echo.
echo To start the application:
echo   npm run dev
echo.
echo The app will be available at: http://localhost:5000
echo.
echo For more information, see the README.md file
echo.
pause
