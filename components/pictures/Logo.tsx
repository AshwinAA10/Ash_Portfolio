import { useId } from "react";

// components/pictures/Logo.tsx — theme-aware (works with Tailwind dark mode)
export default function Logo({ size = 40 }: { size?: number }) {
  const dotId = useId();

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      width={size}
      height={size}
      role="img"
      aria-label="Ashwin A A."
    >
      <defs>
        <linearGradient id={dotId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF7A3D" />
          <stop offset="1" stopColor="#FF4D22" />
        </linearGradient>
      </defs>
      <rect
        x="1"
        y="1"
        width="46"
        height="46"
        rx="12"
        strokeWidth="1.5"
        className="fill-neutral-100 stroke-neutral-300 dark:fill-[#121016] dark:stroke-[#2A2630]"
      />
      <polyline
        points="8,36 20,11 32,36"
        fill="none"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-neutral-900 dark:stroke-[#F4F1EA]"
      />
      <line
        x1="13.5"
        y1="27"
        x2="26.5"
        y2="27"
        strokeWidth="4"
        className="stroke-neutral-900 dark:stroke-[#F4F1EA]"
      />
      <circle cx="38" cy="34" r="3.6" fill={`url(#${dotId})`} />
    </svg>
  );
}
