/**
 * Auditoría de los exámenes independientes: exporta una ficha por pregunta (docs/auditoria-examenes.csv)
 * con identificación, evidencia y señales automáticas. La decisión final la registra el revisor.
 * Uso: npx tsx scripts/audit-exams.ts
 */
import { writeFileSync } from "node:fs";
import { fullExams } from "../src/data/tests";
import { buildPages } from "../src/lib/exam";

const norm = (t: string) => t.toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").trim();
const rows: string[][] = [];
/** Preguntas corregidas en la auditoría del 20 de diciembre de 2026 (pista por longitud, ambigüedad o cita). */
const CORRECTED: Record<string, string> = {
  "e1-r-104": "Ambigua: «at the end of the month» también era válida; se cambió el distractor por until.",
  "e1-r-118": "Ambigua: «grow production» es posible en inglés de negocios; se cambió por arise.",
  "e2-r-111": "Ambigua: «until the performance» era gramatical; se cambió por since.",
  "e1-l-17": "Ambigua: «He's on vacation this week» podía ser respuesta indirecta válida; se cambió.",
  "e2-l-29": "Ambigua: «I didn't hear anything» podía responder la afirmación; se cambió.",
  "e1-l-64": "La cita de la explicación no coincidía con el audio; se corrigió.",
  "e1-r-139": "La explicación citaba texto que no está en el pasaje; se reescribió.",
  "e1-r-180": "La cita de la explicación no coincidía con el anuncio; se corrigió.",
  "e1-r-191": "Un distractor nuevo («furniture») podía confundirse con desk organizers; se cambió.",
};
const LENGTH_FIXED = "e1-l-38 e1-l-39 e1-l-57 e1-l-61 e1-l-73 e1-l-75 e1-l-77 e1-l-82 e1-r-148 e1-r-151 e1-r-152 e1-r-159 e1-r-162 e1-r-171 e1-r-177 e1-r-181 e1-r-185 e1-r-186 e1-r-189 e1-r-191 e2-l-42 e2-l-69 e2-l-98 e2-l-100 e2-r-148 e2-r-149 e2-r-152 e2-r-169 e2-r-176 e2-r-177 e2-r-181 e2-r-182 e2-r-193 e2-r-198 e2-r-200".split(" ");
for (const id of LENGTH_FIXED) CORRECTED[id] ??= "La correcta era claramente la opción más larga; se alargaron distractores.";

const header = ["examen", "seccion", "parte", "numero", "id", "habilidad", "pregunta", "opciones", "clave", "respuesta", "evidencia", "senales", "decision", "cambio", "revisor", "fecha"];
let flagged = 0;

for (const exam of fullExams.filter((f) => f.independent)) {
  for (const test of [exam.listening, exam.reading]) {
    let n = test.section === "listening" ? 0 : 100;
    for (const set of test.sets) {
      const context = norm([...(set.script ?? []).map((l) => l.text), ...(set.passages ?? []).map((p) => p.body)].join(" "));
      for (const q of set.questions) {
        n++;
        const signals: string[] = [];
        const opts = q.options.map((o) => o.text);
        const correct = q.options.find((o) => o.id === q.answer)!.text;
        // Pista por longitud: la correcta es claramente la más larga
        const others = opts.filter((t) => t !== correct).map((t) => t.length);
        if (opts.length === 4 && set.part !== 5 && set.part !== 6 && correct.length > Math.max(...others) * 1.35) signals.push("correcta mucho más larga");
        if (new Set(opts.map(norm)).size !== opts.length) signals.push("opciones repetidas");
        if (!q.explanation || q.explanation.length < 15) signals.push("explicación corta");
        if (/\b(opción|la|letra) [ABCD]\b/.test(q.explanation ?? "")) signals.push("explicación cita una letra");
        // Evidencia: cada cita en inglés de la explicación debe aparecer en el audio o el texto
        for (const m of (q.explanation ?? "").matchAll(/'([^']{6,})'/g)) {
          const quote = norm(m[1]).replace(/[.,!?]+$/, "");
          if (/[a-z]/.test(quote) && /^[\x20-\x7e]+$/.test(quote) && context && !context.includes(quote) && !opts.some((o) => norm(o).includes(quote)))
            signals.push(`cita no encontrada: "${m[1]}"`);
        }
        if (signals.length) flagged++;
        rows.push([
          exam.title,
          test.section === "listening" ? "Listening" : "Reading",
          String(set.part),
          String(n),
          q.id,
          q.skill,
          q.prompt ?? "(audio)",
          opts.map((t, i) => `${"ABCD"[i]}) ${t}`).join(" | "),
          q.answer,
          correct,
          q.explanation ?? "",
          signals.join("; "),
          signals.length ? "Por corregir" : CORRECTED[q.id] ? "Corregida y aprobada (1.ª revisión)" : "Aprobada (1.ª revisión)",
          CORRECTED[q.id] ?? "",
          "Claude (autor) · falta 2.ª verificación humana",
          new Date().toISOString().slice(0, 10),
        ]);
      }
    }
    void buildPages; // las páginas se validan en check-content
  }
}

const csv = [header, ...rows].map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(",")).join("\n");
writeFileSync("docs/auditoria-examenes.csv", "\ufeff" + csv);
console.log(`${rows.length} preguntas · ${flagged} con señales`);
for (const r of rows) if (r[11]) console.log(`${r[4]} [P${r[2]}] ${r[11]}`);
