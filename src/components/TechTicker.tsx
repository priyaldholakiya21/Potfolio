interface TechTickerProps {
  items: string[];
  className?: string;
}

export function TechTicker({ items, className = '' }: TechTickerProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      className={`relative w-full overflow-hidden border-y border-white/10 bg-[#070709]/95 py-3.5 select-none ${className}`}
    >
      <div className="animate-marquee flex items-center">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center">
            <span className="font-display text-2xl sm:text-3xl md:text-4xl font-black italic uppercase tracking-tight text-white/90 px-5 sm:px-7">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="h-2 w-2 rotate-45 bg-[#e11d2e] shadow-[0_0_10px_rgba(225,29,46,0.9)]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
