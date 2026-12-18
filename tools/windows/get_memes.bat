@echo off
setlocal EnableDelayedExpansion
REM Physics Nerd: download the meme SFX and green-screen packs (the cloud session cannot reach YouTube).
REM
REM One-time setup (Command Prompt):
REM   winget install yt-dlp.yt-dlp
REM   winget install Gyan.FFmpeg
REM   winget install DenoLand.Deno      <- YouTube now needs a JavaScript runtime; without it long videos fail
REM Then close and reopen the window so PATH updates, and double-click this file.
REM
REM Output: memes_raw\sfx\*.wav and memes_raw\greenscreen\*.mp4. Files you already have are skipped.
REM memes_raw\found.txt lists which YouTube video each searched meme came from.
REM Every error goes to memes_raw\download_log.txt; the end of the run lists what is still missing.
REM If the log says "Sign in to confirm you're not a bot": open YouTube in Chrome once, close Chrome, and set
REM   set COOKIES=--cookies-from-browser chrome
REM below (remove the REM), then run again.
cd /d "%~dp0"
if not exist memes_raw\sfx mkdir memes_raw\sfx
if not exist memes_raw\greenscreen mkdir memes_raw\greenscreen
set LOG=memes_raw\download_log.txt
set COOKIES=
REM set COOKIES=--cookies-from-browser chrome
echo ==== %date% %time% ==== >> %LOG%

where yt-dlp >nul 2>&1 || (echo yt-dlp is not installed. See the top of this file. & pause & exit /b 1)
where ffmpeg >nul 2>&1 || (echo ffmpeg is not installed. See the top of this file. & pause & exit /b 1)
where deno >nul 2>&1 || echo WARNING: Deno is not installed; long YouTube videos may fail. winget install DenoLand.Deno

echo Updating yt-dlp (old versions break on YouTube)...
yt-dlp -U >> %LOG% 2>&1
winget upgrade --id yt-dlp.yt-dlp --silent >> %LOG% 2>&1

set COMMON=--no-playlist --retries 15 --fragment-retries 15 --extractor-retries 5 --sleep-requests 1 --concurrent-fragments 1 %COOKIES%
set MISSING=

REM ---- SFX: audio only, WAV ----
call :audio pack_voximir    "https://www.youtube.com/watch?v=nQstIbfauyo"
call :audio pack_thinkmedia "https://www.youtube.com/watch?v=a9P_j1gMXBo"
rem pack_reregy (R2v8AcMg7j8) was made private on YouTube; skipped.
call :audio pack_jis        "https://www.youtube.com/watch?v=u21O25aFKzE"
call :audio vine_boom       "https://www.youtube.com/watch?v=9rR97fbJpeA"
call :audio metal_pipe      "https://www.youtube.com/watch?v=iDLmYZ5HqgM"
call :audio xp_shutdown     "https://www.youtube.com/watch?v=A8wK-vhuWog"
call :audio xp_error        "https://www.youtube.com/watch?v=kBNOZdXwzdg"

REM ---- Green screens: up to 1080p, MP4 with audio ----
call :video pack50_yadro    "https://www.youtube.com/watch?v=U_C6wn4bpbI"
call :video nick_young      "https://www.youtube.com/watch?v=_7npDKgkBsM"
call :video math_lady       "https://www.youtube.com/watch?v=P7Gh1aL1K1s"
call :video disintegrating  "https://www.youtube.com/watch?v=JiEV4nKj41Q"
call :video loading_lag     "https://www.youtube.com/watch?v=SKPKkvs0Xe4"
call :video laughing_dog    "https://www.youtube.com/watch?v=JiNh-go3YCs"

