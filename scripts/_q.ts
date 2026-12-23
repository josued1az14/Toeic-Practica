import { fullExams } from "../src/data/tests";
import { buildPages } from "../src/lib/exam";
const want = new Set(process.argv.slice(2).map(Number));
const e1 = fullExams.find((f) => f.id === "1" || f.listening.id === "exam1-listening")!;
for (const t of [e1.listening, e1.reading]) for (const p of buildPages(t)) p.questions.forEach((q, i) => { const n = p.numbers[i]; if (want.has(n)) console.log(n, q.id, "|", q.prompt, "|", q.options.map((o) => (o.id === q.answer ? "*" : "") + o.id + ") " + o.text).join("  ")); });
