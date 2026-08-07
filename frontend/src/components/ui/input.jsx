import { cn } from "../../lib/utils";

export function Input({ className, type = "text", ...props }) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 text-sm text-black outline-none transition",
        "placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white disabled:cursor-not-allowed disabled:bg-zinc-100 disabled:text-zinc-400",
        "aria-[invalid=true]:border-red-300 aria-[invalid=true]:bg-red-50 aria-[invalid=true]:text-red-900",
        className,
      )}
      {...props}
    />
  );
}
