import Link from "next/link";
import { Construction } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { PageHeader } from "@/components/common/page-header";
import { getNavItem } from "@/config/navigation";

// Honest placeholder for modules that are not built yet: it says what the
// module will do and in which phase, and offers no fake buttons.
export function ModuleComingSoon({ href }: { href: string }) {
  const item = getNavItem(href);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={item.title} description={item.description} icon={item.icon} />
      <Empty className="border border-dashed bg-card">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Construction aria-hidden />
          </EmptyMedia>
          <EmptyTitle>Coming soon</EmptyTitle>
          <EmptyDescription>
            This module is not available yet. It is planned for{" "}
            <Badge variant="secondary">Phase {item.phase}</Badge> of the GEDI roadmap.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button asChild variant="outline">
            <Link href="/dashboard">Back to dashboard</Link>
          </Button>
        </EmptyContent>
      </Empty>
    </div>
  );
}
