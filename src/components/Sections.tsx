import Reveal from "./Reveal";
import { InquiryForm } from "./InquiryForm";
import { aboutImage, beyondImages, featuredImages, heroImages } from "../content/images";
import type { ContentPageKey, LangContent, PageContent, PageKey } from "../content/types";

interface Ctx {
  c: LangContent;
  p: PageContent;
  page: ContentPageKey;
  go: (p: PageKey) => void;
}

const scrollToContact = () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`mb-4 flex items-center justify-center gap-3 text-[0.72rem] uppercase tracking-[0.35em] ${light ? "text-[#e8cd97]" : "text-clay"}`}>
      <span className="h-px w-8 bg-current opacity-60" />
      {children}
      <span className="h-px w-8 bg-current opacity-60" />
    </p>
  );
}

export function Heading({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <h2 className={`mx-auto max-w-3xl text-center font-serif text-4xl leading-[1.1] md:text-5xl ${light ? "text-ivory" : "text-ink"}`}>
      {children}
    </h2>
  );
}

/* ---------- HERO ---------- */
export function Hero({ c, p, page, go }: Ctx) {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-ink pb-24 pt-32 text-white md:pb-32 md:pt-40">
      <img src={heroImages[page]} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/55 to-ink/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/30" />
      <div className="relative mx-auto w-full max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <div className="max-w-2xl">
            <p className="mb-6 flex items-center gap-3 text-[0.72rem] uppercase tracking-[0.4em] text-[#f0d9a8]">
              <span className="h-px w-10 bg-[#f0d9a8]" />
              Marrakech · Morocco
            </p>
            <h1 className="font-serif text-5xl leading-[1.04] md:text-6xl xl:text-7xl">{p.hero.title}</h1>
            <div className="mt-8 max-w-2xl space-y-4 text-base leading-relaxed text-white/85 md:text-lg">
              {p.hero.paras.map((t, i) => (
                <p key={i}>{t}</p>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <button onClick={scrollToContact} className="bg-clay px-8 py-3.5 text-xs uppercase tracking-[0.25em] text-white transition-colors hover:bg-clay-dark">
                {c.ui.inquire}
              </button>
              {page === "home" ? (
                <button onClick={() => go("proposal")} className="border border-white/60 px-8 py-3.5 text-xs uppercase tracking-[0.25em] transition-colors hover:bg-white hover:text-ink">
                  {c.ui.explore}
                </button>
              ) : (
                <button
                  onClick={() => document.getElementById("featured")?.scrollIntoView({ behavior: "smooth" })}
                  className="border border-white/60 px-8 py-3.5 text-xs uppercase tracking-[0.25em] transition-colors hover:bg-white hover:text-ink"
                >
                  {c.ui.explore}
                </button>
              )}
            </div>
          </div>

          <div className="w-full max-w-md lg:justify-self-end">
            <InquiryForm
              c={c}
              page={page}
              compact
              showHeading
              className="shadow-2xl shadow-black/40"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- STATS ---------- */
export function Stats({ p }: Ctx) {
  return (
    <section className="relative z-10 mx-auto -mt-16 max-w-6xl px-5 lg:px-8">
      <div className="grid grid-cols-2 gap-px bg-gold/25 shadow-xl shadow-ink/10 md:grid-cols-4">
        {p.stats.map((s, i) => (
          <Reveal key={i} delay={i * 80} className="bg-ivory px-4 py-8 text-center md:py-10">
            <p className="font-serif text-5xl text-clay md:text-6xl">{s.n}</p>
            <p className="mt-2 text-[0.7rem] uppercase leading-snug tracking-[0.22em] text-ink/70">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- ABOUT ---------- */
export function About({ c, p }: Ctx) {
  return (
    <section className="zellige mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
        <Reveal className="relative lg:col-span-5">
          <div className="absolute -left-4 -top-4 h-full w-full border border-gold/60" />
          <img src={aboutImage} alt="" loading="lazy" className="relative aspect-[4/5] w-full object-cover" />
        </Reveal>
        <Reveal className="lg:col-span-7">
          <p className="mb-4 flex items-center gap-3 text-[0.72rem] uppercase tracking-[0.35em] text-clay">
            <span className="h-px w-8 bg-current opacity-60" />
            {c.ui.eyebrowAbout}
          </p>
          <h2 className="font-serif text-4xl leading-[1.1] md:text-5xl">{p.about.title}</h2>
          <div className="mt-8 space-y-5 text-[1.05rem] leading-[1.85] text-ink/80">
            {p.about.paras.map((t, i) => (
              <p key={i} className={i === 0 ? "font-serif text-2xl italic leading-snug text-ink" : ""}>
                {t}
              </p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- COMMITMENT ---------- */
export function Commitment({ c, p }: Ctx) {
  return (
    <section className="bg-ink px-5 py-24 text-ivory lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Eyebrow light>{c.ui.eyebrowCommitment}</Eyebrow>
        <Heading light>{p.commitment.title}</Heading>
        <div className="mt-16 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {p.commitment.items.map((it, i) => (
            <Reveal key={i} delay={i * 90} className="bg-ink p-8 lg:p-9">
              <span className="font-serif text-4xl text-gold">{it.icon}</span>
              <h3 className="mt-5 font-serif text-2xl leading-tight">{it.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-ivory/70">{it.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FEATURED ---------- */
export function Featured({ c, p, page, go }: Ctx) {
  const imgs = featuredImages[page];
  const isHome = page === "home";
  const targets: PageKey[] = ["proposal", "elopement", "wedding"];
  const n = p.featured.items.length;
  const cols = isHome ? "lg:grid-cols-3" : n === 4 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3";

  return (
    <section id="featured" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24 lg:px-8 lg:py-32">
      <Eyebrow>{c.ui.eyebrowFeatured}</Eyebrow>
      <Heading>{p.featured.title}</Heading>
      {p.featured.intro && <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-relaxed text-ink/70">{p.featured.intro}</p>}

      <div className={`mt-16 grid gap-x-8 gap-y-14 ${cols}`}>
        {p.featured.items.map((it, i) => {
          const inner = (
            <>
              <div className="relative overflow-hidden">
                <img
                  src={imgs[i % imgs.length]}
                  alt={it.title}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105 ${isHome ? "aspect-[4/5]" : "aspect-[4/3]"}`}
                />
                <span className="absolute left-4 top-4 bg-ivory/90 px-3 py-1 font-serif text-lg text-clay">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-6 font-serif text-3xl leading-tight">{it.title}</h3>
              {it.tag && <p className="mt-2 font-serif text-lg italic text-clay">{it.tag}</p>}
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">{it.text}</p>
              {isHome && (
                <p className="mt-5 text-xs uppercase tracking-[0.25em] text-clay transition-all group-hover:tracking-[0.35em]">
                  {c.ui.discover} →
                </p>
              )}
            </>
          );
          return (
            <Reveal key={i} delay={(i % 3) * 100}>
              {isHome ? (
                <button onClick={() => go(targets[i])} className="group block w-full text-left">
                  {inner}
                </button>
              ) : (
                <article className="group">{inner}</article>
              )}
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- BEYOND ---------- */
export function Beyond({ c, p, page, go }: Ctx) {
  const imgs = beyondImages[page];
  const isHome = page === "home";
  const targets: PageKey[] = ["proposal", "elopement", "wedding"];
  const n = p.beyond.items.length;

  return (
    <section className="bg-sand px-5 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <Heading>{p.beyond.title}</Heading>
        {p.beyond.subtitle && <p className="mt-4 text-center font-serif text-2xl italic text-clay">{p.beyond.subtitle}</p>}
        {p.beyond.intro && <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-relaxed text-ink/70">{p.beyond.intro}</p>}

        {isHome ? (
          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {targets.slice(0, 3).map((t, i) => (
              <Reveal key={t} delay={i * 100}>
                <button onClick={() => go(t)} className="group relative block aspect-[3/4] w-full overflow-hidden text-left">
                  <img src={imgs[i]} alt={c.nav[t]} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                    <h3 className="font-serif text-3xl md:text-4xl">{c.nav[t]}</h3>
                    <p className="mt-3 text-xs uppercase tracking-[0.25em] text-[#f0d9a8]">{c.ui.discover} →</p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className={`mt-16 grid gap-6 ${n === 4 ? "lg:grid-cols-2" : "lg:grid-cols-3"} md:grid-cols-2`}>
            {p.beyond.items.map((it, i) => (
              <Reveal key={i} delay={(i % 3) * 90}>
                <article className="flex h-full flex-col bg-ivory">
                  <img src={imgs[i % imgs.length]} alt={it.title} loading="lazy" className="aspect-[16/9] w-full object-cover" />
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="font-serif text-2xl leading-tight">{it.title}</h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">{it.text}</p>
                    {it.bullets && (
                      <ul className="mt-5 space-y-2 border-t border-gold/30 pt-5 text-sm text-ink/80">
                        {it.bullets.map((b, j) => (
                          <li key={j} className="flex gap-3">
                            <span className="text-gold">✦</span>
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------- HOW IT WORKS ---------- */
export function How({ c, p }: Ctx) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <Eyebrow>{c.ui.eyebrowHow}</Eyebrow>
      <Heading>{p.how.title}</Heading>
      <div className="relative mt-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <div className="absolute left-0 right-0 top-8 hidden h-px bg-gold/40 lg:block" />
        {p.how.steps.map((s, i) => (
          <Reveal key={i} delay={i * 110} className="relative">
            <div className="relative mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-gold bg-ivory font-serif text-3xl text-clay">
              {i + 1}
            </div>
            <h3 className="font-serif text-2xl uppercase tracking-wide">{s.title}</h3>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">{s.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- TESTIMONIALS ---------- */
export function Testimonials({ c, p }: Ctx) {
  const n = p.testimonials.items.length;
  return (
    <section className="zellige bg-sand/60 px-5 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <Eyebrow>{c.ui.eyebrowTestimonials}</Eyebrow>
        <Heading>{p.testimonials.title}</Heading>
        <div className={`mt-16 grid gap-6 ${n === 4 ? "md:grid-cols-2" : "lg:grid-cols-3"}`}>
          {p.testimonials.items.map((t, i) => (
            <Reveal key={i} delay={i * 100}>
              <figure className="relative h-full border border-gold/30 bg-ivory p-8 lg:p-10">
                <span className="absolute -top-1 left-8 font-serif text-8xl leading-none text-gold/40">“</span>
                <blockquote className="relative mt-8 font-serif text-xl leading-relaxed md:text-[1.35rem]">{t.text}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-clay">
                  <span className="h-px w-8 bg-clay" />
                  {t.author}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CTA / CONTACT ---------- */
export function Cta({ c, p, page }: Ctx) {
  return (
    <section id="contact" className="relative scroll-mt-16 overflow-hidden bg-ink px-5 py-24 text-white lg:px-8 lg:py-32">
      <img src={heroImages[page]} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-ink/70" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <p className="mb-5 text-[0.72rem] uppercase tracking-[0.4em] text-[#f0d9a8]">✦ &nbsp; {c.ui.inquire}</p>
          <h2 className="font-serif text-5xl leading-[1.05] md:text-6xl">{p.cta.title}</h2>
          <p className="mt-5 font-serif text-3xl italic text-[#f0d9a8]">{p.cta.subtitle}</p>
          {p.cta.text && <p className="mt-6 max-w-md text-lg leading-relaxed text-white/80">{p.cta.text}</p>}
        </Reveal>

        <Reveal delay={120}>
          <InquiryForm c={c} page={page} />
        </Reveal>
      </div>
    </section>
  );
}
