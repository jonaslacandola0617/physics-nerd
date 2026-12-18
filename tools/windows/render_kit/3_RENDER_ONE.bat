@echo off
setlocal
REM ===================================================================================
REM  Physics Nerd render kit: RENDER ONE episode (renders it again even if it exists).
REM ===================================================================================
title Physics Nerd: render one episode
set /p N=Which episode number? (for example 7):
if "%N%"=="" exit /b 0
set N=%N: =%
if %N% LSS 10 set N=0%N%
set N=%N:~-2%
set FORCE=1
call "%~dp0_render.bat" ep%N%
pause
