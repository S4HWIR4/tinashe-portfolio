import React from "react";

/** Floating rotated sticker with emoji + caption. Absolutely positioned by parent. */
export const Sticker = ({
  emoji,
  label,
  variant = "orange",
  className = "",
}: {
  emoji: string;
  label: string;
  variant?: "orange" | "green";
  className?: string;
}) => (
  <div
    className={`sticker ${variant === "green" ? "sticker-green" : ""} animate-wobble pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <span className="text-sm leading-none">{emoji}</span>
    <span>{label}</span>
  </div>
);

/** Diagonal orange+black barber-stripe bar. Decorative. */
export const StripeBar = ({
  className = "",
  reveal = false,
}: {
  className?: string;
  reveal?: boolean;
}) => (
  <div
    aria-hidden="true"
    className={`stripes-orange pointer-events-none ${reveal ? "reveal-stripe" : ""} ${className}`}
  />
);

/** Corner-stripe accent — for section corners. */
export const CornerStripes = ({
  corner = "tr",
  className = "",
}: {
  corner?: "tl" | "tr" | "bl" | "br";
  className?: string;
}) => {
  const pos: Record<string, string> = {
    tl: "top-0 left-0",
    tr: "top-0 right-0",
    bl: "bottom-0 left-0",
    br: "bottom-0 right-0",
  };
  return (
    <div
      aria-hidden="true"
      className={`absolute ${pos[corner]} h-20 w-20 stripes-orange-thin opacity-60 pointer-events-none ${className}`}
    />
  );
};