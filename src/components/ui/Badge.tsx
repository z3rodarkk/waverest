import { cn } from "@/lib/utils";

export function Badge({
  children,
  className
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border",
        "bg-cyan-500/10 text-cyan-400 border-cyan-500/25",
        className
      )}
    >
      {children}
    </span>
  );
}