REM ---- Scene Mechanics style reactions (added 2026-12-18). Found by YouTube search, so no URLs needed.
REM      Each takes the top result under 2 minutes. If one is wrong, tell Claude and it will change the search words.
call :search speed_shocked      "ishowspeed shocked green screen"
call :search speed_laughing     "ishowspeed laughing green screen"
call :search kai_shocked        "kai cenat shocked green screen"
call :search kai_laughing       "kai cenat laughing green screen"
call :search streamer_covermouth "streamer covers mouth shocked green screen"
call :search flight_wait        "flightreacts wait what green screen"
call :search drake_no_yes       "drake hotline bling meme green screen"
call :search squidgame_scream   "squid game crowd screaming meme"
call :search scott_please_no    "michael scott no god please no green screen"
call :search tom_pancake        "tom and jerry flattened pancake meme"
call :search hart_who           "kevin hart who meme green screen"
call :search rock_eyebrow       "the rock eyebrow raise green screen"
call :search mrbean_stare       "mr bean staring meme green screen"
call :search cena_cant_see      "john cena you can't see me green screen"
call :search family_vin         "vin diesel family meme"
call :search okay_guy           "okay meme guy smiling green screen"
call :search speed_funeral      "coffin dance meme green screen"
call :search bruh_reaction      "bruh sound effect green screen reaction"
call :search hmm_think          "black guy thinking meme green screen"
call :search wow_owen           "owen wilson wow green screen"
REM Second round (2026-12-18): the first searches for these found the wrong clip or a duplicate.
call :search kai_cenat_shocked2  "kai cenat shocked face green screen template"
call :search kai_cenat_laugh2    "kai cenat laughing hard green screen template"
call :search speed_scream2       "ishowspeed screaming loud green screen template"
call :search speed_bark2         "ishowspeed barking green screen"
call :search shaq_shimmy2        "shaq shimmy meme green screen"
call :search drake_hotline2      "drake hotline bling yes no meme template video"
call :search speed_wait_what2    "ishowspeed wait what reaction green screen"

echo.
if defined MISSING (
  echo STILL MISSING:!MISSING!
  echo Open memes_raw\download_log.txt and send Claude the lines that start with ERROR.
) else (
  echo All files downloaded.
)
echo Upload the memes_raw folder to Google Drive (Physics Nerd folder) and tell Claude.
pause
exit /b 0

:search
if exist "memes_raw\greenscreen\%~1.mp4" (echo have %~1.mp4 & exit /b 0)
echo Searching %~1 ...
echo ---- %~1 search: %~2 >> %LOG%
yt-dlp %COMMON% --match-filter "duration < 120" --max-downloads 1 -f "bv*[height<=1080]+ba/b[height<=1080]/b" -S "ext:mp4:m4a" --merge-output-format mp4 --print-to-file "%~1  %%(webpage_url)s  %%(title)s" memes_raw\found.txt -o "memes_raw\greenscreen\%~1.%%(ext)s" "ytsearch5:%~2" >> %LOG% 2>&1
if exist "memes_raw\greenscreen\%~1.mp4" (echo   ok) else (echo   FAILED, see log & set MISSING=!MISSING! %~1)
exit /b 0

:audio
if exist "memes_raw\sfx\%~1.wav" (echo have %~1.wav & exit /b 0)
echo Downloading %~1 ...
echo ---- %~1 %~2 >> %LOG%
yt-dlp %COMMON% -x --audio-format wav -o "memes_raw\sfx\%~1.%%(ext)s" "%~2" >> %LOG% 2>&1
if exist "memes_raw\sfx\%~1.wav" (echo   ok) else (echo   FAILED, see log & set MISSING=!MISSING! %~1)
exit /b 0

:video
if exist "memes_raw\greenscreen\%~1.mp4" (echo have %~1.mp4 & exit /b 0)
echo Downloading %~1 ...
echo ---- %~1 %~2 >> %LOG%
yt-dlp %COMMON% -f "bv*[height<=1080]+ba/b[height<=1080]/b" -S "ext:mp4:m4a" --merge-output-format mp4 -o "memes_raw\greenscreen\%~1.%%(ext)s" "%~2" >> %LOG% 2>&1
if exist "memes_raw\greenscreen\%~1.mp4" (echo   ok) else (echo   FAILED, see log & set MISSING=!MISSING! %~1)
exit /b 0
