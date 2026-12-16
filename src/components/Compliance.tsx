import Reveal from "@/components/Reveal";

const guardrails = [
  {
    title: "Restricted treatments handled correctly",
    body: "Prescription-only treatments such as Botox are advertised within the rules — no price-led promotion, no unrealistic claims.",
  },
  {
    title: "ASA & CAP code awareness",
    body: "Ads are written with ASA and CAP guidance in mind, including rules around imagery, testimonials and special offers.",
  },
  {
    title: "No misleading claims",
    body: "We avoid guarantees, before-and-after misuse and anything that could put your professional reputation at risk.",
  },
];

export function Compliance() {
  return (
    <section id="compliance" className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand-dark">
                Compliance
              </p>
              <h2 className="display mt-4 text-[36px] text-ink sm:text-[48px]">
                Compliance-aware advertising
              </h2>
              <p className="mt-6 text-[16.5px] leading-[1.75] text-ink/70">
                We understand UK advertising rules for aesthetic clinics, including ASA and MHRA
                restrictions on treatments like Botox — so your campaigns stay compliant and your
                reputation stays protected.
              </p>
              <div className="mt-8 flex items-center gap-3 rounded-2xl border border-line bg-paper px-5 py-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand/12 text-[15px] text-brand-dark">
                  ✦
                </span>
                <p className="text-[13.5px] font-medium leading-snug text-ink/65">
                  Aesthetic clinics get shut down on Meta for the wrong creative. We build for the
                  rules from day one.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="space-y-4">
            {guardrails.map((item, i) => (
              <Reveal key={item.title} delay={i * 110}>
                <div className="group rounded-[20px] border border-line bg-white p-7 transition-all duration-300 hover:border-brand/40 hover:bg-paper">
                  <div className="flex items-start gap-4">
                    <span className="display mt-1 text-[13px] text-brand-dark">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink/60">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={340}>
              <div className="rounded-[20px] bg-ink p-7 text-white sm:p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">
                  Built for clinics offering
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    "Anti-wrinkle",
                    "Dermal fillers",
                    "Skin boosters",
                    "Polynucleotides",
                    "Medical skincare",
                    "Laser & IPL",
                    "Microneedling",
                  ].map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[13px] font-medium text-white/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Compliance;
