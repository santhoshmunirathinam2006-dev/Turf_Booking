@echo off
title Apex Badminton Turf Booking Platform
echo ===================================================
echo   Apex Badminton Turf Booking Platform
echo   Client Portal: http://localhost:3000
echo   Admin Panel:   http://localhost:3000/admin
echo ===================================================
echo.
cd /d "%~dp0"

if not exist "node_modules" (
    echo [INFO] First-time setup detected. Installing packages...
    call npm install
)

echo Starting Next.js server on port 3000...
start http://localhost:3000
npm run dev
pause
