import { useState } from "react";
import Reveal from "@/components/Reveal";
import { cn } from "@/utils/cn";

const faqs = [
  {
    q: "What exactly does Growmetra do?",
    a: "Growmetra is a done-for-you patient acquisition system for aesthetic clinics. We run compliant Meta advertising to attract high quality leads, call every lead within minutes of them enquiring, and book qualified conversations straight into your personalised dashboard.",
  },
  {
    q: "How quickly are leads actually contacted?",
    a: "Enquiries are contacted within a minute. If nobody answers, another call-back is initiated 30 mins later, then 1 hr, then 2 hrs — and that sequence repeats for 2 days until the conversation happens.",
  },
  {
    q: "Will my advertising stay compliant?",
    a: "Yes. Campaigns are written and reviewed with advertising rules in mind, including ASA and MHRA restrictions on treatments like Botox. We avoid price-led promotion of prescription-only treatments, misleading claims and risky creative so your reputation stays protected.",
  },
  {
    q: "Do I have to learn new software?",
    a: "No. You get a personalised dashboard that shows every lead, every call and every booked consultation. There is nothing for you or your front desk to manage — we handle the whole flow.",
  },
  {
    q: "Which clinics is this for?",
    a: "Aesthetic and skin clinics offering treatments such as anti-wrinkle, dermal fillers, skin boosters, medical skincare, laser and microneedling. If your growth depends on booked consultations, it applies.",
  },
  {
    q: "What happens on the 15 minute call?",
    a: "We look at how your enquiries are currently handled, where leads are slipping through, and whether the Growmetra system is a fit for your clinic. No pressure and no hard sell — if it is not right for you, we will say so.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <Reveal>
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand-dark">
              FAQ
            </p>
            <h2 className="display mt-4 text-[36px] text-ink sm:text-[46px]">
              Questions, answered plainly
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-ink/60">
              Anything else? Call{" "}
              <a href="tel:+442038641574" className="font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4">
                +44 20 3864 1574
              </a>
              .
            </p>
          </Reveal>

          <div className="divide-y divide-line border-y border-line">
            {faqs.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span
                      className={cn(
                        "text-[16.5px] font-semibold tracking-[-0.01em] transition-colors sm:text-[18px]",
                        isOpen ? "text-brand-dark" : "text-ink",
                      )}
                    >
                      {item.q}
                    </span>
                    <span
                      className={cn(
                        "relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                        isOpen
                          ? "rotate-45 border-brand bg-brand text-white"
                          : "border-line text-ink/50",
                      )}
                    >
                      <span className="absolute h-[1.5px] w-3 bg-current" />
                      <span className="absolute h-3 w-[1.5px] bg-current" />
                    </span>
                  </button>
                  <div
                    className={cn(
                      "grid overflow-hidden transition-all duration-400 ease-out",
                      isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <p className="max-w-[640px] overflow-hidden text-[15px] leading-[1.75] text-ink/65">
                      {item.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;
