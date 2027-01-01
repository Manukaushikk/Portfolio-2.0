/** A compact, geometric MK monogram for the portfolio's shared brand. */
export function BrandMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 36"
      fill="none"
      className="brand-mark"
    >
      <path d="M3 30V6.5L12 18l9-11.5V30" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="miter" />
      <path d="M25 18 33.5 6.5M25 18l8.5 11.5" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="square" />
    </svg>
  );
}
