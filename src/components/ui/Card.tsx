import { cn } from "@/lib/utils";

export function Card({
  children,
  className,
  hover = true,
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div
      className={cn(
        "bg-[#0d1e35] border border-cyan-500/10 rounded-2xl w-full h-full",
        hover &&
          "transition-all duration-300 hover:border-cyan-500/40 hover:shadow-xl hover:shadow-cyan-500/10 hover:-translate-y-0.5",
        className
      )}
    >
      {children}
    </div>
  );
}
