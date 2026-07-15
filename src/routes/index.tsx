import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Leaf, Cog, Wheat, Wrench, Wind, Users, MapPin, ShieldCheck, ChevronLeft, ChevronRight, Cookie, IceCream } from "lucide-react";
import { CATEGORIES, type Category } from "@/lib/products";
import { useT } from "@/lib/i18n";
import { Reveal } from "@/components/reveal";
// Transparent (background-removed) hero variants for the banner carousel
import heroIndustrial from "@/assets/hero/hero-industrial.png.asset.json";
import heroFood from "@/assets/hero/hero-food.png.asset.json";
import heroBakery from "@/assets/hero/bakery-lineup.png.asset.json";
import heroCompressors from "@/assets/hero/hero-compressors.png.asset.json";
import heroAg from "@/assets/hero/hero-agricultural.png.asset.json";
import heroRockBreaker from "@/assets/hero/hero-rock-breaker.png.asset.json";
import heroCreamMachine from "@/assets/hero/hero-cream-machine.png.asset.json";
import heroSnowflake from "@/assets/hero/hero-snowflake-ice.png.asset.json";
import clientHeatOnn from "@/assets/clients/heat-onn.png.asset.json";
import clientVinpat from "@/assets/clients/vinpat.png.asset.json";
import clientHvf from "@/assets/clients/hvf-agency.png.asset.json";
import clientHariOm from "@/assets/clients/hari-om.png.asset.json";
import clientAkaal from "@/assets/clients/akaal.png.asset.json";
import clientCreature from "@/assets/clients/creature-industry.png.asset.json";
import clientSonar from "@/assets/clients/sonar.png.asset.json";
import clientGtc from "@/assets/clients/gtc.png.asset.json";
import whyBannerImg from "@/assets/guardian-care.png.asset.json";
import {
  YoutubeIcon,
  InstagramIcon,
  FacebookIcon,
} from "@/components/social-icons";
import type { ComponentType, SVGProps } from "react";

import justdialLogo from "@/assets/social/justdial.png.asset.json";

type SocialItem = {
  name: string;
  handle: string;
  href: string;
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  imgSrc?: string;
};

const SOCIALS: SocialItem[] = [
  { name: "YouTube", handle: "@emtex86", href: "https://www.youtube.com/@emtex86", icon: YoutubeIcon },
  { name: "Instagram", handle: "@emtex.machinery", href: "https://www.instagram.com/emtex.machinery/", icon: InstagramIcon },
  { name: "Facebook", handle: "@emtex86", href: "https://www.facebook.com/emtex86/", icon: FacebookIcon },
  {
    name: "Justdial",
    handle: "Emtex Machinery",
    href: "https://www.justdial.com/Delhi/Emtex-Machinery-Pvt-Ltd-in-Jhandewalan/group?trkid=2309831455&term=Emtex%20mavhinery",
    imgSrc: justdialLogo.url,
  },
];

const CATEGORY_VISUALS: Record<Category, { img: string; Icon: ComponentType<{ className?: string }> }> = {
  agricultural: { img: heroAg.url, Icon: Leaf },
  industrial: { img: heroIndustrial.url, Icon: Cog },
  food: { img: heroFood.url, Icon: Wheat },
  bakery: { img: heroBakery.url, Icon: Cookie },
  "ice-cream": { img: heroCreamMachine.url, Icon: IceCream },
  "snowflake-ice": { img: heroSnowflake.url, Icon: IceCream },
  "rock-breakers": { img: heroRockBreaker.url, Icon: Wrench },
  compressors: { img: heroCompressors.url, Icon: Wind },
};

type HeroSlide = {
  key: string;
  image: string;
  category: Category;
  bg?: string;
  bgGradient?: string;
  washGradient?: string;
  objectPosition?: string;
};

