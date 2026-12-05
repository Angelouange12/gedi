import { ShieldCheck } from "lucide-react";
import { AppLogo } from "@/components/layout/app-logo";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="grid min-h-svh flex-1 lg:grid-cols-[1fr_1.1fr]">
      <aside className="relative hidden flex-col justify-between bg-sidebar p-10 text-sidebar-foreground lg:flex">
        <AppLogo />
        <div className="max-w-md">
          <h2 className="text-3xl font-semibold leading-tight text-white">
            Every document, secured, classified and easy to find.
          </h2>
          <p className="mt-4 text-sm text-sidebar-foreground/75">
            GEDI helps organisations digitise, organise, preserve and govern their
            documents throughout their lifecycle.
          </p>
        </div>
        <p className="flex items-center gap-2 text-xs text-sidebar-foreground/60">
          <ShieldCheck className="size-4" aria-hidden />
          Organisation data is isolated and access is verified on the server.
        </p>
      </aside>
      <main className="flex items-center justify-center bg-background p-6 sm:p-10">
        <div className="w-full max-w-sm">{children}</div>
      </main>
    </div>
  );
}
