import { Lightbulb, TriangleAlert, CircleCheck } from "lucide-react";

import { RichText, renderInline } from "@/components/rich-text";
import type { LessonBlock } from "@/lib/types";
import { asset } from "@/lib/asset";

export function LessonBlocks({ blocks }: { blocks: LessonBlock[] }) {
  return (
    <div className="space-y-5 leading-relaxed">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return (
              <p key={i}>
                <RichText text={b.text} />
              </p>
            );
          case "h":
            return (
              <h2 key={i} className="pt-2 text-lg font-semibold">
                {b.text}
              </h2>
            );
          case "tip":
            return (
              <div key={i} className="flex gap-3 rounded-xl border border-primary/30 bg-primary/5 p-4 text-sm">
                <Lightbulb className="mt-0.5 size-5 shrink-0 text-primary" />
                <p>
                  <RichText text={b.text} />
                </p>
              </div>
            );
          case "warning":
            return (
              <div key={i} className="flex gap-3 rounded-xl border border-warning/50 bg-warning/10 p-4 text-sm">
                <TriangleAlert className="mt-0.5 size-5 shrink-0" />
                <p>
                  <RichText text={b.text} />
                </p>
              </div>
            );
          case "list": {
            const Tag = b.ordered ? "ol" : "ul";
            return (
              <Tag key={i} className={`space-y-2 pl-5 ${b.ordered ? "list-decimal" : "list-disc"}`}>
                {b.items.map((it, j) => (
                  <li key={j}>{renderInline(it)}</li>
                ))}
              </Tag>
            );
          }
          case "table":
            return (
              <div key={i} className="overflow-x-auto rounded-xl border">
                <table className="w-full min-w-[480px] text-sm">
                  <thead className="bg-muted">
                    <tr>
                      {b.headers.map((h, j) => (
                        <th key={j} className="px-3 py-2 text-left font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j} className="border-t">
                        {r.map((c, k) => (
                          <td key={k} className="px-3 py-2 align-top">
                            {renderInline(c)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "image":
            return (
              <figure key={i} className="space-y-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(b.src)} alt={b.alt} className="w-full rounded-xl border bg-white" />
                {b.caption && <figcaption className="text-center text-sm text-muted-foreground">{b.caption}</figcaption>}
              </figure>
            );
          case "example":
            return (
              <div key={i} className="rounded-xl border bg-card p-4 shadow-xs">
                <p className="mb-2 text-xs font-semibold tracking-wide text-primary uppercase">{b.title ?? "Ejemplo resuelto"}</p>
                <p className="font-medium">{b.sentence}</p>
                {b.options && (
                  <div className="mt-3 grid gap-1.5 sm:grid-cols-2">
                    {b.options.map((o, j) => (
                      <p
                        key={j}
                        className={`rounded-md border px-3 py-1.5 text-sm ${o === b.answer ? "border-success bg-success/10 font-medium" : ""}`}
                      >
                        ({String.fromCharCode(65 + j)}) {o}
                      </p>
                    ))}
                  </div>
                )}
                <ol className="mt-3 space-y-1.5 text-sm">
                  {b.steps.map((s, j) => (
                    <li key={j} className="flex gap-2">
                      <span className="grid size-5 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary">{j + 1}</span>
                      <span>{renderInline(s)}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-success">
                  <CircleCheck className="size-4" /> Respuesta: {b.answer}
                </p>
              </div>
            );
        }
      })}
    </div>
  );
}
