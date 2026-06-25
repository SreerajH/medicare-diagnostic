type Props = {
  count?: number;
  size?: number;
  className?: string;
};

export default function Stars({ count = 5, size = 16, className }: Props) {
  return (
    <span className={className} aria-hidden="true" style={{ display: "inline-flex", gap: 1 }}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 20 20" fill="currentColor">
          <path d="M10 1.6l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.2l-4.94 2.6.94-5.5-4-3.9 5.53-.8z" />
        </svg>
      ))}
    </span>
  );
}
