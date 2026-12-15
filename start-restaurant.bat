@echo off
setlocal
cd /d "%~dp0"

echo ==================================================
echo   Starting OrderRestro POS (Production)
echo ==================================================

REM Start Backend (Port 4001)
start "OrderRestro Backend" /min cmd /k "pnpm --filter @nodedr-restaurant/backend start:prod"

REM Start Frontend (Port 3000)
start "OrderRestro Frontend" /min cmd /k "pnpm --filter web start"

echo Waiting for servers to initialize...
timeout /t 5 /nobreak >nul

echo.
echo OrderRestro is running!
echo   Local PC:      http://localhost:3000
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4 Address"') do (
  for /f "tokens=* delims= " %%b in ("%%a") do (
    echo   Mobile / LAN:  http://%%b:3000
  )
)
echo.

start "" "http://localhost:3000"
exit /b 0
