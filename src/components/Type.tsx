// The site's repeated text styles.

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-[15px] font-extrabold tracking-[0.08em] uppercase ${className}`}>{children}</p>;
}

export function SectionTitle({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={`font-display text-[clamp(32px,4vw,54px)] leading-[1.06] font-extrabold tracking-[-0.03em] text-balance ${className}`}>
      {children}
    </h2>
  );
}
