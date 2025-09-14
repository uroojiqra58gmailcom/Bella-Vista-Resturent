@echo off
echo Starting Bella Vista Full Stack Application...
echo.

echo Starting Backend Server...
start "Backend Server" cmd /k "cd backend && npm install && npm run dev"

timeout /t 3 /nobreak > nul

echo Starting Frontend Server...
start "Frontend Server" cmd /k "npm start"

echo.
echo Both servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
pause
