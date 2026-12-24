import React from "react";

interface SvsrMonogramProps {
  size?: "sm" | "md" | "lg";
  variant?: "dark" | "light";
  className?: string;
}

export function SvsrMonogram({
  size = "md",
  variant = "dark",
  className = "",
}: SvsrMonogramProps) {
  const dimensions = {
    sm: "h-8 px-2.5 text-[11px]",
    md: "h-10 px-3 text-xs",
    lg: "h-12 px-4 text-sm",
  }[size];

  const palette =
    variant === "dark"
      ? "bg-[#0c0c0b] text-[#f4f4f0] border-[#f4f4f0]/25"
      : "bg-[#f4f4f0] text-[#0c0c0b] border-[#0c0c0b]/25";

  return (
    <span
      className={`inline-flex items-center justify-center border font-mono font-bold tracking-[0.22em] uppercase select-none ${dimensions} ${palette} ${className}`}
      aria-label="SVSR Monogram"
    >
      <svg
        viewBox="0 0 20 20"
        fill="none"
        className="w-3.5 h-3.5 mr-2 shrink-0"
        aria-hidden="true"
      >
        <rect
          x="1.5"
          y="1.5"
          width="17"
          height="17"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <path
          d="M5.5 14.5L14.5 5.5M5.5 5.5H10M10 14.5H14.5"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="square"
        />
      </svg>
      SVSR
    </span>
  );
}
