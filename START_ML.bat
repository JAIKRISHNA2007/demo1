@echo off
echo ========================================
echo  ML Backend for Change Detection
echo ========================================
echo.
echo Installing Python dependencies...
cd ml-backend
pip install -r requirements.txt
echo.
echo Starting ML Backend on port 5001...
python app.py
pause
