import { Fragment, type ReactNode } from "react";
import type { Passage } from "@/lib/types";
import { renderInline } from "@/components/rich-text";

interface Props {
  passage: Passage;
  /** Part 6: número global de cada espacio {{1}}, {{2}}… */
  blankNumbers?: number[];
}

/** Reemplaza {{n}} por el espacio numerado y [n] por la marca de posición. */
function decorate(chunk: string, key: string, blankNumbers?: number[]): ReactNode {
  return chunk.split(/(\{\{\d+\}\}|\[\d\])/g).map((part, i) => {
    const blank = part.match(/^\{\{(\d+)\}\}$/);
    if (blank) {
      const n = blankNumbers?.[Number(blank[1]) - 1] ?? blank[1];
      return (
        <span
          key={`${key}-${i}`}
          className="mx-0.5 inline-block min-w-16 rounded border-b-2 border-primary bg-primary/10 px-2 text-center text-sm font-semibold text-primary"
        >
          {n}
        </span>
      );
    }
    const pos = part.match(/^\[(\d)\]$/);
    if (pos) {
      return (
        <span key={`${key}-${i}`} className="mx-0.5 rounded bg-warning/25 px-1.5 text-sm font-semibold">
          [{pos[1]}]
        </span>
      );
    }
    return <Fragment key={`${key}-${i}`}>{part}</Fragment>;
  });
}

function Table({ block }: { block: string }) {
  const rows = block
    .split("\n")
    .map((line) => line.replace(/^\|/, "").split("|").map((c) => c.trim()));
  const [head, ...body] = rows;
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-[13px] sm:text-sm">
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i} className="border bg-muted px-2 py-1.5 text-left font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} className="border px-2 py-1.5">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PassageView({ passage, blankNumbers }: Props) {
  const blocks = passage.body.split(/\n\s*\n/);
  return (
    <article className="min-w-0 rounded-lg border bg-card p-4 font-serif text-[15px] leading-relaxed break-words shadow-xs">
      <p className="mb-2 font-sans text-xs font-semibold tracking-wide text-muted-foreground uppercase">{passage.kind}</p>
      {passage.header && (
        <div className="mb-3 border-b pb-2 font-sans text-sm">
          {passage.header.map((h, i) => (
            <p key={i} className={i === 0 && !h.includes(":") ? "font-semibold" : ""}>
              {renderInline(h)}
            </p>
          ))}
        </div>
      )}
      <div className="space-y-3">
        {blocks.map((block, i) =>
          block.trim().startsWith("|") ? (
            <Table key={i} block={block.trim()} />
          ) : (
            <p key={i}>
              {block.split("\n").map((line, j, arr) => (
                <Fragment key={j}>
                  {renderInline(line, (chunk, k) => decorate(chunk, `${i}-${j}-${k}`, blankNumbers))}
                  {j < arr.length - 1 && <br />}
                </Fragment>
              ))}
            </p>
          )
        )}
      </div>
    </article>
  );
}
