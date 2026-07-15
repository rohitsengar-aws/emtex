import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  images: string[];
  alt: string;
};

export function ProductImageSlider({ images, alt }: Props) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = images.length;
  const touchStart = useRef<number | null>(null);
  const current = images[index];

  const go = (next: number) => {
    if (total === 0) return;
    const wrapped = ((next % total) + total) % total;
    setIndex(wrapped);
  };
  const prev = () => go(index - 1);
  const next = () => go(index + 1);

  useEffect(() => {
    if (paused || total <= 1) return;
    let interval: ReturnType<typeof setInterval> | undefined;
    const startId = setTimeout(() => {
      interval = setInterval(() => setIndex((i) => (i + 1) % total), 3500);
    }, 2000);
    return () => {
      clearTimeout(startId);
      if (interval) clearInterval(interval);
    };
  }, [paused, total]);

  if (total === 0) return null;

  return (
    <div
      className="relative w-full overflow-hidden rounded-lg bg-card"
      style={{ aspectRatio: "4 / 3" }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
      onTouchStart={(e) => {
        touchStart.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStart.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStart.current;
        if (dx > 40) prev();
        else if (dx < -40) next();
        touchStart.current = null;
      }}
    >
      <img
        src={current}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full scale-110 object-cover opacity-10 blur-2xl"
      />
      <img
        key={index}
        src={current}
        alt={alt}
        className="absolute inset-0 h-full w-full object-contain p-2 product-image-blend"
        style={{ animation: "fade-in 400ms ease-out" }}
      />

      {total > 1 && (
        <>
          <div className="absolute left-2 top-2 z-10 rounded-full border border-border bg-card/90 px-2 py-0.5 text-[10px] font-semibold text-brand backdrop-blur">
            {String(index + 1).padStart(2, "0")}
            <span className="text-muted-foreground"> / {String(total).padStart(2, "0")}</span>
          </div>
          <button
            type="button"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); prev(); }}
            aria-label="Previous image"
            className="absolute left-1.5 top-1/2 z-10 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card/90 text-ink shadow-sm backdrop-blur transition hover:border-brand hover:text-brand"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); next(); }}
            aria-label="Next image"
            className="absolute right-1.5 top-1/2 z-10 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card/90 text-ink shadow-sm backdrop-blur transition hover:border-brand hover:text-brand"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <div className="absolute bottom-1.5 left-1/2 z-10 flex -translate-x-1/2 gap-1">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); go(i); }}
                aria-label={`Go to image ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-4 bg-brand" : "w-1.5 bg-white/70 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </>
      )}
      <style>{`
        @keyframes fade-in { from { opacity: 0.4; } to { opacity: 1; } }
      `}</style>
    </div>
  );
}
