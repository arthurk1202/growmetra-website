import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";

const leads = [
  {
    name: "Sarah M.",
    consultation: "New patient consultation",
    status: "Booked",
    time: "21s",
    tone: "brand",
  },
  {
    name: "Priya K.",
    consultation: "Video consultation",
    status: "Booked",
    time: "28s",
    tone: "brand",
  },
  {
    name: "Emma R.",
    consultation: "In-clinic consultation",
    status: "In call",
    time: "34s",
    tone: "amber",
  },
  {
    name: "Jade T.",
    consultation: "New patient consultation",
    status: "Called",
    time: "41s",
    tone: "neutral",
  },
  {
    name: "Chloe B.",
    consultation: "Follow-up consultation",
    status: "Booked",
    time: "46s",
    tone: "brand",
  },
];

const bars = [42, 58, 51, 74, 66, 88, 79, 95, 84, 100, 92, 108];

const statusStyles: Record<string, string> = {
  Booked: "bg-brand/12 text-brand-dark border-brand/25",
  "In call": "bg-amber-500/12 text-amber-700 border-amber-500/25",
  Called: "bg-ink/6 text-ink/60 border-ink/10",
};

export function DashboardMockup({ className }: { className?: string }) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => (t + 1) % bars.length), 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className={cn(
        "overflow-hidden rounded-[20px] border border-line bg-white shadow-[0_40px_80px_-40px_rgba(10,10,12,0.35)]",
        className,
      )}
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-line bg-paper/70 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand/70" />
          <span className="ml-3 hidden text-[12px] font-semibold tracking-[0.02em] text-ink/50 sm:block">
            Your clinic dashboard
          </span>
        </div>
        <span className="rounded-full border border-brand/25 bg-brand/10 px-2.5 py-1 text-[11px] font-semibold text-brand-dark">
          Live
        </span>
      </div>

      <div className="grid gap-0 md:grid-cols-[1fr_220px]">
        {/* Main panel */}
        <div className="border-b border-line md:border-b-0 md:border-r">
          <div className="flex flex-wrap items-end justify-between gap-3 px-5 pt-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/40">
                New enquiries
              </p>
              <p className="display mt-1 text-[34px] text-ink">
                12 <span className="text-[15px] font-semibold text-ink/40">this week</span>
              </p>
            </div>
            <div className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[12px] font-medium text-ink/60">
              <span className="relative flex h-1.5 w-1.5">
                <span className="pulse-ring absolute inset-0 rounded-full" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-brand" />
              </span>
              Auto-calling active
            </div>
          </div>

          {/* Chart */}
          <div className="px-5 pt-4">
            <div className="flex h-24 items-end gap-[6px]">
              {bars.map((h, i) => (
                <div key={i} className="flex-1">
                  <div
                    className={cn(
                      "w-full rounded-t-[3px] transition-all duration-700",
                      i === tick ? "bg-brand" : "bg-ink/12",
                    )}
                    style={{ height: `${(h / 110) * 96}px` }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-2 flex justify-between text-[10px] font-medium uppercase tracking-[0.12em] text-ink/35">
              <span>Mon</span>
              <span>Sun</span>
            </div>
          </div>

          {/* Lead rows */}
          <div className="px-5 pb-5 pt-4">
            <div className="hidden grid-cols-[1.4fr_1.6fr_auto_auto] gap-3 pb-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-ink/35 sm:grid">
              <span>Lead</span>
              <span>Consultation</span>
              <span>Status</span>
              <span>Response</span>
            </div>
            <div className="divide-y divide-line">
              {leads.map((lead) => (
                <div
                  key={lead.name}
                  className="grid grid-cols-2 items-center gap-3 py-2.5 sm:grid-cols-[1.4fr_1.6fr_auto_auto]"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-paper text-[11px] font-semibold text-ink/70">
                      {lead.name.charAt(0)}
                    </span>
                    <span className="text-[13.5px] font-semibold text-ink">{lead.name}</span>
                  </div>
                  <span className="hidden text-[12.5px] text-ink/55 sm:block">
                    {lead.consultation}
                  </span>
                  <span
                    className={cn(
                      "justify-self-start rounded-full border px-2.5 py-[3px] text-[11px] font-semibold",
                      statusStyles[lead.status],
                    )}
                  >
                    {lead.status}
                  </span>
                  <span className="hidden font-mono text-[12px] text-ink/45 sm:block">
                    {lead.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Side panel */}
        <div className="bg-paper/60 px-5 py-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/40">
            Speed to lead
          </p>
          <p className="display mt-2 text-[28px] text-ink">34s</p>
          <p className="mt-1 text-[12px] leading-relaxed text-ink/50">
            Average time from enquiry to first phone call.
          </p>

          <div className="mt-5 space-y-3">
            {[
              { label: "Calls made today", value: "18" },
              { label: "Consultations booked", value: "9" },
              { label: "Missed leads", value: "0" },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-xl border border-line bg-white px-3 py-2.5"
              >
                <span className="text-[12px] font-medium text-ink/60">{row.label}</span>
                <span className="text-[14px] font-bold text-ink">{row.value}</span>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-xl bg-ink px-3.5 py-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">
              This month
            </p>
            <p className="display mt-1 text-[22px] text-white">+34%</p>
            <p className="text-[11.5px] text-white/55">booked consultations</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardMockup;
