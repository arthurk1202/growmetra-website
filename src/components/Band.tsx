const items = [
  "Compliant by design",
  "Called in minutes",
  "Booked into your dashboard",
  "Done-for-you",
  "No lost patients",
  "Aesthetic clinics",
];

export function Band() {
  const loop = [...items, ...items, ...items];

  return (
    <div className="overflow-hidden border-y border-line bg-paper py-4">
      <div className="flex w-max animate-[marquee_38s_linear_infinite] gap-10">
        {loop.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-10">
            <span className="whitespace-nowrap text-[13px] font-semibold uppercase tracking-[0.16em] text-ink/45">
              {item}
            </span>
            <span className="h-1.5 w-1.5 shrink-0 bg-brand" />
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-33.333%) } }`}</style>
    </div>
  );
}

export default Band;
