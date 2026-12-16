import Reveal from "@/components/Reveal";

const beforeAfter = [
  { label: "Enquiry lands", after: "We call them straight away — not hours later" },
  { label: "No answer", after: "Follow-up in half an hour, then 1 hour, and so on" },
  { label: "They pick up", after: "Qualified over the phone by the system" },
  { label: "Booked", after: "Booked in at the availability of your clinic" },
];

export function Speed() {
  return (
    <section id="speed" className="relative overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div className="pointer-events-none absolute inset-0 grid-dark opacity-70 [mask-image:radial-gradient(80%_70%_at_50%_40%,black,transparent)]" />
      <div className="pointer-events-none absolute -left-32 top-1/3 h-[420px] w-[420px] rounded-full bg-brand/25 blur-[140px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-[320px] w-[320px] rounded-full bg-brand/20 blur-[130px]" />

      <div className="relative mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <Reveal>
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand-light">
                Speed to lead
              </p>
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-6 flex items-baseline gap-3">
                <span className="display text-[110px] leading-none text-brand sm:text-[150px]">
                  21x
                </span>
                <span className="max-w-[150px] pb-3 text-[14px] font-medium leading-tight text-white/55">
                  more likely to convert
                </span>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <p className="mt-8 max-w-[560px] text-[19px] font-medium leading-relaxed text-white sm:text-[22px]">
                Leads contacted within 5 minutes are up to 21x more likely to convert. Our system
                calls them as soon as they enquire - not hours later.
              </p>
            </Reveal>

            <Reveal delay={200}>
              <p className="mt-5 max-w-[520px] text-[15px] leading-relaxed text-white/55">
                Most clinics lose patients in the gap between the enquiry and the callback. We
                close that gap entirely.
              </p>
            </Reveal>

            <Reveal delay={260}>
              <a
                href="#book"
                className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-ink transition-colors hover:bg-brand hover:text-white"
              >
                Put it in your clinic →
              </a>
            </Reveal>
          </div>

          {/* Timeline */}
          <Reveal delay={160}>
            <div className="rounded-[22px] border border-white/12 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">
                What happens on a new enquiry
              </p>
              <ol className="mt-7 space-y-0">
                {beforeAfter.map((row, i) => (
                  <li key={row.label} className="relative flex gap-4 pb-8 last:pb-0">
                    {i !== beforeAfter.length - 1 && (
                      <span className="absolute left-[13px] top-8 h-[calc(100%-24px)] w-px bg-white/15" />
                    )}
                    <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/20 bg-ink text-[11px] font-bold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-[15.5px] font-semibold text-white">{row.label}</p>
                      <p className="mt-1 text-[13.5px] text-white/55">{row.after}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Speed;
