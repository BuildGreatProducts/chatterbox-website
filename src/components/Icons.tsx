// Stroke icons, drawn in currentColor. All decorative: the text beside them carries the meaning.

type IconProps = { className?: string };

function Stroke({ className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className ?? "size-5"}
    >
      {children}
    </svg>
  );
}

export const ArrowRight = (props: IconProps) => (
  <Stroke {...props}>
    <path d="M5 12h14" />
    <path d="M13 6l6 6-6 6" />
  </Stroke>
);

export const Check = (props: IconProps) => (
  <Stroke {...props}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </Stroke>
);

export const Phone = (props: IconProps) => (
  <Stroke {...props}>
    <rect x="6.5" y="2.5" width="11" height="19" rx="3" />
    <path d="M11 18.5h2" />
  </Stroke>
);

export const Lock = (props: IconProps) => (
  <Stroke {...props}>
    <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
    <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
  </Stroke>
);

export const NoEntry = (props: IconProps) => (
  <Stroke {...props}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M6 18L18 6" />
  </Stroke>
);

export const Download = (props: IconProps) => (
  <Stroke {...props}>
    <path d="M12 3.5v11" />
    <path d="M7.5 10l4.5 4.5 4.5-4.5" />
    <path d="M4.5 17v3h15v-3" />
  </Stroke>
);

export const Play = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className ?? "size-5"}>
    <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
  </svg>
);
