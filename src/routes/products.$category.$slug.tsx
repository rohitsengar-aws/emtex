import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Phone, Mail, User } from "lucide-react";
import { findProduct, CONTACT, type Category } from "@/lib/products";
import { useT } from "@/lib/i18n";
import { ProductImageSlider } from "@/components/product-image-slider";
import { UniformProductImage } from "@/components/uniform-product-image";

export const Route = createFileRoute("/products/$category/$slug")({
  loader: ({ params }) => {
    const product = findProduct(params.category as Category, params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — EMTEX Machinery` },
          { name: "description", content: loaderData.product.tagline },
          { property: "og:title", content: `${loaderData.product.name} — EMTEX` },
          { property: "og:description", content: loaderData.product.tagline },
          { property: "og:image", content: loaderData.product.image },
        ]
      : [],
  }),
  component: ProductPage,
  notFoundComponent: () => (
    <div className="container-page py-24 text-center">
      <h1 className="text-3xl font-bold">Product not found</h1>
      <Link to="/" className="mt-4 inline-block text-brand">
        Back home
      </Link>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="container-page py-24 text-center">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="mt-2 text-muted-foreground">{error.message}</p>
    </div>
  ),
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const t = useT();
  const variantWord =
    product.models.length === 1 ? t("product.models.variant") : t("product.models.variants");

  return (
    <>
      <section className="border-b border-border bg-surface">
        <div className="container-page py-6">
          <Link
            to="/products/$category"
            params={{ category: product.category }}
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-brand"
          >
            <ArrowLeft className="h-4 w-4" />
            {t("products.backTo")} {product.category}
          </Link>
        </div>
      </section>

      {/* Compact header */}
      <section className={product.slug === "hydraulic-rock-breaker" ? "border-b border-border bg-white" : "border-b border-border bg-hero"}>
        <div className="container-page grid gap-6 py-8 md:grid-cols-[260px_1fr] md:items-center md:py-10">
          {product.images && product.images.length > 1 ? (
            <ProductImageSlider images={product.images} alt={product.name} />
          ) : (
            <UniformProductImage src={product.image} alt={product.name} loading="eager" blend={product.slug !== "hydraulic-rock-breaker"} />
          )}
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              {product.category} · {product.models.length} {variantWord}
            </div>
            <h1 className="mt-2 text-3xl font-bold text-ink md:text-4xl">{product.name}</h1>
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground md:text-base">
              {product.tagline}
            </p>
          </div>
        </div>
      </section>




      {/* MODELS — primary content */}
      <section className="container-page py-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-ink md:text-3xl">{t("product.models.h2")}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{t("product.models.sub")}</p>
          </div>
          <div className="hidden text-sm font-semibold text-brand sm:block">
            {product.models.length} {variantWord}
          </div>
        </div>

        <div className="mt-8 grid gap-6">
          {product.models.map((m: typeof product.models[number], idx: number) => {
            const prevGroup = idx > 0 ? product.models[idx - 1].group : undefined;
            const showGroupHeader = m.group && m.group !== prevGroup;
            return (
              <div key={m.name}>
                {showGroupHeader && (
                  <div className="mb-3 mt-2 flex items-center gap-3">
                    <span className="h-px flex-1 bg-border" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand">
                      {m.group}
                    </span>
                    <span className="h-px flex-1 bg-border" />
                  </div>
                )}
                <article className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                  <header className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border bg-surface px-6 py-4">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
                        {t("product.model")}
                      </div>
                      <h3 className="mt-0.5 font-display text-2xl font-bold text-ink">{m.name}</h3>
                    </div>
                    <p className="max-w-md text-sm text-muted-foreground">{m.description}</p>
                  </header>
                  <dl className="grid gap-3 p-6 sm:grid-cols-2 lg:grid-cols-3">
                    {m.specs.map((s: { label: string; value: string }) => (
                      <div
                        key={s.label}
                        className="rounded-md border border-border bg-surface px-4 py-3"
                      >
                        <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                          {s.label}
                        </dt>
                        <dd className="mt-1 text-sm font-semibold text-ink">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              </div>
            );
          })}
        </div>
      </section>

      {product.accessories && product.accessories.length > 0 && (
        <section className="container-page pb-16">
          <h2 className="text-2xl font-bold text-ink md:text-3xl">{t("product.accessories.h2")}</h2>
          <p className="mt-2 text-sm text-muted-foreground">{t("product.accessories.sub")}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {product.accessories.map((item: string) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3"
              >
                <span className="inline-block h-2 w-2 rounded-full bg-brand" />
                <span className="text-sm font-medium text-ink">{item}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {product.compatibility && (
        <section className="container-page pb-16">
          <h2 className="text-2xl font-bold text-ink md:text-3xl">{product.compatibility.title}</h2>
          {product.compatibility.note && (
            <p className="mt-2 text-sm text-muted-foreground">{product.compatibility.note}</p>
          )}
          <div className="mt-6 overflow-x-auto rounded-xl border border-border bg-card shadow-sm">
            <table className="w-full min-w-[720px] border-collapse text-sm">
              <thead>
                <tr className="bg-surface">
                  <th className="sticky left-0 z-10 bg-surface px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-brand">
                    Model
                  </th>
                  {product.compatibility.brands.map((b: string) => (
                    <th
                      key={b}
                      className="border-l border-border px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      {b}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {product.compatibility.rows.map((row: { model: string; values: string[] }) => (
                  <tr key={row.model} className="border-t border-border">
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-card px-4 py-3 text-left font-display text-sm font-bold text-ink"
                    >
                      {row.model}
                    </th>
                    {row.values.map((v: string, i: number) => (
                      <td
                        key={i}
                        className="border-l border-border px-4 py-3 align-middle text-sm text-ink"
                      >
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* MORE INFO — at the bottom */}
      <section className="border-t border-border bg-surface">
        <div className="container-page py-12">
          <div className="mx-auto max-w-2xl rounded-xl border border-brand/20 bg-accent/60 p-6 md:p-8">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-dark">
              {t("product.moreInfo.kicker")}
            </div>
            <h2 className="mt-2 text-2xl font-bold text-ink">
              {t("product.moreInfo.h2")} — {product.name}
            </h2>
            <div className="mt-5 space-y-3">
              <div className="flex items-center gap-3 text-sm text-ink">
                <User className="h-4 w-4 text-brand" />
                <span className="font-semibold">
                  {t("product.moreInfo.contact")}: {CONTACT.name}
                </span>
              </div>
              <a
                href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 text-sm text-ink hover:text-brand"
              >
                <Phone className="h-4 w-4 text-brand" />
                <span>
                  {t("product.moreInfo.phone")}: {CONTACT.phone}
                </span>
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-3 text-sm text-ink hover:text-brand"
              >
                <Mail className="h-4 w-4 text-brand" />
                <span>{CONTACT.email}</span>
              </a>
            </div>
            <Link
              to="/support"
              search={{ product: product.name }}
              hash="inquiry"
              className="mt-6 inline-flex w-full items-center justify-center rounded-md bg-brand-gradient px-5 py-3 text-sm font-semibold text-brand-foreground shadow-brand transition hover:opacity-95"
            >
              {t("cta.inquiry.button")}
            </Link>
            <p className="mt-5 text-xs text-muted-foreground">{t("product.moreInfo.note")}</p>
          </div>
        </div>
      </section>
    </>
  );
}
