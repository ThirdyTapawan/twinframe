@echo off
rem Double-click to install Twinframe on Windows. It runs install.ps1, which is beside it.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0install.ps1" %*
pause
