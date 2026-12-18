@echo off
REM ===================================================================================
REM  Physics Nerd render kit, step 2 of 2: RENDER ALL (EP01 to EP35).
REM  Double-click it. It first downloads the latest episode files, then renders every
REM  episode that is not in the "output" folder yet. You can close it any time and
REM  double-click again later: it continues where it stopped.
REM  Tip: plug the laptop in and keep it awake (it takes a few hours for all 35).
REM ===================================================================================
title Physics Nerd: rendering all episodes
call "%~dp0_settings.bat"
call "%~dp0_render.bat" %ALL_EPISODES%
pause
