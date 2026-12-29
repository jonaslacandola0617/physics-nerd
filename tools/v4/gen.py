import re,os,json,subprocess
R='/home/user/physics-nerd/';S='/tmp/claude-0/s/086503278608/scratchpad/v4/'
src=open(R+'episodes/SCRIPTS_V4.md').read()
scr={}
for b in re.split(r'\n(?=## EP)',src)[1:]:
    h=b.split('\n')[0]; n=int(re.match(r'## EP(\d+)',h)[1]); scr[n]=(h[3:],[l for l in b.split('\n')[1:] if l[:2] in('> ','- ')])
plan={};cur=None
for l in open(S+'plan.txt'):
    l=l.rstrip('\n')
    if l.startswith('# '): cur=int(l[2:]); plan[cur]=([],[])
    elif l.startswith('! '): plan[cur][1].append(l[2:])
    elif l: plan[cur][0].append(l)
assert list(plan)==list(scr),(list(plan),list(scr))
dur={}
def D(n,c):
    if (n,c) not in dur:
        p=f'{R}studio/public/ep{n}/clips/{c}.mp4'; assert os.path.exists(p),p
        e=subprocess.run(['ffmpeg','-hide_banner','-i',p],capture_output=True,text=True).stderr; dur[n,c]=float(re.search(r'Duration: 00:00:([\d.]+)',e)[1])
    return dur[n,c]
strip=lambda t: re.sub(r'\s+',' ',re.sub(r'\(picture:.*?\)|\[.*?\]','',t)).strip()
bad=[];out=[];js=[];summ=[];chars=0;new={}
for n,(h,lines) in scr.items():
    P,notes=plan[n]
    if len(P)!=len(lines) or any(p[0]!=l[0] for p,l in zip(P,lines)): bad.append((n,'line count',len(P),len(lines))); continue
    t=0;vis=0;ph=0;tv=0;rows=[];jb=[];tts=[]
    for i,(p,l) in enumerate(zip(P,lines),1):
        a,_,v=p[2:].partition('|'); shots=[]
        for s in a.split(';'):
            m=re.fullmatch(r'\s*(\S+) ([\d.]+)-([\d.]+)\s*',s); c,x,y=m[1],float(m[2]),float(m[3])
            if y>D(n,c)+.06 or y<=x: bad.append((n,i,c,'range',x,y,D(n,c)))
            shots.append((c,x,y))
        got=sum(y-x for _,x,y in shots)
        if l[0]=='>':
            t+=got; rows.append((i,'FILM',f'{got:.1f}',shots,'movie sound, nothing on top',l[2:])); jb.append(dict(kind='play',shots=shots,cue=l[2:])); vis+=0
            continue
        txt=strip(l[2:]); w=len(re.findall(r"[\w']+",txt)); est=w/2.5+.3; t+=est; tv+=est
        raw=re.sub(r'\s*\(picture:.*?\)','',l[2:]).strip(); tts.append(raw); chars+=len(raw)
        rate=got/est
        if rate<.5: bad.append((n,i,'too little film',round(got,1),round(est,1)))
        vs=[x.strip() for x in v.split(' ; ') if x.strip()]; vis+=len(shots)+sum(not x.startswith('zoom') for x in vs)
        for x in vs:
            m=re.search(r' @(\S+)$',x)
            if m and m[1].lower().strip("'") not in [q.lower() for q in re.findall(r"[\w']+",txt)]: bad.append((n,i,'word not in line',m[1],txt))
            if x.startswith('photo '):
                ph+=1; f=re.search(r'(ep\d\d/)?([\w-]+\.jpg)',x)
                if f:
                    q=f'{R}studio/public/'+((f[1] or f'ep{n}/'))+'assets/'+f[2]
                    if not os.path.exists(q): bad.append((n,i,'no photo',f[0]))
            if x.startswith('new:'): ph+=1; new.setdefault(n,[]).append(re.sub(r' @\S+$','',x[4:]))
        rows.append((i,'VOICE',f'~{est:.1f}',shots,'; '.join(re.sub(r' @(\S+)$',r' on "\1"',x) for x in vs),txt)); jb.append(dict(kind='vo',est=round(est,1),rate=round(min(1,rate),2),shots=shots,visuals=vs,voice=raw,caption=txt))
    if tv/max(1,vis)>5: bad.append((n,'sparse',tv,vis))
    nr=len(new.get(n,[])); summ.append((n,h,t,vis,tv/vis,ph,nr))
    out.append(f'\n## {h}\n\nAbout {t:.0f} s. Something new every {tv/vis:.1f} s of narration. Photos: {ph}, of which {nr} still to find.\n')
    out.append('| # | Type | Sec | Film (clip, from-to in seconds) | On screen | Line |\n|---|---|---|---|---|---|')
    for i,k,d,sh,v,x in rows: out.append(f"| {i} | {k} | {d} | {'<br>'.join(f'`{c}` {a:g}-{b:g}' for c,a,b in sh)} | {v.replace('|','/')} | {x} |")
    out.append('\n**Notes**\n'+'\n'.join('- '+x for x in notes))
    if nr: out.append('\n**Photos to find:** '+', '.join(new[n]))
    js.append(dict(ep=n,beats=jb,notes=notes,photosToFind=new.get(n,[])))
print('PROBLEMS',len(bad)); [print(' ',b) for b in bad]
print('tts chars',chars,'new photos',sum(map(len,new.values())))
for s in summ: print(f'EP{s[0]} {s[2]:.0f}s visuals {s[3]} every {s[4]:.1f}s photos {s[5]} new {s[6]}')
json.dump(dict(out=out,js=js,summ=summ,chars=chars),open(S+'gen.json','w'))
