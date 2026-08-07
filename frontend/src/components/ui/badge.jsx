import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em]",
  {
    variants: {
      variant: {
        default: "border-zinc-300 bg-zinc-100 text-zinc-700",
        success: "border-emerald-400/24 bg-emerald-400/12 text-emerald-950",
        info: "border-sky-400/26 bg-sky-400/14 text-sky-950",
        warning: "border-amber-400/28 bg-amber-300/28 text-amber-950",
        danger: "border-red-400/24 bg-red-400/14 text-red-950",
        dark: "border-white/12 bg-white/6 text-white",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export function Badge({ className, variant, ...props }) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
