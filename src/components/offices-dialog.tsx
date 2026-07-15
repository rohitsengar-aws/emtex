import { Phone, Building2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useT } from "@/lib/i18n";

export type Office = {
  id: string;
  city: string;
  isHead?: boolean;
  phone: string;
  address?: string;
  coords: [number, number];
};

export const OFFICES: Office[] = [
  { id: "delhi", city: "Delhi", isHead: true, phone: "+91-9811014184", coords: [28.6139, 77.209] },
  {
    id: "mumbai",
    city: "Mumbai",
    phone: "+91-9811014184",
    coords: [19.076, 72.8777],
    address: "Survey No. 55/C/4, Old No. 1A, Nirankar Nagar, C.T. Karmali Road, Near HP Petrol Pump, Mumbai - 400042, Maharashtra",
  },
  {
    id: "pune",
    city: "Pune",
    phone: "+91-9371776887",
    coords: [18.5204, 73.8567],
    address: "Survey No. 271/A, Near Raghu Nandan Mangal Karyalaya, Tathawade, Pune - 411033, Maharashtra",
  },
  {
    id: "bangalore",
    city: "Bangalore",
    phone: "+91-9900068205",
    coords: [12.9716, 77.5946],
    address: "No. 44, 29th Cross, Bommanahalli Industrial Estate, Galen Plaza, 3rd Stage, Bangalore - 560068, Karnataka",
  },
  {
    id: "bawal",
    city: "Bawal",
    phone: "+91-9811014184",
    coords: [28.1053, 76.5814],
    address: "Plot No. 39, Sector 16, Phase-2, Bawal, Dist. Rewari, Haryana - 123501",
  },
  {
    id: "guwahati",
    city: "Guwahati",
    phone: "+91-9220506630",
    coords: [26.1445, 91.7362],
    address: "Building No. 10, Flat No. 1, Guwahati By Pass, North Eastern Tower II, 1st Floor, Pachim Boragaon, Guwahati, Kamrup, Assam - 781014",
  },
  { id: "bhubaneswar", city: "Bhubaneswar", phone: "+91-9217368370", coords: [20.2961, 85.8245] },
];

export function OfficesDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const t = useT();
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-ink">
            <Building2 className="h-5 w-5 text-brand" />
            {t("offices.title")}
          </DialogTitle>
          <DialogDescription className="text-sm leading-relaxed">
            {t("offices.intro")}
          </DialogDescription>
        </DialogHeader>

        <ul className="mt-2 divide-y divide-border rounded-lg border border-border bg-card">
          {OFFICES.map((o) => {
            const tel = `tel:${o.phone.replace(/[\s-]/g, "")}`;
            const label = o.isHead
              ? `${o.city} ${t("offices.headOffice")}`
              : `${o.city} ${t("offices.office")}`;
            return (
              <li key={o.id} className="flex items-center justify-between gap-4 px-4 py-3">
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-ink">{o.city}</div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">
                    {o.isHead ? t("offices.headOffice") : t("offices.office")}
                  </div>
                </div>
                <a
                  href={tel}
                  aria-label={`Call ${label} at ${o.phone}`}
                  className="inline-flex items-center gap-2 rounded-md bg-brand-gradient px-3 py-2 text-sm font-semibold text-brand-foreground shadow-brand transition hover:opacity-95"
                >
                  <Phone className="h-4 w-4" />
                  <span className="tabular-nums">{o.phone}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
