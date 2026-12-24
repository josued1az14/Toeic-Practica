# OBSOLETO (dic 2026): evitaba repetir la letra anterior y eso daba una pista. Usa scripts/natural-key.py. Uso: python3 scripts/rebalance-key.py archivo.ts
import re, random, sys
STR = r'"(?:[^"\\]|\\.)*"'
PAT = re.compile(r'q\("(?P<id>[^"]+)", (?P<prompt>undefined|' + STR + r'), \[(?P<opts>(?:' + STR + r'(?:, )?)+)\], "(?P<ans>[ABCD])"')
NUMW = {"one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen","twenty","thirty","forty","fifty","sixty","hundred"}
def fixed(prompt, opts):
    if "Look at the graphic" in prompt: return True
    texts = [o[1:-1] for o in opts]
    if all(re.search(r'\d', t) for t in texts): return True
    if all(t.split()[0].lower() in NUMW for t in texts): return True
    return False
def run(path, seed):
    src = open(path).read()
    rnd = random.Random(seed)
    counts = {}
    hist = []
    def repl(m):
        opts = re.findall(STR, m.group('opts'))
        n = len(opts); letters = "ABCD"[:n]
        ans = "ABCD".index(m.group('ans'))
        if fixed(m.group('prompt'), opts):
            hist.append(m.group('ans')); return m.group(0)
        c = {l: counts.get((n,l),0) for l in letters}
        cand = [l for l in letters if not hist or l != hist[-1]]
        low = min(c[l] for l in cand)
        pick = rnd.choice([l for l in cand if c[l] == low])
        counts[(n,pick)] = counts.get((n,pick),0)+1
        hist.append(pick)
        t = "ABCD".index(pick)
        correct = opts.pop(ans)
        opts.insert(t, correct)
        return f'q("{m.group("id")}", {m.group("prompt")}, [{", ".join(opts)}], "{pick}"'
    out = PAT.sub(repl, src)
    open(path, 'w').write(out)
    print(path, "".join(hist))
for i, p in enumerate(sys.argv[1:]):
    run(p, sum(map(ord, p)) * 7919 + i)
