import { motion } from "framer-motion";
import { type ReactNode } from "react";

interface SlideShellProps {
  children: ReactNode;
  variant?: "cream" | "hero" | "dark" | "gold";
  number?: number;
  total?: number;
  eyebrow?: string;
}

const variantClass: Record<NonNullable<SlideShellProps["variant"]>, string> = {
  cream: "bg-gradient-cream text-foreground",
  hero: "bg-gradient-hero text-aldall-cream",
  dark: "bg-aldall-green-deep text-aldall-cream",
  gold: "bg-gradient-gold text-aldall-green-deep",
};

export function SlideShell({
  children,
  variant = "cream",
  number,
  total,
  eyebrow,
}: SlideShellProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      className={`relative h-full w-full overflow-hidden ${variantClass[variant]}`}
    >
      {/* Decorative pattern overlay */}
      <div className="pointer-events-none absolute inset-0 pattern-dots opacity-40" />

      {/* Top brand strip */}
      <div className="absolute top-0 inset-x-0 flex items-center justify-between px-12 py-6 z-20">
        <div className="flex items-center gap-3">
          <div className={`h-9 w-9 rounded-xl flex items-center justify-center font-bold text-lg ${
            variant === "cream" || variant === "gold"
              ? "bg-aldall-green text-aldall-cream"
              : "bg-aldall-gold text-aldall-green-deep"
          }`}>
            د
          </div>
          <span className={`text-sm font-medium tracking-wide ${
            variant === "cream" ? "text-aldall-green-deep" : ""
          }`}>
            تطبيق الدال · ٢٠٣٠
          </span>
        </div>
        {eyebrow && (
          <span className={`text-xs uppercase tracking-[0.3em] font-semibold ${
            variant === "cream" || variant === "gold"
              ? "text-aldall-green/70"
              : "text-aldall-cream/70"
          }`}>
            {eyebrow}
          </span>
        )}
      </div>

      {/* Content area */}
      <div className="relative z-10 h-full px-16 py-24 flex flex-col">
        {children}
      </div>

      {/* Bottom number */}
      {number && total && (
        <div className="absolute bottom-6 inset-x-0 flex items-center justify-center gap-2 z-20">
          <span className={`text-xs font-mono ${
            variant === "cream" || variant === "gold"
              ? "text-aldall-green/60"
              : "text-aldall-cream/60"
          }`}>
            {String(number).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>
      )}
    </motion.div>
  );
}
