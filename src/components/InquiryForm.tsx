import { useState, type FormEvent } from "react";
import type { ContentPageKey, LangContent } from "../content/types";

export function InquiryForm({
  c,
  page,
  compact = false,
  showHeading = false,
  className = "",
}: {
  c: LangContent;
  page: ContentPageKey;
  compact?: boolean;
  showHeading?: boolean;
  className?: string;
}) {
  const [sent, setSent] = useState(false);
  const f = c.ui.form;
  const defaultType = page === "proposal" ? 0 : page === "elopement" ? 1 : page === "wedding" ? 2 : 0;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const field =
    "w-full border-0 border-b border-white/40 bg-transparent px-0 py-3 text-white placeholder-white/50 outline-none transition-colors focus:border-[#f0d9a8]";

  if (sent) {
    return (
      <div className={`border border-white/30 bg-white/5 text-center backdrop-blur ${compact ? "p-8" : "p-10"} ${className}`}>
        <p className="font-serif text-5xl text-[#f0d9a8]">✦</p>
        <h3 className="mt-4 font-serif text-4xl">{f.thanks}</h3>
        <p className="mt-4 text-white/80">{f.thanksText}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className={`border border-white/25 bg-white/5 backdrop-blur ${compact ? "space-y-5 p-6" : "space-y-6 p-8 md:p-10"} ${className}`}
    >
      {showHeading && (
        <p className="flex items-center gap-3 pb-1 text-[0.65rem] uppercase tracking-[0.35em] text-[#f0d9a8]">
          <span className="h-px w-6 bg-current opacity-60" />
          {c.ui.inquire}
          <span className="ml-auto h-px w-6 bg-current opacity-60" />
        </p>
      )}
      <input required name="name" placeholder={f.name} aria-label={f.name} className={field} />
      <input required type="email" name="email" placeholder={f.email} aria-label={f.email} className={field} />
      <div className={`grid gap-5 sm:gap-6 ${compact ? "" : "sm:grid-cols-2"}`}>
        <input type="date" name="date" aria-label={f.date} title={f.date} className={`${field} [color-scheme:dark]`} />
        <select key={page} name="type" defaultValue={f.types[defaultType]} aria-label={f.type} className={`${field} [&>option]:text-ink`}>
          {f.types.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <textarea name="message" rows={compact ? 3 : 4} placeholder={f.message} aria-label={f.message} className={`${field} resize-none`} />
      <button type="submit" className="w-full bg-clay px-8 py-4 text-xs uppercase tracking-[0.3em] text-white transition-colors hover:bg-clay-dark">
        {f.send}
      </button>
    </form>
  );
}
