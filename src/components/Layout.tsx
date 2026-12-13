import { useEffect, useState } from "react";
import type { Lang, LangContent, PageKey } from "../content/types";
import { LangSwitch } from "./LangSwitch";

const pages: PageKey[] = ["home", "proposal", "elopement", "wedding", "blog"];

export function Header({
  c,
  page,
  lang,
  setLang,
  go,
}: {
  c: LangContent;
  page: PageKey;
  lang: Lang;
  setLang: (l: Lang) => void;
  go: (p: PageKey) => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? "bg-ivory/95 text-ink shadow-sm backdrop-blur" : "text-white"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <button onClick={() => go("home")} className="text-left leading-none" aria-label="Marrakech Proposal">
          <span className="block font-serif text-2xl font-medium tracking-wide md:text-[1.75rem]">
            Marrakech <span className={solid ? "text-clay" : "text-[#f0d9a8]"}>Proposal</span>
          </span>
          <span className="mt-1 hidden text-[0.6rem] uppercase tracking-[0.3em] opacity-70 sm:block">
            {c.ui.brandTag}
          </span>
        </button>

        <nav className="hidden items-center gap-7 lg:flex">
          {pages.map((p) => (
            <button
              key={p}
              onClick={() => go(p)}
              className={`relative pb-1 text-[0.78rem] uppercase tracking-[0.18em] transition-opacity hover:opacity-100 ${
                page === p ? "opacity-100" : "opacity-75"
              }`}
            >
              {c.nav[p]}
              <span
                className={`absolute inset-x-0 bottom-0 h-px origin-left bg-current transition-transform ${
                  page === p ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          ))}
          <LangSwitch lang={lang} setLang={setLang} label={c.ui.languageLabel} onDark={!solid} />
        </nav>

        <div className="flex items-center gap-4 lg:hidden">
          <LangSwitch lang={lang} setLang={setLang} label={c.ui.languageLabel} onDark={!solid} />
          <button
            onClick={() => setOpen(!open)}
            aria-label={c.ui.menu}
            aria-expanded={open}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5"
          >
            <span className={`h-px w-6 bg-current transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`h-px w-6 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`h-px w-6 bg-current transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-ink/10 bg-ivory px-5 pb-6 pt-2 text-ink lg:hidden">
          {pages.map((p) => (
            <button
              key={p}
              onClick={() => {
                setOpen(false);
                go(p);
              }}
              className={`block w-full border-b border-ink/10 py-3.5 text-left font-serif text-xl ${
                page === p ? "text-clay" : ""
              }`}
            >
              {c.nav[p]}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Footer({
  c,
  lang,
  setLang,
  go,
}: {
  c: LangContent;
  lang: Lang;
  setLang: (l: Lang) => void;
  go: (p: PageKey) => void;
}) {
  return (
    <footer className="bg-ink text-ivory/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3 lg:px-8">
        <div>
          <p className="font-serif text-3xl text-ivory">
            Marrakech <span className="text-gold">Proposal</span>
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed">{c.ui.footerText}</p>
        </div>
        <ul className="space-y-2 text-sm">
          {pages.map((p) => (
            <li key={p}>
              <button onClick={() => go(p)} className="uppercase tracking-[0.18em] transition-colors hover:text-gold">
                {c.nav[p]}
              </button>
            </li>
          ))}
        </ul>
        <div className="text-sm leading-relaxed md:text-right">
          <p className="font-serif text-xl italic text-gold">Marrakech · Agafay · Essaouira · Agadir</p>
          <p className="mt-2">Erica &amp; team</p>
          <LangSwitch
            lang={lang}
            setLang={setLang}
            label={c.ui.languageLabel}
            onDark
            direction="up"
            className="mt-5 inline-block text-left"
          />
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs tracking-wide text-ivory/50">
        © {new Date().getFullYear()} Marrakech Proposal. {c.ui.footerRights}
      </div>
    </footer>
  );
}
