import { getCurrentProfileSummary } from "@/lib/profiles/queries";
import { UserMenuClient } from "@/components/layout/user-menu-client";

// Server Component: loads the signed-in user's profile, then hands only the
// fields the menu needs to the interactive client component.
export async function UserMenu() {
  const profile = await getCurrentProfileSummary();
  if (!profile) return null;
  return <UserMenuClient name={profile.name} email={profile.email} />;
}
