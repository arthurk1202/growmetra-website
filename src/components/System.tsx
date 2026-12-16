import Reveal from "@/components/Reveal";

const steps = [
  {
    n: "01",
    title: "Compliant Meta advertising",
    body: "We build and manage your Meta campaigns, written and reviewed against advertising rules, so the enquiries arriving in your inbox are genuinely interested and genuinely reachable.",
    tags: ["Meta Ads", "Creative", "Audience"],
  },
  {
    n: "02",
    title: "Every lead called within minutes",
    body: "The moment someone enquires, our system calls them — not hours later. If they do not pick up, we call again in 1 hour, then 2 hours, and keep that rhythm going for 2 days until the conversation actually happens.",
    tags: ["Instant call", "Re-call in 1hr, then 2hrs", "2-day follow-up"],
  },
  {
    n: "03",
    title: "Booked in for a consultation",
    body: "Qualified clients get booked in for a consultation, with every detail captured in your personalised dashboard — so you walk into the week with a diary full of the right appointments.",
    tags: ["Consultations booked", "Live dashboard", "Reporting"],
  },
];

const included = [
  {
    title: "Done-for-you ad management",
    body: "Campaign structure, creative direction, copy and optimisation handled for you.",
  },
  {
    title: "Speed-to-lead automation",
    body: "Outbound calling — no answer, no problem. The system calls again.",
  },
  {
    title: "Personalised dashboard",
    body: "See every lead, call and booked consultation in one clean, live view.",
  },
  {
    title: "No treatment conversations",
    body: "The system does not talk about treatments — it only books a consultation. If a caller wants more information, they can call your front desk.",
  },
  {
    title: "Weekly performance reporting",
    body: "Plain-English numbers: spend, leads, calls made and consultations booked.",
  },
  {
    title: "One point of contact",
    body: "A real person who knows your clinic — no ticket queues, no account managers roulette.",
  },
];

export function System() {
  return (
    <section id="system" className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <Reveal className="max-w-[720px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand-dark">
            The system
          </p>
          <h2 className="display mt-4 text-[36px] text-ink sm:text-[52px]">
            Three moving parts, one outcome: booked consultations
          </h2>
          <p className="mt-5 max-w-[620px] text-[16px] leading-relaxed text-ink/60">
            Everything is connected. When one part fires, the next one starts — so no enquiry
            ever sits untouched in an inbox.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {steps.map((step, i) => (
            <Reveal key={step.n} delay={i * 110}>
              <div className="group relative h-full overflow-hidden rounded-[20px] border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ink/25 hover:shadow-[0_24px_60px_-32px_rgba(10,10,12,0.35)]">
                <div className="pointer-events-none absolute inset-0 dotted opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="display text-[13px] text-brand-dark">{step.n}</span>
                    <span className="h-2 w-2 rounded-full bg-ink/10 transition-colors duration-300 group-hover:bg-brand" />
                  </div>
                  <h3 className="display mt-6 text-[23px] leading-tight text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-3.5 text-[14.5px] leading-relaxed text-ink/60">{step.body}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {step.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line bg-paper px-2.5 py-1 text-[11.5px] font-medium text-ink/55"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Included grid */}
        <Reveal className="mt-20">
          <div className="rounded-[24px] border border-line bg-paper px-6 py-8 sm:px-10 sm:py-11">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h3 className="display text-[27px] text-ink sm:text-[32px]">
                What&rsquo;s handled for you
              </h3>
              <p className="text-[13.5px] font-medium text-ink/45">
                No agency guesswork. No software you have to learn.
              </p>
            </div>
            <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {included.map((item) => (
                <div key={item.title} className="bg-white p-6">
                  <h4 className="text-[15px] font-semibold text-ink">{item.title}</h4>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-ink/55">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default System;
