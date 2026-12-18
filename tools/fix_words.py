"""Fix caption tokens in an episode's words file (Whisper mishearings, split numbers).

  python3 -I tools/fix_words.py ep18 "no one=Nolan" "4+,000=4,000"

"a=b" replaces token a (punctuation kept) with b. "a+b=c" merges two consecutive tokens a, b into c.
"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ep, rules = sys.argv[1], sys.argv[2:]
path = os.path.join(ROOT, 'studio', 'src', 'episodes', f'{ep}.words.json')
words = json.load(open(path))
core = lambda t: re.sub(r'^[^\w$]+|[^\w%]+$', '', t)
for r in rules:
    src, dst = r.split('=', 1)
    parts = src.split('+') if '+' in src else src.split(' ')
    n, i = 0, 0
    while i <= len(words) - len(parts):
        seg = words[i:i + len(parts)]
        if [core(w['w']).lower() for w in seg] == [core(p).lower() for p in parts]:
            tail = re.search(r'[^\w%]*$', seg[-1]['w']).group(0)
            words[i:i + len(parts)] = [{**seg[0], 'w': dst + tail, 'e': seg[-1]['e']}]
            n += 1
        i += 1
    print(f'{r}: {n} fixed' if n else f'{r}: NOT FOUND')
json.dump(words, open(path, 'w'), indent=0)
