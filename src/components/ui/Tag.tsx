import { cn } from "@/lib/utils";

interface TagProps {
  children: React.ReactNode;
  className?: string;
}

export default function Tag({ children, className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-block px-3 py-1 text-xs font-mono rounded-full border border-border text-muted bg-surface",
        className
      )}
    >
      {children}
    </span>
  );
}
