import { createFileRoute, Link, notFound, Outlet, useParams } from "@tanstack/react-router";
import { Flame } from "lucide-react";
import { CATEGORIES, productsByCategory, type Category, type Product } from "@/lib/products";
import { useT } from "@/lib/i18n";
import { ProductCarousel } from "@/components/product-carousel";
import { useRecentBadge } from "@/lib/recent";
import { ProductNewBadge } from "@/components/new-badge";
import { ProductImageSlider } from "@/components/product-image-slider";
import { UniformProductImage } from "@/components/uniform-product-image";


export const Route = createFileRoute("/products/$category")({
  loader: ({ params }) => {
    const cat = CATEGORIES.find((c) => c.slug === params.category);
    if (!cat) throw notFound();
    return { category: cat };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.category.title} — EMTEX Machinery` },
          { name: "description", content: loaderData.category.description },
          { property: "og:title", content: `${loaderData.category.title} — EMTEX` },
          { property: "og:description", content: loaderData.category.description },
        ]
      : [],
  }),
  component: CategoryPage,
  notFoundComponent: () => (
    <div className="container-page py-24 text-center">
      <h1 className="text-3xl font-bold">Category not found</h1>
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

function CategoryPage() {
  const { category } = Route.useLoaderData();
  const products = productsByCategory(category.slug as Category);
  const t = useT();

  const params = useParams({ strict: false });
  const isCategoryLeaf = !params.slug;


  const compact = category.slug === "industrial" || category.slug === "food" || category.slug === "agricultural" || category.slug === "rock-breakers" || category.slug === "compressors";
  const showCarousel = compact;

  return (
    <>
      {isCategoryLeaf && (
        <>
          <section className={category.slug === "rock-breakers" ? "relative overflow-hidden bg-white" : "relative overflow-hidden bg-hero"}>
            {category.slug !== "rock-breakers" && <div className="absolute inset-0 bg-blueprint opacity-30" aria-hidden />}
            <div className={compact ? "container-page relative py-6 md:py-10" : "container-page relative py-16 md:py-20"}>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                {t("products.kicker")}
              </div>
              <h1 className="mt-3 max-w-3xl text-balance text-4xl font-bold text-ink md:text-5xl">
                {t(`cat.${category.slug}.title`)}
              </h1>
              <p className="mt-4 max-w-2xl text-base text-muted-foreground">
                {t(`cat.${category.slug}.desc`)}
              </p>
            </div>
          </section>




          <section className={compact ? "container-page py-6" : "container-page py-16"}>
            {products.length === 0 ? (
              <div className="rounded-lg border border-dashed border-border p-12 text-center text-muted-foreground">
                {t("products.empty")}
              </div>
            ) : (
              <>
                {showCarousel && (
                  <div className="mb-12">
                    <ProductCarousel products={products} />
                  </div>
                )}
                <div className="grid items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {products.map((p) => {
                    const isBestseller =
                      category.slug === "industrial" &&
                      ["vertical-turret-milling-machine", "radial-drilling", "universal-milling-machine"].includes(p.slug);
                    return (
                      <ProductCard
                        key={p.slug}
                        product={p}
                        isBestseller={isBestseller}
                      />
                    );
                  })}
                </div>

              </>
            )}
          </section>

          <section className="border-t border-border bg-accent/40">
            <div className="container-page py-10">
              <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 rounded-xl border border-brand/20 bg-card p-6 text-center md:flex-row md:justify-between md:text-left">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                    {t("cta.inquiry.kicker")}
                  </div>
                  <h3 className="mt-1 text-lg font-bold text-ink md:text-xl">
                    {t("cta.inquiry.title")}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{t("cta.inquiry.lead")}</p>
                </div>
                <Link
                  to="/support"
                  hash="inquiry"
                  className="shrink-0 inline-flex items-center justify-center rounded-md bg-brand-gradient px-5 py-3 text-sm font-semibold text-brand-foreground shadow-brand transition hover:opacity-95"
                >
                  {t("cta.inquiry.button")}
                </Link>
              </div>
            </div>
          </section>
        </>
      )}
      <Outlet />
    </>
  );
}

function ProductCard({
  product,
  isBestseller,
}: {
  product: Product;
  isBestseller: boolean;
}) {
  const { isNew, dismiss } = useRecentBadge("product", product.slug);
  const showNew = !!product.isNew && isNew;
  return (
    <Link
      to="/products/$category/$slug"
      params={{ category: product.category, slug: product.slug }}
      onClick={dismiss}
      className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-border bg-card transition hover:border-brand hover:shadow-brand"
    >
      {isBestseller && (
        <div className="absolute right-3 top-3 z-10 flex items-center gap-1.5 rounded-full bg-gradient-to-r from-orange-500 to-red-600 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-orange-500/40 animate-[pulse_2s_ease-in-out_infinite]">
          <Flame className="h-3.5 w-3.5 animate-[pulse_1.2s_ease-in-out_infinite] fill-current" />
          <span>Bestseller</span>
        </div>
      )}
      {showNew && (
        <div className={isBestseller ? "absolute right-3 top-14 z-10" : "absolute right-3 top-3 z-10"}>
          <ProductNewBadge />
        </div>
      )}
      <h2 className="line-clamp-2 min-h-[3.5rem] px-5 pt-5 text-lg font-semibold text-ink">{product.name}</h2>
      <div className="mt-3 px-5">
        {product.images && product.images.length > 1 ? (
          <ProductImageSlider images={product.images} alt={product.name} />
        ) : (
          <UniformProductImage src={product.image} alt={product.name} blend={product.slug !== "hydraulic-rock-breaker"} />
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="line-clamp-2 text-sm text-muted-foreground">{product.tagline}</p>
      </div>
    </Link>
  );
}

