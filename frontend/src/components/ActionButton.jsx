export default function ActionButton({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) {
  const variants = {
    primary:
      "border border-transparent bg-[var(--color-accent)] text-black hover:bg-[var(--color-accent-strong)] shadow-[0_16px_38px_-18px_rgba(46,219,147,0.55)]",
    accent:
      "border border-transparent bg-[var(--color-accent)] text-black hover:bg-[var(--color-accent-strong)] shadow-[0_16px_38px_-18px_rgba(46,219,147,0.55)]",
    secondary:
      "border border-[var(--color-border-dark)] bg-[var(--color-surface-hover)] text-white hover:border-white/16 hover:bg-[#22262d]",
    outline:
      "border border-[var(--color-border-light)] bg-white text-black hover:border-zinc-300 hover:bg-zinc-50",
    ghost:
      "border border-[var(--color-border-dark)] bg-white/4 text-white hover:border-white/14 hover:bg-white/8",
    danger: "bg-red-600 text-white hover:bg-red-500 shadow-lg shadow-red-900/30",
  };

  const sizes = {
    md: "h-11 px-5 text-sm",
    sm: "h-9 px-3.5 text-xs",
    lg: "h-12 px-5 text-sm",
  };

  return (
    <button
      className={[
        "button-press inline-flex items-center justify-center gap-2 rounded-2xl font-semibold tracking-[-0.01em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)] disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </button>
  );
}
