@echo off
cd /d "%~dp0"
start "" http://localhost:4321
node servidor.js 4321
pause
