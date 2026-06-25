type IconProps = { className?: string };

const base = {
  width: 28,
  height: 28,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function HeartEcho({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 1.2-.4 2.3-1 3.4" />
      <path d="M11 12.5l1.4-2.2 1.5 3 1.2-1.6h2.4" />
    </svg>
  );
}

export function Doppler({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M3 12h2l2-5 3 12 3-16 3 14 2-5h3" />
    </svg>
  );
}

export function Scan({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2" />
      <circle cx="12" cy="12" r="3.2" />
    </svg>
  );
}

export function XRay({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <rect x="4" y="3.5" width="16" height="17" rx="2" />
      <path d="M12 7v10M9 9.5c1 1 1.8 1.4 3 1.4s2-.4 3-1.4M9 14.5c1-1 1.8-1.4 3-1.4s2 .4 3 1.4" />
    </svg>
  );
}

export function Mammo({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M4 7c5-3 11-3 16 0-1 6-4.5 11-8 11S5 13 4 7Z" />
      <circle cx="12" cy="11" r="1.4" />
    </svg>
  );
}

export function Ecg({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M6 12h2.2l1.3-3 2 6 1.5-4 1 1h3" />
    </svg>
  );
}

export const serviceIcons = [HeartEcho, Doppler, Scan, XRay, Mammo, Ecg];
