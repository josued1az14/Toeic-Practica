import { Fragment, type ReactNode } from "react";

/** Convierte **negritas** y saltos de línea en elementos. Sin dependencias de markdown. */
export function renderInline(text: string, extra?: (chunk: string, key: string) => ReactNode): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((chunk, i) => {
    if (chunk.startsWith("**") && chunk.endsWith("**")) {
      return <strong key={i}>{chunk.slice(2, -2)}</strong>;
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
