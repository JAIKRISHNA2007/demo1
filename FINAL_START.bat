@echo off
echo ============================================
echo   Land Monitoring System - Starting...
echo ============================================
echo.
echo Backend already running on port 5000
echo Frontend already running on port 5173
echo.
echo Opening application in browser...
timeout /t 2 > nul
start http://localhost:5173
echo.
echo ============================================
echo   APPLICATION READY!
echo ============================================
echo.
echo   URL: http://localhost:5173
echo   Login: admin / admin123
echo.
echo   Features:
echo   - Real satellite image comparison
echo   - Change detection visualization
echo   - Panchayat alert system
echo.
echo ============================================
pause
