@echo off
REM Physics Nerd: download the meme SFX and green-screen packs (the cloud session cannot reach YouTube).
REM Needs yt-dlp and ffmpeg on PATH:  winget install yt-dlp.yt-dlp   and   winget install Gyan.FFmpeg
REM Output: memes_raw\sfx\*.wav and memes_raw\greenscreen\*.mp4. Upload the whole memes_raw folder to the
REM Physics Nerd Drive folder; Claude slices and keys them into studio/public/sfx and studio/public/memes.
cd /d "%~dp0"
if not exist memes_raw\sfx mkdir memes_raw\sfx
if not exist memes_raw\greenscreen mkdir memes_raw\greenscreen

REM ---- SFX: audio only, WAV ----
set A=yt-dlp -x --audio-format wav --no-playlist -o
%A% "memes_raw\sfx\pack_voximir.%%(ext)s"   "https://www.youtube.com/watch?v=nQstIbfauyo"
%A% "memes_raw\sfx\pack_thinkmedia.%%(ext)s" "https://www.youtube.com/watch?v=a9P_j1gMXBo"
%A% "memes_raw\sfx\pack_reregy.%%(ext)s"    "https://www.youtube.com/watch?v=R2v8AcMg7j8"
%A% "memes_raw\sfx\pack_jis.%%(ext)s"       "https://www.youtube.com/watch?v=u21O25aFKzE"
%A% "memes_raw\sfx\vine_boom.%%(ext)s"      "https://www.youtube.com/watch?v=9rR97fbJpeA"
%A% "memes_raw\sfx\metal_pipe.%%(ext)s"     "https://www.youtube.com/watch?v=iDLmYZ5HqgM"
%A% "memes_raw\sfx\xp_shutdown.%%(ext)s"    "https://www.youtube.com/watch?v=A8wK-vhuWog"
%A% "memes_raw\sfx\xp_error.%%(ext)s"       "https://www.youtube.com/watch?v=kBNOZdXwzdg"

REM ---- Green screens: best MP4 up to 1080p, with audio ----
set V=yt-dlp -f "bv*[height<=1080][ext=mp4]+ba[ext=m4a]/b[ext=mp4]/b" --merge-output-format mp4 --no-playlist -o
%V% "memes_raw\greenscreen\pack50_yadro.%%(ext)s"     "https://www.youtube.com/watch?v=U_C6wn4bpbI"
%V% "memes_raw\greenscreen\nick_young.%%(ext)s"       "https://www.youtube.com/watch?v=_7npDKgkBsM"
%V% "memes_raw\greenscreen\math_lady.%%(ext)s"        "https://www.youtube.com/watch?v=P7Gh1aL1K1s"
%V% "memes_raw\greenscreen\disintegrating.%%(ext)s"   "https://www.youtube.com/watch?v=JiEV4nKj41Q"
%V% "memes_raw\greenscreen\loading_lag.%%(ext)s"      "https://www.youtube.com/watch?v=SKPKkvs0Xe4"
%V% "memes_raw\greenscreen\laughing_dog.%%(ext)s"     "https://www.youtube.com/watch?v=JiNh-go3YCs"

echo.
echo Done. Upload the memes_raw folder to Google Drive (Physics Nerd folder) and tell Claude.
pause
