import { Suspense } from "react";
import type { Metadata } from "next";
import { Activity, LayoutDashboard, UserRound } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable, type DataTableColumn } from "@/components/common/data-table";
import { CardSkeleton } from "@/components/common/loading-state";
import { PageHeader } from "@/components/common/page-header";
import { StatusBadge } from "@/components/common/status-badge";
import { navItems, type NavItem } from "@/config/navigation";
import { checkSupabaseHealth } from "@/lib/health";
import { getMyProfile } from "@/lib/profiles/queries";

export const metadata: Metadata = { title: "Dashboard" };

const moduleColumns: DataTableColumn<NavItem>[] = [
  {
    key: "module",
    header: "Module",
    cell: (item) => (
      <span className="flex items-center gap-2 font-medium">
        <item.icon className="size-4 text-muted-foreground" aria-hidden />
        {item.title}
      </span>
    ),
  },
  {
    key: "description",
    header: "Purpose",
    className: "hidden md:table-cell text-muted-foreground whitespace-normal",
    cell: (item) => item.description,
  },
  { key: "phase", header: "Phase", cell: (item) => item.phase },
  {
    key: "status",
    header: "Status",
    cell: (item) =>
      item.status === "available" ? (
        <StatusBadge tone="success">Available</StatusBadge>
      ) : (
        <StatusBadge tone="neutral">Planned</StatusBadge>
      ),
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Dashboard"
        description="Document statistics will appear here once documents can be uploaded."
        icon={LayoutDashboard}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <Suspense fallback={<CardSkeleton />}>
          <AccountCard />
        </Suspense>
        <Suspense fallback={<CardSkeleton />}>
          <SystemStatusCard />
        </Suspense>
      </div>

      <section className="flex flex-col gap-3" aria-labelledby="modules-heading">
        <h2 id="modules-heading" className="text-base font-semibold">
          GEDI modules
        </h2>
        <DataTable
          columns={moduleColumns}
          rows={[...navItems].sort((a, b) => a.phase - b.phase)}
          getRowKey={(item) => item.href}
          caption="GEDI modules and their availability"
        />
      </section>
    </div>
  );
}

async function AccountCard() {
  const profile = await getMyProfile();
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <UserRound className="size-4 text-muted-foreground" aria-hidden />
          Welcome{profile.full_name ? `, ${profile.full_name}` : ""}
        </CardTitle>
        <CardDescription>Your account</CardDescription>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
          <dt className="text-muted-foreground">Email</dt>
          <dd className="truncate">{profile.email}</dd>
          <dt className="text-muted-foreground">Language</dt>
          <dd>{profile.preferred_language === "fr" ? "Français" : "English"}</dd>
        </dl>
      </CardContent>
    </Card>
  );
}

async function SystemStatusCard() {
  const supabase = await checkSupabaseHealth();
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="size-4 text-muted-foreground" aria-hidden />
          System status
        </CardTitle>
        <CardDescription>Live connection checks</CardDescription>
      </CardHeader>
      <CardContent className="flex items-center justify-between text-sm">
        <span>Database and authentication (Supabase)</span>
        {supabase === "ok" ? (
          <StatusBadge tone="success">Operational</StatusBadge>
        ) : (
          <StatusBadge tone="danger">Unreachable</StatusBadge>
        )}
      </CardContent>
    </Card>
  );
}
