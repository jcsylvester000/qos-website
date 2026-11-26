/** Article teaser card with photo hover zoom. */
import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/content/articles";

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-PH", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export function ArticleCard({ a, large = false, surface = "paper" }: { a: Article; large?: boolean; surface?: "paper" | "paper-2" }) {
  return (
    <article className={`spotlight reveal h-full rounded-[1.75rem] ${surface === "paper" ? "bg-paper" : "bg-paper-2"}`}>
      <Link href={`/articles/${a.slug}`} className={`zoom group flex h-full flex-col overflow-hidden rounded-[1.75rem] ${large ? "lg:grid lg:grid-cols-[1.3fr_1fr]" : ""}`}>
        <div className={`relative overflow-hidden ${large ? "aspect-[16/9] lg:aspect-auto lg:min-h-[22rem]" : "aspect-[16/10]"}`}>
          <Image src={a.photo.src} alt={a.photo.alt} fill sizes={large ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 768px) 33vw, 100vw"} quality={60} className="object-cover" />
          <span className="absolute left-4 top-4 rounded-full bg-paper px-3 py-1 text-sm font-semibold text-brand-text">{a.category}</span>
        </div>
        <div className={`flex flex-1 flex-col ${large ? "p-8 lg:justify-center" : "p-6"}`}>
          <h3 className={`font-display leading-tight group-hover:text-brand-text ${large ? "text-3xl" : "text-xl"}`}>{a.title}</h3>
          <p className={`mt-3 leading-relaxed text-muted ${large ? "text-lg" : "flex-1"}`}>{a.description}</p>
          <p className="mt-5 text-sm text-muted">
            <time dateTime={a.date}>{formatDate(a.date)}</time>, {a.readMinutes} min read
          </p>
        </div>
      </Link>
    </article>
  );
}
