import { useTranslations } from "next-intl";
import {
  BadgeCheck,
  Building2,
  CheckCircle2,
  Clock3,
  FileCheck2,
  IdCard,
  Stamp,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { cn } from "@/lib/utils";

/** Dubai skyline silhouette (Burj Khalifa, Burj Al Arab, towers). Decorative. */
function Skyline({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 220"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className={className}
    >
      <g fill="currentColor">
        {/* Burj Al Arab sail */}
        <path d="M70 220 L70 120 Q72 70 96 52 L100 52 L100 220 Z" />
        <path d="M100 220 L100 60 Q122 92 126 150 L126 220 Z" opacity=".75" />
        <rect x="97" y="38" width="3" height="16" />
        {/* left towers */}
        <rect x="0" y="170" width="28" height="50" />
        <rect x="30" y="150" width="22" height="70" />
        <rect x="134" y="140" width="26" height="80" />
        <rect x="162" y="118" width="20" height="102" />
        <path d="M186 220 V100 L198 88 L210 100 V220 Z" />
        <rect x="214" y="132" width="24" height="88" />
        {/* Burj Khalifa — stepped spire */}
        <path d="M262 220 V170 H270 V130 H276 V96 H282 V62 H286 V30 H289 V4 H291 V30 H294 V62 H298 V96 H304 V130 H310 V170 H318 V220 Z" />
        {/* right towers */}
        <rect x="324" y="126" width="22" height="94" />
        <path d="M350 220 V108 Q362 92 374 108 V220 Z" />
        <rect x="378" y="146" width="28" height="74" />
        {/* Emirates Towers pair */}
        <path d="M412 220 V96 L428 80 V220 Z" />
        <path d="M432 220 V112 L446 98 V220 Z" />
        <rect x="452" y="150" width="24" height="70" />
        {/* Dubai Frame */}
        <path d="M484 220 V112 H530 V220 H520 V122 H494 V220 Z" />
        <rect x="536" y="160" width="26" height="60" />
        <rect x="566" y="140" width="34" height="80" />
      </g>
    </svg>
  );
}

type Status = "approved" | "processing" | "submitted";

const statusStyle: Record<
  Status,
  { badge: string; bar: string; width: string; Icon: typeof CheckCircle2 }
> = {
  approved: {
    badge: "bg-green-100 text-green-800",
    bar: "bg-brand",
    width: "w-full",
    Icon: CheckCircle2,
  },
  processing: {
    badge: "bg-amber-100 text-amber-800",
    bar: "bg-amber-500",
    width: "w-2/3",
    Icon: Clock3,
  },
  submitted: {
    badge: "bg-blue-100 text-blue-800",
    bar: "bg-primary",
    width: "w-1/3",
    Icon: FileCheck2,
  },
};

/**
 * Brand illustration used in the home hero and About page:
 * Dubai skyline + floating "application status" cards.
 * Built in code (no stock photo licence needed); text is translated and RTL-aware.
 */
export function HeroVisual({ className }: { className?: string }) {
  const t = useTranslations("home.hero.visual");
  const rows: { label: string; status: Status; Icon: typeof Building2 }[] = [
    { label: t("trade"), status: "approved", Icon: Building2 },
    { label: t("visa"), status: "processing", Icon: IdCard },
    { label: t("eid"), status: "submitted", Icon: BadgeCheck },
  ];

  return (
    <figure
      role="img"
      aria-label={t("alt")}
      className={cn(
        "relative isolate aspect-[5/4] w-full overflow-hidden rounded-3xl bg-gradient-to-b from-sky-300/30 via-blue-400/20 to-blue-950/40 shadow-2xl ring-1 ring-white/25",
        className,
      )}
    >
      {/* sun glow */}
      <div
        aria-hidden="true"
        className="absolute end-[14%] top-[10%] -z-10 size-40 rounded-full bg-amber-200/40 blur-3xl"
      />
      {/* dotted grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:18px_18px]"
      />
      <Skyline className="absolute inset-x-0 bottom-0 -z-10 h-[58%] w-full text-blue-950/55" />
      <Skyline className="absolute inset-x-0 bottom-0 -z-10 h-[42%] w-full -scale-x-100 text-blue-950/80" />

      {/* Main status card */}
      <div
        aria-hidden="true"
        className="absolute inset-x-[9%] top-[12%] rounded-2xl bg-white p-5 text-start text-slate-900 shadow-xl"
      >
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-primary">{t("title")}</p>
            <p className="text-xs text-slate-500">{t("updated")}</p>
          </div>
          <span className="grid size-9 place-items-center rounded-lg bg-primary text-xs font-bold text-white">
            EM
          </span>
        </div>
        <ul className="space-y-3.5">
          {rows.map(({ label, status, Icon }) => {
            const s = statusStyle[status];
            return (
              <li key={label} className="flex items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-secondary text-primary">
                  <Icon className="size-4.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-semibold">{label}</span>
                    <span
                      className={cn(
                        "inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold",
                        s.badge,
                      )}
                    >
                      <s.Icon className="size-3" />
                      {t(status)}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 rounded-full bg-slate-100">
                    <div className={cn("h-full rounded-full", s.bar, s.width)} />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Attested stamp */}
      <div
        aria-hidden="true"
        className="absolute end-[7%] bottom-[7%] grid size-20 -rotate-12 place-items-center rounded-full border-4 border-dashed border-brand bg-white/95 text-brand shadow-lg"
      >
        <div className="flex flex-col items-center leading-none">
          <Stamp className="size-6" />
          <span className="mt-1 text-[10px] font-extrabold tracking-wide uppercase">
            {t("stamp")}
          </span>
        </div>
      </div>

      {/* WhatsApp chip */}
      <div
        aria-hidden="true"
        className="absolute start-[6%] bottom-[7%] flex items-center gap-3 rounded-xl bg-white/95 px-4 py-3 text-start text-slate-900 shadow-lg"
      >
        <span className="grid size-9 place-items-center rounded-full bg-[#25D366] text-white">
          <WhatsAppIcon className="size-5" />
        </span>
        <span className="leading-tight">
          <span className="block text-sm font-semibold">{t("docs")}</span>
          <span className="text-xs text-slate-500">{t("docsSub")}</span>
        </span>
        <CheckCircle2 className="size-5 text-brand" />
      </div>
    </figure>
  );
}
