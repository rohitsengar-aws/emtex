import { createFileRoute } from "@tanstack/react-router";
import { Briefcase, MapPin, Clock, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/reveal";
import bannerImg from "@/assets/careers-banner.png.asset.json";

import { z } from "zod";
import { useT } from "@/lib/i18n";
import { useRecentBadge } from "@/lib/recent";
import { JobNewBadge } from "@/components/new-badge";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — EMTEX Machinery" },
      {
        name: "description",
        content:
          "Join Emtex Machinery Pvt Ltd. View current openings and apply to be part of India's trusted machinery team.",
      },
      { property: "og:title", content: "Careers at EMTEX Machinery" },
      {
        property: "og:description",
        content: "Current job openings at Emtex Machinery Pvt Ltd.",
      },
    ],
  }),
  component: CareersPage,
});

const CAREERS_EMAIL = "emtexmachinery@gmail.com";

type Opening = {
  id: string;
  title: string;
  location: string;
  type: string;
  summary: string;
};

const OPENINGS: Opening[] = [
  {
    id: "service-technician",
    title: "Service Technician",
    location: "Pan-India (travel required)",
    type: "Full-time",
    summary:
      "On-site installation, commissioning and service of industrial and rice-processing machinery.",
  },
];

const applicationSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().min(7, "Phone is required").max(20),
  position: z.string().trim().min(1).max(200),
  resume: z.string().trim().url("Provide a link to your resume (Google Drive, Dropbox, etc.)").max(500),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
});

function CareersPage() {
  const t = useT();
  const [selected, setSelected] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const form = e.currentTarget;
    const fd = new FormData(form);
    const raw = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      position: String(fd.get("position") ?? ""),
      resume: String(fd.get("resume") ?? ""),
      message: String(fd.get("message") ?? ""),
    };
    const parsed = applicationSchema.safeParse(raw);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your inputs");
      return;
    }
    const d = parsed.data;
    const subject = `Job Application: ${d.position} — ${d.name}`;
    const body =
      `Name: ${d.name}\n` +
      `Email: ${d.email}\n` +
      `Phone: ${d.phone}\n` +
      `Position: ${d.position}\n` +
      `Resume: ${d.resume}\n\n` +
      `Message:\n${d.message ?? ""}\n`;
    const mailto = `mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setSent(true);
    form.reset();
    setSelected("");
  };

  const applyTo = (title: string) => {
    setSelected(title);
    document.getElementById("apply-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <section className="relative overflow-hidden bg-hero">
        <div className="absolute inset-0 bg-blueprint opacity-30" aria-hidden />
        <div className="container-page relative pt-20 pb-10">
          <div className="mx-auto max-w-3xl text-center">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              {t("careers.kicker")}
            </div>
            <h1 className="mt-3 text-balance text-4xl font-bold text-ink md:text-5xl">
              {t("careers.h1")}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground">
              {t("careers.lead")}
            </p>
            <div className="mt-4 inline-flex items-start justify-center gap-2 text-sm text-muted-foreground">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>{t("branches.line")}</span>
            </div>
          </div>

          <Reveal>
            <img
              src={bannerImg.url}
              alt="EMTEX Machinery careers — interview in progress"
              loading="lazy"
              className="mt-8 h-48 w-full object-cover object-center md:h-64 lg:h-80 rounded-xl"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 85%, transparent 100%)",
                WebkitMaskComposite: "source-in",
                maskImage:
                  "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 85%, transparent 100%)",
                maskComposite: "intersect",
              }}
            />
          </Reveal>
        </div>
      </section>

      <div className="flex flex-col items-center justify-center pt-2 pb-4">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {t("careers.openings")}
        </span>
        <ChevronDown className="mt-1 h-5 w-5 text-brand animate-bounce" />
      </div>

      <section className="container-page pt-4 pb-16">
        <h2 className="text-2xl font-bold text-ink">{t("careers.openings")}</h2>

        <div className="mt-6 grid gap-4">
          {OPENINGS.map((o) => (
            <OpeningCard key={o.id} opening={o} onApply={applyTo} />
          ))}
        </div>

        <div id="apply-form" className="mt-12 rounded-xl border border-border bg-surface p-8">
          <h2 className="text-2xl font-bold text-ink">{t("careers.form.h2")}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{t("careers.form.lead")}</p>
          <form className="mt-6 grid gap-4 md:grid-cols-2" onSubmit={onSubmit}>
            <input
              required
              name="name"
              placeholder={t("careers.form.name")}
              className="rounded-md border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
            />
            <input
              required
              type="email"
              name="email"
              placeholder={t("careers.form.email")}
              className="rounded-md border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
            />
            <input
              required
              name="phone"
              placeholder={t("careers.form.phone")}
              className="rounded-md border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
            />
            <select
              required
              name="position"
              value={selected}
              onChange={(e) => setSelected(e.target.value)}
              className="rounded-md border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
            >
              <option value="">{t("careers.form.position")}</option>
              {OPENINGS.map((o) => (
                <option key={o.id} value={o.title}>{o.title}</option>
              ))}
              <option value="Other / General application">Other / General application</option>
            </select>
            <input
              required
              name="resume"
              type="url"
              placeholder={t("careers.form.resume")}
              className="md:col-span-2 rounded-md border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
            />
            <textarea
              name="message"
              rows={4}
              placeholder={t("careers.form.message")}
              className="md:col-span-2 rounded-md border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
            />
            {error && (
              <div className="md:col-span-2 rounded-md border border-destructive/40 bg-destructive/10 px-4 py-2 text-sm text-destructive">
                {error}
              </div>
            )}
            {sent && !error && (
              <div className="md:col-span-2 rounded-md border border-brand/30 bg-brand/10 px-4 py-2 text-sm text-brand">
                {t("careers.form.thanks")}
              </div>
            )}
            <button
              type="submit"
              className="md:col-span-2 inline-flex items-center justify-center gap-2 rounded-md bg-brand-gradient px-5 py-3 text-sm font-semibold text-brand-foreground shadow-brand transition hover:opacity-95"
            >
              <Clock className="h-4 w-4" />
              {t("careers.form.submit")}
            </button>
            <p className="md:col-span-2 text-xs text-muted-foreground">
              {t("careers.form.note")} <a className="text-brand hover:underline" href={`mailto:${CAREERS_EMAIL}`}>{CAREERS_EMAIL}</a>
            </p>
          </form>
        </div>
      </section>
    </>
  );
}

function OpeningCard({
  opening,
  onApply,
}: {
  opening: Opening;
  onApply: (title: string) => void;
}) {
  const t = useT();
  const { isNew, dismiss } = useRecentBadge("job", opening.id);
  return (
    <div
      onClick={dismiss}
      className="flex cursor-pointer flex-col gap-4 rounded-xl border border-border bg-card p-6 transition hover:border-brand hover:shadow-brand md:flex-row md:items-center md:justify-between"
    >
      <div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Briefcase className="h-3.5 w-3.5" />
            {opening.type}
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {opening.location}
          </span>
          {isNew && <JobNewBadge />}
        </div>
        <h3 className="mt-1 text-lg font-bold text-ink">{opening.title}</h3>
        <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{opening.summary}</p>
      </div>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          dismiss();
          onApply(opening.title);
        }}
        className="inline-flex shrink-0 items-center justify-center rounded-md bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-brand-foreground shadow-brand transition hover:opacity-95"
      >
        {t("careers.apply")}
      </button>
    </div>
  );
}
