import { Suspense } from "react";
import type { Metadata } from "next";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CardSkeleton } from "@/components/common/loading-state";
import { PageHeader } from "@/components/common/page-header";
import { getNavItem } from "@/config/navigation";
import { getMyProfile } from "@/lib/profiles/queries";
import { ProfileForm } from "./profile-form";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  const item = getNavItem("/settings");
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={item.title}
        description="Manage your personal profile. Organisation settings arrive in Phase 3."
        icon={item.icon}
      />
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>My profile</CardTitle>
          <CardDescription>
            This information is visible to administrators of your organisation.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Suspense fallback={<CardSkeleton />}>
            <ProfileFormLoader />
          </Suspense>
        </CardContent>
      </Card>
    </div>
  );
}

async function ProfileFormLoader() {
  const profile = await getMyProfile();
  return <ProfileForm profile={profile} />;
}
