"use client";

import { useEffect, useState, type ReactNode } from "react";

import { Tabs } from "@/components/ui/tabs";

/** Pestañas que recuerdan la sección en la URL (#vocabulario), para poder enlazar directo a ella. */
export function HashTabs({ defaultValue, values, className, children }: { defaultValue: string; values: string[]; className?: string; children: ReactNode }) {
  const [value, setValue] = useState(defaultValue);
  useEffect(() => {
    const read = () => {
      const h = window.location.hash.slice(1);
      if (values.includes(h)) setValue(h);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [values]);
  return (
    <Tabs
      value={value}
      onValueChange={(v) => {
        setValue(v);
        // (si la URL ya usa "#/ruta", no se toca: así funciona también la vista previa local)
        if (!window.location.hash.startsWith("#/")) history.replaceState(null, "", `#${v}`);
      }}
      className={className}
    >
      {children}
    </Tabs>
  );
}
