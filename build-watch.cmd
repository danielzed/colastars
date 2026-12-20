@echo off
cd /d "%~dp0android-watch"
call gradlew.bat assembleDebug
if errorlevel 1 exit /b %errorlevel%
if not exist "..\dist" mkdir "..\dist"
copy /y "app\build\outputs\apk\debug\app-debug.apk" "..\dist\ColaStars-watch-1.0.0.apk" >nul
echo APK: dist\ColaStars-watch-1.0.0.apk
