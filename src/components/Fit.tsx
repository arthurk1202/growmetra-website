import Reveal from "@/components/Reveal";

const fit = [
  "You run an aesthetic or skin clinic",
  "Enquiries come in faster than you can chase them",
  "You want consultations booked, not just clicks",
  "You care about protecting your professional reputation",
  "You would rather have the whole thing handled for you",
];

const notFit = [
  "You only want cheap leads, whatever the compliance risk",
  "You have no capacity to take on new consultations",
  "You want to run the advertising entirely in-house",
  "You need results overnight with no ramp-up period",
];

export function Fit() {
  return (
    <section className="bg-white pb-24 sm:pb-32">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <Reveal className="max-w-[640px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand-dark">
            Fit check
          </p>
          <h2 className="display mt-4 text-[36px] text-ink sm:text-[48px]">
            We are built for a specific type of clinic
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-[22px] border border-brand/25 bg-paper p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-[14px] font-bold text-white">
                  ✓
                </span>
                <h3 className="display text-[21px] text-ink">Likely a strong fit</h3>
              </div>
              <ul className="mt-6 space-y-3.5">
                {fit.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-snug text-ink/75">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div className="h-full rounded-[22px] border border-line bg-white p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/20 text-[14px] font-bold text-ink/60">
                  ✕
                </span>
                <h3 className="display text-[21px] text-ink/80">Probably not a fit</h3>
              </div>
              <ul className="mt-6 space-y-3.5">
                {notFit.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-snug text-ink/55">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-ink/25" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-[22px] bg-ink px-7 py-8 text-white sm:flex-row sm:px-10">
            <p className="display max-w-[520px] text-[24px] leading-tight sm:text-[28px]">
              Never lose a patient to a slow follow-up again.
            </p>
            <a
              href="#book"
              className="shrink-0 rounded-full bg-brand px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white hover:text-ink"
            >
              Book a 15 minute call →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Fit;
