# Rompe ciclos de clave (AB AB AB, ABC ABC ABC, ABCD x3) cambiando de lugar la correcta. Uso: python3 scripts/fix-key-cycles.py archivo.ts
import re, sys
STR = r'"(?:[^"\\]|\\.)*"'
PAT = re.compile(r'q\("(?P<id>[^"]+)", (?P<prompt>undefined|' + STR + r'), \[(?P<opts>(?:' + STR + r'(?:, )?)+)\], "(?P<ans>[ABCD])"')
NUMW = {"one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen","twenty","thirty","forty","fifty","sixty","hundred"}
def fixed(prompt, opts):
    if "Look at the graphic" in prompt: return True
    t=[o[1:-1] for o in opts]
    if all(re.search(r'\d', x) for x in t): return True
    if all(x.split()[0].lower() in NUMW for x in t): return True
    return False
def bad(key):
    for k in (2,3,4):
        for i in range(len(key)-3*k+1):
            c=key[i:i+k]
            if len(set(c))==k and key[i:i+3*k]==c*3: return (i,k)
    if re.search(r'(.)\1{4,}', key): return (re.search(r'(.)\1{4,}', key).start(),5)
    return None
for path in sys.argv[1:]:
    src=open(path).read()
    ms=list(PAT.finditer(src))
    items=[dict(m=m, opts=re.findall(STR,m.group('opts')), ans=m.group('ans'), prompt=m.group('prompt')) for m in ms]
    key=lambda: "".join(x['ans'] for x in items)
    print(path, len(items), key())
    guard=0
    while (b:=bad(key())) and guard<50:
        guard+=1
        i,k=b
        done=False
        for j in range(i+3*k-1, i-1, -1):  # prefer changing later items in window
            it=items[j]
            if fixed(it['prompt'], it['opts']): continue
            n=len(it['opts'])
            for t in "ABCD"[:n]:
                if t==it['ans']: continue
                old=it['ans']; it['ans']=t
                kk=key()
                nb=bad(kk)
                if not nb or nb[0]>i+3*k:  # window fixed and no earlier issue
                    a=ord(old)-65; c=ord(t)-65
                    it['opts'][a], it['opts'][c] = it['opts'][c], it['opts'][a]
                    done=True; break
                it['ans']=old
            if done: break
        if not done: print("could not fix at", i); break
    out=[]; last=0
    for it in items:
        m=it['m']
        out.append(src[last:m.start()])
        out.append(f'q("{m.group("id")}", {it["prompt"]}, [{", ".join(it["opts"])}], "{it["ans"]}"')
        last=m.end()
    out.append(src[last:])
    open(path,'w').write("".join(out))
    print(" ->", key())
