import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Users, MapPin, Factory } from "lucide-react";
import { useT } from "@/lib/i18n";
import factoryAsset from "@/assets/emtex-factory.png.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About EMTEX — Machine Tools & Industrial Machinery Since 1986" },
      {
        name: "description",
        content:
          "Founded in 1986 by Mr. R K Gupta (IIT Kharagpur, 1972 Mechanical), Emtex Machinery Pvt Ltd supplies machine tools, workshop, construction, industrial and agricultural machinery across India and worldwide.",
      },
      { property: "og:title", content: "About EMTEX Machinery Pvt Ltd" },
      {
        property: "og:description",
        content:
          "A value-driven, customer-focused supplier of quality machine tools and industrial machinery since 1986.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  const t = useT();
  return (
    <>
      <section className="relative overflow-hidden bg-hero">
        <div className="absolute inset-0 bg-blueprint opacity-30" aria-hidden />
        <div className="container-page relative py-20 md:py-24">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            {t("about.kicker")}
          </div>
          <h1 className="mt-3 max-w-3xl text-balance text-4xl font-bold text-ink md:text-5xl">
            {t("about.h1")}
          </h1>
          <div className="mt-5 inline-flex items-start gap-2 text-sm text-muted-foreground">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            <span>{t("branches.line")}</span>
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="grid gap-12 md:grid-cols-3">
          <div className="md:col-span-2 space-y-6 text-base leading-relaxed text-foreground">
            <p
              className="text-lg leading-relaxed"
              dangerouslySetInnerHTML={{ __html: t("about.p1.html") }}
            />

            <figure className="my-8 overflow-hidden rounded-xl border border-border shadow-sm">
              <img
                src={factoryAsset.url}
                alt="EMTEX Machinery manufacturing facility"
                className="h-auto w-full object-cover"
                loading="lazy"
              />
              <figcaption className="bg-card px-4 py-2 text-sm text-muted-foreground">
                {t("about.figcaption")}
              </figcaption>
            </figure>

            <div className="rounded-xl border-l-4 border-brand bg-accent/40 px-5 py-4">
              <p dangerouslySetInnerHTML={{ __html: t("about.callout.html") }} />
            </div>

            <p dangerouslySetInnerHTML={{ __html: t("about.p3.html") }} />

            <p dangerouslySetInnerHTML={{ __html: t("about.p4.html") }} />
          </div>

          <aside className="space-y-3">
            {[
              { icon: Factory, k: t("about.badges.years.k"), v: t("about.badges.years.v") },
              { icon: Users, k: t("about.badges.team.k"), v: t("about.badges.team.v") },
              { icon: MapPin, k: t("about.badges.global.k"), v: t("about.badges.global.v") },
              { icon: CheckCircle2, k: t("about.badges.quality.k"), v: t("about.badges.quality.v") },
            ].map(({ icon: Icon, k, v }) => (
              <div
                key={k}
                className="flex items-start gap-3 rounded-lg border border-border bg-card p-4"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-accent text-brand">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-semibold text-ink">{k}</div>
                  <div className="text-sm text-muted-foreground">{v}</div>
                </div>
              </div>
            ))}
          </aside>
        </div>
      </section>
    </>
  );
}
