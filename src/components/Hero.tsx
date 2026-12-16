import Reveal from "@/components/Reveal";
import DashboardMockup from "@/components/DashboardMockup";

const trustPoints = [
  "Compliant Meta advertising",
  "Every lead called in minutes",
  "Done-for-you booking system",
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-white pt-[132px] sm:pt-[150px]">
      {/* background */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] grid-paper [mask-image:radial-gradient(70%_60%_at_50%_0%,black,transparent)]" />
      <div className="pointer-events-none absolute -left-40 top-[-120px] h-[420px] w-[420px] rounded-full bg-brand/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-[80px] h-[380px] w-[380px] rounded-full bg-brand/10 blur-[130px]" />

      <div className="relative mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="mx-auto max-w-[880px] text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-[12.5px] font-semibold tracking-[0.02em] text-ink/60 shadow-[0_1px_0_rgba(10,10,12,0.04)]">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              Done-for-you patient acquisition
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="display mt-6 text-[42px] text-balance text-ink sm:text-[62px] lg:text-[74px]">
              A unique system meant for{" "}
              <span className="relative text-brand-dark sm:whitespace-nowrap">
                aesthetic clinics
              </span>
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="mx-auto mt-6 max-w-[640px] text-[18px] font-medium leading-relaxed text-ink/60 sm:text-[21px]">
              Built and engineered specifically for aesthetic clinic growth
            </p>
          </Reveal>

          <Reveal delay={200}>
            <p className="mx-auto mt-7 max-w-[760px] text-[15.5px] leading-[1.75] text-ink/75 sm:text-[16.5px]">
              Growmetra runs your Meta advertising compliantly attracting high quality leads,
              calls every lead within minutes, and books them straight into your personalised
              dashboard &mdash; a complete, done-for-you system so you never lose a patient to a
              slow follow-up again.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#book"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 text-[15.5px] font-semibold text-white transition-all hover:bg-brand-dark sm:w-auto"
              >
                Book a 15 minute call
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
              <a
                href="#system"
                className="inline-flex w-full items-center justify-center rounded-full border border-ink/15 bg-white px-7 py-4 text-[15.5px] font-semibold text-ink transition-colors hover:border-ink/40 sm:w-auto"
              >
                See how it works
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <ul className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
              {trustPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2 text-[13.5px] font-medium text-ink/55"
                >
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand/15 text-[9px] font-bold text-brand-dark">
                    ✓
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={180} className="relative mt-16 sm:mt-20">
          <div className="pointer-events-none absolute inset-x-8 -bottom-10 h-40 rounded-[40px] bg-brand/20 blur-[80px]" />
          <div className="relative">
            <DashboardMockup />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Hero;
