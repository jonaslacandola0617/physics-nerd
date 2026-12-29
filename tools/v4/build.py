"""plan.txt + ElevenLabs word times -> studio/src/episodes/epNNv4.ts"""
import re,json,os,subprocess,sys,numpy as np
R='/home/user/physics-nerd/';S='/tmp/claude-0/s/086503278608/scratchpad/v4/';PUB=R+'studio/public/'
exec(open(S+'gen.py').read().split("strip=lambda")[0])   # plan, scr, D()
W=json.load(open(S+'words_fix.json'))
AR=json.load(open(S+'arrows.json')) if os.path.exists(S+'arrows.json') else {}
TITLE={}
for n in scr:
    t=open(f'{R}studio/src/episodes/ep{n}.ts').read(); TITLE[n]=re.search(r"title: (\[.*?\]),\n",t)[1]
FILMS={k:v for k,v in (('34/01-stroll','01-stroll_v4'),('35/03-zippo','03-zippo_v4'),('20/06-drain','06-drain_v4'),('25/05-harpoon','05-harpoon_v4'),('34/02-poke','02-poke_v4'),('34/05-snap','05-snap_v4'))}
NUMW=set('two four seven eight nine twelve eighteen thirteen twenty thirty thirty-five fifty forty fourty sixty hundred thousand thousands hundreds million billion three'.split())
q=lambda s:json.dumps(s,ensure_ascii=False)
def level(n):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{PUB}ep{n}/vo_v4.wav','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
    h=160; return np.array([20*np.log10(np.sqrt((x[i:i+h]**2).mean()+1e-12)) for i in range(0,len(x)-h,h)]),len(x)/16000
