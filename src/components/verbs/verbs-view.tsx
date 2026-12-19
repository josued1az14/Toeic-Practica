"use client";

import { useMemo, useState } from "react";
import { Search, Volume2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getVerb, verbs, wordFamilies } from "@/data/verbs";
import { conjugate, TENSES, type Form, type Subject, type TenseGroup } from "@/lib/conjugate";
import { NARRATOR, playScript } from "@/lib/speech";
import { cn } from "@/lib/utils";

const SUBJECTS: Subject[] = ["I", "you", "he", "she", "it", "we", "they"];
const FORMS: { id: Form; label: string }[] = [
  { id: "affirmative", label: "Afirmativa" },
  { id: "negative", label: "Negativa" },
  { id: "question", label: "Pregunta" },
];
const GROUPS: { id: TenseGroup; label: string; color: string; ring: string }[] = [
  { id: "present", label: "Presente", color: "text-primary", ring: "border-t-[3px] border-t-primary" },
  { id: "past", label: "Pasado", color: "text-[#9b3b2f] dark:text-[#e59a8f]", ring: "border-t-[3px] border-t-[#9b3b2f]" },
  { id: "future", label: "Futuro", color: "text-[#2f5d73] dark:text-[#9cc3d6]", ring: "border-t-[3px] border-t-[#2f5d73]" },
];

const say = (text: string) => playScript([{ speaker: NARRATOR.id, text }], [NARRATOR], { rate: 0.9 });

function Chips<T extends string>({ items, value, onChange }: { items: { id: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((i) => (
        <button
          key={i.id}
          type="button"
          onClick={() => onChange(i.id)}
          className={cn(
            "h-9 rounded-full border px-3.5 text-sm font-medium transition-colors",
            value === i.id ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-accent"
          )}
        >
          {i.label}
        </button>
      ))}
    </div>
  );
}

function Conjugator() {
  const [base, setBase] = useState("work");
  const [subject, setSubject] = useState<Subject>("she");
  const [form, setForm] = useState<Form>("affirmative");
  const verb = getVerb(base) ?? verbs[0];

  return (
    <div className="space-y-5">
      <div className="space-y-4 rounded-xl border bg-card p-4">
        <label className="block space-y-1.5">
          <span className="text-sm font-medium">Verbo</span>
          <select
            value={base}
            onChange={(e) => setBase(e.target.value)}
            className="h-11 w-full rounded-lg border bg-background px-3 text-base focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            {verbs.map((v) => (
              <option key={v.base} value={v.base}>
                {v.base} — {v.es} {v.regular ? "" : "(irregular)"}
              </option>
            ))}
          </select>
        </label>
        <div className="flex flex-wrap gap-2 text-sm">
          {[
            ["Base", verb.base],
            ["Pasado", verb.past],
            ["Participio", verb.pp],
            ["-ing", verb.ing],
          ].map(([k, v]) => (
            <span key={k} className="rounded-lg bg-muted px-2.5 py-1">
              <span className="text-muted-foreground">{k}:</span> <strong>{v}</strong>
            </span>
          ))}
          <Badge variant={verb.regular ? "secondary" : "destructive"}>{verb.regular ? "Regular" : "Irregular"}</Badge>
        </div>
        <div className="space-y-1.5">
          <span className="text-sm font-medium">Sujeto</span>
          <Chips items={SUBJECTS.map((s) => ({ id: s, label: s }))} value={subject} onChange={setSubject} />
        </div>
        <div className="space-y-1.5">
          <span className="text-sm font-medium">Forma</span>
          <Chips items={FORMS} value={form} onChange={setForm} />
        </div>
      </div>

      {base === "be" && (
        <p className="rounded-xl bg-warning/15 p-3 text-sm">
          Con <strong>be</strong>, los tiempos continuos ("is being", "has been being") casi no se usan; se muestran solo como referencia.
        </p>
      )}

      <div className="grid gap-4 lg:grid-cols-3">
        {GROUPS.map((g) => (
          <section key={g.id} className="space-y-3">
            <h3 className={cn("text-lg font-bold", g.color)}>{g.label}</h3>
            {TENSES.filter((t) => t.group === g.id).map((t) => {
              const sentence = conjugate(verb, t.id, subject, form);
              return (
                <div key={t.id} className={cn("rounded-lg border bg-card p-3", g.ring)}>
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className={cn("text-sm font-semibold", g.color)}>{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.es}</p>
                    </div>
                    <button type="button" onClick={() => say(sentence)} className="rounded-md p-1.5 text-muted-foreground hover:bg-accent" aria-label={`Escuchar: ${sentence}`}>
                      <Volume2 className="size-4" />
                    </button>
                  </div>
                  <p className="mt-2 text-lg leading-snug font-semibold break-words">{sentence}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {t.structure} · {t.use}
                  </p>
                </div>
              );
            })}
          </section>
        ))}
      </div>
    </div>
  );
}

