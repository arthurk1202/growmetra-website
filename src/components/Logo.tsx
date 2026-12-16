import { cn } from "@/utils/cn";

type LogoProps = {
  className?: string;
  /** "ink" for light backgrounds, "light" for dark backgrounds. */
  tone?: "ink" | "light";
  /** Colour of the square full-stop. */
  dot?: "brand" | "ink" | "light";
  size?: "sm" | "md" | "lg" | "xl";
};

const sizeMap: Record<NonNullable<LogoProps["size"]>, string> = {
  sm: "text-[22px]",
  md: "text-[30px]",
  lg: "text-[42px]",
  xl: "text-[56px]",
};

/**
 * Growmetra wordmark — tightly-set grotesque with the signature indigo square
 * full-stop. Set as live text so it stays crisp and reflows cleanly.
 */
export function Logo({
  className,
  tone = "ink",
  dot = "brand",
  size = "md",
}: LogoProps) {
  return (
    <span
      className={cn(
        "wordmark inline-flex select-none items-baseline leading-none",
        sizeMap[size],
        tone === "ink" ? "text-ink" : "text-[#f1f1f2]",
        className,
      )}
      aria-label="Growmetra"
    >
      growmetra
      <span
        aria-hidden="true"
        className={cn(
          "ml-[0.055em] inline-block h-[0.165em] w-[0.165em]",
          dot === "brand" && "bg-brand",
          dot === "ink" && "bg-ink",
          dot === "light" && "bg-[#f1f1f2]",
        )}
      />
    </span>
  );
}

export default Logo;
