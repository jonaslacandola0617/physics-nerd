"""QA a finished render: one-frame glitches (a frame unlike both neighbours) and hard audio drops/jumps.

  python3 -I tools/scan_render.py renders/ep16.mp4
"""
import subprocess, numpy as np, sys
f=sys.argv[1]; W,H=96,170
raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-vf',f'scale={W}:{H},format=gray','-f','rawvideo','-'],capture_output=True).stdout
v=np.frombuffer(raw,np.uint8).reshape(-1,H,W).astype(float)
d=lambda a,b: np.abs(v[a]-v[b]).mean()
print('frames',len(v))
for n in range(1,len(v)-1):
    a,b,c=d(n-1,n),d(n,n+1),d(n-1,n+1)
    if a>8 and b>8 and c<0.5*min(a,b): print('glitch?',n,round(n/30,2),round(a,1),round(b,1),round(c,1))
# audio: per 10ms RMS, find sudden drops/jumps
raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout
x=np.frombuffer(raw,np.float32); hop=160
r=np.array([np.sqrt((x[i:i+hop]**2).mean()+1e-12) for i in range(0,len(x)-hop,hop)])
db=20*np.log10(r)
for i in range(1,len(db)):
    if db[i-1]-db[i]>18 and db[i-1]>-35: print('audio drop',round(i*0.01,2),round(db[i-1],1),'->',round(db[i],1))
    if db[i]-db[i-1]>20 and db[i]>-30: print('audio jump',round(i*0.01,2),round(db[i-1],1),'->',round(db[i],1))
