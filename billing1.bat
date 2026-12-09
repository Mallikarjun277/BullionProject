@echo off
title Bullion Billing - Startup

echo ==============================
echo Starting Bullion Billing...
echo ==============================

echo Starting Apache...
start "Apache" /D "C:\xampp" cmd /c apache_start.bat

echo Starting MySQL...
start "MySQL" /D "C:\xampp" cmd /c mysql_start.bat

timeout /t 3 /nobreak >nul

echo Starting Node Server...
start "Node Server" cmd /k "cd /d D:\WorkSpace\bullion-github\bullion-billing-node && npm run dev"

echo Starting Vue Server...
start "Vue Server" cmd /k "cd /d D:\WorkSpace\bullion-github\bullion-billing-vue && npm run dev"

timeout /t 5 /nobreak >nul

echo Opening Vue application in Chrome...
start "" chrome http://localhost:5173

echo ==============================
echo All services started!
echo ==============================

exit