import type { Metadata } from "next";
import { ModuleComingSoon } from "@/components/common/module-coming-soon";
import { getNavItem } from "@/config/navigation";

export const metadata: Metadata = { title: getNavItem("/access-requests").title };

export default function Page() {
  return <ModuleComingSoon href="/access-requests" />;
}
