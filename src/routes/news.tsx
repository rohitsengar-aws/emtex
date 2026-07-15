import { createFileRoute, Link } from "@tanstack/react-router";
import { Calendar, Tag, ArrowRight } from "lucide-react";
import { useMemo } from "react";
import { useT } from "@/lib/i18n";
import { useRecentBadge } from "@/lib/recent";
import { NewsNewBadge } from "@/components/new-badge";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News & Updates — EMTEX Machinery" },
      {
        name: "description",
        content:
          "Latest news, company updates and new product launches from Emtex Machinery Pvt Ltd.",
      },
      { property: "og:title", content: "EMTEX News & Updates" },
      {
        property: "og:description",
        content: "Latest news, updates and new product launches from EMTEX Machinery.",
      },
    ],
  }),
  component: NewsPage,
});

type Post = {
  id: string;
  date: string;
  category: "Product Launch" | "Company Update" | "Industry";
  title: string;
  summary: string;
  linkCategory: "industrial" | "food" | "agricultural";
};

const POSTS: Post[] = [
  {
    id: "agricultural-machinery-added-2026",
    date: "2026-05-12",
    category: "Product Launch",
    title: "Agricultural Machinery Line Now Available",
    summary:
      "EMTEX debuts a new range of farm equipment — tractors, tillers, harvesters, threshers, seeders, sprayers and more — engineered for Indian agriculture from small holdings to large estates.",
    linkCategory: "agricultural",
  },
  {
    id: "food-machinery-added-2026",
    date: "2026-06-20",
    category: "Product Launch",
    title: "Complete Food Processing Equipment Unveiled",
    summary:
      "From raw ingredients to finished goods — explore EMTEX's new food-processing range covering dehydration, baking, mixing, extrusion, cutting, grinding and cold-chain solutions.",
    linkCategory: "food",
  },
];

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function NewsPage() {
  const t = useT();
  const sorted = useMemo(
    () => [...POSTS].sort((a, b) => (a.date < b.date ? 1 : -1)),
    [],
  );

  return (
    <>
      <section className="relative overflow-hidden bg-hero">
        <div className="absolute inset-0 bg-blueprint opacity-30" aria-hidden />
        <div className="container-page relative py-20">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            {t("news.kicker")}
          </div>
          <h1 className="mt-3 max-w-3xl text-balance text-4xl font-bold text-ink md:text-5xl">
            {t("news.h1")}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground">
            {t("news.lead")}
          </p>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sorted.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-dashed border-border bg-surface p-6 text-center text-sm text-muted-foreground">
          {t("news.placeholderNote")}
        </div>
      </section>
    </>
  );
}

function PostCard({ post }: { post: Post }) {
  const t = useT();
  const { isNew, dismiss } = useRecentBadge("news", post.id);
  return (
    <article
      onClick={dismiss}
      className="group relative flex cursor-pointer flex-col rounded-xl border border-border bg-card p-6 transition hover:border-brand hover:shadow-brand"
    >
      {isNew && <NewsNewBadge />}
      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5" />
          {formatDate(post.date)}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-2 py-0.5 font-semibold text-brand">
          <Tag className="h-3 w-3" />
          {post.category}
        </span>
      </div>
      <h2 className="mt-3 text-lg font-bold text-ink group-hover:text-brand">
        {post.title}
      </h2>
      <p className="mt-2 flex-1 text-sm text-muted-foreground">{post.summary}</p>
      <Link
        to="/products/$category"
        params={{ category: post.linkCategory }}
        onClick={dismiss}
        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand"
      >
        {t("news.learnMore")} <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </article>
  );
}
