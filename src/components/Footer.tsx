import Logo from "@/components/Logo";
import Reveal from "@/components/Reveal";

export function Footer() {
  return (
    <footer className="bg-ink pb-10 pt-16 text-white">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-10 border-b border-white/10 pb-10 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-[380px]">
              <Logo size="lg" tone="light" />
              <p className="mt-5 text-[14.5px] leading-relaxed text-white/55">
                Built and engineered specifically for aesthetic clinic growth. Compliant Meta
                advertising, instant lead calls and a dashboard that shows you everything.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-10 sm:gap-16">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
                  Explore
                </p>
                <ul className="mt-4 space-y-2.5">
                  {[
                    { label: "The system", href: "#system" },
                    { label: "Speed to lead", href: "#speed" },
                    { label: "Compliance", href: "#compliance" },
                    { label: "FAQ", href: "#faq" },
                    { label: "Book a call", href: "#book" },
                  ].map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="text-[14px] text-white/70 transition-colors hover:text-brand-light"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
                  Contact
                </p>
                <ul className="mt-4 space-y-2.5">
                  <li>
                    <a
                      href="tel:+442038641574"
                      className="text-[14px] text-white/70 transition-colors hover:text-brand-light"
                    >
                      +44 20 3864 1574
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:arthur@growmetra.com"
                      className="text-[14px] text-white/70 transition-colors hover:text-brand-light"
                    >
                      arthur@growmetra.com
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col gap-3 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12.5px] text-white/40">
            © {new Date().getFullYear()} Growmetra. All rights reserved.
          </p>
          <p className="text-[12.5px] text-white/40">
            Aesthetic clinic growth, handled.
            <span className="ml-1 inline-block h-2 w-2 translate-y-[-1px] bg-brand" />
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
