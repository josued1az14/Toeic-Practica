# Reordena la clave (A/B/C/D) con repeticiones naturales: cada letra al azar, como en el examen real.
# Antes se evitaba repetir la letra anterior, lo que daba una pista (revisión docente, dic 2026).
# Mueve la correcta con un intercambio de dos opciones y anota el cambio en src/data/key-migration.ts
# para que los errores guardados sigan señalando la opción que eligió el alumno.
# Uso: python3 scripts/natural-key.py archivo.ts [...]
import json, re, random, sys

STR = r'"(?:[^"\\]|\\.)*"'
PAT = re.compile(r'q\("(?P<id>[^"]+)", (?P<prompt>undefined|' + STR + r'), \[(?P<opts>(?:' + STR + r'(?:, )?)+)\], "(?P<ans>[ABCD])"')
NUMW = {"one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen","twenty","thirty","forty","fifty","sixty","hundred"}
MIG = "src/data/key-migration.ts"


def fixed(prompt, opts):
    """Opciones con un orden propio (cifras, horas, posiciones [1]–[4], gráficos): no se mueven."""
    if "Look at the graphic" in prompt:
        return True
    t = [o[1:-1] for o in opts]
    if all(re.search(r"\d", x) for x in t):
        return True
    if all(x.split()[0].lower() in NUMW for x in t):
        return True
    return False


def ok(key, groups):
    # Sin ciclos AB AB AB / ABC×3 / ABCD×3 ni más de 3 iguales seguidas (EV-05 pide < 5; dejamos margen)
    for k in (2, 3, 4):
        for i in range(len(key) - 3 * k + 1):
            c = key[i:i + k]
            if len(set(c)) == k and key[i:i + 3 * k] == c * 3:
                return False
    if re.search(r"(.)\1{3,}", key):
        return False
    # Por grupo (mismo número de opciones): repeticiones cerca de 1/n y letras repartidas
    for n, idx in groups.items():
        if len(idx) < 12:
            continue
        seq = [key[i] for i in idx]
        pairs = [(a, b) for a, b in zip(idx, idx[1:]) if b == a + 1]
        if len(pairs) >= 10:
            same = sum(key[a] == key[b] for a, b in pairs) / len(pairs)
            if not (0.7 / n <= same <= 1.35 / n):
                return False
        mean = len(seq) / n
        for l in "ABCD"[:n]:
            if abs(seq.count(l) - mean) > max(2, 0.2 * mean):
                return False
    return True


def run(path, migration):
    src = open(path, encoding="utf-8").read()
    ms = list(PAT.finditer(src))
    items = []
    for m in ms:
        opts = re.findall(STR, m.group("opts"))
        items.append(dict(m=m, opts=opts, n=len(opts), ans=m.group("ans"), fixed=fixed(m.group("prompt"), opts)))
    groups = {}
    for i, it in enumerate(items):
        groups.setdefault(it["n"], []).append(i)
    rnd = random.Random(sum(map(ord, path)) * 104729)
    for _ in range(200000):
        key = "".join(it["ans"] if it["fixed"] else rnd.choice("ABCD"[:it["n"]]) for it in items)
        if ok(key, groups):
            break
    else:
        sys.exit(f"{path}: no encontré una clave válida")

    out, last = [], 0
    for it, new in zip(items, key):
        m = it["m"]
        out.append(src[last:m.start()])
        last = m.end()
        old = it["ans"]
        if new == old:
            out.append(m.group(0))
            continue
        opts = list(it["opts"])
        a, b = "ABCD".index(old), "ABCD".index(new)
        opts[a], opts[b] = opts[b], opts[a]
        migration[m.group("id")] = "".join(new if x == old else old if x == new else x for x in migration.get(m.group("id"), "ABCD"))
        out.append(f'q("{m.group("id")}", {m.group("prompt")}, [{", ".join(opts)}], "{new}"')
    out.append(src[last:])
    open(path, "w", encoding="utf-8").write("".join(out))
    moved = sum(1 for it, k in zip(items, key) if it["ans"] != k)
    print(f"{path}: {len(items)} preguntas, {moved} movidas · {key}")


if __name__ == "__main__":
    migration = {}
    try:
        prev = open(MIG, encoding="utf-8").read()
        migration = json.loads(prev[prev.index("{"):prev.rindex("}") + 1])
    except (FileNotFoundError, ValueError):
        pass
    for p in sys.argv[1:]:
        run(p, migration)
    migration = {k: v for k, v in migration.items() if v != "ABCD"}
    body = json.dumps(migration, sort_keys=True, separators=(",", ":"))
    open(MIG, "w", encoding="utf-8").write(
        "// Generado por scripts/natural-key.py. No editar a mano.\n"
        "/** Preguntas cuya correcta cambió de lugar (dic 2026). Valor: letra nueva de A, B, C y D, en ese orden («BACD» = A y B se intercambiaron). */\n"
        f"export const KEY_MOVES: Record<string, string> = {body};\n"
    )
