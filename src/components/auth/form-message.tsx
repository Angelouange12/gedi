import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

type Props = { tone: "error" | "success" | "info"; children: React.ReactNode };

const icons = { error: AlertCircle, success: CheckCircle2, info: Info };

export function FormMessage({ tone, children }: Props) {
  const Icon = icons[tone];
  return (
    <Alert
      variant={tone === "error" ? "destructive" : "default"}
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        tone === "success" && "border-success/30 bg-success/10 text-foreground [&>svg]:text-success",
        tone === "info" && "border-primary/20 bg-primary/5",
      )}
    >
      <Icon aria-hidden />
      <AlertDescription className="text-current">{children}</AlertDescription>
    </Alert>
  );
}
