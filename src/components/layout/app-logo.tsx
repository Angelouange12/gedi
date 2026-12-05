import { FileStack } from "lucide-react";
import { cn } from "@/lib/utils";

export function AppLogo({
  className,
  showName = true,
}: {
  className?: string;
  showName?: boolean;
}) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
        <FileStack className="size-4" aria-hidden />
      </span>
      {showName && (
        <span className="flex flex-col leading-tight">
          <span className="text-sm font-semibold tracking-wide">GEDI</span>
          <span className="text-[11px] opacity-70">Document management</span>
        </span>
      )}
    </span>
  );
}
