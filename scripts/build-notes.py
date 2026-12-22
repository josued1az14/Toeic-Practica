#!/usr/bin/env python3
"""Convierte scripts/notes/*.txt (explicación por opción) en src/data/option-notes.ts y valida
que cada opción exista en el ejercicio. Uso: python3 scripts/build-notes.py /tmp/p5.txt"""
import glob, json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
notes = {}
for f in sorted(glob.glob(os.path.join(ROOT, "scripts/notes/*.txt"))):
    cur = None
    for line in open(f, encoding="utf8"):
        line = line.rstrip("\n")
        if not line.strip():
            continue
        if line.startswith("@"):
            cur = line[1:].strip()
            if cur in notes:
                sys.exit(f"repetido: {cur}")
            notes[cur] = {}
        else:
            opt, _, note = line.partition(" = ")
            if not note:
                sys.exit(f"{f}: línea sin ' = ': {line}")
            notes[cur][opt.strip()] = note.strip()
bad = 0
if len(sys.argv) > 1:
    items = {}
    for line in open(sys.argv[1], encoding="utf8"):
        parts = line.rstrip("\n").split(" | ")
        items[parts[0]] = [o.lstrip("*") for o in parts[2].split(" / ")]
    for k, v in notes.items():
        if k not in items:
            print("no existe", k); bad += 1; continue
        if sorted(v) != sorted(items[k]):
            print("opciones distintas", k, sorted(v), sorted(items[k])); bad += 1
        for n in v.values():
            if re.search(r"\b(opción|option) [A-D]\b|\b[A-D]\)", n):
                print("cita letra", k, n); bad += 1
    print(f"{len(notes)} con notas de {len(items)}")
def write(path, name, data, doc):
    out = "// Generado por scripts/build-notes.py desde scripts/notes/*.txt. No editar a mano.\n"
    out += f"/** {doc} */\n"
    out += f"export const {name}: Record<string, Record<string, string>> = " + json.dumps(data, ensure_ascii=False, indent=0) + ";\n"
    open(os.path.join(ROOT, path), "w", encoding="utf8").write(out)

exam = {k: v for k, v in notes.items() if re.match(r"^e\d+-r-", k)}
practice = {k: v for k, v in notes.items() if k not in exam}
write("src/data/option-notes.ts", "OPTION_NOTES", practice, "Por qué cada opción es correcta o no (práctica), por id de ejercicio y texto de la opción.")
write("src/data/exam-notes.ts", "EXAM_NOTES", exam, "Por qué cada opción es correcta o no (Part 5 de los exámenes 1–10). Se carga solo al revisar.")
sys.exit(1 if bad else 0)
