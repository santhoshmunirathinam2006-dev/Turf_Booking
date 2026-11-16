Write-Host "===================================================" -ForegroundColor Cyan
Write-Host "  Apex Badminton Turf Booking Platform" -ForegroundColor Green
Write-Host "  Client Portal: http://localhost:3000" -ForegroundColor Yellow
Write-Host "  Admin Panel:   http://localhost:3000/admin" -ForegroundColor Yellow
Write-Host "===================================================" -ForegroundColor Cyan
Write-Host ""
Set-Location -Path $PSScriptRoot
Start-Process "http://localhost:3000"
npm run dev