const HERO_SLIDES: HeroSlide[] = [
  { key: "industrial", image: heroIndustrial.url, category: "industrial" },
  { key: "agricultural", image: heroAg.url, category: "agricultural", objectPosition: "88% center" },
  { key: "food", image: heroFood.url, category: "food", objectPosition: "88% center" },
  { key: "bakery", image: heroBakery.url, category: "bakery", objectPosition: "88% center" },
  { key: "ice-cream", image: heroCreamMachine.url, category: "ice-cream", objectPosition: "85% 30%" },
  { key: "snowflake-ice", image: heroSnowflake.url, category: "snowflake-ice", objectPosition: "88% center" },
  { key: "rock-breakers", image: heroRockBreaker.url, category: "rock-breakers", objectPosition: "88% center" },
  { key: "compressors", image: heroCompressors.url, category: "compressors", objectPosition: "82% center" },
];




function HeroCarousel() {
  const t = useT();
  const [index, setIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pauseTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const AUTO_INTERVAL = 4000;
  const PAUSE_DURATION = 5000;
  const START_DELAY = 2000;

  const startAuto = (delay = AUTO_INTERVAL) => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % HERO_SLIDES.length);
    }, delay);
  };

  const pauseAuto = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
    pauseTimeoutRef.current = setTimeout(() => {
      startAuto();
    }, PAUSE_DURATION);
  };

  useEffect(() => {
    const startId = setTimeout(() => startAuto(), START_DELAY);
    return () => {
      clearTimeout(startId);
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    pauseAuto();
    setIndex((i) => (i + dir + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return (
    <section
      className="relative overflow-hidden min-h-[380px] md:min-h-[420px] flex items-center transition-colors duration-500"
      style={{ background: HERO_SLIDES[index].bgGradient ?? HERO_SLIDES[index].bg ?? "#ffffff" }}
    >
      {/* Subtle blueprint pattern */}
      <div className="absolute inset-0 bg-blueprint opacity-[0.05]" aria-hidden />

      {/* Sliding image track — horizontal slide */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="flex h-full w-full transition-transform duration-[700ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {HERO_SLIDES.map((s, i) => (
            <div key={s.key} className="relative h-full w-full shrink-0">
              <img
                src={s.image}
                alt=""
                width={1600}
                height={1200}
                loading={i === 0 ? "eager" : "lazy"}
                className="h-full w-full object-contain scale-110 [image-rendering:auto] [filter:contrast(1.08)_saturate(1.1)_brightness(1.02)]"
                style={{ objectPosition: s.objectPosition ?? "right center" }}
                aria-hidden
              />
            </div>
          ))}
        </div>
        {/* Left wash keeps headline legible while image blends into white */}
        <div
          className="absolute inset-0 md:w-[65%]"
          style={{
            background:
              "linear-gradient(to right, #ffffff 0%, rgba(255,255,255,0.95) 45%, rgba(255,255,255,0.7) 70%, rgba(255,255,255,0) 100%)",
          }}
          aria-hidden
        />
      </div>


      <div className="container-page relative py-6 md:py-8 md:flex md:items-center">

        <div className="relative w-full md:max-w-2xl">
          {HERO_SLIDES.map((s, i) => (
            <div
              key={s.key}
              className={`transition-opacity duration-500 ${i === index ? "opacity-100" : "pointer-events-none absolute inset-0 opacity-0"}`}
              aria-hidden={i !== index}
            >
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand/30 bg-brand/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-brand">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                {t(`home.hero.${s.key}.kicker`)}
              </span>
              <h1 className="mt-4 text-balance text-3xl font-black leading-[1.02] tracking-[-0.02em] text-ink md:text-6xl" style={{ fontFamily: '"Urbanist", ui-sans-serif, system-ui, sans-serif', textShadow: "0 1px 2px rgba(255,255,255,0.9), 0 2px 8px rgba(255,255,255,0.7)" }}>
                {t(`home.hero.${s.key}.title`)} <span className="text-brand">{t(`home.hero.${s.key}.highlight`)}</span>
              </h1>
              <p
                className="mt-3 max-w-xl text-sm font-bold leading-relaxed text-ink md:text-base"
                style={{ textShadow: "0 1px 2px rgba(255,255,255,0.95), 0 2px 8px rgba(255,255,255,0.8)" }}
              >
                {t(`home.hero.${s.key}.lead`)}
              </p>
              {s.key === "compressors" && (
                <div className="relative mt-4 max-w-xl pl-4" style={{ textShadow: "0 1px 2px rgba(255,255,255,0.95), 0 2px 8px rgba(255,255,255,0.85)" }}>
                  <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-brand-gradient" />
                  <p className="text-sm font-bold leading-snug text-ink">
                    {t("home.hero.compressors.detail")}
                  </p>
                  <p className="mt-2 text-sm font-extrabold leading-snug text-ink">
                    {t("home.hero.compressors.models")}
                  </p>
                </div>
              )}
              {(s.key === "agricultural" || s.key === "ice-cream" || s.key === "snowflake-ice" || s.key === "rock-breakers" || s.key === "bakery" || s.key === "food" || s.key === "industrial") && (
                <div className="relative mt-4 max-w-xl pl-4" style={{ textShadow: "0 1px 2px rgba(255,255,255,0.95), 0 2px 8px rgba(255,255,255,0.85)" }}>
                  <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-brand-gradient" />
                  <p className="text-sm font-bold leading-snug text-ink">
                    {t(`home.hero.${s.key}.detail`)}
                  </p>
                </div>
              )}
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/products/$category"
                  params={{ category: s.category }}
                  className="group inline-flex items-center gap-2 rounded-md bg-brand-gradient px-6 py-3 text-sm font-bold text-brand-foreground shadow-brand transition hover:translate-y-[-1px] hover:opacity-95"
                >
                  {t(`home.hero.${s.key}.cta`)}
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/support"
                  className="inline-flex items-center gap-1.5 px-2 py-3 text-sm font-semibold text-muted-foreground underline-offset-4 transition hover:text-brand hover:underline"
                >
                  {t("home.hero.talkToSales")}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => go(-1)}
        aria-label="Previous slide"
        className="absolute bottom-5 right-20 z-10 grid h-10 w-10 place-items-center rounded-full border border-border bg-white/90 text-ink shadow-sm backdrop-blur transition hover:border-brand hover:text-brand"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        aria-label="Next slide"
        className="absolute bottom-5 right-5 z-10 grid h-10 w-10 place-items-center rounded-full border border-border bg-white/90 text-ink shadow-sm backdrop-blur transition hover:border-brand hover:text-brand"
      >
        <ChevronRight className="h-5 w-5" />
      </button>


      <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2">
        {HERO_SLIDES.map((s, i) => (
          <button
            key={s.key}
            type="button"
            onClick={() => {
              pauseAuto();
              setIndex(i);
            }}
            aria-label={t(`home.hero.${s.key}.kicker`)}
            className={`h-1.5 rounded-full transition-all ${i === index ? "w-8 bg-brand" : "w-4 bg-muted-foreground/30 hover:bg-muted-foreground/60"}`}
          />
        ))}
      </div>

      {/* Hidden page watermark — bottom-left of hero section */}
      <div className="pointer-events-none absolute bottom-2 left-4 z-10 select-none opacity-[0.03]" aria-hidden>
        <span className="block text-[8px] font-extrabold tracking-[0.22em] text-ink">RM</span>
        <span className="block text-[6px] font-medium tracking-wide text-ink">Website created by Rian Manocha</span>
      </div>
    </section>
  );
}

const CLIENT_LOGOS = [
  { name: "Heat Onn", src: clientHeatOnn.url },
  { name: "Vinpat Machinery", src: clientVinpat.url },
  { name: "HVF Agency", src: clientHvf.url },
  { name: "Hari Om Enterprises", src: clientHariOm.url },
  { name: "Akaal Industries", src: clientAkaal.url },
  { name: "Creature Industry", src: clientCreature.url },
  { name: "Sonar", src: clientSonar.url },
  { name: "Guwahati Trade Center", src: clientGtc.url },
];

function ClientsMarquee() {
  const t = useT();
  const loop = [...CLIENT_LOGOS, ...CLIENT_LOGOS];
  return (
    <section className="bg-surface-tint py-16 md:py-20">
      <div className="container-page">
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand">
              {t("home.clients.kicker")}
            </span>
            <h2 className="mt-2 text-3xl font-black text-ink md:text-4xl">
              {t("home.clients.h2")}
            </h2>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground">
              {t("home.clients.lead")}
            </p>
          </div>
        </Reveal>

        <div
          className="group relative mt-10 overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          }}
        >
          <div className="marquee-track flex w-max gap-6 group-hover:[animation-play-state:paused]">
            {loop.map((c, i) => (
              <div
                key={`${c.name}-${i}`}
                className="flex h-24 w-44 shrink-0 items-center justify-center rounded-xl border border-border bg-white p-4 shadow-sm transition hover:border-brand hover:shadow-elegant"
              >
                <img
                  src={c.src}
                  alt={c.name}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        <Reveal delay={120}>
          <div className="mt-10 flex flex-col items-center gap-3 text-center">
            <p className="text-sm font-semibold text-ink">
              {t("home.clients.ctaLead")}
            </p>
            <Link
              to="/support"
              hash="inquiry"
              className="group inline-flex items-center gap-2 rounded-md bg-brand-gradient px-6 py-3 text-sm font-bold text-brand-foreground shadow-brand transition hover:translate-y-[-1px]"
            >
              {t("home.clients.cta")}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}



export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EMTEX Machinery — Industrial, Agricultural & Food Machinery Since 1984" },
      {
        name: "description",
        content:
          "Hydraulic rock breakers, rice mills, CNC, press brakes, color sorters and more. Manufactured and traded by Emtex Machinery Pvt Ltd.",
      },
    ],
  }),
  component: Home,
});




function Home() {
  const t = useT();
  return (
    <>
      <HeroCarousel />


      {/* Product Range */}
      <section id="product-range" className="relative bg-surface-tint py-14 md:py-20">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent" />
        <div className="container-page">
          <Reveal>
            <div className="flex flex-col items-start gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand">
                {t("home.rangeBig.kicker")}
              </span>
              <h2 className="text-balance text-3xl font-black text-ink md:text-5xl">
                {t("home.rangeBig.h2")}
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((c, i) => {
              const visual = CATEGORY_VISUALS[c.slug];
              const Icon = visual?.Icon ?? Cog;
              const catTitle = t(`cat.${c.slug}.title`);
              const catDesc = t(`cat.${c.slug}.desc`);
              return (
                <Reveal key={c.slug} delay={i * 120}>
                  <Link
                    to="/products/$category"
                    params={{ category: c.slug }}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-brand/15 bg-card transition hover:-translate-y-1 hover:border-brand hover:shadow-brand"
                  >
                    <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand-gradient transition-transform duration-500 group-hover:scale-x-100" />
                    <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-white via-surface to-surface-tint">
                      <img
                        src={visual?.img}
                        alt={catTitle}
                        className="h-full w-full object-contain p-4 transition duration-700 group-hover:scale-105 [filter:contrast(1.06)_saturate(1.08)]"
                        loading="lazy"
                      />
                      <div className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/95 text-brand shadow-md">
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/10 to-transparent" />
                    </div>
                    <div className="flex flex-1 flex-col gap-3 px-5 py-4">
                      <div>
                        <h3 className="text-base font-bold text-ink">{catTitle}</h3>
                        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                          {catDesc}
                        </p>
                      </div>
                      <span className="inline-flex w-fit items-center gap-1.5 rounded-md border border-brand px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-brand transition group-hover:bg-brand group-hover:text-brand-foreground">
                        {t("home.rangeBig.viewProducts")}
                        <ArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" />
                      </span>
                    </div>
                    <span className="pointer-events-none absolute -right-12 -top-12 h-24 w-24 rotate-12 bg-brand/10 transition duration-500 group-hover:right-0 group-hover:top-0 group-hover:rotate-0" />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>






      {/* Why Choose Emtex */}
      <section className="relative overflow-hidden bg-surface-ink py-16 text-white md:py-24">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-blueprint opacity-[0.06]" />
        <div aria-hidden className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-brand/20 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-brand/10 blur-3xl" />

        <div className="container-page relative">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-block rounded-full border border-brand/40 bg-brand/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-brand">
                {t("home.why.kicker")}
              </span>
              <h2 className="mt-4 text-balance text-3xl font-black leading-tight text-white md:text-5xl">
                {t("home.why.h2")}
              </h2>
              <div className="mx-auto mt-5 h-[3px] w-16 rounded-full bg-brand-gradient" />
            </div>
          </Reveal>

          <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:items-center">
            {/* Image side */}
            <Reveal>
              <div className="relative">
                <div aria-hidden className="absolute -inset-3 rounded-3xl bg-brand-gradient opacity-30 blur-2xl" />
                <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-elegant ring-1 ring-white/5">
                  <img
                    src={whyBannerImg.url}
                    alt="EMTEX engineering and service team"
                    loading="lazy"
                    className="h-full w-full object-cover"
                    style={{ filter: "contrast(1.05) saturate(1.08)" }}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                    <p className="max-w-lg text-sm font-semibold leading-relaxed text-white md:text-base">
                      {t("home.why.banner")}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Feature cards */}
            <div className="space-y-4">
              {[
                { Icon: Users, key: "card1" },
                { Icon: MapPin, key: "card2" },
                { Icon: ShieldCheck, key: "card3" },
              ].map((f, i) => (
                <Reveal key={f.key} delay={i * 100}>
                  <div className="group relative flex gap-5 overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition hover:border-brand/50 hover:bg-white/[0.07]">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-brand/15 text-brand ring-1 ring-brand/30 transition group-hover:bg-brand group-hover:text-white">
                      <f.Icon className="h-6 w-6" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-lg font-bold text-white">{t(`home.why.${f.key}.title`)}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-white/70">{t(`home.why.${f.key}.desc`)}</p>
                    </div>
                    <span className="pointer-events-none absolute inset-y-0 left-0 w-[3px] scale-y-0 bg-brand-gradient transition-transform duration-500 group-hover:scale-y-100" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Stat strip */}
          <Reveal delay={200}>
            <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-4">
              {[
                { n: "35+", l: "Years of expertise" },
                { n: "5000+", l: "Machines delivered" },
                { n: "PAN India", l: "Service network" },
                { n: "24/7", l: "After-sales support" },
              ].map((s) => (
                <div key={s.l} className="bg-surface-ink px-6 py-6 text-center">
                  <div className="text-2xl font-black text-brand md:text-3xl">{s.n}</div>
                  <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-white/60">{s.l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

      {/* Hidden page watermark — Why Choose Emtex section */}
      <div className="pointer-events-none absolute bottom-3 right-4 select-none opacity-[0.08]" aria-hidden>
        <span className="block text-[8px] font-extrabold tracking-[0.22em] text-white/70">RM</span>
        <span className="block text-[6px] font-medium tracking-wide text-white/70">Website created by Rian Manocha</span>
      </div>
    </section>

      {/* Clients marquee */}
      <ClientsMarquee />


      {/* Socials */}
      <section className="bg-surface-tint py-24">
        <div className="container-page text-center">
          <Reveal>
            <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand">
              {t("home.socials.kicker")}
            </div>
            <h2 className="mt-2 text-3xl font-black text-ink md:text-4xl">
              {t("home.socials.h2")}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground">
              {t("home.socials.lead")}
            </p>
          </Reveal>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            {SOCIALS.map((s, i) => (
              <Reveal key={s.name} delay={i * 100}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center gap-3 rounded-xl border border-border bg-card px-6 py-5 transition hover:border-brand hover:shadow-elegant"
                >
                  <span className="grid h-12 w-12 place-items-center overflow-hidden rounded-full bg-muted transition group-hover:bg-brand/10">
                    {s.icon ? (
                      <s.icon className="h-6 w-6 text-muted-foreground transition group-hover:text-brand" />
                    ) : s.imgSrc ? (
                      <img src={s.imgSrc} alt={s.name} className="h-8 w-8 object-contain" loading="lazy" />
                    ) : null}
                  </span>
                  <span className="text-sm font-bold text-ink">
                    {s.name === "Justdial" ? t("social.justdial.label") : s.name}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {s.name === "Justdial" ? t("social.justdial.handle") : s.handle}
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
