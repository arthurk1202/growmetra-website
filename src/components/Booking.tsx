import { useEffect, useRef } from "react";
import Reveal from "@/components/Reveal";

const WIDGET_ID = "1oXI7n0HcWmm0V4kw4Ks";
const IFRAME_ID = `${WIDGET_ID}_1797437400096`;

export function Booking() {
  const holder = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = holder.current;
    if (!node) return;

    const existing = node.querySelector(`script[data-growmetra-embed]`);
    if (existing) return;

    const script = document.createElement("script");
    script.src = "https://link.msgsndr.com/js/form_embed.js";
    script.type = "text/javascript";
    script.async = true;
    script.dataset.growmetraEmbed = "true";
    node.appendChild(script);
  }, []);

  return (
    <section id="book" className="relative overflow-hidden bg-paper py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 grid-paper opacity-60" />
      <div className="pointer-events-none absolute left-1/2 top-10 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-brand/12 blur-[120px]" />

      <div className="relative mx-auto max-w-[1180px] px-5 sm:px-8">
        <Reveal className="mx-auto max-w-[820px] text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand-dark">
            Next step
          </p>
          <h2 className="display mt-4 text-[36px] text-balance text-ink sm:text-[52px]">
            See how it works for your clinic -{" "}
            <span className="text-brand-dark">Book a 15 minute call</span>
          </h2>
          <p className="mx-auto mt-6 max-w-[560px] text-[16px] leading-relaxed text-ink/60">
            A short, practical conversation about your clinic, your treatments and how many
            enquiries you are currently losing to slow follow-up.
          </p>
        </Reveal>

        <Reveal delay={140} className="mx-auto mt-12 max-w-[880px]">
          <div className="overflow-hidden rounded-[24px] border border-line bg-white p-3 shadow-[0_40px_90px_-50px_rgba(10,10,12,0.45)] sm:p-5">
            <div className="flex items-center justify-between px-3 pb-4 pt-2">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-brand" />
                <span className="text-[13px] font-semibold text-ink/70">
                  Pick a time that suits you
                </span>
              </div>
              <span className="hidden text-[12px] font-medium text-ink/40 sm:block">
                15 minutes · Online
              </span>
            </div>

            <div ref={holder} className="w-full">
              <iframe
                src={`https://api.leadconnectorhq.com/widget/booking/${WIDGET_ID}`}
                allow="payment"
                title="Book a 15 minute call with Growmetra"
                scrolling="no"
                id={IFRAME_ID}
                style={{
                  width: "100%",
                  height: "720px",
                  border: "none",
                  overflow: "hidden",
                }}
              />
            </div>
          </div>
        </Reveal>

        {/* Quick questions strip */}
        <Reveal delay={200} className="mx-auto mt-10 max-w-[880px]">
          <div className="flex flex-col items-center gap-4 rounded-2xl border border-line bg-white/70 px-6 py-5 text-center sm:flex-row sm:justify-between sm:text-left">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand/12 text-[14px] text-brand-dark">
                ?
              </span>
              <p className="text-[13.5px] font-medium text-ink/60">Have any quick questions?</p>
            </div>
            <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-6">
              <a
                href="tel:+442038641574"
                className="text-[14px] font-semibold text-ink transition-colors hover:text-brand-dark"
              >
                +44 20 3864 1574
              </a>
              <span className="hidden h-4 w-px bg-line sm:block" />
              <a
                href="mailto:arthur@growmetra.com"
                className="text-[14px] font-semibold text-ink transition-colors hover:text-brand-dark"
              >
                arthur@growmetra.com
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Booking;
