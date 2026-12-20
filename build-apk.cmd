@echo off
cd /d "%~dp0android"
call gradlew.bat assembleDebug
if errorlevel 1 exit /b %errorlevel%
if not exist "..\dist" mkdir "..\dist"
copy /y "app\build\outputs\apk\debug\app-debug.apk" "..\dist\ColaStars-android-1.3.0.apk" >nul
echo APK: dist\ColaStars-android-1.3.0.apk
