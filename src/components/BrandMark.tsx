interface BrandMarkProps {
  className?: string;
}

/** A compact, geometric MK monogram for the portfolio's shared brand. */
export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      aria-label="Manu Kaushik monogram"
      role="img"
      viewBox="0 0 36 36"
      fill="none"
      className={className}
    >
      <path d="M4 30V6h4l8 10 8-10h4v24" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="miter" />
      <path d="M20 19 31 7M20 19l11 11" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
      <path d="M3 33h30" stroke="currentColor" strokeWidth="1" opacity=".45" />
    </svg>
  );
}
