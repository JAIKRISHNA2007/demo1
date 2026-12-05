@echo off
echo Starting Land Monitoring System...
echo.
echo Starting Backend Server on port 5000...
start "Backend Server" cmd /k "cd /d c:\Users\jaikr\Desktop\try1\demo1\backend && npx ts-node src/server.ts"
timeout /t 3 > nul
echo.
echo Starting Frontend Server on port 5173...
start "Frontend Server" cmd /k "cd /d c:\Users\jaikr\Desktop\try1\demo1\frontend && npx vite --port 5173"
echo.
echo ========================================
echo   Land Monitoring System Started!
echo ========================================
echo.
echo   Backend API:  http://localhost:5000
echo   Frontend App: http://localhost:5173
echo.
echo   Login Credentials:
echo   - Admin:    username: admin, password: admin123
echo   - Officer1: username: officer1, password: officer123
echo.
echo ========================================
pause