def quiet(db,a,b):
    i,j=max(0,int(a*100)),max(int(a*100)+1,int(b*100)); seg=np.array([db[max(0,k-4):k+5].max() for k in range(i,min(j,len(db)))])
    m=seg.min(); k=[t for t in range(len(seg)) if seg[t]<=max(m+1.5,-60)]; return (i+k[len(k)//2])/100,m
def rms(f,a=None,b=None):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
    if a is not None: x=x[int(a*16000):int(b*16000)]
    return 20*np.log10(np.sqrt((x**2).mean()+1e-12))
VR=-17.0
def film(n,c,x,y,k):
    # one short copy per film moment, its own sound brought to within -4..+3 dB of the voice (gain + peak limiter only)
    src=f'{PUB}ep{n}/clips/{c}.mp4'; out=f'{PUB}ep{n}/clips/film{k}_v4.mp4'; r0=rms(src,x,y)-VR; g=0 if r0<-60 else min(max(r0,-4),3)-r0
    if r0>-60:
        for _ in range(4):
            af=f'atrim={x}:{y+.08},asetpts=PTS-STARTPTS,volume={g:.2f}dB,alimiter=limit=0.8:level=disabled,afade=t=in:d=0.02'
            subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-af',af,'-vn','-ar','48000','-c:a','pcm_s16le',S+f'f{n}.wav'],check=True)
            e=min(max(r0,-4),3)-(rms(S+f'f{n}.wav')-VR)
            if abs(e)<.5 or abs(g)>26: break
            g+=e
    else: subprocess.run(['ffmpeg','-v','error','-y','-f','lavfi','-i','anullsrc=r=48000:cl=stereo','-t',str(y-x+.08),S+f'f{n}.wav'],check=True)
    subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-i',S+f'f{n}.wav','-map','0:v','-map','1:a','-vf',f'trim={x}:{y+.08},setpts=PTS-STARTPTS','-c:v','libx264','-crf','18','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','256k',out],check=True)
    return round(float(r0)),round(float(rms(out)-VR)),round(float(g))
report=[];arrows=[];table=[]
only=[int(x) for x in sys.argv[1:]] or list(scr)
for n in only:
    lines=scr[n][1];P,_=plan[n];db,vl=level(n)
    w=[dict(t=x['text'],s=x['start'],e=x['end']) for x in W[str(n)] if not re.fullmatch(r'\[.*|.*\]',x['text'])]
    cap=[];
    for x in w: cap.append(dict(w=re.sub(r'(\.\.\.|[,.])$','',x['t']).replace('“','"'),s=round(x['s'],3),e=round(min(x['e'],vl),3)))
    # line spans
    i=0;span=[]
    for l in lines:
        if l[0]=='>': span.append(None); continue
        k=len(re.sub(r'\s+',' ',re.sub(r'\(picture:.*?\)|\[.*?\]','',l[2:])).split()); span.append([i,i+k]); i+=k
    vo=[x for x in span if x]; edge=[0.0]
    for a,b in zip(vo,vo[1:]): t,m=quiet(db,w[a[1]-1]['s']+.12,w[b[0]]['s']); edge.append(round(t,2)); (m>-42 and report.append((n,'loud split',t,round(float(m)))))
    edge.append(round(min(vl,w[-1]['e']+.45),2))
    beats=[];vi=0;T=0;ext=0;gaps=[];last=0
    for li,(p,l) in enumerate(zip(P,lines),1):
        a,_,v=p[2:].partition('|'); sp=re.findall(r'(\S+) ([\d.]+)-([\d.]+)(?:@(\S+))?',a); shots=[(m[0],float(m[1]),float(m[2])) for m in sp]; force=[m[3] for m in sp]
        F=lambda c: f"ep{n}/clips/{FILMS.get(f'{n}/{c}',c)}.mp4"
        if l[0]=='>':
            c,x,y=shots[0]; nf=nf+1 if li>1 else 1
            FX={1:"{type: 'sfx', name: 'whoosh', at: 0, volume: 1}, {type: 'sfx', name: 'boom', at: 0.45, volume: 0.9}",2:"{type: 'sfx', name: 'whoosh', at: 0.1, volume: 0.9}, {type: 'sfx', name: 'pop', at: 0.9, volume: 0.9}",3:"{type: 'sfx', name: 'boom', at: 0.1, volume: 1}, {type: 'sfx', name: 'whoosh', at: 0.6, volume: 0.9}, {type: 'sfx', name: 'metal_pipe', at: 1.2, volume: 0.5}"}
            o='' if n!=34 else ', overlays: ['+FX[nf]+']'; lev=film(n,FILMS.get(f'{n}/{c}',c),x,y,nf); table.append((n,nf,c,x,y)+lev)
            beats.append(f"    // film moment\n    {{kind: 'play', dur: {y-x:g}, clip: {{file: 'ep{n}/clips/film{nf}_v4.mp4', start: 0, label: {q(f'{c} {x:g}-{y:g}: '+l[2:])}}}{o}}},"); T+=y-x; last=T; continue
        t0,t1=edge[vi],edge[vi+1]; ws=w[span[li-1][0]:span[li-1][1]]; vi+=1; d=t1-t0
        nmax=max(1,int(d/1.25)); shots=shots[:nmax]
        while True:
            tot=sum(y-x for _,x,y in shots); cuts=[t0];acc=0
            for c,x,y in shots[:-1]:
                acc+=(y-x)/tot*d; tt=t0+acc; cand=[z['s'] for z in ws if cuts[-1]+1.0<=z['s']<=t1-1.0]; cuts.append(round(min(cand,key=lambda z:abs(z-tt)),2) if cand else round(tt,2))
            for j in range(1,len(shots)):
                if force[j]: cuts[j]=round([z['s'] for z in ws if z['t']==force[j]][0]-.03,2)
            cuts.append(t1); break
        # overlays
        ov=[]
        for x in [z.strip() for z in v.split(' ; ') if z.strip()]:
            if x.startswith('zoom'): continue
            m=re.search(r' @(\S+)$',x); key=re.sub(r"[^a-z0-9']",'',m[1].lower()); hit=[z for z in ws if re.sub(r"[^a-z0-9']",'',z['t'].lower())==key] or [z for z in ws if re.sub(r"[^a-z0-9']",'',z['t'].lower()).startswith(key)]
            at=hit[0]['s']-t0; body=x[:m.start()]
            if body.startswith('photo') or body.startswith('new:'):
                f=re.search(r'(?:(ep\d\d)/)?([\w-]+\.jpg)',body); f=f"{f[1] or f'ep{n}'}/assets/{f[2]}"
                if not os.path.exists(PUB+f): report.append((n,'photo missing',f)); continue
                ov.append(dict(k='photo',at=max(0,at-.08),d=1.5,f=f,pr=3))
            elif body.startswith('num:'): ov.append(dict(k='num',at=at,d=1.6,t=re.search(r'"(.*)"',body)[1],pr=2))
            elif body.startswith('stamp:'): ov.append(dict(k='stamp',at=at,d=1.5,t=re.search(r'"(.*)"',body)[1],pr=2))
            elif body.startswith('arrow:'):
                aid=f'{n}/{li}/{m[1]}'; tt=t0+at; si=max(j for j in range(len(shots)) if cuts[j]<=tt+.02); c,x0,y0=shots[si]; al=cuts[si+1]-cuts[si]; rate=min(1,(y0-x0)/al)
                arrows.append(dict(id=aid,what=body[6:],clip=c,n=n,time=x0+(tt-cuts[si])*rate,word=m[1],left=round(cuts[si+1]-tt,2),rate=rate))
                co=AR.get(aid)
                if co: ov.append(dict(k='arrow',at=at,d=min(1.7,max(.9,cuts[si+1]-tt)),c=co,pr=1))
        ov.sort(key=lambda z:z['at']); keep=[]
        for o in ov:
            o['at']=min(o['at'],max(0,d-.95))
            if keep and o['at']<keep[-1]['at']+.75:
                if o['pr']>keep[-1]['pr']: keep.pop(); 
                else: 
                    if keep[-1]['at']+1.0+.8<=d: o['at']=keep[-1]['at']+1.0
                    else: report.append((n,li,'dropped, too close',o.get('t') or o.get('f') or 'arrow')); continue
            keep.append(o)
        for j,o in enumerate(keep):
            lim=(keep[j+1]['at'] if j+1<len(keep) else d)-.04; o['d']=round(min(o['d'],lim-o['at']),2)
        for j,(c,x,y) in enumerate(shots):
            al=cuts[j+1]-cuts[j]; have=D(n,c)-x-.05; span_=y-x; rate=1.0
            if span_<al: rate=min(1.0,max(span_,min(al,have) if have>span_ and False else span_)/al)
            if rate<.5: report.append((n,li,c,'slow',round(rate,2)))
            os_=[]
            for o in keep:
                g=t0+o['at']
                if not(cuts[j]-1e-6<=g<cuts[j+1]-1e-6): continue
                at=round(g-cuts[j],2)
                if o['k']=='photo': os_.append(f"{{type: 'meme', file: '{o['f']}', emoji: '', corner: 'inset', at: {at}, dur: {o['d']}}}")
                elif o['k']=='num': os_.append(f"{{type: 'pop', text: {q(o['t'])}, x: 50, y: 20, at: {at}, dur: {o['d']}, color: '#FFD60A'}}")
                elif o['k']=='stamp': os_.append(f"{{type: 'stamp', text: {q(o['t'])}, good: {'true' if re.search('ALLOW|WORKED|TOLD|HER',o['t']) else 'false'}, at: {at}, dur: {o['d']}}}")
                else:
                    c4=o['c']; os_.append(f"{{type: 'arrow', x1: {c4[0]}, y1: {c4[1]}, x2: {c4[2]}, y2: {c4[3]}, at: {at}, dur: {o['d']}"+(f", label: {q(c4[4])}" if len(c4)>4 else '')+"}")
                ext+=1; gt=T+g-t0; gaps.append((round(gt-last,1),li)); last=gt
            r=f", rate: {rate:.3f}" if rate<.995 else ''
            z=", zoom: 0.06" if al>2.2 else ''
            if j or True: gt=T+cuts[j]-t0; gaps.append((round(gt-last,1),li)) if gt>last else None; last=max(last,gt)
            line=' '.join(zz['t'] for zz in ws if cuts[j]-.05<=zz['s']<cuts[j+1]-.05)
            beats.append(f"    {{kind: 'vo', from: {cuts[j]:g}, to: {cuts[j+1]:g}, clip: {{file: '{F(c)}', start: {x:g}{r}{z}, label: {q(line)}}}"+(f", overlays: [\n      "+",\n      ".join(os_)+",\n    ]" if os_ else '')+"},")
        T+=d
    yl=sorted({re.sub(r'[^a-z0-9]','',x['t'].lower()) for x in w if re.sub(r'[^a-z]','',x['t'].lower()) in NUMW}); rd=sorted({re.sub(r'[^a-z0-9]','',x['t'].lower()) for x in w if len(re.sub(r'\W','',x['t']))>2 and re.sub(r'\W','',x['t']).isupper() and all(re.sub(r'\W','',z['t']).isupper() for z in w if re.sub(r'\W','',z['t']).lower()==re.sub(r'\W','',x['t']).lower())})
    json.dump(cap,open(f'{R}studio/src/episodes/ep{n}v4.words.json','w'),ensure_ascii=False)
    nl='\n'
    bed='' if n==34 else '  voBedDb: -20,\n'
    open(f'{R}studio/src/episodes/ep{n}v4.ts','w').write(f"""import {{Episode}} from '../template/types';
import words from './ep{n}v4.words.json';

// {scr[n][0]}: V4. Script episodes/SCRIPTS_V4.md, shot plan episodes/V4_EDIT_PLAN.md.
// Voice: Aaron (ElevenLabs), volume only, episodes/vo_aaron/. Word times come from ElevenLabs. Renders to renders/ep{n}_v4.mp4.
export const ep{n}v4: Episode = {{
  id: 'ep{n}v4',
  title: {TITLE[n]},
  voiceover: 'ep{n}/vo_v4.wav',
  words,
{bed}  emphasis: {{yellow: {q(yl)}, red: {q(rd)}}},
  beats: [
{nl.join(beats)}
  ],
}};
""")
    print(f'EP{n} {T:.1f}s beats {len(beats)} extras {ext} longest gap {max(gaps)}')
json.dump(arrows,open(S+'arrows_todo.json','w')); json.dump(table,open(S+f'table{"_".join(map(str,only))[:20]}.json','w'))
for r in table: print('FILM',*r)
print('REPORT',len(report)); [print('  ',*r) for r in report if 'photo missing' not in r]; print('photos missing',sum('photo missing' in r for r in report),'arrows',len(arrows),'placed',sum(a['id'] in AR for a in arrows))
