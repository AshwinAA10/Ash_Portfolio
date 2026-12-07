export function PixelLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      {/* Geometric pixel cross mark echoing the reference corner emblem */}
      <rect x="2" y="2" width="5" height="5" />
      <rect x="17" y="2" width="5" height="5" />
      <rect x="7" y="7" width="5" height="5" />
      <rect x="12" y="7" width="5" height="5" />
      <rect x="7" y="12" width="5" height="5" />
      <rect x="12" y="12" width="5" height="5" />
      <rect x="2" y="17" width="5" height="5" />
      <rect x="17" y="17" width="5" height="5" />
    </svg>
  );
}
