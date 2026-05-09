export function BrandMark({ className = "size-9" }: { className?: string }) {
  return (
    <div className={`${className} relative rounded-xl bg-hero-gradient grid place-items-center shadow-glow overflow-hidden`}>
      <svg viewBox="0 0 24 24" fill="none" className="size-[55%] text-primary-foreground">
        <path d="M5 11 L12 5 L19 11 V19 H14 V14 H10 V19 H5 Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="17.5" cy="6.5" r="1.6" fill="currentColor" />
      </svg>
    </div>
  );
}