import { useCallback, useEffect, useState } from "react";
import en from "./content/en";
import fr from "./content/fr";
import es from "./content/es";
import type { ContentPageKey, Lang, LangContent, PageKey } from "./content/types";
import { Footer, Header } from "./components/Layout";
import { About, Beyond, Commitment, Cta, Featured, Hero, How, Stats, Testimonials } from "./components/Sections";
import Blog from "./components/Blog";

const dict: Record<Lang, LangContent> = { en, fr, es };
const valid: PageKey[] = ["home", "proposal", "elopement", "wedding", "blog"];

const readPage = (): PageKey => {
  const h = window.location.hash.replace(/^#\/?/, "") as PageKey;
  return valid.includes(h) ? h : "home";
};

const readLang = (): Lang => {
  const s = localStorage.getItem("lang") as Lang | null;
  if (s && dict[s]) return s;
  const b = navigator.language.slice(0, 2) as Lang;
  return dict[b] ? b : "en";
};

export default function App() {
  const [page, setPage] = useState<PageKey>(readPage);
  const [lang, setLangState] = useState<Lang>(readLang);
  const c = dict[lang];

  useEffect(() => {
    const on = () => {
      setPage(readPage());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `Marrakech Proposal — ${c.nav[page]}`;
  }, [lang, page, c]);

  const go = useCallback((p: PageKey) => {
    window.location.hash = `/${p}`;
    window.scrollTo({ top: 0 });
  }, []);

  const setLang = (l: Lang) => {
    localStorage.setItem("lang", l);
    setLangState(l);
  };

  return (
    <div className="min-h-screen bg-ivory">
      <Header c={c} page={page} lang={lang} setLang={setLang} go={go} />
      <main>
        {page === "blog" ? (
          <Blog c={c} go={go} />
        ) : (
          <ContentPage key={page} c={c} page={page} go={go} />
        )}
      </main>
      <Footer c={c} lang={lang} setLang={setLang} go={go} />
    </div>
  );
}

function ContentPage({ c, page, go }: { c: LangContent; page: ContentPageKey; go: (p: PageKey) => void }) {
  const props = { c, p: c.pages[page], page, go };
  return (
    <>
      <Hero {...props} />
      <Stats {...props} />
      <About {...props} />
      <Commitment {...props} />
      <Featured {...props} />
      <Beyond {...props} />
      <How {...props} />
      <Testimonials {...props} />
      <Cta {...props} />
    </>
  );
}
