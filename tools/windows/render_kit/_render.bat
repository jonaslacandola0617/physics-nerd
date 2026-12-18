@echo off
setlocal EnableDelayedExpansion
REM Renders the episodes given as arguments (ep01 ep02 ...). Called by 2_RENDER_ALL.bat and 3_RENDER_ONE.bat.
REM Finished episodes are skipped unless FORCE=1. Output: output\epNN.mp4 (mastered to -14 LUFS).
call "%~dp0_settings.bat"
if not exist "%REPO_DIR%\studio\node_modules" (
  echo Setup has not run yet. Double-click 1_SETUP.bat first.
  exit /b 1
)
if not exist "%OUT_DIR%" mkdir "%OUT_DIR%"
set LOG=%OUT_DIR%\render_log.txt

echo === Getting the latest version of the episodes ===
pushd "%REPO_DIR%"
git fetch --depth 1 origin %BRANCH%
if errorlevel 1 (
  echo Could not reach GitHub; rendering the version already downloaded.
) else (
  git reset --hard FETCH_HEAD >nul
)
popd
pushd "%REPO_DIR%\studio"

set DONE=0
set SKIPPED=0
set FAILED=
for %%e in (%*) do call :one %%e
popd
echo.
echo ===================================================================================
echo  Rendered: %DONE%   Already done (skipped): %SKIPPED%
if defined FAILED (
  echo  FAILED:%FAILED%
  echo  See output\render_log.txt, and send Claude the end of that file.
) else (
  echo  All good. Videos are in the "output" folder next to these files.
)
echo ===================================================================================
exit /b 0

:one
set EP=%1
if exist "%OUT_DIR%\%EP%.mp4" if not "%FORCE%"=="1" (
  echo %EP%: already rendered, skipping. ^(Delete output\%EP%.mp4 to render it again.^)
  set /a SKIPPED+=1
  goto :eof
)
echo.
echo ---- %EP%: rendering ^(%time%^) ----
echo ==== %date% %time% %EP% ==== >> "%LOG%"
if exist "%OUT_DIR%\%EP%.part.mp4" del "%OUT_DIR%\%EP%.part.mp4"
call npx remotion render %EP% "%OUT_DIR%\%EP%.part.mp4" --crf 20 --log=warn >> "%LOG%" 2>&1
if errorlevel 1 (
  echo %EP%: RENDER FAILED
  set FAILED=!FAILED! %EP%
  goto :eof
)
echo ---- %EP%: mastering audio ----
node "%REPO_DIR%\tools\master_audio.mjs" "%OUT_DIR%\%EP%.part.mp4" >> "%LOG%" 2>&1
if errorlevel 1 (
  echo %EP%: AUDIO MASTERING FAILED
  set FAILED=!FAILED! %EP%
  goto :eof
)
move /y "%OUT_DIR%\%EP%.part.mp4" "%OUT_DIR%\%EP%.mp4" >nul
echo %EP%: done -^> output\%EP%.mp4
set /a DONE+=1
goto :eof
