import { Fragment, type ReactNode } from "react";
import Link from "next/link";

/** Convierte **negritas**, *cursivas*, [enlaces](/ruta) y saltos de línea en elementos. Sin dependencias de markdown. */
export function renderInline(text: string, extra?: (chunk: string, key: string) => ReactNode): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\*[^*\s][^*]*?\*|\[[^\]]+\]\([^)]+\))/g).map((chunk, i) => {
    if (chunk.startsWith("**") && chunk.endsWith("**")) {
      return <strong key={i}>{chunk.slice(2, -2)}</strong>;
    }
    if (chunk.length > 2 && chunk.startsWith("*") && chunk.endsWith("*")) {
      return <em key={i}>{chunk.slice(1, -1)}</em>;
    }
    const link = chunk.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return (
        <Link key={i} href={link[2]} className="font-medium text-primary underline underline-offset-2">
          {link[1]}
        </Link>
      );
    }
    return <Fragment key={i}>{extra ? extra(chunk, String(i)) : chunk}</Fragment>;
  });
}

export function RichText({ text, className }: { text: string; className?: string }) {
  const lines = text.split("\n");
  return (
    <span className={className}>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {renderInline(line)}
          {i < lines.length - 1 && <br />}
        </Fragment>
      ))}
    </span>
  );
}
