import { practiceParts } from "../src/data/practice";
const p5 = practiceParts.find((p) => p.part === 5)!.exercises;
const out = p5.map((e) => `${e.id} | ${e.prompt.replace(/\n/g, " ")} | ${e.options.map((o, i) => (i === e.answer ? "*" : "") + o).join(" / ")} | ${e.explanation}`);
console.log(out.join("\n"));
console.error(p5.length);
