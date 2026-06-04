import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export const LogoMark = forwardRef<
  HTMLImageElement,
  { variant?: "dark" | "light"; className?: string }
>(({ className }, ref) => (
  <img
    ref={ref}
    src="/tinashe-logo.png"
    alt="Tinashe Marufu"
    className={cn("h-8 w-auto object-contain transition-transform group-hover:rotate-3", className)}
  />
));
LogoMark.displayName = "LogoMark";
