@echo off
setlocal EnableDelayedExpansion
REM ===================================================================================
REM  Physics Nerd render kit, step 1 of 2: SETUP (run once; safe to run again).
REM  Installs Git, Node.js and FFmpeg if missing, downloads the project next to this
REM  file (folder "physics-nerd"), installs the renderer and its browser, and renders
REM  one test frame. Double-click it. A GitHub sign-in window may open the first time.
REM ===================================================================================
cd /d "%~dp0"
call "%~dp0_settings.bat"
title Physics Nerd setup
echo.
echo === 1/5 Checking tools ===
call :addpaths
where winget >nul 2>&1 || (
  echo winget is missing. Open the Microsoft Store, update "App Installer", then run this again.
  pause & exit /b 1
)
set INSTALLED=
call :need git Git.Git
call :need node OpenJS.NodeJS.LTS
call :need ffmpeg Gyan.FFmpeg
call :addpaths
set MISSING=
for %%t in (git node ffmpeg) do (where %%t >nul 2>&1 || set MISSING=!MISSING! %%t)
if defined MISSING (
  echo.
  echo Just installed:%MISSING%. Windows needs a fresh window to see them.
  echo Close this window and double-click 1_SETUP.bat again.
  pause & exit /b 0
)
echo Git, Node.js and FFmpeg are ready.

echo.
echo === 2/5 Downloading the project (only the parts needed to render) ===
if not exist "%REPO_DIR%\.git" (
  git clone --depth 1 --filter=blob:none --sparse --branch %BRANCH% %REPO_URL% "%REPO_DIR%"
  if errorlevel 1 (
    echo.
    echo Download failed. Check your internet, and sign in with the GitHub account that owns the repo
    echo when the window asks. Then run this again.
    pause & exit /b 1
  )
)
pushd "%REPO_DIR%"
git config core.longpaths true
git sparse-checkout set studio tools
git fetch --depth 1 origin %BRANCH%
if errorlevel 1 (echo Could not reach GitHub. & popd & pause & exit /b 1)
git reset --hard FETCH_HEAD >nul
popd

echo.
echo === 3/5 Installing the renderer (a few minutes the first time) ===
pushd "%REPO_DIR%\studio"
call npm ci --no-audit --no-fund
if errorlevel 1 (echo npm install failed. & popd & pause & exit /b 1)

echo.
echo === 4/5 Downloading the render browser ===
call npx remotion browser ensure
if errorlevel 1 (echo Browser download failed. & popd & pause & exit /b 1)

echo.
echo === 5/5 Test frame ===
if not exist "%OUT_DIR%" mkdir "%OUT_DIR%"
call npx remotion still ep01 "%OUT_DIR%\setup_test.png" --frame=60
if errorlevel 1 (echo Test frame failed. Send Claude a screenshot of this window. & popd & pause & exit /b 1)
popd
echo.
echo ===================================================================================
echo  Setup done. A test frame was saved to output\setup_test.png
echo  Next: double-click 2_RENDER_ALL.bat
echo ===================================================================================
pause
exit /b 0

:need
where %1 >nul 2>&1 && goto :eof
echo Installing %2 ...
winget install -e --id %2 --accept-source-agreements --accept-package-agreements
goto :eof

:addpaths
set "PATH=%PATH%;%ProgramFiles%\Git\cmd;%ProgramFiles%\nodejs;%LOCALAPPDATA%\Microsoft\WinGet\Links"
goto :eof
