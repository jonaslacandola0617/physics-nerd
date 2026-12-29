import re,sys
for n in sys.argv[1:]:
    t=0;F=[]
    for l in open(f'studio/src/episodes/ep{n}v4.ts'):
        if '{kind:' in l:
            m=re.search(r"kind: '(\w+)'",l)
            start=t
            t+= round((float(re.search(r'to: ([\d.]+)',l)[1])-float(re.search(r'from: ([\d.]+)',l)[1]) if m[1]=='vo' else float(re.search(r'dur: ([\d.]+)',l)[1]))*30)
        if "type: 'meme'" in l:
            a=float(re.search(r' at: ([\d.]+)',l)[1]);d=float(re.search(r' dur: ([\d.]+)',l)[1]);F.append(start+round((a+d*.6)*30))
    print(f'ep{n}v4:'+','.join(map(str,F)),end=' ')
