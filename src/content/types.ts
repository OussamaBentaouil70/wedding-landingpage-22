export type Lang = "en" | "fr" | "es";
export type PageKey = "home" | "proposal" | "elopement" | "wedding" | "blog";
export type ContentPageKey = Exclude<PageKey, "blog">;

export interface Card {
  title: string;
  tag?: string;
  text: string;
  bullets?: string[];
}

export interface PageContent {
  hero: { title: string; paras: string[] };
  stats: { n: string; label: string }[];
  about: { title: string; paras: string[] };
  commitment: {
    title: string;
    items: { icon: string; title: string; text: string }[];
  };
  featured: { title: string; intro?: string; items: Card[] };
  beyond: { title: string; subtitle?: string; intro?: string; items: Card[] };
  how: { title: string; steps: { title: string; text: string }[] };
  testimonials: {
    title: string;
    items: { text: string; author: string }[];
  };
  cta: { title: string; subtitle: string; text?: string };
}

export interface BlogPost {
  title: string;
  category: string;
  excerpt: string;
  body: string[];
}

export interface LangContent {
  nav: Record<PageKey, string>;
  ui: {
    brandTag: string;
    inquire: string;
    explore: string;
    discover: string;
    eyebrowAbout: string;
    eyebrowCommitment: string;
    eyebrowFeatured: string;
    eyebrowHow: string;
    eyebrowTestimonials: string;
    step: string;
    form: {
      name: string;
      email: string;
      date: string;
      type: string;
      types: string[];
      message: string;
      send: string;
      thanks: string;
      thanksText: string;
    };
    footerText: string;
    footerRights: string;
    readMore: string;
    readLess: string;
    languageLabel: string;
    menu: string;
  };
  pages: Record<ContentPageKey, PageContent>;
  blog: { title: string; subtitle: string; posts: BlogPost[] };
}
