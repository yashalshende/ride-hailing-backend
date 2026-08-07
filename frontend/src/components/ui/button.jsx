import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

export const buttonVariants = cva(
  [
    "button-press inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold",
    "transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]",
    "disabled:pointer-events-none disabled:opacity-50",
  ],
  {
    variants: {
      variant: {
        default:
          "border border-transparent bg-[var(--color-accent)] text-[var(--color-accent-foreground)] shadow-[0_16px_38px_-18px_rgba(46,219,147,0.55)] hover:bg-[var(--color-accent-strong)]",
        secondary:
          "border border-[var(--color-border-dark)] bg-[var(--color-surface-hover)] text-white hover:border-white/16 hover:bg-[#22262d]",
        outline:
          "border border-[var(--color-border-light)] bg-white text-black hover:border-zinc-300 hover:bg-zinc-50",
        ghost:
          "border border-[var(--color-border-dark)] bg-white/4 text-white hover:border-white/14 hover:bg-white/8",
        destructive: "border border-transparent bg-red-600 text-white hover:bg-red-500",
        accent:
          "border border-transparent bg-[var(--color-accent)] text-[var(--color-accent-foreground)] shadow-[0_16px_38px_-18px_rgba(46,219,147,0.55)] hover:bg-[var(--color-accent-strong)]",
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 rounded-lg px-3.5 text-xs",
        lg: "h-12 px-6",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export function Button({ className, variant, size, ...props }) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