function VerbTable() {
  const [q, setQ] = useState("");
  const [kind, setKind] = useState<"all" | "regular" | "irregular">("all");
  const list = useMemo(
    () =>
      verbs.filter(
        (v) =>
          (kind === "all" || (kind === "regular") === v.regular) &&
          (`${v.base} ${v.past} ${v.pp} ${v.es}`.toLowerCase().includes(q.trim().toLowerCase()))
      ),
    [q, kind]
  );
  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Busca un verbo en inglés o español" className="h-11 pl-9" />
      </div>
      <Chips
        items={[
          { id: "all", label: `Todos (${verbs.length})` },
          { id: "irregular", label: "Irregulares" },
          { id: "regular", label: "Regulares" },
        ]}
        value={kind}
        onChange={setKind}
      />
      <div className="grid gap-2 sm:grid-cols-2">
        {list.map((v) => (
          <div key={v.base} className="rounded-xl border bg-card p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="font-semibold">
                {v.base} <span className="font-normal text-muted-foreground">· {v.es}</span>
              </p>
              <button type="button" onClick={() => say(`${v.base}, ${v.past.replace("/", ", ")}, ${v.pp}`)} className="rounded-md p-1.5 text-muted-foreground hover:bg-accent" aria-label={`Escuchar ${v.base}`}>
                <Volume2 className="size-4" />
              </button>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-1.5 text-center text-sm">
              {[
                ["Pasado", v.past],
                ["Participio", v.pp],
                ["-ing", v.ing],
              ].map(([k, val]) => (
                <div key={k} className={cn("rounded-lg px-1 py-1.5", v.regular ? "bg-muted" : "bg-destructive/10")}>
                  <p className="text-[11px] text-muted-foreground">{k}</p>
                  <p className="font-medium break-words">{val}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
        {list.length === 0 && <p className="text-sm text-muted-foreground">No se encontró ese verbo.</p>}
      </div>
    </div>
  );
}

const FAMILY_COLS = [
  { key: "noun", label: "Sustantivo", cls: "bg-[#e3ebef] text-[#1e4a5e] dark:bg-[#1e2b31] dark:text-[#b7d0dc]" },
  { key: "verb", label: "Verbo", cls: "bg-[#e2ede9] text-[#1e5b4f] dark:bg-[#1c2a25] dark:text-[#a9d6c8]" },
  { key: "adjective", label: "Adjetivo", cls: "bg-[#f5ecdc] text-[#7d5418] dark:bg-[#2d2618] dark:text-[#e5c38b]" },
  { key: "adverb", label: "Adverbio", cls: "bg-[#f3e3e0] text-[#7b2d26] dark:bg-[#2e1d1b] dark:text-[#e5aaa2]" },
] as const;

function Families() {
  const [q, setQ] = useState("");
  const list = wordFamilies.filter((f) => Object.values(f).join(" ").toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        La misma raíz cambia de terminación según su función. En la Part 5 las cuatro opciones suelen ser una familia como estas.
      </p>
      <div className="relative">
        <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Busca una palabra" className="h-11 pl-9" />
      </div>
      <div className="grid gap-2 md:grid-cols-2">
        {list.map((f) => (
          <div key={f.noun} className="rounded-xl border bg-card p-3">
            <p className="mb-2 text-sm text-muted-foreground">{f.es}</p>
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {FAMILY_COLS.map((c) => (
                <div key={c.key} className={cn("rounded-lg px-2 py-1.5", c.cls)}>
                  <p className="text-[11px] opacity-80">{c.label}</p>
                  <p className="font-semibold break-words">{f[c.key]}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function VerbsView() {
  return (
    <Tabs defaultValue="conjugador">
      <TabsList className="max-w-lg">
        <TabsTrigger value="conjugador">Conjugador</TabsTrigger>
        <TabsTrigger value="tabla">Verbos</TabsTrigger>
        <TabsTrigger value="familias">Familias</TabsTrigger>
      </TabsList>
      <TabsContent value="conjugador">
        <Conjugator />
      </TabsContent>
      <TabsContent value="tabla">
        <VerbTable />
      </TabsContent>
      <TabsContent value="familias">
        <Families />
      </TabsContent>
    </Tabs>
  );
}
