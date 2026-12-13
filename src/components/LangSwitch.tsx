import { useEffect, useRef, useState, type ComponentType } from "react";
import type { Lang } from "../content/types";
import { FlagES, FlagFR, FlagGB } from "./Flags";

const langs: { code: Lang; label: string; Flag: ComponentType<{ className?: string }> }[] = [
  { code: "en", label: "English", Flag: FlagGB },
  { code: "fr", label: "Français", Flag: FlagFR },
  { code: "es", label: "Español", Flag: FlagES },
];

export function LangSwitch({
  lang,
  setLang,
  label,
  onDark = false,
  align = "right",
  direction = "down",
  className = "",
}: {
  lang: Lang;
  setLang: (l: Lang) => void;
  label: string;
  onDark?: boolean;
  align?: "left" | "right";
  direction?: "down" | "up";
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = langs.find((l) => l.code === lang) ?? langs[0];

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label}: ${current.label}`}
        className={`flex items-center gap-2 border px-3 py-1.5 text-[0.7rem] uppercase tracking-[0.16em] transition-colors ${
          onDark ? "border-white/35 hover:border-white/70" : "border-ink/25 hover:border-ink/50"
        } ${open ? (onDark ? "border-white/70" : "border-ink/50") : ""}`}
      >
        <span className="block h-3.5 w-5 shrink-0 overflow-hidden rounded-[1px] ring-1 ring-black/15">
          <current.Flag className="h-full w-full" />
        </span>
        <span>{current.code}</span>
        <svg
          viewBox="0 0 10 6"
          aria-hidden="true"
          className={`h-1.5 w-2.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        >
          <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={label}
          className={`absolute z-50 w-44 overflow-hidden border border-ink/10 bg-ivory py-1 text-ink shadow-xl shadow-ink/20 ${
            direction === "up" ? "bottom-full mb-2" : "mt-2"
          } ${align === "right" ? "right-0" : "left-0"}`}
        >
          {langs.map(({ code, label: name, Flag }) => {
            const active = code === lang;
            return (
              <li key={code} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => {
                    setLang(code);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm transition-colors hover:bg-sand ${
                    active ? "text-clay" : "text-ink/80"
                  }`}
                >
                  <span className="block h-4 w-6 shrink-0 overflow-hidden rounded-[1px] ring-1 ring-black/15">
                    <Flag className="h-full w-full" />
                  </span>
                  <span className="flex-1 font-sans tracking-wide">{name}</span>
                  <span className="text-[0.65rem] uppercase tracking-[0.15em] text-ink/40">{code}</span>
                  {active && (
                    <svg viewBox="0 0 12 10" aria-hidden="true" className="h-2.5 w-3 text-clay">
                      <path d="M1 5l3.5 3.5L11 1.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
