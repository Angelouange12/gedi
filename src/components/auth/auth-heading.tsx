import { AppLogo } from "@/components/layout/app-logo";

export function AuthHeading({ title, description }: { title: string; description: string }) {
  return (
    <>
      <AppLogo className="text-primary lg:hidden" />
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
    </>
  );
}
