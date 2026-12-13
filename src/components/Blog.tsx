import { useState } from "react";
import Reveal from "./Reveal";
import { blogImages, heroImages } from "../content/images";
import type { LangContent } from "../content/types";
import { Cta } from "./Sections";

export default function Blog({ c, go }: { c: LangContent; go: (p: any) => void }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <section className="relative flex min-h-[60vh] items-end overflow-hidden bg-ink pb-20 pt-40 text-white">
        <img src={heroImages.home} alt="" className="absolute inset-0 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-ink/30" />
        <div className="relative mx-auto w-full max-w-7xl px-5 lg:px-8">
          <p className="mb-5 text-[0.72rem] uppercase tracking-[0.4em] text-[#f0d9a8]">✦ &nbsp; {c.nav.blog}</p>
          <h1 className="font-serif text-6xl md:text-8xl">{c.blog.title}</h1>
          <p className="mt-4 max-w-xl font-serif text-2xl italic text-white/85">{c.blog.subtitle}</p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl space-y-20 px-5 py-24 lg:px-8">
        {c.blog.posts.map((post, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={i}>
              <article className={`grid items-center gap-8 md:grid-cols-2 md:gap-12 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                <img src={blogImages[i % blogImages.length]} alt={post.title} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                <div>
                  <p className="text-[0.72rem] uppercase tracking-[0.35em] text-clay">{post.category}</p>
                  <h2 className="mt-3 font-serif text-3xl leading-tight md:text-4xl">{post.title}</h2>
                  <p className="mt-4 leading-relaxed text-ink/70">{post.excerpt}</p>
                  {isOpen && (
                    <div className="mt-5 space-y-4 border-l-2 border-gold pl-5 leading-relaxed text-ink/80">
                      {post.body.map((b, j) => (
                        <p key={j}>{b}</p>
                      ))}
                    </div>
                  )}
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="mt-6 text-xs uppercase tracking-[0.25em] text-clay underline-offset-8 hover:underline"
                  >
                    {isOpen ? c.ui.readLess : c.ui.readMore} {isOpen ? "−" : "→"}
                  </button>
                </div>
              </article>
            </Reveal>
          );
        })}
      </section>

      <Cta c={c} p={c.pages.home} page="home" go={go} />
    </>
  );
}
