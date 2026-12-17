import { cn } from "@/lib/utils";

interface OzmoLogoProps {
  /** "on-light" = black OZMO + black pill (matches PDF); "on-dark" = white OZMO + white pill */
  theme?: "on-light" | "on-dark";
  className?: string;
}

/**
 * Vector-sharp recreation of the Ozmo Innovations brand mark:
 * bold "OZMO" wordmark paired with an "INNOVATIONS" stadium pill.
 */
export const OzmoLogo = ({ theme = "on-light", className }: OzmoLogoProps) => {
  const isOnLight = theme === "on-light";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 leading-none select-none",
        className
      )}
      aria-label="Ozmo Innovations"
    >
      <span
        className={cn(
          "font-sans text-xs font-black tracking-wide uppercase sm:text-sm",
          isOnLight ? "text-black" : "text-white"
        )}
      >
        OZMO
      </span>
      <span
        className={cn(
          "inline-flex items-center rounded-full px-2.5 py-1 font-sans text-[10px] font-black tracking-wider uppercase sm:text-[11px]",
          isOnLight ? "bg-black text-white" : "bg-white text-black"
        )}
      >
        INNOVATIONS
      </span>
    </span>
  );
};

interface PoweredByOzmoProps {
  theme?: "on-light" | "on-dark";
  className?: string;
}

export const PoweredByOzmo = ({
  theme = "on-dark",
  className,
}: PoweredByOzmoProps) => {
  const isOnLight = theme === "on-light";

  return (
    <div
      className={cn(
        "inline-flex flex-wrap items-center justify-center gap-2 rounded-full border px-3.5 py-1.5",
        isOnLight
          ? "border-black/15 bg-white text-black shadow-md"
          : "border-white/15 bg-black/60 text-white/80 backdrop-blur-md",
        className
      )}
    >
      <span className="font-general text-[9px] font-semibold tracking-[0.2em] uppercase sm:text-[10px]">
        Powered by
      </span>
      <OzmoLogo theme={theme} />
    </div>
  );
};
