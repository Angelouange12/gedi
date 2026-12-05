import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const tones = {
  success: "bg-success/12 text-success border-success/25",
  warning: "bg-warning/15 text-[oklch(0.45_0.1_70)] border-warning/30",
  danger: "bg-destructive/10 text-destructive border-destructive/25",
  info: "bg-accent text-accent-foreground border-ring/20",
  neutral: "bg-muted text-muted-foreground border-border",
} as const;

export type StatusTone = keyof typeof tones;

export function StatusBadge({
  tone,
  children,
  className,
}: {
  tone: StatusTone;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Badge variant="outline" className={cn("font-medium", tones[tone], className)}>
      {children}
    </Badge>
  );
}
