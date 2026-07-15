import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/lib/products";
import { useT } from "@/lib/i18n";
import { UniformProductImage } from "@/components/uniform-product-image";

type Props = { products: Product[] };

export function ProductCarousel({ products }: Props) {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);
  const total = products.length;
  const t = useT();
  const touchStart = useRef<number | null>(null);

  const go = (next: number) => {
    if (total === 0) return;
    const wrapped = ((next % total) + total) % total;
    if (wrapped === index) return;
    setDir(next > index ? 1 : -1);
    setIndex(wrapped);
  };
  const prev = () => go(index - 1);
  const next = () => go(index + 1);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    if (paused || total <= 1) return;
    let interval: ReturnType<typeof setInterval> | undefined;
    const startId = setTimeout(() => {
      interval = setInterval(() => {
        setDir(1);
        setIndex((i) => (i + 1) % total);
      }, 2500);
    }, 2000);
    return () => {
      clearTimeout(startId);
      if (interval) clearInterval(interval);
    };
  }, [paused, total]);


  if (total === 0) return null;
  const p = products[index];

  return (
    <div className="relative">
      {/* Slide viewport */}
      <div
        className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setPaused(true);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") setPaused(false);
        }}
        onTouchStart={(e) => {
          touchStart.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStart.current === null) return;
          const dx = e.changedTouches[0].clientX - touchStart.current;
          if (dx > 50) prev();
          else if (dx < -50) next();
          touchStart.current = null;
          setPaused(false);
        }}

      >
        {/* Counter */}
        <div className="absolute left-4 top-4 z-10 rounded-full border border-border bg-card/90 px-3 py-1 text-xs font-semibold text-brand backdrop-blur">
          {String(index + 1).padStart(2, "0")}
          <span className="text-muted-foreground"> / {String(total).padStart(2, "0")}</span>
        </div>

        {/* Side navigation */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous product"
          className="absolute left-3 top-1/2 z-10 inline-flex h-9 w-9 translate-y-[-50%] items-center justify-center rounded-full border border-border bg-card/90 text-ink shadow-sm backdrop-blur transition hover:border-brand hover:text-brand disabled:cursor-not-allowed disabled:opacity-40 md:left-4 md:h-10 md:w-10"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next product"
          className="absolute right-3 top-1/2 z-10 inline-flex h-9 w-9 translate-y-[-50%] items-center justify-center rounded-full border border-border bg-card/90 text-ink shadow-sm backdrop-blur transition hover:border-brand hover:text-brand disabled:cursor-not-allowed disabled:opacity-40 md:right-4 md:h-10 md:w-10"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <article
          key={p.slug}
          className="grid gap-0 md:grid-cols-2"
          style={{
            animation: `${dir === 1 ? "slide-in-right" : "slide-in-left"} 360ms ease-out`,
          }}
        >
          <div className="p-3 md:p-4">
            <UniformProductImage src={p.image} alt={p.name} loading="eager" rounded="rounded-xl" blend={p.slug !== "hydraulic-rock-breaker"} />
          </div>
          <div className="flex flex-col justify-center gap-1.5 p-4 md:gap-2 md:p-6">
            <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
              {p.category}
            </div>
            <h2 className="text-lg font-bold text-ink md:text-2xl">{p.name}</h2>
            <p className="text-xs text-muted-foreground md:text-sm">{p.tagline}</p>
            <Link
              to="/products/$category/$slug"
              params={{ category: p.category, slug: p.slug }}
              className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-md bg-brand px-3 py-1.5 text-xs font-semibold text-brand-foreground transition hover:gap-2 hover:bg-brand-dark md:px-4 md:py-2 md:text-sm"
            >
              {t("products.seeMore")}
              <ArrowRight className="h-3.5 w-3.5 md:h-4 md:w-4" />
            </Link>
          </div>
        </article>
      </div>

      {/* Hint */}
      <p className="mt-3 text-center text-[10px] text-muted-foreground md:mt-4 md:text-xs">
        Use ← → keys or swipe to navigate
      </p>

      <style>{`
        @keyframes slide-in-right {
          from { opacity: 0; transform: translateX(40px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes slide-in-left {
          from { opacity: 0; transform: translateX(-40px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
