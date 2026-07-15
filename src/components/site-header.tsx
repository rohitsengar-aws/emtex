import { Link, useRouterState } from "@tanstack/react-router";
import logoAsset from "@/assets/emtex-logo.png.asset.json";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Globe, Home, Menu, ShieldCheck, X } from "lucide-react";
import { CATEGORIES, productsByCategory, type Product } from "@/lib/products";
import { LANGS, useLang, useT } from "@/lib/i18n";
import { YoutubeIcon, InstagramIcon, FacebookIcon } from "@/components/social-icons";

const JUSTDIAL_URL =
  "https://www.justdial.com/Delhi/Emtex-Machinery-Pvt-Ltd-in-Jhandewalan/group?trkid=2309831455&term=Emtex%20mavhinery";


function Logo({ scrolled }: { scrolled: boolean }) {
  return (
    <Link to="/" className="flex items-center">
      <img
        src={logoAsset.url}
        alt="EMTEX Machinery"
        className={`w-auto transition-all duration-300 ${scrolled ? "h-12" : "h-16"}`}
      />
    </Link>
  );
}

function UtilityBar() {
  return (
    <div className="hidden border-b border-white/10 bg-[oklch(0.16_0.02_260)] text-white md:block">
      <div className="container-page flex h-9 items-center justify-between gap-4 text-[11px]">
        <div className="flex items-center gap-2 text-white/90">
          <ShieldCheck className="h-3.5 w-3.5 text-brand" />
          <span className="font-semibold tracking-wide">
            Government e-Marketplace (GeM) Registered
          </span>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="https://www.youtube.com/@emtex86"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="text-white/70 transition hover:text-brand"
          >
            <YoutubeIcon className="h-4 w-4" />
          </a>
          <a
            href="https://www.instagram.com/emtex.machinery/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-white/70 transition hover:text-brand"
          >
            <InstagramIcon className="h-4 w-4" />
          </a>
          <a
            href="https://www.facebook.com/emtex86/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="text-white/70 transition hover:text-brand"
          >
            <FacebookIcon className="h-4 w-4" />
          </a>

          <a
            href={JUSTDIAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Just Dial"
            className="rounded border border-white/25 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-white/85 transition hover:border-brand hover:text-brand"
          >
            JD
          </a>
        </div>
      </div>
    </div>
  );
}


function LanguageSwitcher() {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const current = LANGS.find((l) => l.code === lang)!;
  return (
    <div className="relative" onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        onMouseEnter={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-foreground transition hover:border-brand hover:text-brand"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <Globe className="h-3.5 w-3.5" />
        <span>{current.native}</span>
        <ChevronDown className="h-3 w-3" />
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-1 min-w-[140px] overflow-hidden rounded-md border border-border bg-popover shadow-lg"
        >
          {LANGS.map((l) => (
            <button
              key={l.code}
              type="button"
              onClick={() => {
                setLang(l.code);
                setOpen(false);
              }}
              className={`flex w-full items-center justify-between px-3 py-2 text-left text-sm transition hover:bg-accent hover:text-accent-foreground ${
                l.code === lang ? "bg-accent text-accent-foreground" : ""
              }`}
            >
              <span>{l.native}</span>
              <span className="text-xs text-muted-foreground">{l.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ProductsDropdown() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [activeCat, setActiveCat] = useState<(typeof CATEGORIES)[number]["slug"]>(
    CATEGORIES[0].slug,
  );
  const activeProducts = productsByCategory(activeCat);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Close on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Outside click + Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        panelRef.current?.contains(target) ||
        triggerRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1 px-1 py-2 text-sm font-medium text-foreground transition hover:text-brand"
      >
        {t("nav.products")}
        <ChevronDown
          className="h-3.5 w-3.5 transition-transform"
          style={{ transform: open ? "rotate(180deg)" : undefined }}
        />
      </button>
      {open && (
        <div
          ref={panelRef}
          role="menu"
          className="fixed left-1/2 top-[var(--header-bottom,4.5rem)] z-50 w-[min(1100px,96vw)] -translate-x-1/2 pt-2"
          onClick={(e) => {
            // close when a link inside is clicked
            const el = e.target as HTMLElement;
            if (el.closest("a")) setOpen(false);
          }}
        >
          <div className="overflow-hidden rounded-xl border border-border bg-popover shadow-2xl">
            {/* Primary bar: categories */}
            <div className="flex items-center gap-1 border-b border-border bg-muted/40 px-3 py-2">
              {CATEGORIES.map((c) => {
                const isActive = c.slug === activeCat;
                return (
                  <button
                    key={c.slug}
                    type="button"
                    onMouseEnter={() => setActiveCat(c.slug)}
                    onFocus={() => setActiveCat(c.slug)}
                    className={`rounded-md px-3 py-1.5 text-sm font-semibold transition ${
                      isActive
                        ? "bg-brand text-brand-foreground shadow-sm"
                        : "text-foreground hover:bg-accent hover:text-brand"
                    }`}
                  >
                    {t(`cat.${c.slug}.title`)}
                  </button>
                );
              })}
            </div>
            {/* Sub bar: products of active category */}
            <div className="max-h-[60vh] overflow-y-auto px-4 py-4">
              <div className="grid gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
                {activeProducts.map((p: Product) => (
                  <Link
                    key={p.slug}
                    to="/products/$category/$slug"
                    params={{ category: p.category, slug: p.slug }}
                    className="group flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-foreground transition hover:bg-accent hover:text-brand"
                  >
                    <span className="h-1 w-1 shrink-0 rounded-full bg-brand/60 transition group-hover:bg-brand" />
                    <span className="line-clamp-1">{p.name}</span>
                  </Link>
                ))}
              </div>
            </div>
            {/* Bottom action bar: view all */}
            <div className="border-t border-border bg-muted/40 px-4 py-3">
              <Link
                to="/products/$category"
                params={{ category: activeCat }}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-brand-foreground shadow-sm transition hover:bg-brand/90"
              >
                {t("header.viewAll")} {t(`cat.${activeCat}.title`)}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function SiteHeader() {
  const t = useT();
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setMounted(true);
    const el = sentinelRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const transitionCls = mounted ? "transition-all duration-300" : "";
  return (
    <>
      <div ref={sentinelRef} aria-hidden className="h-px w-full" />
      <UtilityBar />
      <header
        className={`sticky top-0 z-40 border-b ${transitionCls} ${
          scrolled
            ? "border-border bg-background shadow-sm"
            : "border-transparent bg-background"
        }`}
      >

      <div className={`container-page flex items-center justify-between gap-4 ${transitionCls} ${scrolled ? "h-16" : "h-24"}`}>

        <Logo scrolled={scrolled} />

        <nav className="hidden items-center gap-7 md:flex">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition hover:text-brand"
            activeProps={{ className: "text-brand" }}
            activeOptions={{ exact: true }}
          >
            <Home className="h-4 w-4" />
            Home
          </Link>
          <Link
            to="/about"
            className="text-sm font-medium text-foreground transition hover:text-brand"
            activeProps={{ className: "text-brand" }}
          >
            {t("nav.about")}
          </Link>
          <ProductsDropdown />
          <Link
            to="/support"
            className="text-sm font-medium text-foreground transition hover:text-brand"
            activeProps={{ className: "text-brand" }}
          >
            {t("nav.support")}
          </Link>
          <Link
            to="/careers"
            className="text-sm font-medium text-foreground transition hover:text-brand"
            activeProps={{ className: "text-brand" }}
          >
            {t("nav.careers")}
          </Link>
        </nav>


        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-md border border-border md:hidden"
            onClick={() => setMobile((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobile ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobile && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="container-page flex flex-col py-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 py-2 text-sm font-medium"
              onClick={() => setMobile(false)}
            >
              <Home className="h-4 w-4" />
              Home
            </Link>
            <Link
              to="/about"
              className="py-2 text-sm font-medium"
              onClick={() => setMobile(false)}
            >
              {t("nav.about")}
            </Link>
            <div className="py-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {t("nav.products")}
              </div>
              <div className="mt-1 flex flex-col gap-3">
                {CATEGORIES.map((c) => (
                  <div key={c.slug}>
                    <Link
                      to="/products/$category"
                      params={{ category: c.slug }}
                      className="block py-1 pl-3 text-sm font-semibold text-brand"
                      onClick={() => setMobile(false)}
                    >
                      {t(`cat.${c.slug}.title`)}
                    </Link>
                    <div className="ml-3 flex flex-col border-l border-border pl-3">
                      {productsByCategory(c.slug).map((p: Product) => (
                        <Link
                          key={p.slug}
                          to="/products/$category/$slug"
                          params={{ category: p.category, slug: p.slug }}
                          className="py-1 text-xs text-muted-foreground hover:text-brand"
                          onClick={() => setMobile(false)}
                        >
                          {p.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <Link
              to="/support"
              className="py-2 text-sm font-medium"
              onClick={() => setMobile(false)}
            >
              {t("nav.support")}
            </Link>

            <Link
              to="/careers"
              className="py-2 text-sm font-medium"
              onClick={() => setMobile(false)}
            >
              {t("nav.careers")}
            </Link>
          </div>
        </div>
      )}
      </header>
    </>
  );
}

