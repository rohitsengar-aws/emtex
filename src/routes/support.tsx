import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Building2, Send } from "lucide-react";
import { CONTACT } from "@/lib/products";
import { OFFICES } from "@/components/offices-dialog";
import { useT } from "@/lib/i18n";
import { useState, useCallback, useEffect } from "react";
import { Reveal } from "@/components/reveal";
import { OfficeMap } from "@/components/office-map";

const HEAD_OFFICE_ADDRESS =
  "Emtex Machinery Pvt Ltd, Delhi (Head Office) — full address available on request. Please call or email us for a visit.";

export const Route = createFileRoute("/support")({
  head: () => ({
    meta: [
      { title: "Contact Us — EMTEX Machinery" },
      {
        name: "description",
        content:
          "Get in touch with EMTEX Machinery for sales, spares and service. Head office in Delhi with branches in Pune, Bangalore, Guwahati and Bhubaneswar.",
      },
      { property: "og:title", content: "Contact EMTEX Machinery" },
      {
        property: "og:description",
        content: "Sales, service and technical support across India — Delhi, Pune, Bangalore, Guwahati, Bhubaneswar.",
      },
    ],
  }),
  component: Support,
});

function Support() {
  const t = useT();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [prefillMachine, setPrefillMachine] = useState<string>("");
  const [focusOffice, setFocusOffice] = useState<string | undefined>();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const product = params.get("product");
    if (product) setPrefillMachine(product);
    if (window.location.hash === "#inquiry") {
      requestAnimationFrame(() => {
        document.getElementById("inquiry")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }, []);

  const validate = useCallback((fd: FormData) => {
    const next: Record<string, string> = {};
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();
    if (!name) next.name = "Name is required.";
    if (!email) next.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Please enter a valid email address.";
    if (!message) next.message = "Please describe your requirement.";
    return next;
  }, []);

  const inputCls = (field: string) =>
    `w-full rounded-md border bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 transition ${
      errors[field]
        ? "border-destructive focus:border-destructive focus:ring-destructive/20"
        : "border-border focus:border-brand focus:ring-brand/20"
    }`;

  const labelCls = "text-xs font-semibold uppercase tracking-wider text-muted-foreground";

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero">
        <div className="absolute inset-0 bg-blueprint opacity-30" aria-hidden />
        <div className="container-page relative pt-10 pb-8 text-center md:pt-14 md:pb-10">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Contact Us</div>
          <h1 className="mt-2 text-balance text-3xl font-bold text-ink md:text-4xl">
            Get in touch with us
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground">
            India's trusted manufacturer &amp; supplier of industrial, food processing and agricultural
            machinery. Our team is ready to help with sales, spares and service.
          </p>
        </div>
      </section>

      {/* Form + Get in touch */}
      <section id="inquiry" className="container-page scroll-mt-24 py-14 md:py-20">
        <div className="grid gap-8 lg:grid-cols-5">
          {/* Form */}
          <div className="lg:col-span-3">
            <div className="rounded-xl border border-border bg-card p-6 md:p-8 shadow-sm">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Send us a message</div>
              <h2 className="mt-2 text-2xl md:text-3xl font-bold text-ink">Feel free to write</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Fill in the form and we'll get back to you shortly. Fields marked * are required.
              </p>

              <form
                noValidate
                className="mt-6 grid gap-5 md:grid-cols-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.currentTarget;
                  const fd = new FormData(form);
                  const next = validate(fd);
                  setErrors(next);
                  if (Object.keys(next).length > 0) return;

                  const name = String(fd.get("name") ?? "").trim();
                  const email = String(fd.get("email") ?? "").trim();
                  const phone = String(fd.get("phone") ?? "").trim();
                  const machine = String(fd.get("machine") ?? "").trim();
                  const message = String(fd.get("message") ?? "").trim();
                  const subject = `Inquiry from ${name}${machine ? ` — ${machine}` : ""}`;
                  const body =
                    `Name: ${name}\n` +
                    `Email: ${email}\n` +
                    `Phone: ${phone}\n` +
                    `Machine / Product: ${machine}\n\n` +
                    `Message:\n${message}\n`;
                  window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
                    subject
                  )}&body=${encodeURIComponent(body)}`;
                  form.reset();
                  setErrors({});
                }}
              >
                <div className="flex flex-col gap-1.5">
                  <label className={labelCls} htmlFor="f-name">Full Name *</label>
                  <input id="f-name" name="name" className={inputCls("name")} />
                  {errors.name && <span className="text-xs text-destructive">{errors.name}</span>}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className={labelCls} htmlFor="f-email">Email *</label>
                  <input id="f-email" type="email" name="email" className={inputCls("email")} />
                  {errors.email && <span className="text-xs text-destructive">{errors.email}</span>}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className={labelCls} htmlFor="f-phone">Phone</label>
                  <input id="f-phone" name="phone" className={inputCls("phone")} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className={labelCls} htmlFor="f-machine">Machine / Product</label>
                  <input
                    id="f-machine"
                    name="machine"
                    defaultValue={prefillMachine}
                    key={prefillMachine}
                    className={inputCls("machine")}
                  />
                </div>
                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <label className={labelCls} htmlFor="f-message">Message *</label>
                  <textarea id="f-message" name="message" rows={5} className={inputCls("message")} />
                  {errors.message && <span className="text-xs text-destructive">{errors.message}</span>}
                </div>
                <button
                  type="submit"
                  className="md:col-span-2 inline-flex items-center justify-center gap-2 rounded-md bg-brand-gradient px-6 py-3 text-sm font-semibold text-brand-foreground shadow-brand transition hover:opacity-95"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </form>
            </div>
          </div>

          {/* Get in touch */}
          <aside className="lg:col-span-2">
            <div className="rounded-xl border border-border bg-surface p-6 md:p-8 h-full">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Need any help?</div>
              <h2 className="mt-2 text-2xl md:text-3xl font-bold text-ink">Get in touch</h2>
              <p className="mt-2 text-sm text-muted-foreground">Visit us anytime — or reach out below.</p>

              <div className="mt-6 space-y-5">
                <InfoRow icon={MapPin} label="Head Office">
                  <p className="text-sm text-ink">{HEAD_OFFICE_ADDRESS}</p>
                </InfoRow>
                <InfoRow icon={Mail} label="Email">
                  <div className="flex flex-col gap-0.5">
                    {CONTACT.emails.map((e) => (
                      <a key={e} href={`mailto:${e}`} className="text-sm font-semibold text-ink hover:text-brand">
                        {e}
                      </a>
                    ))}
                  </div>
                </InfoRow>
                <InfoRow icon={Phone} label="Phone">
                  <div className="flex flex-col gap-0.5">
                    {CONTACT.phones.map((p) => (
                      <a
                        key={p}
                        href={`tel:${p.replace(/\s/g, "")}`}
                        className="text-sm font-semibold text-ink hover:text-brand tabular-nums"
                      >
                        {p}
                      </a>
                    ))}
                  </div>
                </InfoRow>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Map */}
      <section className="bg-surface py-14 md:py-20">
        <div className="container-page">
          <div className="text-center">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Where to find us</div>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-ink">Our locations across India</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground">
              Click any pin — or a city below — to see the office details.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {OFFICES.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => setFocusOffice(o.id)}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition ${
                  focusOffice === o.id
                    ? "border-brand bg-brand-gradient text-brand-foreground shadow-brand"
                    : "border-border bg-card text-ink hover:border-brand hover:text-brand"
                }`}
              >
                {o.city}
                {o.isHead && <span className="ml-1 text-[10px] opacity-75">HQ</span>}
              </button>
            ))}
          </div>

          <Reveal>
            <div className="mt-6 overflow-hidden rounded-xl border border-border shadow-sm">
              <OfficeMap offices={OFFICES} focusId={focusOffice} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Branches */}
      <section className="container-page py-14 md:py-20">
        <div className="text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Branches</div>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold text-ink">Our Offices</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground">
            Seven offices across India for sales, service and after-sales support.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {OFFICES.map((o) => {
            const tel = `tel:${o.phone.replace(/[\s-]/g, "")}`;
            return (
              <div
                key={o.id}
                className={`group rounded-xl border bg-card p-6 transition hover:shadow-brand ${
                  o.isHead ? "border-brand shadow-brand/40" : "border-border hover:border-brand"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-gradient text-brand-foreground shadow-brand">
                      <Building2 className="h-5 w-5" />
                    </span>
                    <h3 className="text-lg font-bold text-ink">{o.city}</h3>
                  </div>
                  {o.isHead && (
                    <span className="rounded-full bg-brand-gradient px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-foreground shadow-brand">
                      Head Office
                    </span>
                  )}
                </div>

                <div className="my-4 h-px w-full bg-border" />

                <div className="space-y-3 text-sm">
                  <div className="flex gap-2 text-muted-foreground">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <span>{o.address ?? "Address on request — please call for details."}</span>
                  </div>
                  <a
                    href={tel}
                    className="inline-flex items-center gap-2 rounded-md bg-brand-gradient px-3 py-2 text-sm font-semibold text-brand-foreground shadow-brand transition hover:opacity-95"
                  >
                    <Phone className="h-4 w-4" />
                    <span className="tabular-nums">{o.phone}</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

function InfoRow({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-gradient text-brand-foreground shadow-brand">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="mt-1">{children}</div>
      </div>
    </div>
  );
}
