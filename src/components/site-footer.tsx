import { Link } from "@tanstack/react-router";
import { CATEGORIES, CONTACT } from "@/lib/products";
import { useT } from "@/lib/i18n";
import logoAsset from "@/assets/emtex-logo.png.asset.json";

export function SiteFooter() {
  const t = useT();
  return (
    <footer className="bg-[oklch(0.13_0.02_260)] text-white/80">
      <div className="container-page grid gap-10 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <img
            src={logoAsset.url}
            alt="EMTEX Machinery"
            className="h-12 w-auto"
          />
          <p className="mt-4 max-w-md text-sm text-white/65">{t("footer.about")}</p>
        </div>
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-white">
            {t("footer.products")}
          </div>
          <ul className="mt-4 space-y-2 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link
                  to="/products/$category"
                  params={{ category: c.slug }}
                  className="text-white/70 transition hover:text-brand"
                >
                  {t(`cat.${c.slug}.title`)}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/news" className="text-white/70 transition hover:text-brand">
                {t("nav.news")}
              </Link>
            </li>
            <li>
              <Link to="/careers" className="text-white/70 transition hover:text-brand">
                {t("nav.careers")}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-white">
            {t("footer.contact")}
          </div>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>{CONTACT.name}</li>
            <li>
              <a
                className="transition hover:text-brand"
                href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
              >
                {CONTACT.phone}
              </a>
            </li>
            {CONTACT.emails.map((email) => (
              <li key={email}>
                <a className="transition hover:text-brand" href={`mailto:${email}`}>
                  {email}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page relative flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/55 md:flex-row">
          <span>
            © {new Date().getFullYear()} Emtex Machinery Pvt Ltd. {t("footer.rights")}
          </span>
          <span>{t("footer.engineered")}</span>
          {/* Hidden page watermark */}
          <div className="pointer-events-none select-none opacity-[0.08] md:absolute md:right-4 md:bottom-2" aria-hidden>
            <span className="block text-[8px] font-extrabold tracking-[0.22em] text-white/70">RM</span>
            <span className="block text-[6px] font-medium tracking-wide text-white/70">Website created by Rian Manocha</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
