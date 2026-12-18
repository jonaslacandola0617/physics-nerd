PHYSICS NERD: RENDER EP01 TO EP35 ON YOUR PC
============================================

What you need: a Windows 10/11 PC, internet, about 6 GB of free disk, and the GitHub account
that owns the physics-nerd repo. Rendering all 35 takes a few hours; it can be stopped and resumed.

STEP 1. Put this folder somewhere simple
   Unzip "render_kit" to a short path, for example  C:\PhysicsNerd\
   (Avoid OneDrive-synced folders like Desktop or Documents if OneDrive is on: the project is big.)

STEP 2. Double-click 1_SETUP.bat   (once)
   - It installs Git, Node.js and FFmpeg if they are missing (Windows may ask "allow changes?": click Yes).
   - If it says "Close this window and double-click 1_SETUP.bat again", do exactly that.
     Windows only sees newly installed tools in a new window.
   - It downloads the project into a "physics-nerd" folder next to it. The first time, a GitHub
     sign-in window opens: sign in with the account that owns the repo and click Authorize.
   - It installs the renderer, downloads its browser, and renders one test frame.
   - It ends with "Setup done". You can open output\setup_test.png to see the test frame.

STEP 3. Double-click 2_RENDER_ALL.bat
   - It downloads the latest episode files first, then renders EP01 to EP35 one by one.
   - Each finished video appears in the "output" folder as ep01.mp4, ep02.mp4, ...
     The audio is already mastered for YouTube (-14 LUFS).
   - You can close the window any time. Double-click it again later and it continues with the
     episodes that are not done yet.
   - Keep the PC plugged in and set it to not sleep while it renders
     (Settings > System > Power > Screen and sleep > Never).

STEP 4. Upload
   Take the videos from the "output" folder.

OTHER BUTTONS
   3_RENDER_ONE.bat   Renders a single episode again (type the number, e.g. 7). Use it after
                      Claude fixes an episode.

IF SOMETHING FAILS
   - The window says which episode failed. Open output\render_log.txt, scroll to the bottom and
     send Claude a screenshot or the last 30 lines.
   - After a project update, if renders suddenly fail, run 1_SETUP.bat again (it is safe to repeat).
   - "winget is missing": open Microsoft Store, search "App Installer", click Update.
   - Very slow renders: close Chrome and games while rendering.

FILES IN THIS FOLDER
   1_SETUP.bat, 2_RENDER_ALL.bat, 3_RENDER_ONE.bat   the buttons
   _settings.bat, _render.bat                        used by the buttons, do not double-click
   physics-nerd\                                     the project (created by setup)
   output\                                           your finished videos (created by setup)
