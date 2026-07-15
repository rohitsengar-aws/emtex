import { useState } from "react";
import { Mail, Building2 } from "lucide-react";
import { useT } from "@/lib/i18n";
import { CONTACT } from "@/lib/products";
import { OfficesDialog } from "@/components/offices-dialog";

export function ContactBar() {
  const t = useT();
  const [open, setOpen] = useState(false);

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-brand/20 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80"
      role="complementary"
      aria-label="Contact"
    >
      <div className="container-page flex min-h-12 items-center justify-between gap-4 py-1.5 text-sm">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          className="inline-flex items-center gap-2 rounded-md bg-brand-gradient px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-foreground shadow-brand transition hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
        >
          <Building2 className="h-4 w-4" />
          <span className="hidden sm:inline">{t("contactBar.contactOffices")}</span>
          <span className="sm:hidden">{t("contactBar.offices")}</span>
        </button>

        <div className="ml-auto flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-brand-gradient text-brand-foreground shadow-brand">
            <Mail className="h-3.5 w-3.5" />
          </span>
          <span className="hidden text-xs uppercase tracking-wider text-muted-foreground sm:inline">
            {t("contactBar.emailUs")}:
          </span>
          <div className="flex flex-col leading-tight sm:flex-row sm:items-center sm:gap-2">
            {CONTACT.emails.map((email, i) => (
              <a
                key={email}
                href={`mailto:${email}`}
                className="text-xs font-semibold text-ink transition hover:text-brand sm:text-sm"
              >
                {email}
                {i < CONTACT.emails.length - 1 && (
                  <span className="hidden text-muted-foreground sm:inline"> ·</span>
                )}
              </a>
            ))}
          </div>
        </div>
      </div>

      <OfficesDialog open={open} onOpenChange={setOpen} />
    </div>
  );
}
